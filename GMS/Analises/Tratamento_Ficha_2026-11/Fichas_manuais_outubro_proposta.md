# 30 fichas criadas à mão em 15 a 19/10 (IDs 4018 a 4089), proposta sem gravar
São produção real (OPs do SAP de maio a agosto) criadas copiando uma ficha modelo, então as datas e os operadores são herdados. Comparei o dia do fim da extração com o 1º lançamento da OP no SAP: 20 das 30 batem em até ±3 dias (9 no mesmo dia, 9 a ±1, 2 a ±2/3). As outras 10 estão fora e ganham a data do SAP.

## Deslocar todas as datas da ficha (mantém a hora, então o turno não muda): 10 fichas, 307 campos de data
4034 -9 dias (20/05 -> 11/05); 4035 -13 (15/06 -> 02/06); 4037 -13 (15/06 -> 02/06); 4038 +7 (29/05 -> 05/06); 4043 +5 (22/08 -> 27/08); 4044 -71 (13/08 -> 03/06: a ficha estava em agosto e a OP foi lançada em 03/06); 4045 +4 (28/05 -> 01/06); 4019 +4 (30/05 -> 03/06); 4054 -7 (15/06 -> 08/06); 4085 -6 (21/05 -> 15/05).
Desfazer: somar o número de dias com sinal contrário a todos os campos de data da ficha.

## Marca nas 30 fichas
Observação da trançagem: "[Ficha criada a mao a partir de ficha modelo (15 a 19/10/2026): datas e operadores herdados; nao e registro. ...]" (nas 10 fichas deslocadas, informa também os dias).
Fichas: 4018, 4019, 4020, 4034, 4035, 4036, 4037, 4038, 4039, 4040, 4041, 4042, 4043, 4044, 4045, 4046, 4047, 4048, 4049, 4050, 4051, 4052, 4053, 4054, 4056, 4085, 4086, 4087, 4088, 4089.
