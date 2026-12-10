# C29 Fase 1 — Painel Célula: agregado fechado (metros por etapa × turno)

Segundo domínio da C29 (padrão em `C29_Padrao_Resultados.md`; piloto Montagem em `C29_Fase1_PainelMontagem.md`).
Mesma decisão da Montagem: **piloto só por TURNO fechado**. O "Dia" (domingo=sábado) e o consumo de carretel
ficam **fora do piloto** (mesma razão: é onde mora o risco/decisão).

**Status:** desenho, aguardando revisor + decisões do William. Nada criado no Automate/SharePoint ainda.

---

## 1. O que migra e o que fica (do inventário)

**MIGRA (período FECHADO, por dia × turno × etapa):** `colProdEtapaTurnoPnl` — metros por etapa nos turnos
T1/T2/T3. Etapas (`fx_EtapasLinha`): Mandril, Tubo, Trançagem, Cobertura, Bandagem, Vulcanização,
Debandagem, Extração.

**FORA do piloto:** a coluna **Dia** (soma dos turnos + domingo=sábado — adiado, igual Montagem) e o
**consumo de carretel** (`colHHConsPnl`/`colHHHistPnl`, granularidade hora, alimenta andon ao vivo).

**FICA VIVO:** turno corrente (`colHHPnl`), filas/postos (`colAtivasPnl`, `colAguardPnl`, `colBobFifoPnl`,
`colTurnosHHPnl`), e o VIVO de `colEvDiaPnl`/`colInspDiaPnl` enquanto o turno está aberto.

## 2. Regra por etapa que o fluxo reproduz (fiel à tela — ↙ revisor)

Fonte do metros por (dia, turno, etapa):
- **Extração:** Σ `metros` de `RegistrosInspeção`, turno = `Text(TurnoTeste)`.
- **Trançagem:** Σ `Real`/`Real. Hora` do **Hora-Hora** — a **última linha de cada janela apontada** (maior ID
  por `Célula|Data|Turno|Hora`; "apontada" = `Real>0` ou `Tempo Parado>0` ou `Motivo` preenchido), turno =
  `fx_TurnoNum(Turno)`. Células `fx_CelulasTrancagem` (TH01–07, TO04, TM01, TM04, Spiral).
- **Vulcanização:** Σ `metros` de `Eventos_Producao` com `TipoTxt = "Início"` (o que entrou na autoclave).
- **Demais (Mandril, Cobertura, Bandagem, Debandagem):** Σ `metros` de `Eventos_Producao` com
  `TipoTxt = "Fim" || "Parcial"`, `EtapaTxt = etapa`.
- **Tubo:** sem regra própria de eventos no agregado (hoje sai Blank na tela). Ver decisão (§5).
- **Turno:** sempre o **campo gravado** (`turno`/`TurnoTeste`/`Turno` do HH). O fluxo **não recalcula** turno
  por timestamp (fronteira 05:20/13:57/22:20 está na gravação do lançamento). Igual Montagem.
- Sem linha no turno → Blank (a tela mostra "—"), nunca 0.

## 3. Lista `Resultados_PainelCelula` (colunas do piloto)

| Coluna | Tipo | Conteúdo |
|---|---|---|
| `Title` (Chave) | Texto, indexado | `CEL\|<yyyy-mm-dd>\|<T>\|<Etapa>`, T ∈ {1,2,3} |
| `DataProd` | Data | dia (sem domingo=sábado no piloto) |
| `Turno` | Número | 1/2/3 |
| `Etapa` | Texto | nome da etapa |
| `Metros` | Número | Σ metros da etapa no turno (§2); Blank se nada |
| `CalculadoEm` | DataHora | quando o fluxo gravou |

## 4. Fluxo e lado-app (mesmo padrão)
- Fluxo `GMS_Resultados_Painel_Sync` (ou gêmeo): lê `Eventos_Producao`, `RegistrosInspeção`, `Hora-Hora`
  (corte D−2..D), aplica §2, grava 1 linha por dia×turno×etapa. Office Script como o da Montagem.
- App: no `btn_AgregaPnl`, onde monta `colProdEtapaTurnoPnl` para turno **fechado**, trocar o Σ por
  `Coalesce(LookUp(Resultados_PainelCelula, Title="CEL|"&data&"|"&t&"|"&etapa).Metros, <Σ vivo de hoje>)`.
  Turno corrente e coluna Dia seguem vivos. Fallback vivo = zero regressão.

## 5. Pontos que o revisor/William precisam fechar
1. **A tela é de uma célula só?** O Filter de `Eventos_Producao` usa só `data_ref` (sem filtro de célula) —
   então o painel soma a lista inteira. Se houver mais de uma célula na lista, a chave precisa de dimensão de
   célula (`CEL|cel|dia|T|etapa`). Confirmar.
2. **Domingo=sábado VIVO × histórico:** hoje o VIVO joga o sábado só na coluna Dia; o histórico de sábado
   **soma sábado+domingo também em T1–T3**. Divergência já existente. Como o piloto é só turno, isto fica
   para quando o Dia entrar — mas confirmar qual é o certo.
3. **Tubo:** fica Blank (sem regra de eventos). Manter assim ou dar fonte? (fora do escopo do piloto; anotar.)
