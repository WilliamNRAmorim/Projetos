# C29 Fase 1 — Painel Célula: agregado fechado (metros por etapa × turno) — v2, pós-revisor

Segundo domínio da C29 (padrão em `C29_Padrao_Resultados.md`; piloto Montagem em `C29_Fase1_PainelMontagem.md`).
**Piloto só por TURNO fechado, e só em dias que NÃO são sábado** (o sábado carrega a regra domingo=sábado e
fica vivo até o passo do Dia). Dia e consumo de carretel ficam fora do piloto.

**Revisor (Opus) reprovou a v1; esta v2 incorpora as correções.** Status: aguardando "sim" do William para
criar a lista/fluxo. Nada no Automate/SharePoint ainda.

---

## 1. O que migra e o que fica

**MIGRA (período FECHADO, por dia × turno × etapa, dia ≠ sábado):** `colProdEtapaTurnoPnl` — metros por etapa
em T1/T2/T3. Etapas (`fx_EtapasLinha`): Mandril, Tubo, Trançagem, Cobertura, Bandagem, Vulcanização,
Debandagem, Extração.

**FORA do piloto:** coluna **Dia**, **sábado** (ambos dependem de domingo=sábado — adiados), e o **consumo de
carretel** (`colHHConsPnl`/`colHHHistPnl`, granularidade hora, alimenta andon ao vivo).

**FICA VIVO:** turno corrente, **sábado e domingo inteiros**, filas/postos, e o VIVO enquanto o turno está aberto.

## 2. Regra por etapa que o fluxo reproduz (fiel à tela — revisor conferiu)

Metros por (dia, turno, etapa), reproduzindo `colProdEtapaTurnoPnl` (btn_AgregaPnl, ~1586–1596):
- **Extração:** Σ `metros` de `RegistrosInspeção`. **Dia = janela `Created` das 05:20 até 05:20 do dia
  seguinte, em horário de Brasília** (`fx_PeriodoIniEm/FimEm`, "DIA"). O fluxo **converte `Created` de UTC
  para `E. South America Standard Time` ANTES de cortar** (senão ~3 h caem no dia errado). Turno = `Text(TurnoTeste)`.
- **Trançagem:** Σ `Real`/`Real. Hora` do **Hora-Hora**, reproduzindo o **histórico** `colHHHistPnl`
  (~1704–1727): última linha por janela `Célula|Data|Turno|Hora` (maior ID), **sem** o filtro "apontada"
  (esse é só do ao vivo). Turno = `fx_TurnoNum(Turno)`. Células `fx_CelulasTrancagem` (TH01–07, TO04, TM01,
  TM04, Spiral — "Célula" aqui = máquina).
- **Vulcanização:** Σ `metros` de `Eventos_Producao` com `TipoTxt = "Início"`.
- **Demais (Mandril, Cobertura, Bandagem, Debandagem) e Tubo:** Σ `metros` de `Eventos_Producao` com
  `TipoTxt = "Fim" || "Parcial"`, `EtapaTxt = etapa`. (Tubo não tem lançamento desse tipo → sai Blank, igual hoje.)
- **Turno:** sempre o campo gravado (`turno`/`TurnoTeste`/`Turno` do HH), comparado exato (`"1"/"2"/"3"`);
  turno fora de 1–3 é descartado. O fluxo **não recalcula** turno por timestamp.
- Sem linha no turno → **Blank** (tela mostra "—"), nunca 0.

> **Pendência aceita (igual Montagem):** turno gravado reproduz a tela, mas pode divergir da `dTurno` do BI
> na faixa 22:20–23:20 (2º turno em hora extra) e na Extração. O painel espelha a **tela**, não o BI.

## 3. Lista `Resultados_PainelCelula`

| Coluna | Tipo | Conteúdo |
|---|---|---|
| `Title` (Chave) | Texto, indexado | `CEL\|<yyyy-mm-dd>\|<T>\|<Etapa>`, T ∈ {1,2,3} |
| `DataProd` | Data | dia (dias ≠ sábado no piloto) |
| `Turno` | Número | 1/2/3 |
| `Etapa` | Texto | nome da etapa |
| `Metros` | Número | Σ metros da etapa no turno (§2); linha só gravada quando há valor |
| `CalculadoEm` | DataHora | quando o fluxo gravou |

## 4. "Fechado" e fallback (zero regressão)

O app lê a lista **só** quando: modo 1/2/3 **E** não é o turno corrente do dia produtivo atual **E** o dia
escolhido **não é sábado** (nem o domingo em curso que alimenta o sábado). Nesses casos:
`Coalesce( LookUp(Resultados_PainelCelula, Title="CEL|"&data&"|"&t&"|"&etapa).Metros, <Σ vivo de hoje> )`.
Fora disso (turno corrente, sábado, domingo, coluna Dia) **o cálculo vivo de hoje não muda**. Sem linha na
lista → cai no vivo. Recalcular D−2..D a cada ciclo (correções tardias de HH/inspeção/evento dentro da janela).

## 5. Pontos fechados pelo revisor
1. **Uma célula só** (sem seletor de célula; soma a lista inteira da célula de mangueiras) → chave sem
   dimensão de célula. OK.
2. **Domingo=sábado:** o piloto **exclui o sábado** (fica vivo), então não altera número nenhum agora. A
   decisão "T1/T2/T3 do sábado somam o domingo?" vem junto com o passo do Dia.
3. **Tubo:** Blank mantido.
4. **Turno gravado × BI:** aceito como pendência (§2).

## 6. Fluxo e lado-app
- Fluxo gêmeo do da Montagem (Office Script lendo `Eventos_Producao`, `RegistrosInspeção`, `Hora-Hora`,
  corte D−2..D, conversão UTC→Brasília na Extração, trava de erro, e-mail de falha).
- App: no `btn_AgregaPnl`, no caminho de turno fechado (§4), Σ → `Coalesce(LookUp(...).Metros, Σ vivo)`.
