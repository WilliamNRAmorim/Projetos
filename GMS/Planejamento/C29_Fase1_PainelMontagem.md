# C29 Fase 1 — Piloto: agregado fechado do Painel Montagem (v2, pós-revisor)

Primeiro domínio concreto da C29 (padrão em `C29_Padrao_Resultados.md`). Piloto porque é só-leitura, com
fontes limpas (`Producao_Montagem`, `Paradas_Montagem`) e serve para **medir latência e requisição** antes
de escalar para a Célula.

**Revisor (Opus) reprovou a v1; esta v2 incorpora as correções.** O rollup do DIA foi retirado do piloto
(depende de decisão do William — §4). **Status:** aguardando decisão do William + "sim" para criar a lista/fluxo.

---

## 1. Escopo do piloto

- **MIGRA (nível TURNO fechado, por célula × dia × turno):** `Fechadas`, `Pecas`, `SomaMeta`, `SomaReal`,
  `Acima`, `AcimaMin`, `SemMetaF`, `ParadaRealMin`, `ExcedidoMin (TE)`. Eficiência é derivada dos somatórios.
- **FORA do piloto:** o rollup do **DIA** (soma dos turnos do dia produtivo) — ver §4, precisa de decisão.
- **FICA VIVO NO APP:** estado VIVO, cronômetro, `RealMin` com `agora`, `Prog`, Andons de tempo, contadores
  de OT aberta. **Período que inclui o turno corrente = tela calcula ao vivo (como hoje). Turno já fechado =
  tela lê a lista.** O modo DIA segue vivo até o rollup entrar.

## 2. Lista `Resultados_Painel` (colunas do piloto)

| Coluna | Tipo | Conteúdo |
|---|---|---|
| `Title` (Chave) | Texto, indexado | `MON\|<CELULA_NORM>\|<yyyy-mm-dd>\|<T>`, T ∈ {1,2,3} |
| `Celula` | Texto | célula normalizada `Upper(Trim(...))`, só as de `fx_CelulasMontagem` |
| `DataProd` | Data | `Data` gravada na OT (já é dia produtivo — **sem** reaplicar 05:20) |
| `Turno` | Número | 1/2/3 (via `fx_TurnoNum`: Trim → Left 1 → Switch) |
| `Fechadas` | Número | nº de OTs com `Status = "Finalizado"` (igualdade exata) |
| `Pecas` | Número | Σ QtdProduzida das fechadas |
| `SomaMeta` | Número | Σ MetaMin **só das OTs com MetaMin>0** |
| `SomaReal` | Número | Σ DuracaoRealMin **só das OTs com MetaMin>0** |
| `Acima` | Número | nº de OTs com `DuracaoRealMin > MetaMin` e `MetaMin>0` |
| `AcimaMin` | Número | Σ (DuracaoRealMin − MetaMin) nessas OTs |
| `SemMetaF` | Número | nº de OTs fechadas com `MetaMin<=0` (usado no andon do modo fechado) |
| `ParadaRealMin` | Número | Σ TempoParadoMin das paradas reais (§3) |
| `ExcedidoMin` | Número | Σ TempoParadoMin das paradas TE (§3) |
| `CalculadoEm` | DataHora | quando o fluxo gravou |

> **Eficiência não é gravada como número cru.** O app deriva: por célula/turno = `SomaMeta/SomaReal`;
> total = `ΣSomaMeta/ΣSomaReal`. Quando `SomaReal=0` a tela mostra **"SEM META"/"—"**, nunca 0% (CLAUDE.md
> proíbe 0 em exibição). Guardar os dois somatórios deixa o total certo e o vazio honesto.

## 3. Regra de negócio que o fluxo reproduz (fiel ao app — revisor conferiu)

`Telas/Formulas.txt`:
- **Meta por OT (recalcular, a coluna não existe):** `fx_MetaMontagemMin(QtdOT, MetaHora)` =
  `RoundDown(Round(QtdOT*60/MetaHora, 2), 0)`; **0** se QtdOT ou MetaHora vazio ou ≤ 0. Não usar o
  `varMetaFim` do Finalizar (conta diferente, com `fx_TempoMinPc` e Round de 6 casas).
- **Parada real** = `fx_ParadaRealMontagem`: motivo não vazio **E** motivo ≠ `"TE - Tempo Excedido"`
  (igualdade **exata, sem Trim, sem prefixo** — "TESTE..." é parada real) **E** `Upper(Left(Trim(motivo),2)) ≠ "RF"`.
  No Power Automate: proteger motivo **vazio ou de 1 caractere** (não pode derrubar o fluxo; vira "não é parada").
- **TE** = motivo = `"TE - Tempo Excedido"` exato. Parada real e TE **nunca se somam**.
- **Paradas de OT ainda aberta entram** (a tela soma pela `Data`/`Turno` da parada, não olha status da OT).
- **Acima/AcimaMin:** `fx_ExcedeuMeta` (real>meta, meta>0) — correto desde que a meta seja a recalculada acima.
- **Turno/Célula:** `Turno` e `Celula` chegam com espaço à esquerda. **Trim obrigatório**; célula `Upper+Trim`
  e restrita a `fx_CelulasMontagem` (senão surgem chaves "Fire"/" FF2" que o LookUp nunca acha).
- **Recalcular a cada ciclo dentro de D−2..D:** turno fechado **não** congela — a Montagem não troca de turno
  sozinha e uma OT do 1º turno pode ser finalizada no 2º; as linhas de turnos encerrados ainda mudam.

Divergência conhecida (app × BI): em motivo vazio e variações de "RF", o fluxo bate com o **app** (fonte do
painel), não com o BI da Montagem (que hoje só tira "RF - Refeição" exato). É o comportamento desejado — o
painel tem que espelhar a tela. Fica anotado como pendência do BI, não do fluxo.

## 4. Rollup do DIA + domingo=sábado — FORA do piloto, precisa de decisão

O revisor mostrou que meter o dia agora quebra:
- `Data` **já é o dia produtivo** (`fx_DataRefEm` aplicado na gravação) — reaplicar a virada de 05:20 conta
  a fatia 00:00–05:20 duas vezes.
- Corte **D−2..D** + MERGE por `Title`: na terça o sábado já saiu da janela; recalcular `MON|cel|<sáb>|D`
  só com o domingo **apaga o total certo** do sábado.
- Hoje **nem a tela nem o BI da Montagem** fazem domingo=sábado (a norma de 08/12 só pegou fHoraCheia/Fluxo/
  Volume). Aplicar no painel **diverge** do que a tela e o BI mostram hoje.

Por isso o DIA sai do piloto. Quando entrar, o certo é: só **mapear `Data`=domingo → sábado** (sem mexer no
relógio), o corte do fluxo **sempre inclui o sábado anterior**, e decidir se os turnos de domingo **juntam**
no sábado (como o Painel Célula) ou ficam separados. É a mesma pendência aberta do Painel Célula (diário).

## 5. Fluxo `GMS_Resultados_Painel_Sync`
1. **Recurrence** a cada 3 min (medir na §7; afrouxar se bater limite).
2. **Get items** `Producao_Montagem` e `Paradas_Montagem`, corte D−2..D, paginado.
3. **Compute** (Office Script devolvendo JSON é o mais seguro para §3): agrupa por `CELULA|DataProd|Turno`,
   aplica §3, monta 1 linha por célula×dia×turno.
4. **Compose trava:** `div(1, if(ok,1,0))` → erro não grava.
5. **Apply to each** → MERGE/POST em `Resultados_Painel` por `Title`.
6. **E-mail** de falha só p/ William.

## 6. Lado-app (executor, depois do "sim")
- Onde a tela faz `Sum(Filter(...))`/`Sum(colEstMon,...)` para **turno fechado**, trocar por
  `LookUp(Resultados_Painel, Title = "MON|"&Upper(Trim(cel))&"|"&Text(data,"yyyy-mm-dd")&"|"&t)`.
- Eficiência e total continuam derivados dos somatórios (vazio = "SEM META").
- Período com o turno corrente e **modo DIA**: mantêm o cálculo vivo de hoje. Andon ao vivo não muda.
- Gravar `scr_PainelMontagem_1.txt` (versão nova), `gms_qa_yaml.py`, linhas de diário.

## 7. Medição (o motivo do piloto)
Anotar no diário: latência `LookUp` vs. cálculo antigo; nº de requisições por refresh (não estourar o limite
da licença); frescor (`CalculadoEm` vs. relógio). Só com isso ok a Célula entra, mesmo padrão.
