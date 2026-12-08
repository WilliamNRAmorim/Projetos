# C29 — Padrão "Resultados_*": fluxo calcula, lista guarda, app lê (Fase 0)

Fundação da migração C29 (ver `../Plano_C29_LogicaNoAutomate.md`). Define o padrão único que toda fase
reusa. Gabarito vivo no projeto: `Fluxo_Tempos_Sync.md`, `Fluxo_PlanoMangueira_Sync.md`, `Fluxos_ProdTubo.md`.

**Status:** desenho (Fase 0). Nada criado no Power Automate/SharePoint sem o "sim" do William.

---

## 1. Princípio

O cálculo pesado não roda mais na abertura da tela. Um fluxo agendado lê as listas de origem, calcula e
grava **uma linha pronta por chave** numa lista de resultado. A tela troca `Sum(Filter(...))` por
`LookUp(Resultados_X, chave = ...).valor` — leitura delegável, instantânea.

```
Origem (SharePoint)              Fluxo agendado (Power Automate)         App
ficha_producao, Eventos_Producao  1. Recorrência (por turno/hora)        LookUp(Resultados_X,
Controle_*, Tempos, Plano_*       2. Get items (paginado) das origens      chave).valor
                                  3. Calcula/agrega/aplica regra
                                  4. Compose trava (erro = não grava)
                                  5. Apply to each → MERGE/POST na lista
                                  6. E-mail de falha só p/ William
```

## 2. Lista de resultado — convenção de nomes (a regra de ouro)

Cada lista `Resultados_<Dominio>` guarda o **resultado pronto**. O segredo para não reescrever a
semântica do app: a coluna recebe **o nome de exibição que a fórmula do app já usa como campo**.

- `Title` (Chave) = a chave de agrupamento serializada (ex.: `"CELULA|2026-12-08|1"` = célula+dia+turno).
  Indexada. O app filtra por ela.
- Uma coluna numérica/texto por métrica, com nome de exibição batendo com o que o app lê.
- `CalculadoEm` (DataHora) = quando o fluxo gravou. O painel pode mostrar "atualizado às HH:MM".
- `Origem`/`Versao` (texto) = rastreio de qual ciclo gerou a linha.

> Chave **simples e delegável**: nada de `Filter` com `Search`/concatenação dinâmica no lado-app.
> O app monta a chave com `Set`/token `fx_` e faz `LookUp(lista, Title = chave)`.

## 3. Fluxo-gabarito (copiar a cada domínio)

Baseado no `GMS_PlanoMangueira_Sync` (trava + e-mail já provados):

1. **Gatilho:** *Recurrence*. Cadência por domínio (painel: a cada 2–5 min; fechamento de turno: no
   fim do turno). Fuso `E. South America Standard Time`. Concorrência 1.
2. **Get items** de cada lista de origem: Top 5000, paginação ligada, só as colunas usadas.
3. **Compute:** Select/Compose/Filter array do Automate (ou um **Office Script** quando a conta for
   complexa — o script roda no Excel/Dataverse e devolve JSON, igual ao `GMS_LerTemposMontagem`).
4. **Compose (trava):** `div(1, if(equals(resultado.ok, true), 1, 0))`. `ok=false` → erro de propósito,
   o laço é pulado, **nada é gravado** (não deixa o painel ler lixo).
5. **Apply to each** nas linhas de resultado → HTTP SharePoint em `lists(guid'...')/items`:
   `Title` 0/ausente = POST; senão MERGE com `IF-MATCH:*`. Sequencial.
6. **E-mail** só para o William quando o laço falhar/timeout/skip, com o motivo e o domínio.

## 4. Regras que valem pra toda fase

- **Frescor:** o painel vê o valor do último ciclo. Mostrar `CalculadoEm` na tela deixa isso honesto.
- **Hora corrente / "agora":** o que depende do relógio **não migra** — fica vivo no app. O fluxo
  precomputa só o que já fechou (histórico, horas fechadas, turnos encerrados).
- **Regra de negócio** (parada, meta, turno, setup): se o fluxo passa a calcular, **vai ao `revisor`
  (Opus) antes de ligar**. A conta no fluxo tem que bater com o `fx_` do app e com o `dTurno` do BI.
- **Delegação:** a leitura do app é `LookUp`/`Filter` por `Title` indexado. Nada que gere aviso de
  delegação.
- **Nada no Studio/Automate sem o "sim" do William**, a cada ação. Ele cria a lista, cria o fluxo,
  publica o app.

## 5. Entregável da Fase 0

- Esta convenção (feito).
- A 1ª lista concreta `Resultados_Painel` (colunas saem do inventário da Fase 1).
- O 1º fluxo-gabarito `GMS_Resultados_Painel_Sync`, montado e **desligado**, para a Fase 1 ligar e medir.
