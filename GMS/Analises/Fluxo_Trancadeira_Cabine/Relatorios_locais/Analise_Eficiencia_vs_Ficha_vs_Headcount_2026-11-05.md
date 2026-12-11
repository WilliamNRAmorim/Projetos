# Análise: Eficiência (Excel) x ficha_producao x tabela de headcount (05/11/2026)
Arquivo local, fora do Git (tem nomes). Base: Eficiência-Ago..Out/2026 como verdade; export da ficha de 03/11 14:51 UTC (anterior à troca dos apontamentos do William).

## 1. Volume por etapa (m), Excel real x ficha (limite 2.000 m por etapa)
| Mês | Etapa | Excel | Ficha |
|---|---|---|---|
| Ago | Trançadeiras | 165.241 | 145.457 |
| Ago | Tubo (Extr.1) | 156.010 | 156.056 |
| Ago | Cobertura (Extr.2) | 150.725 | 145.083 |
| Ago | Bandagem | 149.576 | 138.825 |
| Ago | Debandagem | 151.516 | 141.356 |
| Ago | Solda Mandril | 164.080 | 148.301 |
| Ago | Extração | 145.662 | 151.620 |
| Set | Trançadeiras | 174.976 | 155.961 |
| Set | Tubo | 159.660 | 153.134 |
| Set | Cobertura | 158.135 | 152.803 |
| Set | Bandagem | 157.926 | 150.284 |
| Set | Debandagem | 170.728 | 151.064 |
| Set | Solda Mandril | 161.604 | 151.691 |
| Set | Extração | 152.738 | 152.036 |
| Out | Trançadeiras | 193.256 | 172.059 |
| Out | Tubo | 171.045 | 176.711 |
| Out | Cobertura | 179.420 | 169.602 |
| Out | Bandagem | 171.065 | 169.781 |
| Out | Debandagem | 174.479 | 168.465 |
| Out | Solda Mandril | 178.066 | 175.344 |
| Out | Extração | 166.419 | 166.018 |

Leitura: a ficha bate com o Excel em Tubo e Extração (±4%) e fica 3 a 10% abaixo nas etapas do meio. Só a Trançagem tem buraco de ~11% (Ago 88%, Set 89%, Out 89%).
No próprio Excel a Trançadeiras fica 9 a 14% acima da Cobertura e da Extração todo mês; na ficha a Trançagem ≈ Cobertura. A ficha é coerente com o fluxo; o número da trançadeira do Excel parece contar algo a mais (hipótese: refugo/retrabalho ou metro da Spiral contado duas vezes). A confirmar com a engenharia.

## 2. Trançagem por máquina (Ago a Out, m)
Excel x ficha: TH1 76.154 x 53.310 (70%) · TO4 36.110 x 25.512 (71%) · TH2 32.108 x 26.925 · TH3 41.234 x 35.621 · TM4 27.063 x 23.320 · TH7 110.087 x 102.925 · TH6 78.575 x 73.522 · TM1 47.319 x 45.331 · TH5 21.340 x 22.100 · Spiral 63.481 x 64.911.
TH1 e TO4 têm dias com produção no Excel e ficha zerada (11 e 10 dias de ~70) ou abaixo de 50% (13 dias cada): apontamento que não foi feito, não é problema de coluna de máquina. TM4 sem ficha em 22 de 55 dias, TH5 em 34 de 61 (TH5 está acima do Excel quando existe).
Correlação dia a dia Excel x ficha: 0,4 a 0,79; o total mensal fecha, o dia a dia não. Não dá para usar o BI por dia para conferir o Excel.

## 3. Tabela de headcount (nov/26) x apontamentos de outubro
O que bate: Edilson (Tubo 1T) e Fabiano (Tubo 2T), Emerson/Sirley/Benedito/Gilberto (Bandagem/Debandagem/Vulcanização), Tiago (Mandril 2T), Geraldo (Spiral 2T), José Felisberto (TH6-7-TM1 1T), Almir (3T), Rafael (2T), Benilson (TM4/TO4), Juliano (TH1-3), Rogério (Cabine 1T), Raphael (Cabine 3T), Diego (Extração 2T).
O que NÃO bate:
- Marcelo Augusto (tabela: Bobinadeira Arame 2T) aparece 36 vezes em Trançagem no 2T, 17 dias. Na prática é operador de trançadeira. Leandro (Bobinadeira 1T) só 1 registro: Bobinadeira não tem etapa na ficha, então não dá para conferir.
- Ederson (Bobinadeira 3T) aparece em Debandagem (24) e Extração (5) no 3T: o 3T real de Debandagem/Extração é ele.
- José Manoel (Cabine 1T na tabela) apontou 85 registros no 2T; no 1T só 7. É 2T.
- José Anderson (Cabine 2T): só 9 registros e 7 dias. Genilson (Cabine 2T): 2 registros em outubro (era Extração fevereiro/março); a tabela o lista em Cabine, mas na ficha ele sumiu.
- Cabine 2T real em outubro: José Manoel, Diego, Felício (27), Andrey (22). Felício não está na tabela; Andrey está como "NOVO".
- Felipe Augusto Rocha Pereira: 150 registros de Mandril em outubro e não consta na tabela (Mandril 1T e 2T da tabela: Antonio Marcos e Tiago). Antonio Marcos aponta em Mandril e Extração no 1T.
- Edson Castilho (Spiral 1T): 2 registros em outubro. João Carlos da Silva (Spiral 1T): 29. Spiral 1T real é 1 pessoa, tabela diz 2.
- TH1-TH2-TH3 consta com headcount "-" na tabela, mas Juliano (nomeado ali) tem 44 registros e 24 dias; o 1T de trançagem está sendo operado, só não contado.
- Jean Raffaele (TH5/Mandril/Bobinadeira têxtil): 6 dias em outubro (mandril 6, trançagem 5). Pouco para uma posição fixa.
- Totais da tabela: planejado 17/16/4 x nomeados 16/14/3.
- José Cipriano (Processamento de Borracha): não há etapa na ficha; não conferível.
- Fora da tabela e com registro em outubro: Wesley Palandi (2 de Trançagem), Luís Augusto (1 Mandril).
Operadores distintos por dia (média, outubro): Trançagem 3,7/3,3/1,2 (1º/2º/3º), Extração 2,0/2,5/1,5, Tubo 1,1/1,3/1,0, Cobertura 1,1/1,2/1,0, Mandril 1,6/1,3/1,0. Trançagem 1T: tabela soma 5 pessoas, ficha mostra 3,7 por dia (folgas e quem não grava na hora); 3T: 1 na tabela, 1,2 na ficha: bate.
Conclusão: a tabela não é 100% verdade em relação à ficha. A ficha mostra gente em outra célula (Marcelo, Ederson, José Manoel, Felipe, Felício), gente nomeada com quase nenhum registro (Edson, Genilson, José Anderson, Jean) e etapas cobertas por mais de uma pessoa (Bandagem/Debandagem/Vulcanização trocam entre as 4 pessoas). A ficha só prova quem apontou, não quem trabalhou; precisa de confirmação com a supervisão.

## 4. O que o BI diz desde agosto: faz sentido?
- Vazão da cabine: sim, ±1% do Excel em Set/Out e +4% em Ago.
- Trançagem: o BI mostra ~11% menos que o Excel; o gargalo "Trançadeira" por volume bruto está subestimado pela ficha (apontamentos faltando em TH1, TO4, TM4, TH5), mas as capacidades da própria tabela também apontam Trançadeira como gargalo (7.656 m/dia contra 9.000 das etapas seguintes).
- Atingimento do plano no Excel: Extração 73%/73%/67% (a menor), Trançadeiras 73%/92%/85%, Tubo 56%/67%/69%. O plano do Excel é sempre 9.000 m/dia nas extrusoras, então "atingimento" mostra falta de demanda ou parada, não necessariamente gargalo.
- Pessoas por etapa: use como estimativa. Distintos por dia está coerente com a tabela em Tubo/Cobertura/Mandril e fraco em Trançagem 1T.
- Dia a dia: não confiável contra o Excel (correlação 0,4 a 0,79); mensal sim.

## 5. Ações sugeridas
1. Cobrar apontamento de TH1, TO4, TM4 e TH5 (dias sem ficha).
2. Confirmar com a engenharia o que o Excel conta a mais na Trançadeiras (9 a 14% acima da Cobertura).
3. Atualizar a tabela de headcount com os 5 desvios de célula acima antes de usá-la como verdade.
4. Rodar de novo com o export pós-troca do William (17 registros de Extração dele em outubro ainda aparecem neste export antigo).
