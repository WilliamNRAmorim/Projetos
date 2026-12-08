# Domingo conta como sábado: plano por fonte (para aprovar)

Norma do William (08/12/2026, `GMS_Diario.md`): o que for produzido no domingo, até antes das 05:20 da segunda, conta como sábado. Hoje só vale nas medidas `Fluxo ·` e `Volume ·` do relatório. Aprovado pelo William em 08/12/2026. Arquivos: relatório no `reportExtensions.json`; modelo em `GMS/PowerBI/modelo/domingo_sabado.tmdl.md`; app em `GMS/Telas/_patch_PainelCelula_v0.16.0_domingo.md`.

Princípio: **a norma é de leitura, não de gravação.** O app continua gravando o dia real (domingo); quem soma (BI e Painel de Célula) dobra o domingo no sábado. Motivo no item 3.

## 1. BI, relatório (`reportExtensions.json`) — sem Libero
| Medida | Hoje | Muda para |
|---|---|---|
| `VG Cabine (m)` e `VG Cabine Status` | `@Dia` = data da inspeção − 05:20; domingo fica domingo | `@Dia` domingo vira sábado (mesmo `IF ( WEEKDAY ( d, 2 ) = 7, d - 1, d )`), VARs copiados nas duas (medida não chama medida) |
| `HH Dia Produtivo` | "de dd/mm 05:00 até dd/mm 05:00" | sábado: "de sáb 05:00 até seg 05:20 (domingo conta no sábado)" |

As outras `HH*`, `PA*`, `VG*` e `OEE2` leem `fHoraCheia[Data BI]` e passam a obedecer sozinhas com o item 2, sem mudar a medida.

## 2. BI, modelo (`fHoraCheia`) — só com o "Libero"
- Base: exportar antes o script vivo da `fHoraCheia` no TMDL view (o vivo tem `Meta Cheia` e `Parado OEE` do OEE2 e a Preventiva de 18/11; o `fHoraCheia.tmdl.md` não tem tudo).
- `Data BI` passa a ser: se a `Data` da janela (dia do app, 05:20) é domingo → sábado; senão o dia de hoje (05:00 a 05:00) e, se cair em domingo, sábado. Efeito: some o domingo; a janela 05:00–05:20 da noite de domingo (manhã de segunda) também vai para o sábado, como a norma pede (hoje iria para a segunda).
- A regra da refeição (45 min por turno sem Almoço lançado) continua pelo dia real, para o domingo não perder o próprio desconto ao juntar com o sábado.
- Meta de 21h35 (`1295/1440`): não há mais meta em domingo; a do sábado soma a meta das janelas de domingo. Nenhuma medida muda.
- Conferência depois do refresh: 0 linhas com `Data BI` em domingo; Real, Meta e Minutos totais iguais aos de antes; num fim de semana com produção, sábado depois = sábado + domingo antes.
- `OEE2 Planejada` passa a agrupar pelo dia real (coluna oculta nova `Data Produção`), para sábado e domingo terem cada um a sua pausa; `OEE2 TCU` conta o domingo quando o período termina no sábado.

## 3. App — fórmulas inteiras para colar (o William cola e publica)
- **`fx_DataRefEm` não muda.** Se o domingo gravasse como sábado, a grade do Hora-Hora de domingo bateria na de sábado (chave Data + Turno + Hora), e `fx_JanelaInicioEm`, a trava de 2 h e o `fx_DataRefHH` abririam janela no dia errado. O histórico de domingo já está gravado como domingo e o BI dobra na leitura.
- Sem função nova no `Formulas.txt` (ele está com mudança aberta da sessão do Kanban de Mandril): a regra domingo → sábado vai como expressão local na própria tela.
- `scr_PainelCelula_1` (modo DIA e histórico): o sábado lê `data_ref` de sábado e domingo (Eventos, Hora-Hora e inspeção até 05:20 de segunda); as setas ‹ › pulam o domingo; no VIVO de domingo, o acumulado do dia e o título mostram o sábado. Os modos de turno 1/2/3 e o turno ao vivo continuam no dia real (a TV mostra o turno que está rodando).
- Telas de ficha e de Hora-Hora: sem mudança.

## 4. Fora do escopo (recomendado)
- Máscara SAP (`fProducaoSAP`): usa a data de lançamento do SAP, e o SAP é a verdade.
- Montagem (`Producao_Montagem`): outros turnos, sem domingo.

## Ordem
1 (relatório) → 2 (modelo, com Libero) → 3 (app). Cada um passa pelo `revisor` antes de ir para o William. Commit por assunto e push na main.

## Pontos do revisor que ficam como a norma manda (recomendado aceitar)
- Domingo dia 1 do mês (ex.: 01/11) conta no último sábado do mês anterior.
- Com filtro de turno, o sábado junta o turno do sábado e o do domingo.
- Com só o domingo selecionado no calendário, as medidas ficam em branco.
