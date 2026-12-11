# Outubro/2026: correção de quantidades (proposta, 04/11/2026), sem gravar
Regra: etapa anterior = quantidade da seguinte + refugo da seguinte; valor absurdo (acima de 3.000 ou preenchimento) = etapa seguinte; defeito_* e extração intocados.

## Grupo A (28 campos em 17 fichas): ficha;etapa;atual;novo
3871;mandril;200;326
3871;tubo;200;326
3890;tubo;1;326
3958;mandril;590;777
3958;tubo;590;777
3958;tranc;520;773
3974;mandril;520;806
3974;tubo;520;803
3974;tranc;520;800
3986;cob;0.68;680
3998;mandril;280;680
4002;mandril;10;320
4002;tubo;10;320
4010;cob;2108450;235
4013;mandril;420;601
4048;tranc;520;825
4057;mandril;140;250
4107;tranc;400;761
4148;mandril;100;325
4148;tubo;100;325
4181;mandril;200;327
4181;tubo;200;327
4185;mandril;200;326
4185;tubo;200;326
4219;mandril;200;401
4219;tubo;200;401
4231;mandril;200;327
4231;tubo;200;327

## Grupo B (decisão do William): o valor mais alto fica acima de 1,3x o lote do carretel, então pode ser ele o errado
4018 (b4, lote 800): q=800/800/800/1100//1100/1100/898,4 (cobertura 1100)
4036 (b6, lote 680): q=650/680/1200/1300/740/740/740/499,8 (trançagem 1200 e cobertura 1300)
4050 (b16, lote 250): q=500/250/250/352/250/250/250/240,9 (cobertura 352)
4054 (b6, lote 680): q=1360/680/680/1020//204,9/204,9/204,9 (cobertura 1020; vulcanização e depois 204,9)
4085 (b6, lote 680): q=770/770/770/970/680/930/930/50,5 (cobertura 970 e vulcanização 930)
4166 (b6, lote 680): q=680/680/920/1,03/1033/1033/1033/841,6 (cobertura 1,03 digitado, bandagem a debandagem 1033)
(ordem das quantidades: mandril/tubo/trançagem/cobertura/bandagem/vulcanização/debandagem/extração)

## Revisão com tolerância de 50% sobre o lote (William: o lote padrão nem sempre é seguido)
Medido em 2026 (abril a outubro, Finalizado): 95% das etapas ficam até 1,13 a 1,18x o lote, 98% até 1,22 a 1,35x e 99% até 1,25 a 1,44x. Com 1,5x entram no grupo A mais 6 campos:
4018;mandril;800;1138
4018;tubo;800;1138
4018;tranc;800;1118
4050;tubo;250;360
4050;tranc;250;357
4085;band;680;930
Grupo A passa a ter 34 campos em 20 fichas. Grupo B (decisão) com tolerância de 1,5x: 7 campos em 3 fichas:
4036: mandril 650->1208 e tubo 680->1208 (1,78x)
4054: tubo 680->1030 e tranc 680->1025 (1,51x)
4166: mandril 680->929, tubo 680->929 (1,37x) e cobertura 1,03->1033 (1,52x)
Observação: na bitola 8 a trançagem tem mediana de 0,76 do lote (cerca de 520 m), então o lote real da bitola 8 parece ser ~520 e não 680.
