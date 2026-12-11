# Regra de velocidade do Hora-Hora e conferência com o GMS · 03/09 a 05/11/2026

Feito em 06/11/2026. Só análise e proposta, nada gravado no SharePoint, no BI ou no Git. Os CSVs ficam só neste computador.

**Fontes.** Hora-Hora exportado em 06/11 (`Dados_Brutos/Hora-Hora_2026-11-06.csv`). Usei a janela de 03/09 a 05/11, sem a TH04 e sem 06/11: são 7.791 janelas depois de tirar 2 duplicadas, e 7.531 delas têm Meta e Minutos. Por cima do CSV apliquei o lote 1 já gravado (`HoraHora_lote1_..._proposta.csv`, 419 linhas que saíram de Rascunho), para comparar com o estado da lista ao vivo.

- **Ficha:** `ficha_producao_2026-11-06.csv`, etapa Trançagem, 681 OPs com fim nessa janela. O dia de produção é o fim menos 05:20, e o teto é 2.000 m.
- **Excel de Eficiência:** de setembro a novembro, por máquina, dia e turno.
- **Velocidade:** `GMS/Engenharia/DM_DATABASE/DM_ENGRENAGENS.xlsx` e `DM_TRANÇAGEM.xlsx` (cópias locais de 07/10), com a mesma regra do app (`fx_VelocidadeTeorica`, `colMangMaqHHT`: metade nas duas passadas, reserva para a Spiral).
- **DESVIO:** não está no computador. Do diário só sei do caso da TH06 DD200401 a 116 m/h até 31/12.

**Unidade.** O déficit é medido em minutos equivalentes por janela de 60 min: `déficit = (Meta − Real) ÷ Meta × 60`. Numa janela curta, o limite vale proporcional aos `Minutos` da janela.

---

## 1. Delineamento de velocidade (meta por minuto)

CSV: `Regra_velocidade_delineamento_celula_mangueira.csv` (75 pares célula+mangueira: moda, mediana, p10/p90, velocidade do DM no app, construção e % das janelas na moda).

**Fora das duas passadas, a meta da janela segue a velocidade oficial à risca.** Em TH02, TH03, TH05, TH06, TH07, TM01 e TM04, 100% das janelas ficam na moda da célula+mangueira. Onde existe linha no DM local, 100% batem com `Round(velocidade × Minutos ÷ 60)`. Alguns números:

| Célula | Mangueira (construção) | Meta m/h na lista | DM no app |
|---|---|---|---|
| TH06 | GH781-4 (DD200401) | 116 | 116,0 (o desvio também é 116) |
| TH06 | GH781-6 (DD200601) | 141 | 141,4 |
| TH07 | GH781-8 / -10 / -12 | 150 / 197 / 228 | 150 / 197 / 228 |
| TH03 | GH781-10 / -12 | 96 / 123 | 95,7 / 123,1 |
| TH02 | GH681-8, EC118-8L | 54 | 54,3 |
| TM01 | GH781-6-2 / GH781-8 | 58 / 83 | 57,9 / 82,5 |
| TM04 | 2583-12, FC598-12 | 108 | 108,0 |
| Spiral | GH493-8 / -12 / -16 | 240 / 354 / 456 | velocidade de reserva do app |

Dezesseis pares não têm velocidade no DM local, mas têm uma meta constante: TM04 HC139-7 a 73, TH02 EC115-12L e GH681-12 a 77, TM01 GH781-6 a 63, TH05 HC139-7(S/G) a 77. A meta deve vir do DM do SharePoint, mais novo que a cópia de 07/10. Não dá para conferir daqui.

### Linhas com "velocidade errada" (vão para o lote 6)

| Tipo | Linhas | O que é |
|---|---|---|
| Duas passadas (MEL-241, adiada: **só sinalizar**) | 346 (TH01 190, TO04 156) | **TH01** GH781-6/EC215-6L: meta a 126 m/h até 20/10 e a 63 desde 21/10. O Real começou a sair pela metade em 16/10 e de forma mista: entre 16 e 20/10 tem janela com 126 e janela com 63 no mesmo turno. **TO04** GH781-16: meta a 90 de 08 a 10/09, a 45 de 11/09 a 20/10 e a 22,5 desde 21/10 |
| Meta com um zero a mais | 18 (TO04, 2º turno de 11 e 12/09) | Meta 450 e 473 contra 45 m/h (e 150 na janela de 20 min). É o mesmo erro das 47 linhas de setembro (MEL-243). Proposta: dividir por 10 |
| Spiral fora da moda | 4 (04 e 11/09) | 531, 373, 360 e 480 m/h contra 354, 354, 240 e 456 |
| Mangueira da Spiral apontada em trançadeira | 24 (TH01, TH02, TH03) | GH493-16 a 456 m/h |

---

## 2. Regra do motivo e limiar

### Histograma do déficit por motivo (sem as duas passadas; CSV `Regra_velocidade_histograma_deficit_por_motivo.csv`)

| Déficit (min/60) | Divergência | Parada com motivo | Motivo Não Declarado | Refeição/Almoço | Motivo vazio |
|---|---|---|---|---|---|
| acima da meta | 14 | 14 | 0 | 0 | 50 |
| igual à meta | 5 | 28 | 5 | 1 | 1.332 |
| 0-1 | 10 | 3 | 1 | 0 | 0 |
| 1-2 | 16 | 4 | 3 | 0 | 0 |
| 2-3 | 7 | 4 | 3 | 0 | 0 |
| 3-4 | **71** | 2 | 1 | 0 | 0 |
| 4-5 | 3 | 10 | 2 | 0 | 0 |
| 5-6 | **33** | 5 | 2 | 0 | 0 |
| 6-7 | **34** | 6 | 5 | 0 | 0 |
| 7-8 | 19 | 15 | 3 | 0 | 0 |
| 8-10 | 21 | 61 | 25 | 0 | 0 |
| 10-15 | 76 | 111 | 63 | 0 | 0 |
| 15-20 | 25 | 166 | 57 | 2 | 0 |
| 20-30 | 17 | 367 | 66 | 8 | 1 |
| 30-45 | 24 | 396 | 31 | 35 | 4 |
| 45-60 | 2 | 116 | 4 | 133 | 0 |
| 60 (Real 0) | 2 | 2.041 | 215 | 196 | 14 |

**Como os operadores usam a Divergência.** Ela marca um Real abaixo da meta e repetido hora após hora: a máquina roda mais devagar que a velocidade oficial. Em 98% dessas linhas o Tempo Parado lançado é o déficit proporcional. Os casos se dividem em dois grupos:

- **Pequeno e constante (até ~7 min/h).** Quase tudo é TH06 GH781-4: meta 116, Real típico de 103 a 110 m/h (mediana 106), 167 linhas. Entram também TH05 (1-3 min) e TH01 GH681-4 (92 contra 91, arredondamento).
- **Grande e constante (mais de 8 min/h).** Aqui a velocidade real fica muito abaixo do DM:

| Célula e mangueira | Meta | Real |
|---|---|---|
| TM04 HC139-7 | 73 | 60 (10,7 min/h) |
| TH03 GH781-12 | 123 | 84 (19 min/h) |
| TH03 GH781-10 | 96 | 63 |
| TH07 GH781-10 | 197 | 150 (o próprio DM avisa que a TH07 foi baixada para 65 RPM) |
| TO04 GH781-16 | meta ×10 | — |

### Acerto de cada limiar contra o que os operadores classificaram

A base são 1.624 janelas abaixo da meta, com Real > 0 e marcadas pelo operador como Divergência (358) ou como outro motivo de parada (1.266). Ficam de fora as duas passadas, Refeição e Motivo Não Declarado. "Constância" quer dizer pelo menos 2 outras janelas do mesmo turno e célula com déficit parecido (±1,5 min/h). CSV: `Regra_velocidade_limiares_acerto.csv`.

Na tabela abaixo saem as 143 Divergências grandes de meta errada (mediana acima de 8 min/h). A coluna "Paradas preservadas" mostra quantas paradas o limiar não confunde com divergência.

| Limiar (min/60) | % da meta | Constância | Acerto | Divergências achadas | Precisão | Paradas preservadas |
|---|---|---|---|---|---|---|
| 3 | 5,0 | sim | 86,7% | 10% | 85% | 99,7% |
| 4 | 6,7 | sim | 90,9% | 39% | 96% | 99,7% |
| 5 | 8,3 | sim | 90,7% | 40% | 91% | 99,4% |
| 6 | 10,0 | sim | 92,2% | 50% | 93% | 99,4% |
| **7** | **11,7** | **sim** | **94,3%** | **65%** | **93%** | **99,2%** |
| 8 | 13,3 | sim | 94,9% | 71% | 92% | 98,9% |

Com todas as Divergências na base, nenhum limiar passa de 54% de Divergências achadas, porque ~40% delas são déficits grandes.

**Limiar recomendado: 7 min por janela de 60 min (11,7% da meta), com Real > 0 e constância no turno.** Numa janela curta o limite é `7 × Minutos ÷ 60`.

- **Por que não os 4 min sugeridos:** perdem metade da TH06. A TH06 roda entre 103 e 110 contra 116, o que dá 3 a 7 min/h, e 4 min só pega o Real de 110 a 116.
- **Por que não mais de 7:** a partir de 8 a precisão cai e as paradas reais começam a ser confundidas com divergência.
- **Incerteza:** o limiar é ditado pela TH06 GH781-4 (78% das divergências pequenas). Em célula com outra dispersão, o número tem pouca base.

### Separação proposta (a), (b) e (c)

- **(a) Divergência do Tempo Padrão:** Real > 0, déficit maior que 0 e até 7 min/60, constante no turno.
- **(b) Parada de verdade:** acima de 7 min/60 ou Real = 0, com o motivo que o operador deu. A Divergência grande que o operador lançou fica como ele lançou (ver item 3).
- **(c) Abaixo da meta sem motivo:** Motivo Não Declarado, com o Tempo Parado proporcional (regra ND/NT/CAP). Refeição e Almoço nunca viram ND.

### "Média" da divergência por célula (CSV `Regra_velocidade_media_divergencia_por_celula.csv`)

São as linhas em que o operador lançou Divergência, com Real > 0. A mediana é o número mais confiável.

| Célula | Linhas | Mediana min/60 | Média | p25-p75 | Mediana das que ficam até 7 min |
|---|---|---|---|---|---|
| TH06 | 168 | **5,2** | 7,9 | 3,6-6,7 | 3,8 (134 linhas) |
| TH05 | 28 | 2,7 | 5,7 | 1,8-9,4 | 1,8 |
| TH01 | 17 | 0,7 | 5,3 | 0,7-3,8 | 0,7 (arredondamento) |
| TH02 | 17 | 7,0 | 7,8 | 7,0-7,0 | 3,3 |
| TH07 | 28 | 13,5 | 14,0 | 5,2-14,3 | 2,9 |
| TM04 | 53 | 10,7 | 12,3 | 10,7 | — |
| TH03 | 38 | 19,0 | 20,4 | 19-20,6 | — |
| TM01 | 10 | 19,8 | 20,4 | 9,5-31,5 | — |
| TO04 | 12 | 48 | 49 | — | — (meta ×10) |

Para o William: na TH06, a "média" da divergência é de ~5 min por hora, ou seja, a máquina entrega ~106 m/h contra 116. Na TH02 são 7 min (68 contra 77). TM04, TH03 e TM01 não têm uma divergência pequena: o Real fica 18 a 33% abaixo da meta, todo dia.

---

## 3. Uso do motivo Divergência de setembro a novembro (informativo)

O motivo foi readicionado ao app para a Trançagem e a MEL-256 deixa de valer. Aqui só fica a medição. CSV: `Regra_velocidade_divergencia_uso_set_nov.csv`.

- **Volume:** 395 linhas de Trançagem com Divergência no Motivo e 32 no Motivo 2. Por mês: 106 em setembro, 228 em outubro, 58 em novembro.
- **Onde:** TH06 170 (167 GH781-4), TM04 53 (HC139-7 e HC139-7_S-GX somam 44), TH03 38, TH05 35, TH07 28, TH02 28, TH01 18, TO04 12 e TM01 10. Spiral: 0.
- **De 29/10 em diante:** 99 linhas (TH06 71, TH03 13, TM04 11, TH02 4). A dúvida é de onde vieram, e a resposta é que o operador continuou lançando o motivo (não dependi do `Formulas.txt`).

**De onde vem o déficit dessas linhas** (371 linhas com Real > 0, 9.972 m abaixo da meta):

| Explicação | Metros | % | Detalhe |
|---|---|---|---|
| Meta fora da velocidade oficial | 3.946 | 40% | TO04 11 e 12/09, meta ×10 (450 contra 45). Corrigida a meta, o Real (90) passa da meta |
| Meta igual ao DM e ao desvio, mas máquina abaixo dela | 2.158 | 22% | TH06 GH781-4. O desvio conhecido (116) é igual ao DM e à meta gravada, então **usar o desvio não muda nada**. Para zerar o déficit, a velocidade teria que ser ~106 m/h |
| Meta igual ao DM, Real muito abaixo | ~3.000 | — | TH03 (1.280 m), TH07 (1.150 m), TM04 2583-12/FC598-12. Nenhum desvio conhecido cobre esses pares |
| Sem velocidade no DM local | 858 | — | TM04 HC139-7 (73 m/h), TH05 HC139-7(S/G) (77 contra 65 da HC139-7), TM01 GH781-6, TH02 EC115-12L. Não dá para afirmar se a meta segue o DM do SharePoint |

---

## 4. Hora-Hora x GMS (ficha) x Excel

CSVs: `Regra_velocidade_HHxficha_celula_dia_turno.csv` (todas as combinações célula × dia × turno), `Regra_velocidade_HHxficha_divergencias.csv` (lista por tipo), `Regra_velocidade_HHxficha_totais_celula.csv` e `Regra_velocidade_HHxficha_mangueira_OP_em_processo.csv`.

### Metros no período

O Real do Hora-Hora tem dois números: o gravado na lista, e o mesmo convertido para metros de mangueira (nas duas passadas, antes da troca, o gravado foi dividido por 2).

| Célula | HH gravado | HH em metros de mangueira | Ficha | Excel | HH/ficha | Ficha/Excel |
|---|---|---|---|---|---|---|
| Spiral | 45.970 | 45.970 | 47.082 | 44.006 | 0,98 | 1,07 |
| TH01 | 54.996 | 37.476 | 32.510 | 50.853 | 1,15 | 0,64 |
| TH02 | 18.797 | 18.797 | 16.458 | 18.568 | 1,14 | 0,89 |
| TH03 | 26.768 | 26.768 | 23.780 | 25.830 | 1,13 | 0,92 |
| TH05 | 7.284 | 7.284 | 16.703 | 15.673 | **0,44** | 1,07 |
| TH06 | 65.297 | 65.297 | 62.433 | 62.712 | 1,05 | 1,00 |
| TH07 | 77.968 | 77.968 | 72.135 | 75.288 | 1,08 | 0,96 |
| TM01 | 31.929 | 31.929 | 31.226 | 30.857 | 1,02 | 1,01 |
| TM04 | 15.111 | 15.111 | 16.001 | 16.754 | 0,94 | 0,96 |
| TO04 | 21.819 | 12.429 | 16.540 | 21.758 | 0,75 | 0,76 |

**O Excel não é uma régua independente do Hora-Hora.** Ele bate com o HH gravado (±1%) em 72% dos 860 turnos com produção. Na TH01 e na TO04, até a troca, o Excel somou os metros das duas passadas, como o HH, e fica 1,5 a 2 vezes acima da ficha. Na TH05, onde o HH falta, o Excel acompanha a ficha. Então o Excel só desempata onde o HH falta.

**Duas passadas.** Na TH01 e na TO04 dá para afirmar que o HH gravado não é metro de mangueira até a troca, mas a troca foi mista (16 a 21/10). A conversão é estimativa: a TO04 fica abaixo da ficha (0,75), sinal de que parte do Real já era lançada pela metade antes de 21/10.

**Granularidade.** Por turno, só 10% das combinações batem em ±10% (correlação 0,80), porque a ficha lança a OP inteira no fim da Trançagem e a OP dura em média 15,7 h. Mesmo rateando a OP no tempo de início a fim, a comparação só faz sentido por semana ou período: por semana, 42% batem em ±10%.

### Divergências por tipo

| Tipo | Quantidade | Destaque |
|---|---|---|
| Mangueira diferente (fim da OP na ficha dentro da janela do HH) | **91 janelas** (de 648 casadas) | TH07 26, TH02 12, TO04 12, TH01 11, Spiral 9. Em 49 a construção é a mesma (GH781-8 x EC215-08L; GH781-6 x EC215-06L; GH781-16 x EC215-16L), então a meta não muda e o problema é só o nome. Em 39 a construção é outra e a meta pode estar errada |
| Mangueira diferente da OP em processo (janela coberta pelo intervalo da ficha) | 756 de 5.767 janelas | 540 com a mesma construção. Principais: TH01 GH781-6 x EC215-06L (131), TH02 EC118-08L x EC115-08L (60), TH07 GH781-8 x EC215-08L (50) |
| Metros diferentes > 10% (célula × dia, diferença > 100 m) | 265 de 436 célula-dias | O HH fica mais perto do Excel em 210, a ficha em 55. Pesa pouco, porque o Excel copia o HH |
| Célula sem ficha (HH > 0 e nenhuma OP no turno) | 50 turnos, 11.051 m | TO04 22, TH01 7, TM04 6 |
| Ficha sem Hora-Hora (OP terminou no turno ou rateio ≥ 50 m com Excel > 0) | 56 turnos, 22.576 m na ficha | **TH05 23** (lacunas de setembro e outubro já conhecidas), TH06 8, TM04 6, Spiral 5 |

Esses resultados batem com o precedente `Out_mangueira_HH_x_ficha_divergentes_2026-10-01_a_21.csv`: TH07 GH781-8 x EC215, TH01 GH781-6 x EC215-06L, TM01 GH781-6-2 x EC215-06L.

---

## 5. Propostas de correção (só CSV, em `GMS/Analises/Higienizacao_HoraHora/`)

| Lote | Arquivo | Linhas | Regra | Confiança |
|---|---|---|---|---|
| 4 | `HoraHora_lote4_ND_NT_CAP_2026-09-03_a_11-05_proposta.csv` | **9** (3 ND, 6 NT) | Fechar turno (ND/NT/CAP) sobre o estado atual, já com o lote 1 aplicado | 9 alta. Todas de 26/10 a 04/11, quase todas na janela 22:00-22:20 |
| 5 | `HoraHora_lote5_divergencia_tempo_padrao_proposta.csv` | **39** (todas hoje Motivo Não Declarado) | Real > 0, déficit maior que 0 e até 7 min/60. Motivo vira Divergência, Tempo Parado fica o proporcional (muda em 14) | 9 alta (com constância), 8 média, 22 baixa (16 da TO04 e 6 da TH01: arredondamento da meta pela metade das duas passadas) |
| 6 | `HoraHora_lote6_revisao_mangueira_velocidade.csv` | **483** (473 IDs) | 346 duas passadas (não aplicar), 18 meta ×10, 4 Spiral, 24 GH493 em trançadeira, 91 mangueira diferente da ficha | Revisão humana item a item |

Pela sensibilidade, o limiar mexe pouco no lote 5: com 4 min seriam 28 linhas, com 6 min 33 e com 8 min 43.

**Fora dos lotes:**

- **242 janelas de 03 a 11/09 sem Minutos.** Não há base para o proporcional; daria para usar o rótulo da janela, mas isso depende do William.
- **26 janelas com Real ≥ Meta e Tempo Parado > 0.** A parada aqui soma com tempo excedido, o que a regra de negócio proíbe. Ficam como pendência.
- **42,5% das janelas com Real > 0 têm Real exatamente igual à Meta** (62 a 65% na TO04 e na TM01). Isso indica Real copiado da meta e é o maior limite de qualquer conta de divergência.

## 6. Decisões do William

1. **Limiar:** 7 min por 60 min (11,7%) com constância, ou os 4 min dele. O 4 só pega metade da TH06.
2. **Onde contar a Divergência:** hoje o operador lança o déficit como Tempo Parado, então ela entra na disponibilidade. A alternativa é tratar como perda de velocidade (desempenho) no BI.
3. **Liberar os lotes:** lote 4 (9 linhas) e lote 5 (só as 9 de confiança alta, ou as 39).
4. **TO04, 11 e 12/09:** dividir a meta por 10 (18 linhas) e refazer Meta Acum e Diferença.
5. **Duas passadas (MEL-241):** continua adiada. As 346 linhas e a troca mista de 16 a 21/10 na TH01 e na TO04 só ficam sinalizadas.
6. **Mangueiras sem velocidade no DM local** (TM04 HC139-7 a 73, TH05 HC139-7(S/G) a 77): confirmar no DM do SharePoint de onde vem a meta.
7. **Mangueira diferente da ficha:** decidir item a item, a começar pelas 39 com construção diferente (TH07 e TH02).
