# GMS_Resultados_Painel_Sync (C29 Fase 1, Montagem, MEL-286)

**Estado em 10/12/2026: roteiro e script prontos; lista, Office Script e fluxo AINDA NÃO criados.**
Regra de negócio e colunas: `C29_Fase1_PainelMontagem.md`. Script: `GMS_ResultadosPainel.ts` v1.1.0.

## O que muda em relação ao desenho de 10/12
| Ponto | Desenho | Agora | Motivo |
|---|---|---|---|
| Gravação | todas as linhas a cada ciclo | só as novas ou alteradas | 12 células × 3 dias × 3 turnos a cada 3 min = até ~52 mil gravações/dia; estoura o limite da licença |
| Cadência | 3 min | 10 min | a tela só lê turno fechado; ~1.400 ações/dia em vez de ~4.800 |
| Janela | D−2..D | D−7..D | OT iniciada na sexta e finalizada na segunda tem `Data` = sexta; com D−2 a linha ficaria errada para sempre, e a tela usa a lista quando a linha existe |
| OT reaberta ou movida | linha antiga ficava com o valor velho | volta zerada | sem isso o painel mostraria peça que não existe |

## Passos
1. **Recurrence**: 10 min, fuso `E. South America Standard Time`, concorrência 1.
2. **Compose** `desde`: `formatDateTime(addDays(convertFromUtc(utcNow(),'E. South America Standard Time'),-7),'yyyy-MM-dd')`.
3. **Get items** `Producao_Montagem`, `Paradas_Montagem` (filtro `Data ge desde`) e `Resultados_Painel` (`DataProd ge desde`); Top 5000.
   Conferir o nome interno e o tipo das colunas antes (lição 9.1).
4. **Run script** `GMS_ResultadosPainel_v110`: as 3 leituras em `string(...)`, as 12 células de `fx_CelulasMontagem` e `desde`.
5. **Compose (trava)**: `div(1,if(equals(json(body('Run_script')?['result'])?['ok'],true),1,0))`.
6. **Apply to each** em `linhas` (sequencial), HTTP SharePoint: `id` 0 = POST; senão MERGE com IF-MATCH `*`. Nunca DELETE.
7. **E-mail** só para o William quando o laço falhar, expirar ou for pulado, com o `erro` do script.

Nasce **desligado**. Antes de ligar: rodar uma vez à mão e conferir a lista com o painel vivo no mesmo turno fechado.
Enquanto o fluxo estiver parado, as linhas já gravadas envelhecem e a tela continua lendo: se desligar, esvaziar a lista
ou voltar a tela para o cálculo vivo.
