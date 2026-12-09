# Plano de mangueira x SAP: estado em 09/12/2026

Passos 1 a 3 do modelo vivo **aplicados e conferidos** em 23/11/2026 (ver histórico abaixo).

## Passo 4 (09/12/2026): em processo da cobertura em diante — APLICADO no modelo vivo em 09/12/2026 (refresh 9:05); falta só o William reabrir o .pbip no Desktop e publicar
Decisão do William: SAP + em processo (Cobertura, Bandagem, Vulcanização, Debandagem, Extr./Teste, da `fInventarioOP`) conta para o % do plano, Atraso, Para fechar, Diferença e Mais atrasadas. Só mangueira com linha no plano do mês, só mês aberto.

Feito em disco (não commitado):
- `GMS/PowerBI/modelo/plano_mangueira.tmdl.md`, seção 6: medidas `HP Em Processo`, `HP Produzido + Processo`, `HP % SAP`, `HP % em Processo` e versões novas de `HP % do Plano`, `HP Atraso`, `HP Para Fechar por dia`, `HP Diferença`, com verificação DAX.
- Relatório: 3 visuais Deneb da `pg_plano_mangueira` com dois tons (escuro = SAP, claro = em processo) e rótulo 0% sem produção; cartão Produzido do `HP · SVG Cartões` com a linha "+X m em processo"; coluna "Em processo" no `tbl_mangueira` do detalhe.

Falta, nesta ordem:
1. Colar o passo 4 (seção 6 do `plano_mangueira.tmdl.md`) no TMDL view (depende do `inventario_processo.tmdl.md` já aplicado).
2. Atualizar o modelo (refresh).
3. Rodar a verificação da seção 6 (em processo total = IP Metros + sem BOM nas 5 etapas; `INFO.MEASURES` com `State <> 1` = 0) e conferir por amostra a dupla contagem (OP já no SAP com ficha aberta, Extr./Teste).
4. Reabrir o `GMS_Painel.pbip` (os visuais já usam as medidas novas e dão erro até o passo 4 existir), conferir a página e a de detalhe.
5. Publicar (William).

## Histórico (23/11/2026)
Modelo vivo aplicado e conferido (TMDL view 10:04–10:14, refresh 10:09).

- Lista `GMS_PlanoMangueira` com novembro: 45 itens, 162.016 m (gravado em 23/11 com o sim do William).
- Conferência no DAX query view (corte 20/11): plano 162.016; produzido no plano 96.576,8 = SAP Mangueira 96.576,8 (0 fora do plano); 59,6% do plano; ritmo 62,2% (planejado acumulado da GMS_PlanoDiario, 100.118 de 161.040, igual à Produção x meta; decisão do William); atraso 4.148 m; para fechar 9.348 m/dia (plano 7.364/dia); 0 medidas em erro.
- Correção feita ao aplicar: a Mangueira não tem mais linha na GMS_MetaMensal (usa a GMS_PlanoDiario). Dias úteis, dias restantes e ritmo passaram a contar os dias com planejado > 0, como a Máscara SAP.
- Revisão: feita pelo chefe a pedido do William (o agente revisor não carregou na sessão).
- Todo mês: o planejamento cola o bloco de mangueiras da planilha na lista (1 linha por mangueira e mês) e o refresh leva para a página.
