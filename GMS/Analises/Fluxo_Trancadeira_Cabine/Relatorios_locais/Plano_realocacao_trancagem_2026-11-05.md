# Realocação de pessoas na Trançagem: diagnóstico por máquina e turno (versão 2, 06/11/2026)

Arquivo local, fora do Git (tem nomes). Só análise: nada foi gravado no SharePoint, no BI ou no repositório.
Quem decide é a supervisão; aqui estão o diagnóstico, os candidatos de movimento e o que precisa ser conferido no chão de fábrica.
Esta versão substitui a de 05/11, que usava o Hora-Hora (26) e terminava em 20/10.

## O que mudou em relação à versão 1

| Item | Versão 1 (até 20/10) | Versão 2 (até 05/11) |
|---|---|---|
| Dias produtivos | 62 | 72 |
| Trançagem, Excel | 7.621 m/dia | 7.559 m/dia |
| Perda abaixo do plano | 177.029 m (2.855 m/dia) | 228.023 m (3.167 m/dia) |
| Falta de operador (fatia da perda) | 5,0% | 4,9%; 5,3% sem a preventiva da TH7 |
| Falta de operador lançada | 280 h | 355 h |
| Falta de operador, linha inteira | 142 a 331 m/dia | 155 a 369 m/dia |
| Parada de máquina (fatia da perda) | 13,9% | 18,9% |
| Efeito do 3º turno (Almir) | +1.344 m/dia em 24 dias | o 3º turno manteve 1.441 m/dia de 21/10 a 05/11; a linha toda caiu (preventiva da TH7, Marcelo ausente) |
| Fato novo | | Marcelo sem nenhuma ficha desde 24/10, e o 2º turno da TH1-3 caiu de 974 para 285 m/dia |

- **A conclusão central não muda:** pela causa lançada, o limite é material e máquina, não gente.
- **A preventiva da TH7 explica a alta da parada de máquina.** Foram 7 dias produtivos, de 26/10 a 04/11, nos 3 turnos, com o Excel ainda planejando 16.767 m.
- **Vale reforçar o M1 (2º turno).** O buraco do 2º turno aumentou sem o Marcelo.

## 0. Janela, fontes e regras usadas

- **Janela: 01/08 a 05/11/2026.** Usei o Hora-Hora (28): 30 mil linhas, de 02/02 a 06/11; o dia 06/11, parcial, ficou fora.
- **Dias produtivos:** 72 de 97 (trançagem da linha ≥ 3.000 m no Excel). Os cortes 2.000, 3.000 e 4.000 dão os mesmos 72 dias. Toda média "por dia" é sobre esses 72 dias.
- **Dias sem produção, confirmados no Excel e no Hora-Hora:** 24–25/10, 31/10, 01/11 e 02/11 (fim de semana e Finados) têm zero nos dois.
- **05/11 ficou fora** porque a aba do Excel está vazia: o arquivo Nov foi salvo às 10:01 do dia 05/11. O Hora-Hora tem 8.332 m nesse dia.
- **Novembro na janela = 2 dias (03 e 04/11): amostra pequena.**
- **Metros por máquina e turno: Excel de Eficiência**, com o nome da aba como dia. A aba 26/10 está datada 25/10.
- **Conferência por dois caminhos:**
  - A soma das máquinas é igual ao total da linha (544.236 m).
  - Ago e set iguais à versão 1 e ao pickle anterior.
  - Os totais por mês, por semana e da janela fecham entre si no CSV.
- **Causas:** só o Hora-Hora (`Motivo` e `Motivo 2`). Nunca o Excel.
  - Removi 2 duplicados (mesma data, turno, célula e hora); ficou o Finalizado ou o de ID maior.
  - Motivos novos no (28): "Puxada do Insulation", "Registro de Pick" e "Bobinagem de Arame Espiral" entraram como rotina do operador; "TESTE ENGENHARIA" entrou como qualidade.
- **Pessoas:** ficha_producao (47), etapa Trançagem.
  - Turno pelo fim da etapa (0–516 / 517–1019 / 1020–1439 min depois das 05:20).
  - Teto de 2.000 m e quantidade ≤ 0 ignorada: nenhuma ficha cai nisso.
  - Nenhuma ficha de trançagem tem "A / B".
  - O export é de 05/11 12:48, então a ficha de 05/11 está incompleta (e esse dia já está fora).
- **Ficaram fora:** a TH04 (477 linhas no Hora-Hora no ano, 9 na janela; não existe no Excel) e 10 linhas do Hora-Hora sem célula.
- **"Hs" do Excel não é hora produtiva:** é a duração fixa do turno (7,38 / 7,33 / 6,55 h), e o planejado = P/D × Hs × 0,7. As horas rodando vêm do Hora-Hora (minutos da janela menos o tempo parado).

## 1. O Hora-Hora bate com o Excel?

| Turno | Ago | Set | Out | Nov (03–04) |
|---|---|---|---|---|
| 1º: Excel / HH | 83.114 / 79.399 (0,95) | 85.111 / 80.629 (0,95) | 74.701 / 69.793 (0,93) | 6.077 / 5.512 (0,91) |
| 2º: Excel / HH | 82.127 / 81.184 (0,99) | 77.451 / 75.418 (0,97) | 83.728 / 83.100 (0,99) | 4.016 / 3.711 (0,92) |
| 3º: Excel / HH | 0 / 0 | 12.414 / 12.878 (1,04) | 33.501 / 31.686 (0,95) | 1.997 / 1.979 (0,99) |

- **No total:** o Hora-Hora tem 96,5% dos metros do Excel (525.287 x 544.236 m).
  - Nos turnos com lançamento, 99,7%.
  - Turnos com Excel > 0 e sem nenhuma linha no Hora-Hora: 21.306 m (3,9%).
- **Novembro, dia a dia:**
  - 03/11: Excel 4.768 x HH 3.919 (82%).
  - 04/11: 7.322 x 7.283 (99,5%).
  - 05/11: Excel vazio x HH 8.332.
- **Correlação semanal por máquina e turno:** ≥ 0,86 na maioria. Exceções: TH5 1º (0,39; o Hora-Hora tem 44% dos metros), TM1 1º (0,69), TM4 1º (0,80) e TO4 1º (0,83). O dia a dia é mais fraco.
- **O Hora-Hora conta como o Excel, não como a ficha.** A suspeita de que a trançadeira do Excel fica ~9% acima da Cobertura vale igual para o Hora-Hora.
- **Rascunho:** 123.930 m (24% dos metros do Hora-Hora) e 19,3% dos minutos de parada.
  - Agosto: 111.685 m (1º turno quase todo).
  - Outubro: 9.604 m, dos quais 7.850 no 3º turno.
  - Novembro: 2.641 m.
  - Desde outubro o 3º turno fica em Rascunho com frequência.
- **Parada sem causa:** 385 h, 8% das horas paradas. Dentro disso, 286 linhas (258 h) têm Real = 0 e parada da janela inteira sem motivo real.
- **O 3º turno já rodou antes:** pelo Hora-Hora (28), de 09/03 a 19/05/2026, em 38 dias (março 44.521 m, abril 20.758, maio 7.861), sobretudo na TH7, TH6, TH1, TM1 e TM4.
  - Não há linha de 3º turno em junho no Hora-Hora.
  - Não consegui confirmar junho no Excel: as planilhas de mar–jul têm outro layout, e o parser não leu.
  - Não usei esse período como segundo antes/depois: o Hora-Hora de jun–jul tem lacunas (julho só ~900 linhas).

## 2. Por máquina e turno (72 dias produtivos)

Legenda das colunas:
- **m/dia** = metros do Excel ÷ 72.
- **Ating.** = real ÷ planejado, só nos turnos planejados.
- **Pessoas** = operadores distintos por dia que apontaram trançagem naquela máquina e turno, no formato mediana / máximo. A mediana semanal também é 1 em todas as linhas.
- **m/pessoa** = metros do Excel nos dias com ficha ÷ pessoa-dia.
- **h rodando** = média de horas rodando por turno no Hora-Hora.

| Máq. | T | Dias plan. | m/dia | Plano/dia | Ating. | Dias c/ ficha | Pessoas | m/pessoa | h rodando | Causa principal (HH) |
|---|---|---|---|---|---|---|---|---|---|---|
| Spiral | 1 | 64 | 354 | 525 | 66% | 38 | 1 / 2 | 615 | 2,0 | falta de material |
| Spiral | 2 | 60 | 546 | 476 | 115% | 47 | 1 / 2 | 688 | 2,4 | falta de material |
| TH1 | 1 | 67 | 544 | 404 | 124% | 37 | 1 / 1 | 604 | 5,1 | parada de máquina |
| TH1 | 2 | 53 | 400 | 304 | 110% | 32 | 1 / 1 | 475 | 5,1 | falta de material |
| TH1 | 3 | 23 | 129 | 78 | 159% | 8 | 1 / 1 | 411 | 3,5 | sem HH |
| TH2 | 1 | 59 | 235 | 314 | 69% | 38 | 1 / 1 | 300 | 5,0 | falta de material |
| TH2 | 2 | 47 | 187 | 237 | 73% | 19 | 1 / 1 | 314 | 5,4 | falta de material |
| TH2 | 3 | 11 | 32 | 44 | 73% | 0 | 0 | sem ficha | 3,4 | sem HH |
| TH3 | 1 | 65 | 313 | 403 | 72% | 53 | 1 / 1 | 338 | 3,5 | falta de material |
| TH3 | 2 | 48 | 253 | 282 | 83% | 33 | 1 / 2 | 368 | 4,2 | sem HH |
| TH5 | 1 | 62 | 167 | 349 | 43% | 17 | 1 / 1 | 169 | 5,9 | sem HH |
| TH5 | 2 | 44 | 123 | 227 | 48% | 16 | 1 / 2 | 204 | 4,4 | sem HH |
| TH6 | 1 | 65 | 479 | 615 | 76% | 42 | 1 / 1 | 647 | 5,0 | parada de máquina |
| TH6 | 2 | 64 | 494 | 600 | 82% | 39 | 1 / 1 | 578 | 4,8 | parada de máquina |
| TH6 | 3 | 26 | 166 | 210 | 79% | 15 | 1 / 1 | 517 | 4,8 | sem HH |
| TH7 | 1 | 69 | 645 | 979 | 64% | 63 | 1 / 2 | 654 | 4,3 | parada (preventiva 26/10–04/11) |
| TH7 | 2 | 65 | 668 | 887 | 72% | 61 | 1 / 2 | 744 | 4,1 | parada (preventiva) |
| TH7 | 3 | 25 | 221 | 320 | 69% | 21 | 1 / 2 | 659 | 2,9 | rotina do operador |
| TM1 | 1 | 70 | 313 | 359 | 85% | 39 | 1 / 1 | 316 | 5,1 | parada de máquina |
| TM1 | 2 | 68 | 317 | 347 | 89% | 29 | 1 / 1 | 352 | 5,4 | rotina do operador |
| TM1 | 3 | 18 | 51 | 74 | 69% | 8 | 1 / 1 | 223 | 3,8 | sem HH |
| TM4 | 1 | 52 | 155 | 326 | 35% | 19 | 1 / 1 | 179 | 4,2 | HH sem parada (ago) |
| TM4 | 2 | 46 | 210 | 281 | 58% | 23 | 1 / 2 | 250 | 3,9 | falta de material |
| TO4 | 1 | 69 | 254 | 252 | 97% | 44 | 1 / 1 | 295 | 6,0 | HH sem parada (ago) |
| TO4 | 2 | 68 | 239 | 243 | 97% | 36 | 1 / 2 | 271 | 4,9 | sem HH |
| TO4 | 3 | 11 | 19 | 33 | 59% | 3 | 1 / 1 | 250 | 3,6 | sem causa |

Linhas do 3º turno com até 8 dias planejados ficaram de fora da tabela; estão no CSV.

O 3º turno só existe a partir de 21/09, então "m/dia" do 3º turno está diluído nos 72 dias. Desde 21/09, o 3º turno da TH6-7-TM1 faz ~920 m/dia.

**Por célula (m/dia real ÷ plano; tabela de headcount entre parênteses):**
- Spiral: 1º 354 ÷ 525, 2º 546 ÷ 476 (tabela 625 por turno).
- TH6-7-TM1: 1º 1.436 ÷ 1.952, 2º 1.479 ÷ 1.834, 3º 438 ÷ 604 (tabela 1.608 / 1.723 / 1.462).
- TM4-TO4: 1º 409 ÷ 578, 2º 449 ÷ 524 (tabela 562).
- TH1-3: 1º 1.092 ÷ 1.120, 2º 840 ÷ 823 (tabela 767).
- TH5: 1º 167 ÷ 349, 2º 123 ÷ 227 (tabela 284).

## 3. Falta de gente ou máquina parada?

**Como medi:**
- Em cada turno abaixo do planejado, a perda = planejado − real, em metros do Excel. São 870 turnos e 228.023 m (3.167 m/dia).
- O excedente acima do plano não é abatido (77.795 m em 459 turnos). O real sem plano soma 30.119 m.
- A perda de cada turno é repartida entre as causas na proporção dos minutos parados no Hora-Hora daquele turno.
- Refeição e Almoço ficam fora: já estão descontados nas horas do plano.
- Com dois motivos na mesma janela, o tempo vai metade para cada um.

| Causa (Hora-Hora) | m perdidos | % (v2) | % (v1) | Ago–20/09 | 21/09–20/10 | 21/10–05/11 |
|---|---|---|---|---|---|---|
| Falta de material (fio da bobinadeira, tubo, insulation, mandril) | 51.680 | 22,7% | 23,6% | 26,4% | 20,0% | 17,4% |
| Turno sem nenhuma linha no Hora-Hora | 45.872 | 20,1% | 22,0% | 17,2% | 25,4% | 20,3% |
| Parada de máquina (corretiva, preventiva, ajuste, quebra de fio, energia/ar) | 43.164 | 18,9% | 13,9% | 15,2% | 13,5% | **34,0%** |
| Rotina do operador (alimentação de fio, carretel, boneca, Lenon, emenda, puxada de insulation, bobinagem de arame da Spiral) | 32.627 | 14,3% | 15,4% | 15,4% | 16,3% | 9,5% |
| Set-up lançado no Hora-Hora | 12.770 | 5,6% | 6,1% | 5,1% | 8,5% | 3,1% |
| Hora-Hora sem parada (só agosto, Rascunho) | 12.281 | 5,4% | 6,9% | 10,7% | 0 | 0 |
| **Falta de operador** | **11.189** | **4,9%** | 5,0% | 4,3% | 6,5% | 4,4% |
| Sem causa | 9.630 | 4,2% | 4,0% | 3,7% | 4,8% | 4,8% |
| Reunião / check list Lean | 5.307 | 2,3% | 2,1% | 2,0% | 2,4% | 3,0% |
| Qualidade, velocidade, sem demanda | 3.500 | 1,5% | 1,0% | 0,1% | 2,5% | 3,5% |
| **Perda por dia (m/dia)** | 3.167 | | 2.855 | 3.033 | 2.574 | 5.099 |
| Falta de operador (m/dia) | 155 | | 142 | 129 | 167 | 226 |

**Prioridade 1: a janela maior muda os números?**
- **Pouco em fatia, um pouco em volume.** A falta de operador fica em 4,9% (5,3% sem a preventiva da TH7). Em metros, sobe de 129 m/dia antes de 21/09 para 226 m/dia em 21/10–05/11, mas o último período tem 10 dias: amostra pequena.
- **O salto da perda em 21/10–05/11 (5.099 m/dia) não é falta de gente.** Ele vem de duas coisas:
  - A preventiva da TH7 (26/10–04/11): 15.868 m de perda num plano de 16.767 m, quase toda em "parada de máquina".
  - Um plano bem maior: 11.032 m/dia, contra 8.860–9.056 antes.
- **Pela causa lançada, o limite é material e máquina, não gente.** Material, máquina e setup somam 47%; falta de operador e reunião somam 7%.
- **Rotina do operador (14%) é a zona cinzenta.** É trabalho do operador, e com 1 pessoa para 3 máquinas vira espera. O dado não separa a parte que uma segunda pessoa recuperaria.
- **Um terço da perda não tem causa** (sem Hora-Hora, Hora-Hora sem parada, sem causa).
  - Desses, 80 turnos estavam planejados, tiveram real ~0 e não têm nenhuma linha no Hora-Hora: 32.072 m.
  - Só 5 desses turnos têm ficha.
  - Pode ser falta de gente, mas **não dá para afirmar**.
- **Falta de operador lançada, onde se concentra** (horas, com o número de dias entre parênteses):
  - Spiral 1º: 123 h (31 dias)
  - TM1 2º: 63 h (36)
  - TM1 1º: 39 h (21)
  - TH3 1º: 37 h (28)
  - TM4 2º: 27 h (14)
  - TO4 2º: 27 h (14)
  - TH6 2º: 19 h (18)
- **O comentário dominante da falta de operador é "trabalhando em outra máquina"** (ou "na Mayer", "setup TH06", "na extrusora"): 139 de 191 linhas com texto, num total de 644 linhas com falta de operador. É interferência de quem cuida de várias máquinas.
- **Por célula e turno**, a fatia "gente" (falta de operador + reunião) só passa de 10% em quatro casos:
  - Spiral 1º: 16% de 280 m/dia.
  - TH1-3 3º: 14% de 34 m/dia.
  - TH6-7-TM1 2º: 13% de 486 m/dia.
  - TM4-TO4 2º: 10% de 181 m/dia.
- **Turnos planejados com real quase zero:**
  - **Spiral 1º, 28 turnos.** O Hora-Hora aponta falta de fio da bobinadeira (83 h), Set-up (43 h) e falta de operador (33 h). O limite parece ser o fio, não o operador.
  - **TM4 1º, 24 turnos.** Falta de material (47 h). Falta de operador: 0 h.
  - **TH5 1º, 20 turnos**, só 3 deles com Hora-Hora. Não dá para concluir.
  - **TH1, TH2 e TH3 no 2º turno, em 23, 27, 29 e 30/10.** É o período sem o Marcelo, mas o Hora-Hora lança falta de material (TH2: 25 h), não falta de operador. Conferir.

**Setup pela ficha (aproximação, não confiável):**
- A OP muda a cada ficha (1.001 trocas em 1.015 fichas), então OP não é OAP.
- O intervalo entre fichas mistura espera com setup e ignora peça boa e refugo: mediana de 0,2 a 2,2 h, e ~3 h na TO4. Em 145 casos as fichas se sobrepõem.
- Uso só o Set-up lançado no Hora-Hora, com esse rótulo: 374 h, das quais 285 h na Spiral (61 dias).
- Medir setup pela regra (última peça boa de uma OAP até a primeira boa da próxima) pede a marcação de peça boa por OAP, que não existe nos dados.

## 4. Folga de pessoas

**A ficha não mostra folga estrutural.**
- Em toda máquina e turno, a mediana é 1 pessoa por dia, e por semana também. Nenhuma ficha tem dois operadores.
- Dias com 2 ou mais pessoas na mesma célula e turno, comparados com os dias de 1 pessoa (dado diário, amostra pequena):

| Célula e turno | Dias com 2+ | m/dia com 2+ | m/dia com 1 | Quem |
|---|---|---|---|---|
| TH6-7-TM1 1º | 14 | 1.433 | 1.445 | Almir + José Felisberto (9), José + Rafael (2) |
| TM4-TO4 2º | 12 | 534 | 494 | Marcelo + Rafael (8), Ederson + Marcelo (2) |
| Spiral 2º | 10 | 852 | 829 | Geraldo + João Carlos (6), Edson + Geraldo (4) |
| TH1-3 2º | 4 | 1.328 | 1.033 | Juliano + Marcelo (2) |

- **Nos dias de 2 pessoas o ganho é zero ou pequeno**, exceto TH1-3 no 2º turno (4 dias, não conclusivo).
- **Parte desses "2 pessoas" é artefato do turno pelo fim da ficha.** 43% das fichas atravessam a troca de turno. Exemplo: Almir, que estava no 3º turno, aparece no 1º turno em 22, 23 e 25/09 e em 21–23/10, porque a ficha dele terminou depois das 05:20.

**Máquina sem ficha com Excel > 0** (turnos na janela). É apontamento que falta, não prova de máquina sem gente:
- TM1 2º: 40 de 69
- TH5 1º: 39 de 54
- TH1 1º: 35 de 72
- TM4 1º: 31 de 46
- TM1 1º: 29 de 68
- TM4 2º: 28 de 50
- TO4 2º: 26 de 61
- TH2 2º: 25 de 42
- TH6 2º: 25 de 63

**Mudança de pessoas depois de 20/10 (ficha):**
- **Marcelo:** a última ficha é de 23/10. Não aparece em nenhuma etapa depois disso (férias? afastamento? foi para a bobinadeira?).
- **Wesley Palandi:** 2 fichas no 2º turno (TH2 e TH3, 26/10).
- **Rafael:** no 2º turno passou a cobrir TH6, TH7, TM1, TM4, TO4 e TH1. Fez também 7 fichas de Debandagem no 2º turno entre 21 e 31/10.
- **Almir:** segue no 3º turno (TH6 6, TH7 6, TM1 4, TO4 2, TH1 1, TH3 1). Faz também Extração no 3º turno.
- **Ederson:** segue na Debandagem do 3º turno (19 fichas entre 21/10 e 05/11).

**Habilidade comprovada pela ficha** (trançagem, 01/08–05/11):

| Pessoa | Posto real na ficha | Outras máquinas apontadas (fichas, período) |
|---|---|---|
| Almir R. C. Silva | 3º turno TH6/TH7/TM1/TH1 desde 21/09 | 1º turno TH1, TH2, TH3, TH6, TH7 (ago–out). 3º turno TO4, TM4, TH3. Também Extração 3º turno. |
| Marcelo A. F. Barros (tabela: Bobinadeira 2º) | 2º turno TH1-3 + TO4 até 23/10 | TH7 17, TM1 4, TH6 3, TM4 2, TH5 1 no 2º turno. 3º turno TH6/TH7/TO4 (6 fichas, 22/09–15/10). |
| Rafael J. Teodoro | 2º turno TH6-7-TM1 | TM4, TO4, TH5, TH1 e TH3 no 2º turno. Em setembro só 8 fichas (ausência?). |
| Ederson A. P. de Deus (tabela: Bobinadeira 3º) | Debandagem 3º turno (out–nov) | Trançagem 2º turno de 01 a 18/09: TH7 12, TH6 11, TM1 6, TM4 4. |
| José Felisberto de Faria | 1º turno TH6-7-TM1 | TO4 2, TM4 1, TH2 1, Spiral 1. |
| Juliano R. F. Valério | 1º turno TH1-3 | TO4 3 (04–06/08), TH7 1; 2º turno TH1/TH3 (~9 fichas). |
| Benilson A. de Toledo | 1º turno TM4/TO4 | Spiral 1 (13/08), TH6 1 no 2º turno. |
| Rogério Vieira (tabela: Cabine 1º) | Extração 1º turno | TH1/TH2/TH3 no 1º turno, 18 fichas, de 31/08 a 12/09. |
| Diego L. S. Amaral (Facilitador 2º) | Extração 2º turno | TH1, TH3 e TO4 (5 fichas, ago) e TH5 (3, set–out). |
| João Carlos da Silva | 1º turno Spiral | Spiral 2º turno, 6 fichas. |
| Geraldo Galdino Jr. | 2º turno Spiral | Spiral 3º turno 1 ficha. |
| Edson C. S. Castilho (tabela: Spiral 1º) | Quase ausente | Spiral 2º turno, 4 fichas (03/08–29/10). |
| Jean R. R. Tavares (tabela: TH5) | TH5 1º turno, 15 fichas (até 30/10) | TH5 2º turno; Mandril 1º turno. |

## 5. Candidatos de movimento e ganho estimado

**Premissas do ganho:**
- O ganho só vem da falta de operador lançada no Hora-Hora ou de capacidade ociosa comprovada, e nunca passa do planejado do turno.
- **Valor conservador:** a falta de operador repartida da perda do Excel, com 50% de recuperação.
- **Valor otimista:** os minutos de qualquer lançamento de falta de operador × a velocidade real da máquina quando roda (Hora-Hora), limitado à perda do turno, com 100% de recuperação.

**M0. Manter o 3º turno das trançadeiras (Almir desde 21/09).**

| m/dia (dias produtivos) | P0 01/08–20/09 (38) | P1 21/09–20/10 (24) | P2 21/10–05/11 (10) | P1+P2 (34) |
|---|---|---|---|---|
| Trançagem Excel, linha | 7.101 | 8.445 | 7.171 | 8.070 |
| 1º / 2º / 3º turno | 3.611 / 3.490 / 0 | 3.391 / 3.658 / 1.396 | 3.038 / 2.692 / 1.441 | 3.287 / 3.374 / 1.409 |
| Planejado | 8.860 | 9.056 | 11.032 | 9.640 |
| Trançagem pela ficha | 6.429 | 7.121 | 7.016 | 7.090 |
| Cobertura (Extrusora 2)* | 6.466 | 7.367 | 7.717 | 7.462 |
| Extração* | 6.125 | 7.035 | 6.949 | 7.012 |

\*As etapas seguintes vêm do pickle antigo, que perdeu o 26/10 (aba datada 25/10): o P2 delas tem 9 dias.

- **Depois de 20/10 o 3º turno se manteve: 1.441 m/dia.**
  - Com a TH7 em preventiva, o Almir foi para a TH6 (418 m/dia), TM1 (180) e TH1-3 (392).
  - O 3º turno ficou quase todo em Rascunho no Hora-Hora em novembro.
- **A linha caiu no P2, mas pelo 1º e 2º turnos**, por causa da preventiva da TH7 e do 2º turno da TH1-3 sem o Marcelo (285 m/dia contra 974).
- **Na janela toda, depois de 21/09:**
  - Trançagem +969 m/dia.
  - Cobertura +996.
  - Extração +887.
  - Ficha +661.
- **A direção continua firme:** abrir o 3º turno deu entre +0,7 mil (ficha) e +1,0 mil m/dia (Excel e etapas seguintes).
- **Ressalvas:** é antes/depois, com mix, demanda, férias, a preventiva e o Marcelo mudando junto. O P2 tem só 10 dias.
- **Histórico:** o 3º turno já rodou de 09/03 a 19/05 (38 dias no Hora-Hora). Não usei como prova, porque o Hora-Hora de jun–jul tem lacunas e o Excel desses meses não foi lido.

**M1. 2º turno: cobrir a falta de operador nas TM1, TM4, TO4, TH6, TH7 e TH5, agora também a TH1-3 sem o Marcelo.**
- **Ganho pela falta de operador lançada:** de **29 a 103 m/dia** (perda repartida 57 m/dia × 50%, até 103 m/dia × 100%). São 159 h lançadas.
- **O buraco da TH1-3 no 2º turno vale mais que isso:** caiu de 974 para 285 m/dia em 21/10–05/11. Se o Marcelo não voltar, a perda é de ~555 a 690 m/dia nessa célula.
  - O piso de 555 é a média do 2º turno da TH1-3 na janela inteira (840 m/dia) menos os 285 atuais.
  - O teto de 690 é 974 − 285.
  - A base é de 10 dias.
  - O Hora-Hora lança falta de material nesses dias, não falta de operador, então o ganho só vale se a falta for de fato de gente. **Conferir.**
- **Quem tem habilidade comprovada:**
  - Ederson: 33 fichas no 2º turno, TH6/TH7/TM1/TM4, 01–18/09. Custo: sai da Debandagem do 3º turno, onde segue (19 fichas entre 21/10 e 05/11). Não medi quanto a Debandagem perde.
  - Juliano: fez TH1/TH3 no 2º turno em ~9 fichas. Custo: o 1º turno da TH1-3 fica descoberto.
  - Diego: não recomendo, porque ele sai da Extração.
- **Se entrar gente nova (os "NOVO 02/11" da tabela):** este é o primeiro posto a preencher.

**M2. Spiral 1º turno: a maior perda por máquina e turno (280 m/dia), mas a causa lançada é o fio.**
- **Ganho pela falta de operador:** de 20 a 146 m/dia.
  - Conservador: 41 m/dia × 50%.
  - Otimista: 146 m/dia, frágil, porque a meta da Spiral no Hora-Hora é 354 m/h contra P/D 90 no Excel, o que infla a parada.
- **Movimento:** não há pessoa sobrando com habilidade comprovada.
  - A tabela põe Edson Castilho no Spiral 1º turno, e ele tem 4 fichas no período, todas no 2º turno.
  - "Edson cobre o Spiral 1º turno" é o movimento natural se ele estiver disponível. Evidência fraca.
- **Ação maior que o movimento:** o fio da bobinadeira para a Spiral no 1º turno.

**M3. 3º turno nas máquinas que ficam paradas (capacidade ociosa comprovada).**
- **Situação:** Spiral, TH2, TH3, TH5, TM4 e TO4 ficam sem plano e sem produção no 3º turno em 61 a 71 dos 72 dias.
- **Ganho por analogia com o M0:** uma pessoa a mais no 3º turno renderia ~**340 a 490 m/dia**, se houver fio e tubo.
  - Spiral: 2º turno 546 × 0,89 = 486.
  - TM4-TO4: 2º turno 449 × 0,89 = 400.
  - O piso é a TM4-TO4 no 3º turno nos 4 dias com 1 pessoa (336 m/dia).
- **Custo:** pede pessoa inteira; não há folga comprovada no 1º e 2º turnos.

**M4. TH1-3 1º turno (Juliano sozinho em 3 máquinas): ganho pequeno.**
- **Ganho:** 10 a 45 m/dia (70 h lançadas).
- **Quem tem habilidade comprovada:** Rogério Vieira (18 fichas, 31/08–12/09).
- **Não recomendo:** ele sai da Extração 1º turno, a etapa de menor saída.

**Comparação com o gargalo:**
- Trançagem 7.559 m/dia (Excel) contra planejado 9.227, capacidade da tabela 7.656 e ~9.000 nas etapas seguintes.
- As etapas seguintes rodam a 6,5–7,7 mil m/dia e acompanharam a trançagem quando o 3º turno abriu, o que confirma a trançagem como restrição.
- A falta de operador lançada na linha inteira vale de 155 a 369 m/dia, 2% a 5% da trançagem.
- **O ganho grande vem de horas de máquina** (3º turno, de +0,7 a +1,0 mil m/dia; tapar o 2º turno da TH1-3) **e de material** (fio e tubo, 23% da perda), não de redistribuir o time atual.

## 6. O que a supervisão precisa conferir no chão de fábrica

1. **Marcelo:** onde está desde 24/10? Quem cobre o 2º turno da TH1-3 e da TO4?
   - Nos dias 23, 27, 29 e 30/10, TH1, TH2 e TH3 do 2º turno ficaram quase zeradas, e o Hora-Hora lançou falta de material, não de operador.
2. **Spiral 1º turno, 28 turnos planejados com real quase zero:**
   - 03, 07, 12, 18, 19, 24, 25, 28 e 31/08
   - 08, 10, 14, 15, 16, 22, 23, 25 e 26/09
   - 03, 05, 07, 13, 16, 19, 23, 26 e 27/10
   - 03/11
   - Faltou fio da bobinadeira ou faltou operador? Onde estavam João Carlos e Edson Castilho?
3. **Falta de operador no 2º turno, dias de maior volume:**
   - TM1: 08/10 (319 min), 22/09, 13/08, 29/10.
   - TM4: 17/09 (383 min), 08/10, 05/10.
   - TO4: 14/09 (380 min), 29/09, 30/10.
   - TH6: 29/08 (320 min).
4. **TM4 1º turno quase zero (24 turnos):**
   - 03, 04, 07, 08, 12, 13, 17, 18 e 28/08
   - 14, 17, 29 e 30/09
   - 03, 07, 08, 15, 16, 17, 19, 21, 22, 28 e 29/10
   - O Hora-Hora diz fio e tubo. É mesmo isso, ou o Benilson priorizando a TO4 (97%)?
5. **TH5 1º turno:** 28 turnos com Excel > 0 e sem Hora-Hora (ex.: 21, 26, 27 e 30/10, 03/11) e 20 quase zerados. Quem opera a TH5 quando o Jean está no mandril?
6. **Preventiva da TH7 (26/10 a 04/11):** por que o Excel continuou planejando 16,8 mil m nessa máquina? Isso infla a perda do período.
7. **Edson Castilho e Ederson:** quem está disponível para trançadeira, e o que perde a Debandagem e a Bobinadeira do 3º turno sem o Ederson?
8. **Dias com 2 pessoas na mesma célula e turno:**
   - TH6-7-TM1 1º: 03, 20 e 28/08; 22, 23 e 25/09; 05, 08, 09, 14, 15, 21, 22 e 23/10.
   - TM4-TO4 2º: 06, 10, 17, 24, 26, 27 e 28/08; 03 e 04/09; 06, 09 e 14/10.
   - Spiral 2º: 03 e 04/08; 04 e 21/09; 02, 15, 21, 22, 23 e 29/10.
   - Foi dupla real ou ficha que terminou no turno seguinte?
9. **Engenharia:** a TH1 e a TO4 contam metros de passada (duas passadas, MEL-241) ou de mangueira?
10. **Bobinadeira de arame:** a falta de fio da bobinadeira é a maior causa isolada. Quem opera a bobinadeira no 2º e no 3º turno, se o Marcelo trança (ou sumiu) e o Ederson faz Debandagem?
11. **3º turno no Hora-Hora:** em outubro e novembro ele ficou em Rascunho (7.850 m em out, 1.979 em nov). Fechar o turno no app.

## 7. Autocrítica: premissas frágeis e o que mudaria a conclusão

- **Novembro é amostra pequena:** 2 dias produtivos (03 e 04/11). O 05/11 ficou fora porque a aba do Excel estava vazia quando o arquivo foi salvo, embora o Hora-Hora tenha 8,3 mil m. O P2 (21/10–05/11) tem só 10 dias, 7 deles com a TH7 em preventiva.
- **O Hora-Hora também tem dia sem lançamento:**
  - 3,9% dos metros estão em turnos sem nenhuma linha (TH5 1º: 28 turnos; TM4 1º: 7).
  - Agosto não tem `Minutos`, tem meta antiga inflada (até 03/09) e 1º turno em Rascunho, o que gera os 12,3 mil m de "Hora-Hora sem parada".
  - O 3º turno fica em Rascunho desde outubro.
  - A falta de operador fica subestimada onde o Hora-Hora é ralo.
- **Tempo parado parcialmente sintético:** a higienização de 23/10 preencheu parada proporcional a (Meta − Real). Com meta inflada (Spiral; TH1/TO4 duas passadas), a parada dessas máquinas fica inflada.
  - Isso só mexe no rateio dentro do turno. O total da perda é limitado pelo Excel.
  - O valor otimista da Spiral (146 m/dia) é o mais frágil.
- **Plano do Excel durante a preventiva:** os 15,9 mil m de perda da TH7 entre 26/10 e 04/11 são plano que não deveria existir. Sem eles, a parada de máquina cai de 18,9% para ~14% e a falta de operador sobe para 5,3%.
- **Motivo duplo repartido meio a meio:**
  - Falta de operador só pelo Motivo 1: 296 h.
  - Meio a meio: 355 h.
  - Qualquer menção: 507 h.
  - O ganho pode ser −17% ou +43%. A conclusão "gente é a menor fatia" não muda.
- **Turno pelo fim da etapa:** 43% das fichas atravessam a troca de turno. A pessoa por turno é frágil; por célula e dia é mais firme. A ficha prova apontamento, não presença: a ausência do Marcelo depois de 23/10 é falta de ficha, não prova de falta.
- **Excel inflado ~9% sobre a Cobertura:** o Hora-Hora bate com o Excel, então os dois contam igual.
  - Se o Excel estiver inflado, todos os metros e ganhos caem ~10%.
  - No P2 a Cobertura (7.717) ficou acima da trançagem do Excel (7.171). Isso sugere consumo de estoque intermediário ou trançagem subapontada: mais um sinal de que o dia a dia entre etapas não fecha.
- **Planejado do Excel = P/D × Hs × 0,7:**
  - Na TH1 e na TO4 o plano é baixo, o que esconde perda.
  - Na TM4, na TH5 e na TH7 do P2 o plano é alto, o que exagera a perda.
- **Dia produtivo e teto de 2.000 m:**
  - Os cortes 2.000, 3.000 e 4.000 dão os mesmos 72 dias. Sem corte (97 dias), a média cai para 5.624 m/dia.
  - Nenhuma ficha passa de 2.000 m.
- **Antes/depois do 3º turno não é experimento controlado.** Só a direção (+) é firme; o tamanho (0,7 a 1,0 mil m/dia) é estimativa.
- **Setup:** não dá para medir pela regra oficial com estes dados. Usei só o Set-up lançado no Hora-Hora, com esse rótulo.
- **Habilidade:** só a apontada na ficha. Poucas fichas (Edson 4, Diego 8, Benilson na Spiral 1) não são prova.

## 8. O que não deu para concluir

- Se os 80 turnos planejados que não rodaram e não têm Hora-Hora (32 mil m) foram falta de gente.
- Por que o Marcelo sumiu da ficha depois de 23/10, e se a queda do 2º turno da TH1-3 é falta dele ou falta de material, como diz o Hora-Hora.
- Quanto da rotina do operador uma segunda pessoa recuperaria.
- O custo, na Debandagem e na Bobinadeira, de mover o Ederson.
- O 3º turno de mar–mai como segundo antes/depois: o Excel desses meses tem outro layout e não foi lido, e não há linha de junho no Hora-Hora.
- O setup pela regra oficial.
- Novembro além de 2 dias.

CSV de apoio: `C:\Users\U445131\Downloads\Plano_realocacao_base.csv`. Separador `;`, decimal `,`. Uma linha por máquina, turno e período (mês, semana e janela 2026-08-01..2026-11-05), com metros do Excel e do Hora-Hora, planejado, atingimento, pessoas da ficha, m/pessoa, horas rodando, a perda dividida por causa e a causa principal.
