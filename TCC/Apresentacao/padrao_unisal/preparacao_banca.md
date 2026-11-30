# Preparação para a banca (defesa do TCC II)

Base: deck `GMS_Defesa_Padrao_UNISAL.pptx` (14 slides, versão do GitHub de 30/11, commit `aedc61c8`), `roteiro.md` desta pasta e o texto `../../Fase2/TCC_GMS_Fase2.md`.

**Arquivo para abrir no dia:** o PPTX (ou o PDF) **desta pasta**. Não abra o deck escuro de 48 slides (`../GMS_Defesa.pptx`) nem o Google Slides do Drive, que ficou na versão de 29/11.

---

## 1. A tese em 30 segundos (para abrir resposta difícil)

> O dado já existia na ficha de papel. O que o GMS mudou foi o **custo de chegar até ele**, em três planos: **tempo** (de 1 a 2 dias para o instante na lista e até 2 min na TV), **visibilidade** (a fila de cada etapa à vista, com a idade da OP) e **conexão** (conferência diária com o SAP). E, ao medir na origem, o sistema **auditou os próprios indicadores**.

Quando a pergunta apertar, volte para essa frase: quase toda resposta cabe num dos três planos.

---

## 2. Números para saber de cor

| Número | O que é | Cuidado |
|---|---|---|
| 1 a 2 dias | atraso da ficha até a supervisão | linha de base relatada, não cronometrada |
| instante / ≤ 2 min | lista / painel de TV | o **Power BI** só atualiza até **8×/dia** (capacidade compartilhada) |
| 8 estações, 12 processos | estações da célula / processos mapeados no Gemba Walk | não confunda os dois |
| 2 semanas, 3 turnos | Gemba Walk | |
| 9 meses (2 dev + 7 implantação) | do início (ago/25) à retirada do papel (mai/26) | "a barreira foi a adoção" (Atkin et al., 2017) |
| 3 meses | papel e digital em paralelo (fev–mai/26) | comparação **qualitativa**: não contou divergências por campo |
| **96,4%** | OPs do GMS que também estavam no SAP (ago/26) | cobertura, **não** acurácia; aderência de metragem foi **83,4%** |
| ~85% | OPs com diferença zero GMS × SAP × refugo no mês seguinte | |
| **~9 min/h, viés ≈ 0** | erro médio absoluto do tempo parado × sensor (turnos fechados) | 1 máquina, 15 dias (1º a 15/out/26) |
| até 6% | total de parada dos turnos fechados × sensor (está no **resumo**) | é o total agregado, não o erro por hora |
| 17,5 → 9,5 min/h | erro no 3º turno: digitado → calculado pela produção | o cálculo entrou em 29/10/26 |
| **8,3×** | o volume da célula contava 8,3 vezes a saída real | o mesmo metro somado em cada etapa |
| 74% | da "parada" da Montagem era tempo excedido | |
| 10× | meta inflada pelo decimal lido em pt-BR | |
| 4,9% / 5,0% / 14,3% | meta inflada do Hora-Hora nos três turnos | |
| 75,1% → 85,9% | aderência do 3º turno só com a correção da meta | |
| 143 → 44 | textos de motivo de parada → motivos padrão | |
| +55% a +114% | ciclo medido acima do tempo padrão (mediana, mai–out/26) | o padrão usa velocidade nominal |
| 6 / 1 / 2 / 2 | MESA-11: implementadas / em expansão / parciais / fora | nada mudou desde a qualificação: "mudou a prova" |
| 36× / 87,5% / 97% | números do dossiê do Kaizen | **estimativa da equipe, sem cronometragem** |
| R$ 15,7 mil / R$ 38,6 mil | qualidade / custo da informação (dossiê, € → R$ a 6,00) | sem auditoria independente |
| 336 kg → 256 kg | papel das fichas por ano / já eliminado | levantamento do projeto |
| ~30 telas, 30+ listas, 250+ itens de backlog, 40 conceitos na norma | tamanho do sistema | |
| 7.663 linhas | YAML do Painel da Célula (a maior tela) | é o exemplo da dívida técnica |

---

## 3. Perguntas prováveis e resposta curta

Regra para todas: responda primeiro com o fato, depois com a ressalva. Você já escreveu as ressalvas no texto; a banca respeita quem as diz antes de ser perguntado.

### Sobre ser um MES e ser engenharia de computação

**"Isso não é só um aplicativo de formulário?"**
Não: ele cobre 6 das 11 funções do MESA-11 por completo (coleta, documentos, rastreio, qualidade, processo, despacho), fica no nível 3 da ISA-95 e concilia todo dia com o ERP no nível 4. Formulário não tem fila por etapa, despacho de OP nem conferência com o SAP.

**"Low-code em TCC de Engenharia de Computação?"**
Foi restrição de governança, não preferência. A engenharia está no que a plataforma não resolve sozinha: delegação de consulta (500/2.000 registros que somem sem aviso), cultura e separador decimal, fuso do *tenant*, concorrência de gravação, corrida entre carga e gravação, modelo estrela em camadas, Office Scripts em TypeScript, código das telas versionado em YAML. O Quadro 5 lista as classes de defeito; cada uma é um problema clássico de computação.

**"Por que não Dataverse desde o início?"**
O SharePoint estava homologado e o Dataverse exige licença e aprovação. Quando o Hora-Hora passou dos limites do SharePoint, isso virou o pedido de migração. É limitação declarada na 4.10.

### Sobre "tempo real"

**"O título fala em tempo real, mas o Power BI atualiza 8 vezes por dia."**
Concordo, e por isso o objetivo geral está "atendido em parte" na conclusão. O tempo real vale para a lista (no instante) e para o painel de TV (até 2 min, ciclo de recarga). O BI é análise, não acompanhamento do turno. Cuidado com a frase do slide 4, "disponível no mesmo segundo": diga "na lista, no instante do registro".

### Sobre a validação (onde a banca mais vai apertar)

**"Você desenvolveu e avaliou. Isso não enviesa?"**
Sim, e está na 4.10. Por isso a validação se apoia em fontes que eu não controlo: a extração do SAP é lançada por outros usuários, e o sensor mede a máquina sem passar pelo operador nem pelo app. A mitigação é parcial: a escolha das análises continua comigo.

**"96,4% é bom? E os 3,6%? E os 83,4% de metragem?"**
96,4% é **cobertura** (a OP existe nos dois), não acurácia. A diferença de metragem vem, em grande parte, de OPs que nunca passaram pela inspeção, de onde o GMS tira a metragem. Essa explicação vale no agregado, não OP a OP. No mês seguinte, cerca de 85% das OPs fecharam com diferença zero.

**"E se o SAP estiver errado?"**
Ele erra: a conciliação achou lance gravado na OP vizinha nos dois sistemas, refugo em duplicidade e refugo com material errado no ERP. Tomar o SAP como referência é **convenção** da conferência. Faltou e sobrou se somam por material, sem compensar um com outro.

**"9 minutos de erro por hora é 15% da hora. Isso é aceitável?"**
O erro por hora é alto, o viés não: ≈ 0 nos turnos fechados, sem tendência para mais ou para menos, e as paradas longas foram todas confirmadas pelo sensor. Por isso o total do turno fica a até 6% do medido (é o número do resumo). O erro por hora vem de duas coisas: o metrador registra a queda na janela seguinte, e o cálculo conta perda de velocidade como parada, o que o sensor (só liga/desliga) não vê.

**"Uma máquina, quinze dias. Dá para generalizar?"**
Não, e não generalizo: é a primeira medida de acurácia, e a comparação em outras máquinas está nos próximos passos. O que ela mostrou de geral é qualitativo: o apontamento digitado perde a parada curta e some onde o turno não é fechado, o que motivou calcular o tempo parado pela produção.

**"A comparação papel × digital não contou divergências?"**
Não. Foi diária e qualitativa; o critério era que as classes de defeito (data invertida, decimal, fuso, OP sem SAP) parassem de aparecer antes de retirar o papel. É uma fraqueza e o texto diz isso.

**"E os números do Kaizen, 36×, 87,5%, 97%?"**
São estimativas da equipe do Kaizen, sem cronometragem, e estão no slide com essa ressalva. O que o trabalho sustenta com dado próprio é o tempo de acesso e a auditoria dos indicadores.

**"Qual foi o ganho de produtividade?"**
Não foi quantificado, porque não se isola das outras mudanças do período. Novochadlo e Paladini (2024) mediram 12,3% com OEE de sensor; aqui não há dado para confirmar nem refutar.

### Sobre indicadores e decisões de projeto

**"Como o volume era contado 8,3 vezes se a célula tem 8 etapas?"**
O 8,3 não é "quantas vezes cada mangueira era contada". É a razão entre duas somas do mesmo dia (`GMS/GMS_Diario.md`, 10/09/2026): o KPI "PRODUZIDO" da tela Volume Diário somava os metros de todo evento de fim de etapa (45.578 m), e a saída real da célula foi de 5.472 m. No numerador entra também o material que passou por etapas naquele dia mas ainda não saiu da célula, por isso a razão passa de 8. Exemplo do diário: uma ficha fechou cinco etapas com 800 m cada e virou 4.000 m no KPI, para 800 m de mangueira. "O Sum estava certo; errado era o que estava sendo somado."
**Quem usava:** o indicador era do **próprio GMS** (tela Volume Diário), e o erro apareceu na conferência contra o que saiu da célula. É o melhor exemplo da tese: medir na origem obriga a conferir a definição do indicador, inclusive a sua.

**"Por que mediana e não média?"**
Poucas OPs esquecidas abertas numa etapa distorcem a média. No *lead time*, uso também o P90 para mostrar a cauda.

**"O ciclo está 55% a 114% acima do padrão. A célula é ineficiente?"**
Não dá para dizer: o padrão conta a máquina em velocidade nominal, e o ciclo apontado inclui troca de carretel, ajuste, parada e atraso no apontamento. A comparação documenta a diferença, não separa causas.

**"Por que o OEE é 'simplificado'?"**
OEE = disponibilidade × desempenho × qualidade (Nakajima, 1988). O desempenho depende da velocidade real, e eu uso a cadastrada; sem sensor nos níveis 1 e 2, o OEE não é medido de fato. Por isso a análise de desempenho fica "em expansão".

**"Avisar e não bloquear não deixa entrar dado ruim?"**
Bloquear por cadastro desatualizado faz o operador abandonar o sistema (Atkin; Kaasinen). O que não tem dado, metragem em branco ou zero, bloqueia. A divergência entra com aviso e fica auditável.

**"Rastreamento implementado, mas a genealogia é proposta?"**
O rastreio por OP e por carretel está implementado. O que falta é a genealogia N:N entre lotes. A ressalva está no Quadro 7.

### Sobre manutenção e riscos

**"E o *lock-in* no fornecedor?"**
É risco conhecido (Bock e Frank, 2021). A arquitetura em camadas não depende da ferramenta, e norma escrita, diário e YAML versionado tornam o sistema legível por outra pessoa. A dívida técnica das telas extensas continua.

**"E se você sair da empresa?"**
Norma com 40 conceitos, diário de decisões, backlog rastreável e código versionado. Diga também o que o texto admite: o diário original foi perdido e reconstruído, com um trecho aproximado. Se perguntarem, assuma e diga o que mudou depois (registro versionado).

**"Quem acessa o quê?"** ⚠
O texto (Quadro 2) diz: setor definido pelo e-mail corporativo e, **sem mapeamento, perfil de gestão**. Um avaliador de computação pode ver isso como falha aberta (*fail-open*). Resposta honesta: o acesso já exige conta autenticada no *tenant* da empresa e permissão nas listas do SharePoint; mesmo assim, o padrão seguro seria o perfil mais restrito, e isso entra como requisito em Forest City.

### Sobre contribuição e futuro

**"Qual é a contribuição do trabalho?"**
Três: (1) metodológica, manter *low-code* com disciplina de software; (2) conceitual, a lente do custo da informação, que levou à auditoria dos próprios indicadores (nenhum trabalho relacionado relata isso); (3) prática, usar o único sensor para **auditar** o apontamento humano, e não para substituí-lo.

**"O que muda em Forest City?"**
O Quadro 8: data mm/dd em formato fixo, decimal en-US, Eastern Time com horário de verão como parâmetro, idioma e norma em inglês, grade de turnos numa fonte única, ERP da planta. "Internacionalizar não é traduzir rótulo." Sem data nem escopo fechados.

**"O objetivo geral foi atingido?"**
Em parte, e o texto diz isso: o dado chega à lista no instante e à TV em 2 min, mas o BI depende do agendamento e a adesão do 3º turno ao Hora-Hora ainda é baixa.

---

## 4. Diferenças entre slide e texto (corrigir antes ou ter resposta pronta)

1. **Listas do SharePoint.** O slide 5 e a fala dizem "≈ 28 listas"; o texto (Quadros 2 e 4) diz **"mais de 30 listas"**. E "28 fontes desconectadas" é a situação **antes** do GMS (dossiê). A banca leu o texto. Sugestão: trocar o slide 5 para "mais de 30 listas".
2. **Primeiras telas: outubro ou novembro?** O slide 6 diz "out 2025, primeiras telas"; o slide 7 diz "nov 2025, primeira versão". Resposta: o slide 7 usa a data da captura de tela (19/11), e as telas já rodavam desde outubro. Vale dizer isso na fala do slide 7.
3. **"Disponível no mesmo segundo"** (subtítulo do slide 4) contra "TV ≤ 2 min" e o BI 8×/dia. É a frase que mais convida a pergunta "isso é tempo real?". Sugestão: "disponível na lista no instante do registro".
4. **6% (resumo) e 9 min/h (slides)** são métricas diferentes (total agregado × erro por hora). Saiba explicar as duas; veja a seção 3.
5. **Citação ao lado de resultado próprio.** No slide 9, "(LIN, 2025)" vem ao lado dos 74% e "(WU; XU; ZHENG, 2024)" ao lado do 1–2 dias → 2 min. Pode parecer que o número é deles. Se perguntarem: a citação sustenta o conceito (visibilidade, ganho informacional), o número é seu.
6. **8,3× com 8 etapas:** resolvido; a explicação está na seção 3 (é razão entre a soma de eventos do dia e a saída da célula, não contagem por mangueira).

---

## 5. Tempo

O roteiro fecha em **19:45 de 20:00**: sobram 15 segundos, e a demonstração ao vivo (3:40) é o trecho mais imprevisível. Ensaie com cronômetro duas vezes inteiras. Se passar de 20:00, corte nesta ordem:

1. Slide 7 (Evolução): de 1:00 para 0:40, sem narrar cada tela.
2. Slide 5 (Arquitetura): de 1:00 para 0:45, só "Bronze, Prata, Ouro, fato Etapas no centro".
3. Demonstração: corte o aviso do passo 1; **nunca** corte o passo 3 (achar a OP), que fecha a tese.

Marcos para conferir no ensaio: slide 4 começa em ~4:40, demo começa em ~10:40, Resultados em ~14:20, Tese em ~18:40.

---

## 6. Checklist do dia

Da véspera (detalhes em `../demo_tablet.md`):
- [ ] Preencher no `demo_tablet.md` o modelo do tablet, a tela a abrir e a **OP de teste** do passo 3 (ainda em branco).
- [ ] Tablet 100%, brilho no máximo, bloqueio e rotação desligados, não perturbe ligado, carregador na bolsa.
- [ ] Rede da sala + ponto de acesso do celular de reserva; abrir o app uma vez antes (o primeiro carregamento é o mais lento).
- [ ] Usar OP de **teste**: nada de apontamento de produção ao vivo.
- [ ] Painel da Célula e consulta de OP já abertos, na ordem de uso.
- [ ] Notificações e dado real fora da tela antes de entregar o tablet a alguém.
- [ ] PPTX **desta pasta** no modo apresentador; PDF da mesma pasta num pendrive como reserva.

No momento:
- [ ] Se a rede cair: narre os três passos com o slide 8 na tela e siga, sem pedir desculpa.
- [ ] Se o painel demorar: "recarrega a cada dois minutos" e mostre a lista.
- [ ] Na pergunta difícil: fato, ressalva, e volte à tese (custo de acesso, três planos).
