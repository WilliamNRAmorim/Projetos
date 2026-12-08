# Plano — Mover a lógica do app para o Power Automate (C29)

**Decisão do William (08/12/2026):** tirar do Power Apps tudo o que o app não precisa pra funcionar e
levar para fluxos do Power Automate. Alcance escolhido: **C29 (recomendada)** — cálculo pesado,
agregação histórica, regra de negócio (turno, parada/setup, SPC, score) e fechamento de turno saem do
app; o app só **lê o resultado pronto** de uma lista + grava apontamento + faz a UI.

Status: **AGUARDANDO APROVAÇÃO.** Nada será aplicado no Studio nem no Power Automate sem o "sim" do William.

---

## 0. A verdade dura (por que não é "TUDO" literal)

O Power Apps é um **cliente reativo**. Estas coisas **têm** que ficar no app, senão a célula para
esperando flow e estoura o limite diário de requisições da licença:

- `Items` de galeria, `Text` de rótulo, `Default`/`Visible` — recalculam sozinhos ao vivo;
- validação enquanto o operador digita;
- `Navigate`, `Set`/`Collect` de estado da tela (707 Set, 355 Collect hoje);
- a gravação do apontamento no clique (fica no app; chamar flow a cada clique = latência de segundos).

O que **sai** para o Automate é o que o Mestre já chama de **C29**: conta pesada, agregação de
histórico, regra de negócio e fechamento de turno. O app passa a **ler o resultado pronto** de listas
`Resultados_*` com um filtro simples e delegável.

## 1. O padrão (já existe no GMS — é só estender)

```
Listas de origem (SharePoint)                 Power Automate                      App Power Apps
ficha_producao, Eventos_Producao,   ──▶  Fluxo agendado (por turno/hora)  ──▶  lê Resultados_* com
Controle_*, Tempos, Plano_*                calcula (agrega, aplica regra)        Filter simples. Zero
                                           grava em lista Resultados_*           cálculo pesado na tela.
```

Gabarito vivo: `GMS_Tempos_Sync`, `GMS_PlanoMangueira_Sync`, `GMS_PlanoOPs_Sync`
(ver `Planejamento/Fluxo_*.md`). Reusar: trava por erro (`div(1, if ok 1 0)`), e-mail de falha só
para o William, Get items paginado, MERGE/POST por ID.

**Regra de ouro dos nomes:** a coluna `Title` da lista de resultado recebe o nome de exibição que a
fórmula do app já espera — assim o app muda de `Sum(Filter(...))` para `LookUp(Resultados_X, chave).valor`
sem reescrever a semântica.

## 2. O que migra x o que fica (por tela)

| Tela | Carga hoje (Filter/LookUp/Agg) | O que MIGRA pro flow | O que FICA no app |
|---|---|---|---|
| **scr_PainelCelula_1** | 97 / 198 / 81 | KPIs, status de posto, históricos, autonomia de tubo | layout, timer de refresh, seleção |
| **scr_PainelMontagem_1** | 42 / 23 / 72 | KPIs, meta, parada real da montagem | layout, timer |
| **scr_HoraHora_Trancagem_2** | 66 / 22 / 58 | grade hora-hora fechada, meta, parada prop., acerto | hora corrente ao vivo, digitação, trava |
| **scr_HoraHora_Mandril_2 / _Cobertura_1** | 33 / 18 / 38 | idem (grade fechada, meta, parada) | hora corrente, digitação |
| **scr_Montagem_HoraHora** | 34 / 1 / 27 | grade fechada, meta montagem | hora corrente, digitação |
| **scr_HistoricoTurno_Mandril/Tubo** | 6 / 5 / 6 | fechamento de turno (agregado) | só leitura da lista |
| **scr_ConferenciaSAP** | 14 / 4 / 15 | agrupamento SAP x GMS | filtro de tela |
| **scr_AMDM02_Trancagem_1** | 14 / 38 / 30 | estatística SPC (média, amplitude por trança) | entrada ao vivo, gráfico |
| **Telas de apontamento** (mandril, tubo, trançagem, cobertura, bandagem, debandagem, vulcanização, extrusora, catenária, bobinadeira, finalização, kanban) | — | só o cálculo **derivado histórico** que sobrar | **tudo o mais: Patch, Collect, Items, validação** |

## 3. Fases (mais seguro e maior ganho primeiro)

### Fase 0 — Fundação (sem risco)
- Criar a 1ª lista `Resultados_Painel` (colunas com os nomes que o app já usa) e o **fluxo-gabarito**
  agendado (recorrência por turno/hora) com trava de erro + e-mail de falha.
- Doc do padrão em `Planejamento/`. **Entregável:** 1 lista + 1 fluxo modelo, desligado.

### Fase 1 — Painéis de TV (Célula + Montagem) — **começar por aqui**
- Maior volume de cálculo e **zero gravação** (telas só-leitura) → risco mínimo.
- Flow precomputa KPIs/status/histórico; o app lê `Resultados_Painel`.
- **Mede na prática:** latência da leitura e nº de requisições por refresh. Decide a cadência do flow.
- Só depois dessa medição a gente confirma o resto.

### Fase 2 — Hora-Hora (5 telas) + Histórico de Turno — **revisor obrigatório**
- Grade fechada, meta, parada proporcional, acerto e fechamento de turno vão pro flow.
- **Cuidado de regra:** a *hora corrente* (o operador acabou de lançar) fica viva no app; o flow
  precomputa só as **horas já fechadas**. Senão o operador não vê o próprio lançamento.
- Toca **turno, parada/setup** → passa pelo **`revisor` (Opus)** antes de aplicar.

### Fase 3 — Conferência SAP + AM-DM-02 (SPC)
- Agregação SAP x GMS e estatística de trança pro flow. Entrada ao vivo do AM-DM-02 fica no app.

### Fase 4 — Telas de apontamento (reavaliação caso a caso)
- Só o cálculo derivado histórico que ainda sobrar sai. UI, validação e gravação **ficam**.

## 4. Ciclo de cada fase
1. `explorador`/eu leio a tela e isolo exatamente as fórmulas C29-elegíveis.
2. Especifico o flow (gatilho, cálculo, lista de resultado) seguindo o gabarito.
3. `executor` (Sonnet) aplica o lado-app (troca cálculo por LookUp na lista) + grava o `.txt` da tela
   + roda `gms_qa_yaml.py` + linha de diário. Nada vai pro Studio sem o "sim".
4. Fases 2/3 (regra de negócio): **`revisor` (Opus)** antes de entregar.
5. William cria a lista/fluxo no Power Automate (com o "sim" a cada ação) e publica o app.

## 5. Riscos a vigiar
- **Frescor do dado:** o app passa a ver o valor do último ciclo do flow. TV (refresh 2 min) tolera;
  Hora-Hora exige hora-corrente viva (resolvido na Fase 2).
- **Limite de requisição da licença:** medir na Fase 1 antes de escalar.
- **Delegação:** o `Filter` que o app usa pra ler a lista tem que ser delegável (chave simples).
