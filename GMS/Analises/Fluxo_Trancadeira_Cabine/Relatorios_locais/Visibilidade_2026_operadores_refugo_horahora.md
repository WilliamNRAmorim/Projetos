# Visibilidade 2026: saúde da ficha, operadores, refugo e Hora-Hora (06/11/2026)

Arquivo local, fora do Git (tem nomes). **Só análise**: nada foi gravado no SharePoint, no BI nem no repositório.
Código no scratchpad da sessão (pasta `vis/`). CSVs de apoio nesta pasta, prefixo `Visibilidade_` (separador `;`).

**Fontes:** `Dados_Brutos/ficha_producao_2026-11-06.csv` (3.185 fichas), `Hora-Hora_2026-11-06.csv` (30.000 linhas),
`TiposErros_2026-11-06.csv` (6.832), `Refugo_Bobinadeira_2026-11-06.csv` (1.229), `RegistrosInspecao_2026-11-06.csv`,
`mb51_2026-11-04.xlsx` (vai até 03/11). Excel de Eficiência de mar a nov (nome da aba = dia; fevereiro tem outro layout e não foi lido).

**Regras aplicadas:**
- dia = fim da etapa − 05:20;
- turno pela hora do fim: 05:20–13:56 / 13:57–22:19 / 22:20–05:19;
- dia produtivo = trançagem da linha ≥ 3.000 m na ficha (a mesma regra do BI);
- teto de 2.000 m por ficha e etapa;
- Spiral = TE01 = TE0;
- operador normalizado como no BI ("A / B" = 2 pessoas).

**Como conferi:** cada número saiu por dois caminhos. Exemplos:
- soma das máquinas do Excel = linha "Trançadeiras" em todos os meses;
- etapas somadas = linhas da ficha (25.032);
- refugo mensal = soma por OP (SAP 12.813,2 m; GMS 12.203,8 m).

Onde está escrito "estimativa", o número é frágil.

---

## Parte 1. Saúde da ficha de 06/11 e conferência com o Excel

### 1.1 Diagnóstico por mês
Mês da ficha = dia de referência do fim da trançagem (ou o Created, se a ficha não tem trançagem). As contagens de operador e de quantidade são por etapa concluída. CSV: `Visibilidade_saude_ficha_mes.csv`.

| Mês | Fichas | Etapas | Op. vazio | Op. código/zero | Op. parcial | Op. estimado | Qtd vazia | Qtd 0 | Qtd >2.000 | Máq. vazia | TH4 | Ordem invertida¹ | Fim tranç. > início cob. | Canceladas | Abertas |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Dez/25 | 21 | 144 | 22 | 40 | 36 | 0 | 24 | 0 | 0 | 0 | 2 | 21 | 20 | 0 | 0 |
| Jan | 328 | 2.603 | 0 | 0 | 3 | 1.863 (72%) | 2 | 0 | 0 | 0 | 17 | 0 | 58 | 0 | 0 |
| Fev | 318 | 2.504 | 3 | 3 | 0 | 1.611 (64%) | 4 | 0 | 0 | 0 | 26 | 3 | 15 | 0 | 0 |
| Mar | 372 | 2.958 | 0 | 0 | 0 | 2.032 (69%) | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 0 | 0 |
| Abr | 296 | 2.370 | 1 | 1 | 0 | 1.501 (63%) | 2 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Mai | 371 | 2.907 | 9 | 0 | 0 | 966 (33%) | 2 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| Jun | 332 | 2.684 | 3 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Jul | 80 | 622 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| Ago | 310 | 2.509 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| Set | 334 | 2.642 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 3 | 0 | 0 | 0 | 3 | 0 |
| Out | 363 | 2.779 | 0 | 0 | 0 | 0 | 0 | 8 | 0 | 15 | 0 | 0 | 0 | 17 | 0 |
| Nov (até 06) | 60 | 310 | 1 | 0 | 0 | 0 | 0 | 2 | 0 | 7 | 0 | 0 | 0 | 2 | 30 |

¹ Ordem invertida = fim de uma etapa depois do fim da etapa seguinte.

- **Operador estimado:** contei o campo listado em "Originais:" da marca na observação da trançagem, mais as 8 etapas das fichas reconstruídas.
  - O Fechamento de 06/11 fala em ~97/97/66/62/26%. É outra base: lá a conta foi feita por campo original com código, zero ou vazio.
  - Pela minha base dá 72/64/69/63/33%. Nas duas leituras o recado é o mesmo: **de jan a mai o operador é estimado pelo turno, não é apontamento.**
- **Fichas abertas antigas:** nenhuma. As 30 abertas foram criadas a partir de 30/10, e o normal é ter fichas em processo.
- **Máquina vazia:** 25 fichas, 20 Canceladas e 5 ainda no mandril ou no tubo. É legítimo.
- **Ordem das datas:**
  - Sobram 58 fichas em jan e 15 em fev com o fim da trançagem depois do início da cobertura (regra R1 aplicada em parte).
  - De mar em diante, as datas estão todas em ordem.
- **Status:** os 52 casos de "processo ≠ status" são fichas Canceladas ou abertas. Não há variante "Finalizada" em ficha ativa.
- **Fichas Canceladas entram no BI:** são 24 linhas de etapa (3.670 m) que o BI soma, porque a medida filtra só "fim não vazio". Em out isso dá +2.600 m no Mandril.
- **TH4 (regra: inválida):** 51 fichas, 43 delas em jan e fev.
  - O Excel tem TH4 com 2.078 m em mar, e o Hora-Hora tem 343 linhas TH04 em fev.
  - Então a TH4 existiu até mar. Depois disso só sobram as fichas 3059 (ago) e 3064 (jul).
  - Achado: o `Antes_depois_ficha_47.csv` marca essas duas como "resolvido", mas o export de 06/11 ainda mostra TH04 nelas.
  - **Decisão do William:** manter a TH4 de jan a mar como máquina real e corrigir só a 3059 e a 3064?

### 1.2 Conferência de metros: ficha (regra do BI) ÷ Excel, só nos dias com Excel > 0
CSV: `Visibilidade_conferencia_ficha_x_excel.csv`. Novembro = 03 e 04/11 (a aba do dia 05 estava vazia quando o arquivo foi salvo).

| Etapa | Ago | Set | Out | Nov (2 dias) |
|---|---|---|---|---|
| Mandril (Solda) | 1,04 | 0,96 | 1,00 | 0,94 |
| Tubo (Extr. 1) | 1,02 | 0,99 | 1,04 | 1,00 |
| **Trançagem** | **0,92** | **0,90** | **0,89** | 0,95 |
| Cobertura (Extr. 2) | 1,00 | 0,99 | 0,96 | 0,92 |
| Bandagem | 1,00 | 0,99 | 1,01 | 1,00 |
| Debandagem | 1,00 | 0,91 | 0,97 | 1,18 |
| Cabine (Extração) | 1,04 | 0,98 | 0,98 | 0,88 |

- **Correlação semanal ficha x Excel:** 0,93 a 0,98 em todas as etapas. A diária é bem menor (0,58 na Cabine, 0,74 no Mandril). Use agregado semanal ou mensal.
- **Trançagem por máquina, ago a nov (ficha ÷ Excel):**
  - Spiral 1,03, TH5 1,06, TH6 0,97, TM1 0,97, TH7 0,93, TH3 0,91, TM4 0,89, TH2 0,85, **TO4 0,71** e **TH1 0,72**.
  - Dias com Excel > 0 e ficha zero: TH5 35 de 62, TM4 21 de 57, TH2 14 de 60, TH1 10 de 73, TO4 9 de 71, Spiral 1 de 60, TH7 0 de 66.
  - A falta da trançagem está concentrada em TH1 e TO4 (duas passadas? MEL-241) e em TH5 e TM4 (apontamento faltando).
- **Mar a jul, só a trançagem:** 0,94 / 0,96 / 0,90 / 0,94 / 1,01. O padrão de ~6 a 10% abaixo do Excel é o ano todo, não só desde agosto.
- **Divergência com o relatório de 05/11:** o Excel de set do Mandril dá 169.239 m pelas 30 abas, e o relatório de 05/11 dizia 161.604. Não achei a causa; o resto bate até a unidade.

### 1.3 O que mudou desde a ficha de 05/11
O export completo de 05/11 não ficou guardado. Comparei a trançagem de ago a nov (pickle do export de 05/11) e a lista `Antes_depois_ficha_47.csv`.
- **Trançagem, de 05/11 para 06/11:**
  - 26 quantidades mudaram: +6.315 m.
  - 1 ficha de agosto saiu.
  - Saldo: +5.915 m (ago +2.451, set +2.570, out +894).
  - Nenhum operador e nenhuma máquina mudou.
- **267 fichas** ganharam a marca "Operadores estimados ... em 06/11" (vazios e códigos de jan a mai). As outras 1.224 marcas são de 05/11.
- **Contra os números do relatório de 05/11, que usava o export de 03/11** (é a higienização de 04 a 06/11):
  - Mandril ago: 148.301 → 170.512.
  - Bandagem ago: 138.825 → 149.820.
  - Debandagem ago: 141.356 → 151.063.
  - Trançagem ago: 145.457 → 152.107.
  - Em out quase nada mudou (±2%).

### 1.4 Cada mês está pronto para o BI?

| Mês | Metros por etapa | Pessoas | Observação |
|---|---|---|---|
| Dez/25 | não | não | 21 fichas, 1 dia produtivo, operadores com código, fora da higienização |
| Jan–Fev | sim | **estimativa** | 131 fichas reconstruídas do SAP no 1º semestre (jan 59, fev 15); TH4 real; 73 fichas com o fim da trançagem depois do início da cobertura |
| Mar–Abr | sim | **estimativa** | operador 63 a 69% estimado |
| Mai | sim | **estimativa** | 33% estimado (Mandril, Trançagem e Cabine com 22 a 26%, Cobertura 48%, Debandagem 63%) |
| Jun–Out | **sim** | **sim** | ficha limpa; trançagem 89 a 93% do Excel (buraco conhecido em TH1, TO4, TM4 e TH5) |
| Nov | parcial | parcial | 6 dias, 4 produtivos |

---

## Parte 2. Operadores no ano (mesma lógica das medidas `Fluxo · Pessoas ...`)

**Lógica reproduzida do `gerar_medidas_paginas_fluxo.py`:**
- **Pessoas da etapa:** pares distintos (etapa, dia, pessoa) nos dias produtivos ÷ número de dias produtivos. O dia sem apontamento conta 0.
- **Pessoas nas 8 Etapas:** pares distintos (dia, pessoa) ÷ dias produtivos. A mesma pessoa em 2 etapas conta 1 vez.
- **Máx:** maior dia do período.
- **m/pessoa:** m/dia ÷ pessoas/dia.
- **Turno:** pelo fim de cada etapa.
- **Não há filtro de status:** fichas Canceladas entram, e um operador "0" ou com código conta como pessoa.

Dias produtivos: jan 21, fev 21, mar 26, abr 21, mai 24, jun 22, jul 7, ago 24, set 23, out 23, nov 4.
CSV: `Visibilidade_pessoas_BI_mes_etapa_turno.csv`, com mês, turno, etapa, pessoas/dia, máx, m/dia, m/pessoa e % estimada.

### 2.1 Pessoas por dia (todos os turnos), como o BI mostraria

| Mês | Mandril | Tubo | Tranç. | Cobert. | Band. | Vulc. | Deband. | Cabine | **8 etapas (distintas)** | Soma das 8 | Confiável? |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Jan | 5,7 | 2,0 | 5,8 | 3,2 | 2,1 | 2,7 | 4,8 | 6,2 | 23,3 | 32,6 | não (94% estimado) |
| Fev | 5,2 | 2,0 | 5,2 | 4,5 | 2,1 | 2,0 | 4,4 | 6,4 | 22,8 | 31,8 | não (92%) |
| Mar | 6,2 | 2,0 | 4,8 | 5,1 | 2,6 | 1,8 | 5,2 | 5,2 | 22,4 | 33,0 | não (95%) |
| Abr | 5,2 | 2,0 | 6,4 | 2,5 | 2,6 | 2,1 | 3,8 | 7,4 | 24,2 | 32,0 | não (88%) |
| Mai | 3,2 | 2,5 | 6,4 | 2,7 | 3,8 | 2,8 | 4,0 | 5,8 | 22,5 | 31,1 | estimativa (55%) |
| Jun | 2,8 | 2,1 | 6,0 | 2,5 | 3,2 | 2,2 | 2,7 | 5,4 | 22,0 | 27,0 | sim |
| Jul | 3,1 | 2,0 | 5,4 | 2,0 | 2,4 | 2,1 | 2,0 | 3,4 | 18,3 | 22,6 | sim (7 dias) |
| Ago | 2,8 | 2,2 | 5,8 | 2,2 | 3,0 | 2,0 | 2,3 | 4,3 | 20,6 | 24,8 | sim |
| Set | 2,6 | 2,1 | 6,6 | 2,2 | 2,7 | 1,7 | 2,4 | 4,8 | 21,9 | 25,2 | sim |
| Out | 2,5 | 2,2 | **7,2** | 2,0 | 2,7 | 2,3 | 2,7 | 5,0 | 22,3 | 26,6 | sim |
| Nov | 2,5 | 2,0 | 4,8 | 1,8 | 1,8 | 2,0 | 2,5 | 3,5 | 18,0 | 20,8 | sim (4 dias) |

"% estimado" = fatia dos pares (etapa, dia, pessoa) que vêm de campo estimado ou com código.

- **Jan a mai é artefato da estimativa.**
  - O Mandril com 5 a 6 pessoas por dia e a Cabine com 6 a 7 (com "duplas") caem para 2,5 a 2,8 e 4 a 5 assim que o nome passa a ser apontado (jun).
  - A queda de "pessoas" de mai para jun é efeito da estimativa, não mudança de equipe.
- **m/pessoa (jun a out):**

  | Etapa | m/pessoa |
  |---|---|
  | Trançagem | 1.035 a 1.205 |
  | Cabine | 1.110 a 1.460 |
  | Bandagem | 2.080 a 2.730 |
  | Mandril | 2.290 a 3.260 |
  | Debandagem | 2.550 a 2.840 |
  | Cobertura | 2.760 a 3.670 |
  | Vulcanização | 2.620 a 3.860 |
  | Tubo | 3.010 a 3.670 |

  A Trançagem continua sendo a etapa com mais gente por metro.
- **Máx por dia (jun a out):** Trançagem 7 a 9, Cabine 6 a 7, Mandril 4 a 7.

### 2.2 Por turno (pessoas/dia, out): 1º / 2º / 3º

| Etapa | 1º / 2º / 3º |
|---|---|
| Trançagem | 3,9 / 3,3 / 1,0 |
| Cabine | 2,0 / 2,4 / 1,3 |
| Mandril | 1,6 / 1,3 / 0,7 |
| Tubo | 1,1 / 1,3 / 0,6 |
| Vulcanização | 0,8 / 1,1 / 1,1 |
| 8 etapas (distintas) | 11,8 / 11,4 / 5,6 |

A soma dos turnos passa do total (Trançagem 8,2 contra 7,2), porque a mesma pessoa aparece em 2 turnos no mesmo dia em 6 a 19% dos casos (jun a out).

**O 3º turno do BI está inflado por dois artefatos (out a nov):**
- **Hora extra do 2º turno:** a norma diz que o 2º turno vai até 23:20 com hora extra, mas o corte do turno no BI é 22:20. Das linhas que o BI põe no 3º turno, 80 são de pessoas do 2º turno (tabela) com fim entre 22:20 e 23:20, contra 128 de pessoas do 3º turno.
- **Vulcanização:** o fim da Vulcanização cai de madrugada (fim do ciclo da autoclave). 98 fins entre 00:00 e 05:20 têm operador do 1º ou do 2º turno.

**Conclusão:** "pessoas por turno" no 3º turno e na Vulcanização não serve como headcount.

### 2.3 Rotatividade e concentração (jun a nov, nomes reais)
CSVs: `Visibilidade_pessoas_rotatividade.csv` (membro = 3 ou mais fichas na célula no mês) e `Visibilidade_pessoas_concentracao.csv`.

**Células estáveis:**
- Spiral: João Carlos da Silva e Geraldo, iguais de jun a nov.
- Tubo: Edilson e Fabiano. Em out entrou o Victor (21 fichas de Tubo no 2º turno).
- Cobertura: João Carlos Francisco e Victor.
- Band/Vulc/Deband: Emerson, Benedito, Sirley e Gilberto.

**Células que giram:**
- Trançagem TM4-TO4: 2 a 5 nomes por mês, entram e saem Marcelo, Rafael, Juliano, Almir, Ederson e José Felisberto.
- Mandril: 4 a 8 nomes; Jean, Benilson, Ederson e Rogério aparecem e somem.
- Cabine: 7 a 11 nomes; Almir, Antônio Marcos, Ederson, José Aureliano, Felício e Diego entram e saem.
- Band/Vulc/Deband também recebe gente de fora: José Manoel e Rafael (2º turno) em jul e out, Ederson (3º turno).

**Concentração (fatia de fichas da pessoa que mais aponta, jun a out):**

| Etapa | Fatia da 1ª pessoa | Pessoas para 80% |
|---|---|---|
| Tubo | 46 a 54% | 2 |
| Cobertura | 46 a 52% | 2 |
| Debandagem | 46 a 60% (jul 27%) | 2 (jul 5) |
| Vulcanização | 37 a 83% | 1 a 3 (Sirley sozinha em set) |
| Trançagem | 16 a 33% | 5 a 7 |
| Cabine | 20 a 33% | 4 a 6 |

Novembro mostra saídas que são só falta de dias (6 dias): não leia como saída.

### 2.4 Pessoa em várias etapas no mesmo dia (dupla contagem)
- **Pessoa-dia em 2 ou mais etapas:** 27 a 38% de jan a mai (estimativa) e **12 a 20% de jun a nov**.
- **Combinações mais comuns:**
  - Vulcanização + Debandagem: 81.
  - Bandagem + Vulcanização: 66.
  - As três juntas: 47.
  - Bandagem + Debandagem: 43.
  - Cabine + Trançagem: 22 (Almir).
- **O BI evita a dupla contagem só em "Pessoas nas 8 Etapas"** (22,3 em out). A soma das 8 etapas daria 26,6, ou seja 4,3 pessoas por dia contadas duas vezes, quase todas no trio Band/Vulc/Deband.
- **Atenção:** o `LEIAME_v2.md` §3 diz que "pessoas no processo = soma das 8 etapas (a mesma pessoa em 2 etapas conta nas 2)", mas o código faz DISTINCT por dia e pessoa. **O código está certo; o LEIAME está desatualizado.**
- Os cartões por etapa contam a mesma pessoa em cada etapa. Somar cartões = dupla contagem.

### 2.5 Tabela de headcount nov/26 x ficha (01/10 a 06/11; 27 dias produtivos)
CSV: `Visibilidade_headcount_x_ficha_out_nov.csv` (fichas totais, dias, último dia e % no posto da tabela).

**Batem com a tabela (85% ou mais das fichas no posto):** Edilson, Fabiano, João Carlos Francisco, Victor (87%), Emerson, Benedito, José Felisberto, Benilson, Juliano, Geraldo, João Carlos da Silva e Andrey. Rogério fica em 84% (16 fichas de Band/Vulc/Deband no 1º turno).

**Não batem:**

| Pessoa | Tabela | Onde aparece na ficha |
|---|---|---|
| Marcelo | Bobinadeira 2º | 36 fichas de Trançagem no 2º turno (TH1-3 22, TM4-TO4 8); **última ficha em 23/10** |
| Ederson | Bobinadeira 3º | Band/Vulc/Deband 3º (27) e Cabine 3º (4); é o 3º turno real da Debandagem |
| José Manoel | Cabine 1º | Cabine 2º (54) e Band/Vulc/Deband 2º (19); 0% no posto da tabela |
| Diego | Facilitador 2º | Cabine 2º (46 fichas, 21 dias): é o operador de cabine do 2º turno |
| Antônio Marcos | Mandril 1º | metade Mandril (52), metade Cabine 1º (49) |
| Almir | TH6-7-TM1 3º | 55% no posto; Cabine 3º (13) e TH6-7-TM1 1º (8, ficha que termina depois das 05:20) |
| Rafael | TH6-7-TM1 2º | 73% no posto; TM4-TO4 (8) e Band/Vulc/Deband (7) |
| Tiago | Mandril 2º | 27 fichas no 3º turno |
| Sirley e Gilberto | Band/Vulc/Deband 2º | 79% no posto; o resto é 3º turno (hora extra e fim da autoclave). Gilberto tem 34 fichas de Cobertura no 2º turno |
| Raphael | Cabine 3º | 74% no posto; 12 fichas no 1º turno |
| Jean | TH5 | 11 fichas em 6 dias, mais Mandril que TH5 |
| Edson Castilho | Spiral 1º | 2 fichas, ambas no 2º turno |
| Genilson | Cabine 2º | 2 fichas |
| José Anderson | Cabine 2º | 12 fichas em 9 dias |
| Leandro | Bobinadeira 1º | 1 ficha, mas a Bobinadeira não tem etapa na ficha |
| José Cipriano | Processamento de Borracha | não tem etapa na ficha; não dá para conferir |

**Fora da tabela, com volume:**
- Felipe Augusto Rocha Pereira: 151 fichas de Mandril no 1º turno até 27/10.
- Felício: 27 fichas de Cabine no 2º turno até 23/10.
- Wesley: 2 fichas.

**Pessoas/dia por célula e turno (ficha, out a nov) contra a tabela:**

| Célula | Ficha (1º / 2º / 3º) | Tabela (1º / 2º / 3º) | Leitura |
|---|---|---|---|
| Band/Vulc/Deband | 2,5 / 2,1 / 1,9 | 2 / 2 / – | o 3º turno é Ederson mais os artefatos da seção 2.2 |
| Cabine | 1,8 / 2,3 / 1,3 | 2 / 3 / 1 | |
| Mandril | 1,6 / 1,3 / 0,6 | 1 / 1 / – | |
| TH6-7-TM1 | 1,3 / 1,0 / 0,8 | 1 / 1 / 1 | |
| TH1-3 | 0,9 / 0,8 / 0,3 | 1 / – / – | |
| Spiral | 0,6 / 0,9 | 2 / 1 | a ficha prova apontamento, não presença |

### 2.6 Conclusão da Parte 2
- **O BI de pessoas faz sentido de jun a nov** para:
  - pessoas distintas por dia por etapa, em média mensal;
  - m/pessoa e pessoas a cada 1.000 m por etapa (a Trançagem e a Cabine são as etapas com mais gente por metro);
  - "Pessoas nas 8 Etapas" (≈ 22 por dia em set e out);
  - quem aponta onde (desvio de célula).
- **Não serve para:**
  - jan a mai, onde o operador foi estimado pelo turno: é estimativa, e a série mostra uma queda falsa de mai para jun;
  - dez/25;
  - o 3º turno e a Vulcanização por turno;
  - headcount: é quem apontou, não quem estava presente;
  - comparação dia a dia.
- **Para o BI:**
  - marcar jan a mai como "estimado" no gráfico mensal de pessoas;
  - corrigir o texto do LEIAME;
  - considerar Canceladas fora;
  - o corte do 3º turno em 22:20 contra a hora extra até 23:20 precisa de decisão do William (fronteira de turno; passa pelo `revisor`).

---

## Parte 3. Refugo no ano

### 3.1 O que cada fonte mede
| Fonte | O que é | Período útil | Etapa? |
|---|---|---|---|
| `TiposErros` | refugo apontado na cabine, por código (A a P), em metros | fev a nov (jan tem 1 linha e 0 m; nov/25 e dez/25 têm 2 linhas) | não (código e máquina) |
| `defeito_tubo / _trancagem / _cobertura` da ficha | metros perdidos na etapa | o ano todo | sim (3 etapas) |
| `Refugo_Bobinadeira` | refugo de fio (arame) na bobinadeira, provavelmente em kg | mai a nov | não é mangueira |
| SAP (MB51, 101 dos usuários U445131/U452021, GRT4, unidade M, sem mandril) | refugo lançado no SAP | nov/25 a 03/11/26 | não |

### 3.2 Por mês (m), três caminhos e o PPM
CSV: `Visibilidade_refugo_PPM_BI_x_SAP.csv` e `Visibilidade_refugo_SAP_x_GMS_mes.csv`.

| Mês | TiposErros (dia ref. do Created) | BI `Refugo (m)` (data civil de `DataHoraRefugo`) | SAP refugo | Defeito na ficha (tubo + tranç. + cob., ≤ 100 m) | PPM BI | PPM SAP | Faltou / sobrou SAP x GMS (por material) |
|---|---|---|---|---|---|---|---|
| Jan | 0 | – | 619 | 1.926 | – | 3.769 | 0 / 618 (só SAP) |
| Fev | 685 | **110** | 755 | 1.838 | **700** | 4.144 | 97 / 159 |
| Mar | 1.183 | 1.055 | 577 | 2.295 | 5.513 | 3.307 | **613** / 14 |
| Abr | 928 | 956 | 578 | 1.695 | 6.360 | 3.052 | **352** / 3 |
| Mai | 1.069 | 1.088 | 1.197 | 2.246 | 6.383 | 5.727 | 112 / 239 |
| Jun | 1.362 | 1.376 | 1.619 | 2.341 | 8.372 | 10.645 | 0 / 181 |
| Jul | 369 | 373 | 298 | 537 | 11.724 | 10.784 | 1 / 5 |
| Ago | 1.058 | 1.062 | 1.145 | 2.000 | 6.930 | 7.930 | 0 / 83 |
| Set | 2.204 | 2.215 | 2.246 | 1.861 | 14.385 | 12.631 | 0 / 29 |
| Out | 3.116 | 3.128 | 3.063 | 2.140 | 18.462 | **20.205** | 52 / 17 |
| Nov | 186 | 191 | 0 (SAP até 03/11) | 252 | – | – | 186 só no GMS (esperado) |

Leitura das colunas e dos meses:
- **Faltou/sobrou:** somados por material dentro do mês, nunca entre materiais. No ano: faltou 495 m e sobrou 1.105 m, em 58 materiais.
- **SAP por mês:** a coluna SAP vem do casamento por OP (mês = o mais cedo entre o SAP e o GMS). Pela data de lançamento, o SAP pode mudar ±100 m por mês.
- **PPM:** o do BI é ruim ÷ (bom + ruim), com o "bom" vindo da extração da ficha. O do SAP é refugo ÷ produção boa do SAP. A meta do BI é 3.900.

**O que fecha:**
- **SAP x TiposErros de jun a out:** 93% das OPs batem com diferença de até 0,5 m. A diferença líquida por material é pequena (sobrou 181 m em jun, 83 em ago, menos de 70 nos outros meses). O SAP é alimentado pelo `TiposErros`.
- **Turno Erro x hora do Created:** batem em 99%.
- **Máquina do TiposErros x máquina da ficha (mesma OP):** batem em 99,1%.
- **Produção boa:** SAP x extração da ficha ficam a ±4% de jun a out (jan −17%).

**O que não fecha:**
- **Nov/25 a jan:** refugo só no SAP (1.335 m), e o `TiposErros` não era usado. **O BI mostra refugo zero em jan.**
- **Fev a abr:** o GMS tem mais que o SAP: 1.062 m faltaram lançar (fev 97, mar 613, abr 352).
- **Fev no BI:**
  - 355 linhas de fev (600 m) não têm `DataHoraRefugo`, e o BI liga o refugo ao calendário por essa data.
  - Por isso fev aparece com 110 m e PPM de 700 no BI, contra 4.144 no SAP.
  - No ano, 358 linhas e 643 m ficam fora de qualquer filtro de data.
- **Datas trocadas:** 96 linhas têm `DataHoraRefugo` diferente do dia do Created (−266, −178, +27 dias: dia e mês trocados?). 6 m caem em **dez/2026**, no futuro.
- **Refugo de etapa (`defeito_*`):** soma ~2.000 m por mês e **não está no BI de refugo nem no SAP**.
  - De jun a out deu 8.173 m, contra 8.105 m do `TiposErros`; a correlação por OP é 0,57.
  - Não dá para afirmar se é o mesmo refugo registrado duas vezes (na etapa e de novo na cabine) ou um refugo diferente.
  - Se for diferente, o refugo real é cerca do dobro e o PPM do SAP também fica subestimado. **Pergunta para o William e a qualidade.**
- **Valores de digitação:** `defeito_cobertura` tem 111.111 e 50.299 (jan e jul); o BI já zera acima de 100.

**PPM subindo, real ou registro?**
- O PPM no SAP passa de 3 a 4 mil (jan a abr) para 10 mil (jun) e **20 mil em out**.
- A alta vem dos códigos:
  - C (Caroço/Ondulação): 1.242 m em out, contra ~300 por mês antes.
  - B (Set Up/Alimentação de fio): 697 m, contra ~100.
  - P (não identificado): 109 m.
- Ela coincide com a cabine nova (`cabine_teste` L1/L2 desde 25/09), e o refugo de etapa (`defeito_*`) ficou estável em ~2.000 m por mês.
- **Não dá para afirmar se é piora de qualidade ou registro mais completo.** O SAP não é prova independente, porque ele é lançado a partir do GMS.

**Por máquina, turno e código:**
- **Máquinas (out):** TH6 961 m, TH7 563, TH1 336, Spiral 276, TM1 211, TM4 202, TH3 191, TO4 144, TH2 120, TH5 111.
- **Turnos (out):** 1º 994 m, 2º 1.557 m, 3º 566 m.
- **Códigos no ano:**

  | Código | m |
  |---|---|
  | C Caroço/Ondulação | ~3.520 |
  | O Pontas | ~2.390 |
  | A Quebra de fio | ~1.745 |
  | B Set up/Alimentação | ~1.570 |
  | G Falha na bandagem | ~1.250 |
  | E Trança aparente | ~1.240 |

- **Linhas duplicadas inteiras:** 102 (62 m), somadas pelo BI.

### 3.3 O BI de refugo faz sentido?
Medidas: `Refugo (m)` = SUM(`TiposErros[Quantidade]`) pela `DataRefugo`; `Refugo PPM` = ruim ÷ (`Metragem Produzida` + ruim) × 10⁶; `Meta Refugo PPM` = 3.900; `Total Refugos` = COUNTROWS.
- **Faz sentido de mai a out** como tendência e Pareto por código: os metros batem com o SAP a ±10% (jun −15%, jul +25% com pouco volume). O PPM do BI fica 9 a 21% abaixo do SAP em jun e out e 14% acima em set, por base e por data.
- **Mar e abr:** o BI mostra 1,6 a 2 vezes o SAP. É refugo do GMS que não foi lançado no SAP, e o SAP é a verdade.
- **Não faz sentido:**
  - **jan** (zero);
  - **fev** (110 m, por causa da data vazia);
  - qualquer comparação "PPM x meta" sem dizer que o refugo de etapa está fora;
  - `Total Refugos` e `Refugos por Mangueira`, que contam apontamentos (linhas), não metros.
- **Risco não verificado:** `Refugo Bobinadeira` usa `VALUE(QuantidadeRefugo)` com o modelo em pt-BR. Se a coluna for texto, "18.3" pode virar 183. A tabela não está no snapshot TMDL; conferir no modelo vivo.
- **Correções sugeridas para o BI:**
  - data do refugo = Created com a regra das 05:20 (resolve fev e as datas trocadas);
  - remover as linhas duplicadas;
  - rotular jan como "sem apontamento no GMS";
  - decidir se o `defeito_*` entra (e como) no PPM.

### 3.4 O que não consegui cruzar
- Refugo por **etapa** no `TiposErros`: não tem campo de etapa, só código, máquina e turno.
- `Refugo_Bobinadeira` x SAP: é fio, provavelmente em kg, e a regra do `COMO_USAR` só cobre mangueira em M. Fica só como série: mai 1.017, jun 1.204, ago 1.514, set 1.852, out 1.742 por mês. Alimentação de máquina (bobinadeira e trançadeira) e Set up da Espiral somam ~60%.
- `RegistrosInspecao`: só 4 linhas têm código de defeito. Não serve para conferir o refugo.
- `RefugoExtrusora_estrutura` (extrusora de mandril): não há export.

---

## Parte 4. Hora-Hora: o que falta para ter visibilidade

**Base:** 30.000 linhas, IDs de 2347 a 32808, Title de 02/02 a 06/11.
- **O export bateu no teto de 30 mil e cortou janeiro e o dia 01/02**, que não puderam ser diagnosticados. Para ler janeiro, exportar por faixa de ID.
- 462 IDs da faixa não existem: são itens que foram para a lixeira.
- Usei o **Title** como data. A coluna `Data` vem 1 a 5 dias antes em **6.403 linhas** (fev inteiro, mar 1.799, abr 677, mai 242). O motivo provável é fuso; os casos de −2 a −5 dias são erro de verdade.
- O BI usa `Data` (`type date`) e **não filtra Status nem remove duplicados**.

### 4.1 Diagnóstico
**a) Cobertura: turnos com Excel > 0 e nenhuma linha no Hora-Hora**
CSVs: `Visibilidade_horahora_cobertura.csv` e `Visibilidade_horahora_lacunas_turno.csv` (528 turnos, 169.920 m).

| Mês | 1º turno | 2º turno | 3º turno | Hora-Hora ÷ Excel (metros, todos os turnos) |
|---|---|---|---|---|
| Mar | 28 (8,2 mil m) | 7 | 18 (5,6 mil m) | 0,99 |
| Abr | **52 (16,4 mil)** | 8 | **41 (16,0 mil)** | 0,83 |
| Mai | 30 (10,1 mil) | 5 | **104 (37,5 mil)** | 0,77 |
| Jun | 22 (4,7 mil) | 3 | **98 (33,3 mil): nenhuma linha do 3º turno no mês** | 0,78 |
| Jul | 7 | 3 | 9 (2,1 mil): nenhuma linha do 3º turno | 0,96 |
| Ago | 9 (3,2 mil) | 6 | (sem 3º turno no Excel) | 0,97 |
| Set | 23 (7,4 mil) | 7 | 3 | 0,97 |
| Out | 20 (4,5 mil) | 14 | 10 | 0,97 |
| Nov (03–04) | 1 | 0 | 0 | 0,93 |

- **Cobertura por máquina e turno (mar a nov):**
  - 1º turno: **TH5 25%**, **TM4 79%**, Spiral 89%, TO4 89%; as demais ficam em 91 a 97%.
  - 2º turno: 82% a 100%.
  - 3º turno: 12 a 57%, porque mai a jul fica de fora.
- **Julho não é lacuna:** houve férias coletivas de 04 a 26/07. Os 7 dias produtivos (01, 02 e 27 a 31/07) têm Hora-Hora, e as ~900 linhas são o normal para 7 dias.
- **Dias produtivos sem nenhuma linha:** 15/03, 29/03 e 10/05 (domingos com ficha ≥ 3.000 m). O 02/02 também aparece vazio, mas foi cortado pelo teto do export.
- **Correlação semanal Hora-Hora x Excel por máquina e turno (ago a nov):**
  - 0,91 a 1,00 na maioria.
  - Exceções: **TH5 1º 0,37** (o Hora-Hora tem 44% dos metros), TM1 1º 0,69, TM4 1º 0,80, TO4 1º 0,83, Spiral 1º 0,86.
  - De mar a jul o 3º turno fica entre 0,26 e 0,87.
- **Turnos com Hora-Hora > 0 e Excel = 0:** 99 turnos, 28 mil m (mar a out). O Excel também tem buraco; a conferência precisa olhar os dois lados.

**b) Status**
- **10.135 linhas em Rascunho; 8.956 delas em dias passados (1.087 turnos).**
- Por mês:
  - fev 1.732 linhas (73 mil m);
  - mar 1.639;
  - abr 955;
  - mai 765;
  - jun 564;
  - jul 302;
  - **ago 2.580 (110,6 mil m, o 1º turno quase todo)**;
  - set 0;
  - out 247 (3º turno 183);
  - nov 172.
- **Não existe "Concluido" no export, só Finalizado e Rascunho.**
- O BI soma o Rascunho (metros certos). Mas em Rascunho a regra "Fechar turno" (ND/NT/CAP) não rodou: 3.064 das 6.968 janelas abaixo da meta e sem motivo estão em Rascunho.

**c) Duplicados (mesmo dia do Title, turno, máquina e janela)**
- 820 grupos, **821 linhas a mais**, das quais 843 linhas em grupos de fev.
- Combinações de status: Rascunho/Rascunho 545, Finalizado/Rascunho 248, Finalizado/Finalizado 26.
- **446 grupos têm Real diferente:** revisar item a item.
- **Efeito no BI, que não remove duplicados:**
  - +13.423 m de Real: fev +8,7 mil (~414 m/dia), abr +2,3 mil, ago +1,1 mil.
  - +163 h de parado.
- Lista: `Visibilidade_horahora_duplicados.csv`.

**d) Janelas das pontas do turno**
- **Grade vigente (rótulo e minutos):**
  - 1º turno: 05:20–06:00 = 40 e 13:00–13:57 = 57.
  - 2º turno: 13:47–15:00 = 63 e 22:00–22:20 = 41.
  - 3º turno: 22:20–23:00 = 19 e 05:00–05:20 = 20.
- `Minutos` só existe desde 03/09: fev a ago estão 100% sem ela, set 15% sem ela.
- **Minutos diferente do rótulo:** 279 linhas.
  - 22:00–22:20 com 20 min: 211 linhas, de 03/09 a 05/11.
  - 22:20–23:00 com 40 min: 61 linhas, de 21/09 a 05/11.
  - 13:47–15:00 com 73 min: 7 linhas, 03 e 04/09.
  - É a mistura do regime 22:41 com o 22:20 (MEL-250). O BI corrige 13:00–13:57 e 13:47–15:00, mas não esta mistura.
- **Rótulos fora da grade:** 148 linhas.
  - 89 com "22:20–23:20" no 2º turno (grade antiga com hora extra).
  - 13 com "04:20–05:20".
  - 46 com janela de outro turno (set).
- Grupos de turno e máquina completos: 87 a 100% por mês.

**e) Meta Hora inflada (Meta por hora ÷ P/D do Excel, mediana)**

| Máquina | mar a ago | set a nov |
|---|---|---|
| **Spiral** | **3,9×** | **3,9×** (nunca foi corrigida) |
| **TO4** | **2,4×** | 1,0× |
| **TH1** | 1,2× | **2,5×** (duas passadas, MEL-241) |
| **TH3** | 1,2× | **1,5×** |
| Demais | ~1,2× (meta antiga, MEL-106) | ~1,0× |

- **Efeito na "perda" (Meta − Real) que o BI mostra, m por dia de lançamento:**

  | Máquina | Período | Com a meta do Hora-Hora | Com a meta pelo P/D do Excel |
  |---|---|---|---|
  | Spiral | mar a ago | 3.970 | 891 |
  | Spiral | set a nov | 4.687 | 1.065 |
  | TH1 | set a nov | 818 | 368 |
  | TH3 | set a nov | 960 | 526 |
  | TO4 | mar a ago | 995 | 327 |

  **Ordem de grandeza: 4,6 mil m/dia de perda fictícia de set a nov, e 5,3 mil de mar a ago.**
- **Efeito no Tempo Parado: pequeno** (−2% no total; −14% em TH1 e TH3 de set a nov). Quase todo o parado sintético é de janela inteira com Real = 0, onde a meta não muda nada.

**f) Tempo Parado sintético e motivo**
- **Janelas parciais (0 < Real < Meta) com Parado exatamente = min(Minutos, Minutos × (Meta − Real) ÷ Meta):**
  - O acaso daria ~10%: fev a ago ficam em 7 a 15%.
  - **Set 26%, out 56% (720 linhas, 290 h) e nov 99% (211 linhas).**
  - O app (ou a higienização de 23/10) passou a preencher o parado pela meta: **em nov o Tempo Parado das janelas parciais não é medido, é calculado.**
- **"Motivo Não Declarado":** 766 linhas, 398 h (set 447, out 293, nov 26).
- **Fev a ago:** 6.968 janelas abaixo da meta e sem motivo, e ~7.900 com Parado 0 abaixo da meta. A decisão em vigor é não mexer de jan a 03/09.
- Outras inconsistências:
  - Parado > Minutos: 584 linhas (fev a ago).
  - Real = 0 e Parado = 0 com Meta > 0: 2.056 linhas até ago. A máquina não rodou e não há causa; a TM4 tem 407 e a Spiral 321.
  - Parado = janela toda com Real > 0: 97 linhas.
  - Motivo sem parado: 1.436 linhas.

**g) TH04 e célula vazia (à parte)**
- TH04: 477 linhas (fev 343, mar 125, ago 9).
  - O Excel tem TH4 com 2.078 m em mar.
  - **A TH4 parece real até mar; as 9 linhas de ago são erro.**
- Célula vazia: 103 linhas.
- O BI soma as duas, porque não filtra máquina.

### 4.2 Lista priorizada de correções na origem (só listas; nada gravado)

| # | O quê | Linhas | Impacto em m/dia | Impacto em m de perda e no parado | Risco | Quem decide |
|---|---|---|---|---|---|---|
| 1 | **Rascunho de out e nov:** fechar os turnos (regra ND/NT/CAP; o `Minutos` existe) | 419 linhas, 3º turno quase todo (`Visibilidade_horahora_rascunho_passado.csv`) | metros já contam | causa do 3º turno recente sai de "sem motivo" | baixo | rotina (com "Libero") |
| 2 | **Duplicados idênticos para a lixeira; os com Real diferente vão à revisão** | 821 a mais (374 grupos iguais, 446 diferentes) | −13,4 mil m de Real somado a mais (fev −414 m/dia) | −163 h de parado | baixo para os iguais; médio para os diferentes | William (desempate: Finalizado, depois maior ID) |
| 3 | **Meta da Spiral** (3,9× o P/D) e **meta das duas passadas** (TH1 2,5×, TH3 1,5× desde set; TO4 2,4× até ago) | Spiral ~1.976, TH1 ~851 e TH3 ~651 desde set, TO4 ~1.605 até ago | 0 | −3,6 mil m/dia de perda fictícia na Spiral; −0,9 mil em TH1+TH3; −0,7 mil na TO4 (mar a ago); parado −2% | médio: muda a aderência histórica; melhor corrigir no app daqui para a frente e criar uma "Meta BI" pelo P/D | **William (MEL-241 adiada; Spiral)** |
| 4 | **Lacuna do 3º turno, abr a jul** | 252 turnos sem linha (abr 41, mai 104, jun 98, jul 9) | 1,5 mil m/dia sem causa em mai e jun (37,5 e 33,3 mil m) | não há como ratear a perda desses turnos | **alto se recriar janelas sem evidência** | **William: registrar como lacuna ou criar a linha-resumo "Sem apontamento" com o Real do Excel** |
| 5 | **Lacuna do 1º turno na TH5, TM4 e TO4** (apontamento, não dado) | TH5 1º 25% de cobertura; TM4 1º 79%; abr com 52 turnos no 1º | 0,3 a 0,7 mil m/dia sem causa (abr 16,4 mil m) | – | baixo (é cobrança no chão de fábrica) | supervisão |
| 6 | **Parado sintético e "Motivo Não Declarado" (set a nov)** | 1.254 janelas parciais calculadas + 766 MND | 0 | 398 h sem causa; o parado das janelas parciais vira espelho da meta | médio: não dá para recuperar a causa | **William: aceitar e rotular "estimado" no BI; o app deveria exigir o motivo, não calcular** |
| 7 | **Data ≠ Title** | 6.403 (5.583 com −1 dia, provável fuso; 820 com −2 a −5) | desloca o dia e, nas viradas de mês, o mês | – | baixo-médio: conferir antes no BI um dia de fev | William |
| 8 | **Rascunho de fev a ago, Minutos e rótulos fora da grade, TH04 em ago, célula vazia** | 8.537 Rascunho; 279 Minutos ≠ rótulo; 148 rótulos; 9 + 103 | ~0 | só consistência | baixo; fev a ago "não se mexe" (decisão de 28/10) | William |

**Decisões que precisam do William:**
1. Meta da Spiral e das duas passadas (MEL-241).
2. Lacuna do 3º turno de abr a jul: registrar ou recriar.
3. Desempate dos duplicados com Real diferente.
4. Parado sintético: aceitar como "estimado" ou mudar o app para exigir o motivo.
5. TH4 real até mar.
6. Fronteira 22:20 x hora extra até 23:20 (pessoas no 3º turno).
7. Se o `defeito_*` da ficha entra no refugo.

**Hora-Hora pronto para quê, hoje:**
- **Metros:** confiável em ago a nov e em mar (≥ 96% do Excel nos 1º e 2º turnos, exceto TH5 1º e TM4 1º).
- **Causas de parada:** não é confiável em nenhum mês.
  - Fev a ago: sem `Minutos`, meta antiga e janelas sem motivo.
  - Set a nov: parado calculado e "Motivo Não Declarado".
  - Use a fatia de causas só em agregado e com a ressalva.

---

## O que não deu para concluir
- **Janeiro do Hora-Hora:** cortado pelo teto do export.
- **Fevereiro no Excel:** layout diferente, não lido.
- **Refugo de etapa (`defeito_*`):** se é o mesmo refugo da cabine ou outro.
- **PPM em alta desde set:** se é qualidade pior ou registro melhor.
- **O fuso da coluna `Data` do Hora-Hora no BI:** precisa testar um dia de fevereiro no Desktop.
- **Excel de set do Mandril:** 169.239 contra 161.604 do relatório de 05/11.
- **Unidade do `Refugo_Bobinadeira` e o efeito do `VALUE` em pt-BR:** não verificáveis sem o modelo vivo.
- **Presença das pessoas:** a ficha prova apontamento, não presença.
