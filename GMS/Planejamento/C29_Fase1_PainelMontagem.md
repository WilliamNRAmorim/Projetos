# C29 Fase 1 — Piloto: agregado fechado do Painel Montagem

Primeiro domínio concreto da C29 (padrão em `C29_Padrao_Resultados.md`). Escolhido como piloto por ser
só-leitura, com fontes limpas (`Producao_Montagem`, `Paradas_Montagem`) e chave clara (célula+dia+turno).
Serve para **medir latência e requisição** antes de escalar para a Célula.

**Status:** desenho, aguardando revisor + "sim" do William. Nada criado no Automate/SharePoint ainda.

---

## 1. O que migra e o que fica (do inventário do explorador)

**MIGRA (período FECHADO — turno/dia encerrado):** por célula × dia × turno —
`Fechadas`, `Pecas`, `SomaMeta`, `SomaReal`, `Eficiencia`, `Acima`, `AcimaMin`, `ParadaRealMin`, `ExcedidoMin (TE)`.
Mais o rollup do **dia** (soma dos 3 turnos do dia produtivo).

**FICA VIVO NO APP (depende do agora — não migra):** estado VIVO da célula, cronômetro da OT, `RealMin`
com `agora`, `Prog`, e os Andons "sem OT há X min", "+X min da meta", "aberta desde", "OT de ontem";
contadores de OT aberta. **Quando o período selecionado inclui o turno corrente, a tela calcula ao vivo;
quando é turno/dia já fechado, ela lê a lista.**

## 2. Lista `Resultados_Painel` (colunas do piloto)

| Coluna (nome de exibição) | Tipo | Conteúdo |
|---|---|---|
| `Title` (Chave) | Texto, indexado | `MON\|<Celula>\|<yyyy-mm-dd>\|<T>` com T ∈ {1,2,3,D} (D = dia) |
| `Celula` | Texto | nome da célula |
| `DataProd` | Data | dia produtivo (já com domingo=sábado aplicado — ver §4) |
| `Turno` | Número | 1/2/3; 0 para a linha do dia |
| `Fechadas` | Número | nº de OTs fechadas no período |
| `Pecas` | Número | Σ QtdProduzida |
| `SomaMeta` | Número | Σ MetaMin |
| `SomaReal` | Número | Σ DuracaoRealMin |
| `Eficiencia` | Número | Round(SomaMeta/SomaReal*100) (0 se SomaReal=0) |
| `Acima` | Número | nº de OTs com DuracaoRealMin > MetaMin (e MetaMin>0) |
| `AcimaMin` | Número | Σ (DuracaoRealMin − MetaMin) nessas OTs |
| `ParadaRealMin` | Número | Σ TempoParadoMin das paradas reais (§3) |
| `ExcedidoMin` | Número | Σ TempoParadoMin das paradas TE (§3) |
| `CalculadoEm` | DataHora | quando o fluxo gravou (painel mostra "atualizado às") |

## 3. Regra de negócio que o fluxo reproduz (↙ revisor confere)

Cópia fiel das `fx_` do app (`Telas/Formulas.txt`):

- **Parada real** = `fx_ParadaRealMontagem(motivo)`: motivo não vazio **E** motivo ≠ `"TE - Tempo Excedido"`
  **E** os 2 primeiros caracteres (maiúsculo) ≠ `"RF"`.
- **Tempo excedido (TE)** = motivo = `"TE - Tempo Excedido"` (`fx_MotivoTempoExcedido`).
  → Parada real e TE **nunca se somam** (regra do Mestre / CLAUDE.md).
- **Acima da meta** por OT: `DuracaoRealMin > MetaMin` com `MetaMin > 0`. Meta `fx_MetaMontagemMin` já vem
  gravada em `MetaMin` por OT — o fluxo **não recalcula** meta, só usa a coluna.
- **Eficiência** = `Round(SomaMeta / SomaReal * 100, 0)`, 0 quando `SomaReal = 0`.
- **Turno:** usa a coluna `Turno` já gravada na OT (não recomputa `fx_Turno`). Confere com `fx_TurnoNum`
  (1/2/3 pelo 1º caractere).

## 4. Dia produtivo e domingo=sábado (↙ revisor confere)

- Dia produtivo = fronteira 05:20 (`fx_DataRefEm`: antes das 05:20 pertence ao dia anterior). As OTs já
  trazem `Data` = dia real; o rollup `D` soma os turnos **do dia produtivo**.
- **Domingo=sábado** (NORMA 08/12): o que fechou no domingo, até 05:20 de segunda, entra no **sábado**.
  No rollup `D`, as linhas de domingo (e a fatia 00:00–05:20 de segunda que já é "dia produtivo domingo")
  somam na `DataProd` do sábado anterior. **Tem que bater com a `dTurno`/dia produtivo do BI.**

## 5. Fluxo `GMS_Resultados_Painel_Sync` (gabarito da Fase 0)

1. **Recurrence** a cada 3 min (medir na §7 se aguenta; afrouxar se bater limite).
2. **Get items** `Producao_Montagem` (OTs fechadas, corte D−2..D) e `Paradas_Montagem` (mesmo corte).
3. **Compute** (Select/Compose; se ficar pesado, Office Script devolvendo JSON): agrupa por
   `Celula|DataProd|Turno`, aplica §3 e §4, monta as linhas (3 turnos + dia) por célula.
4. **Compose trava:** `div(1, if(ok,1,0))` → erro não grava.
5. **Apply to each** → MERGE/POST em `Resultados_Painel` por `Title`.
6. **E-mail** de falha só p/ William.

## 6. Lado-app (executor, depois do revisor)
- Onde a tela hoje faz `Sum(Filter(colProdMon...))`/`Sum(colEstMon, ...)` para período **fechado**,
  trocar por `LookUp(Resultados_Painel, Title = "MON|"&cel&"|"&data&"|"&t).<coluna>`.
- Período que inclui o turno corrente: **mantém o cálculo vivo** de hoje. Não mexer no andon ao vivo.
- Gravar `scr_PainelMontagem_1.txt` (versão nova), `gms_qa_yaml.py`, linhas de diário.

## 7. Medição (o motivo do piloto)
Com o fluxo ligado e a tela repontada, medir e anotar no diário:
- latência da leitura `LookUp` vs. o cálculo antigo (abertura da tela);
- nº de requisições por refresh (confirmar que não estoura o limite diário da licença);
- frescor: diferença entre `CalculadoEm` e o relógio.
Só com isso aprovado a Célula entra (mesmo padrão, fontes de eventos/inspeção).
