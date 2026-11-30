# Defesa do TCC (GMS): versão no padrão UNISAL

Esta é a mesma apresentação da qualificação (fundo branco, 4:3, logo UNISAL, fios azul e vermelho, numeração x/14), agora com o conteúdo da defesa. Nada de visual novo: os slides são cópias dos da qualificação, com o texto trocado.

- Original editável: Google Slides `GMS_Defesa_Padrao_UNISAL` no Drive (https://docs.google.com/presentation/d/1sNQD6zqnsZW47gxpcFA5wx6MIDaRT2NPSdoV00YKKbg/edit)
- Cópias exportadas: [GMS_Defesa_Padrao_UNISAL.pptx](GMS_Defesa_Padrao_UNISAL.pptx) e [GMS_Defesa_Padrao_UNISAL.pdf](GMS_Defesa_Padrao_UNISAL.pdf)
- A fala abaixo é a mesma que está nas notas do apresentador.
- O deck escuro de 48 slides (`../GMS_Defesa.pptx`) e o roteiro dele (`../roteiro.md`) ficam como estavam.

Para editar, mexa no PPTX desta pasta e exporte o PDF de novo (o Google Slides está desatualizado desde 30/11).

## Mapa

| Slide | Título | Base na qualificação | Tempo | Acumulado |
|---|---|---|---|---|
| 1 | Capa (com a logo do GMS) | capa | 0:40 | 0:40 |
| 2 | O problema | O problema | 2:15 | 2:55 |
| 3 | O método | cópia de A solução | 1:45 | 4:40 |
| 4 | A solução: GMS | A solução | 2:00 | 6:40 |
| 5 | Arquitetura de dados | figura do Apêndice A | 1:00 | 7:40 |
| 6 | Implantação e expansão | Cronograma | 2:00 | 9:40 |
| 7 | Evolução do GMS | cópia de A tese, com 8 telas | 1:00 | 10:40 |
| 8 | Demonstração ao vivo | três cartões de passo | 3:40 | 14:20 |
| 9 | Resultados | Resultados | 2:15 | 16:35 |
| 10 | Aderência ao modelo MES | Aderência ao modelo MES | 0:50 | 17:25 |
| 11 | Próximos passos (Forest City) | Quadro 8 do TCC | 1:15 | 18:40 |
| 12 | A tese | cartões antes e agora | 0:45 | 19:25 |
| 13 | Referências | Referências | apoio | |
| 14 | Muito obrigado (logo do GMS e 80 nomes) | Muito obrigado | 0:20 | 19:45 |

Fecha em cerca de 19:45, o que deixa uns 15 segundos de folga num tempo de 20.

Mudanças de 30/11: saiu o cartão "Toque de 48 px" do método; os cartões de limitações deram lugar à tabela de Forest City (as limitações ficam só na fala, se a banca perguntar); entrou o slide da arquitetura de dados; demonstração e tese ganharam cartões; logo do GMS na capa e no encerramento; um carretel do GMS ao lado do número da página fecha um pouco a cada slide (cheio no 14). Estas mudanças foram feitas direto no PPTX: o Google Slides do Drive ficou na versão de 29/11.

## Fala

### 1 · Capa (0:40)
[Bom dia / Boa tarde.] Meu nome é William Nathan Ribeiro de Amorim, e este é o meu trabalho de conclusão de curso: Digitalização de Processos em Manufatura Multinacional, a implementação de um MES via ecossistema low-code. O sistema se chama GMS, Guaratinguetá Manufacturing System. Na qualificação eu mostrei a proposta e os primeiros resultados; hoje mostro o sistema completo, o que ele mediu e o que ainda não prova.

### 2 · O problema (2:15)
Tudo o que a célula sabia sobre si mesma estava escrito numa ficha de papel: a OP, a metragem, quem fez, em que turno. Nunca faltou dado. O que faltava era o caminho.

**Um a dois dias:** era esse o tempo que a informação levava da estação até a supervisão. A ficha rodava as oito etapas e voltava com graxa, às vezes rasgada. No turno seguinte, alguém digitava tudo numa planilha, e só depois o apontamento ia ao SAP. Três paradas, e nenhuma acrescentava informação: era o mesmo dado, copiado.

Isso tem nome na literatura: **cegueira operacional**. A gestão não acompanhava o turno, reagia ao dia anterior. Calcular OEE era inviável, e conferir uma OP fechada custava uma manhã.

A tese sai daqui: **o dado já existia; o custo era chegar até ele.** E esse custo aparece em três planos: tempo, visibilidade e conexão.

### 3 · O método (1:45)
Antes de escrever qualquer tela, fui ver o trabalho onde ele acontece: o Gemba Walk. **Duas semanas, nos três turnos, doze processos mapeados.** Em cada um, eu anotava o que o operador escrevia, o que consultava e para onde a ficha seguia.

O desenvolvimento seguiu o RAD em ciclo diário: de manhã na estação, à tarde desenvolvendo, e no turno seguinte a versão nova já estava em uso.

O low-code foi **por restrição, não por preferência**: a governança de TI limita o que não foi homologado, e o Power Platform já estava. Isso evita o Shadow IT, mas não evita a dívida técnica.

Uma decisão de tela: quando o dado diverge do cadastro, a tela avisa e deixa seguir. **Avisar, não bloquear.** Só a metragem em branco ou zero impede o envio, porque aí o dado não existe.

### 4 · A solução: GMS (2:00)
A solução: o evento capturado na origem. O operador registra na estação, o GMS valida ali mesmo, e o dado aparece na lista no instante do registro e no painel de TV em até dois minutos, que é o ciclo de recarga da tela.

São quatro camadas, todas do Power Platform: coleta no Power Apps, dados no Microsoft Lists, orquestração no Power Automate e análise no Power BI. Uma regra: **o cálculo pesado não roda no tablet**; o Power Automate executa em horário agendado e grava o resultado pronto.

Na ISA-95, o GMS fica no nível 3 e conversa com o SAP, no nível 4. As máquinas, níveis 1 e 2, ainda não alimentam o sistema por sensor: **por isso o dado nasce do apontamento do operador.**

E tratei o aplicativo como software: norma escrita, diário de decisões e código das telas versionado.

### 5 · Arquitetura de dados (1:00)
Por dentro, o dado segue um caminho em camadas. As fontes são as listas do SharePoint, cerca de 28, o Excel de dados mestres e o export do SAP. No Bronze ficam as consultas de origem; na Prata, a tipagem, o unpivot para OP por etapa, a data de referência e o turno.

No Ouro, o modelo semântico em estrela: no centro, o fato Etapas, **uma linha por OP e etapa**, cercado por Calendário, Turno, Etapa, OP, Mangueira, Posto e Colaborador. Dali saem as medidas: tempo de ciclo por etapa, lead time da OP, índice de gargalo, idade da OP na etapa e o Hora-Hora contra a meta.

### 6 · Implantação e expansão (2:00)
Agosto de 2025: Gemba Walk e início. Outubro: as primeiras telas em produção, ainda ao lado do papel. De fevereiro a maio de 2026, papel e digital correram em paralelo, com comparação diária, e em maio a ficha deixou de circular. **Nove meses do início até a ficha sair.**

De junho a outubro: a qualificação, a norma escrita, o Kaizen Award, o painel de TV e a conferência diária com o SAP. Hoje o sistema alcança cinco áreas: Manufatura, Qualidade, Planejamento, Logística e Engenharia.

Desses nove meses, dois foram de desenvolvimento e sete de implantação. **A barreira foi a adoção, não a técnica**, como Atkin e colegas descrevem: a célula só passou a confiar no sistema quando os números bateram com o que se via no chão.

### 7 · Evolução do GMS (1:00)
E é assim que ele foi ficando, em telas reais. Começa na pilha de fichas: era isso que circulava pela célula. Em novembro de 2025, a primeira versão, só com Painel e Setores, e logo a visão geral com a fila de cada etapa. Em março de 2026, o primeiro Power BI, com o volume e o Hora-Hora. Em maio, o volume diário por processo: é quando o papel sai da célula. Em julho, o Painel de Supervisão, com as OPs paradas há mais de três dias e o refugo do dia. Em agosto, as paradas por motivo no BI. E em setembro, o Layout Vivo: a célula inteira numa tela só. **Cada uma dessas versões entrou em uso no turno seguinte**, que é o ciclo RAD que eu mostrei no método.

Imagens do slide (ordem): foto da pilha de fichas (`GMS/Midia_fabrica/20260121_135601.jpg`, recortada), home de 19/11/2025, visão geral de 24/11/2025, BI de 30/03/2026, volume diário de 12/05/2026, painel de supervisão de 01/07/2026, BI de paradas de ago/2026 e Layout Vivo de 24/09/2026. As telas vieram do Drive (IMG-2026…-WA00xx.jpg). Na reserva, sem entrar no slide: a home nova de 27/03/2026 (`GMS/Telas/prints_2026-03`) e o Hose Production Plan.

### 8 · Demonstração ao vivo (3:40)
**Entrada:** Agora, ao vivo. Vou pegar o tablet, e vocês acompanham pelo que eu descrever. São três coisas.

**Passo 1 · apontar uma etapa (cerca de 1:10).** Abro a tela da etapa, escolho a OP na lista que vem do plano, digito a metragem e aponto. Se eu errar a medida, a tela avisa e deixa seguir; metragem em branco ou zero, não.

**Passo 2 · ver o painel reagir (cerca de 1:10).** No painel da Célula, o apontamento já está na fila da etapa. Na lista, no instante; na TV, em até dois minutos.

**Passo 3 · achar uma OP (cerca de 0:50).** Abro a consulta e procuro uma OP. No papel, isso custava uma manhã; aqui ela aparece com o estado e o histórico.

**Saída:** O dado não mudou: mudou o custo de chegar até ele. Vamos ver o que isso produziu.

[Se a rede cair: narre os três passos com este slide na tela e siga. O roteiro detalhado da demo está em `../demo_tablet.md`.]

### 9 · Resultados (2:15)
Os três planos do começo, agora com evidência. No tempo: o que levava de um a dois dias fica na lista no instante e na TV em até dois minutos. Na visibilidade: toda etapa tem a fila à vista, com a idade de cada ordem. Na conexão: a conferência com o SAP sai todo dia, de terça a sábado.

**Conferi contra fontes que eu não controlo.** No SAP, numa análise de um mês, 96,4% das OPs do GMS também estavam lá; é cobertura, não garantia de que o SAP esteja certo. No sensor da única máquina que tem um, por quinze dias, o apontamento erra cerca de nove minutos por hora, para mais ou para menos, sem tendência: viés próximo de zero.

Ao medir na origem, **o sistema auditou os próprios indicadores**: o volume da célula era contado 8,3 vezes, porque o mesmo metro era somado em cada etapa, e 74% da parada da Montagem era tempo excedido.

O dossiê do Kaizen traz 36 vezes, 87,5% e 97%. **Leio com reserva:** são estimativas da equipe, sem cronometragem.

### 10 · Aderência ao modelo MES (0:50)
O modelo MESA-11 lista onze funções de um sistema de execução. Seis implementadas, uma em expansão, duas parciais e duas fora do escopo. **Nenhuma função mudou de situação desde a qualificação: mudou a prova.** A análise de desempenho segue em expansão enquanto o OEE usar velocidade cadastrada e a acurácia estiver conferida em uma só máquina.

### 11 · Próximos passos: Forest City (1:15)
Para frente: Forest City, na Carolina do Norte, ainda sem data nem escopo fechados. A arquitetura em camadas não depende do país; o que muda são os pontos em que o Brasil deu defeito, e cada um virou requisito lá. A data com dia e mês invertidos vira leitura em formato fixo; o decimal 0,254 lido como 254 vira leitura fixa em en-US; o fuso de −3 h vira parâmetro, com o horário de verão do Eastern Time; e ainda o idioma, a grade de turnos e a conferência com o ERP da planta. **Internacionalizar não é traduzir rótulo.**

Em construção: OEE por hora e o simulador de demanda contra pessoas; depois, sensores, Dataverse e genealogia entre lotes.

[Se a banca perguntar das limitações: a acurácia foi medida em uma só máquina, por quinze dias, e o Hora-Hora passou dos limites do SharePoint, o que motivou o pedido de migração para o Dataverse.]

### 12 · A tese (0:45)
A mangueira não cria pressão: leva a força até onde o trabalho acontece. O GMS não cria o dado: leva o dado até quem decide. **Não criamos o dado: ele já existia.** O que mudou foi o custo de chegar até ele, que se reduziu a quase nada, no tempo, na visibilidade e na conexão.

### 13 · Referências (apoio)
Não precisa falar; fica disponível se a banca pedir.

### 14 · Muito obrigado (0:20)
Obrigado. Este trabalho tem um nome na capa, mas foi construído por todas estas pessoas: quem apontou, testou, reclamou e ajudou a melhorar cada versão. Agradeço também ao meu orientador e ao meu coorientador. **Fico à disposição da banca.**

No slide: 80 nomes (primeiro e último nome, em ordem alfabética), "e a todos os operadores dos três turnos da célula" e a orientação.
