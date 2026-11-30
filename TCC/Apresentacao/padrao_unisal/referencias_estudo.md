# Referências: ficha de estudo para a defesa

O texto final do TCC II tem **49 referências**. Não dá para saber todas a fundo, e a banca não espera isso. Estude em três camadas:

1. **As 12 do slide 13**, que a banca vê na tela: saiba quem é, o que diz e por que você cita.
2. **As outras 37**, agrupadas por tema: saiba uma frase de cada uma.
3. **As pegadinhas**: as referências que mais rendem pergunta.

Fonte: `../../Fase2/TCC_GMS_Fase2.md` (texto final) e `../../Fase2/Banco_de_Citacoes_TCC2.md` (banco da curadoria).

---

## ⚠ Antes: o que no banco de citações está desatualizado

O banco foi escrito antes dos cortes de 03/11. **Não use estes trechos dele:**

| No banco | No texto final |
|---|---|
| Hilton et al. (2016), "bateria de 16/19 verificações", "2.854 apontamentos, 20 defeitos" como QA | o QA automatizado **saiu** do TCC; Hilton não está mais nas referências |
| "+0,22% por turno" de produtividade | o ganho de produtividade **não foi quantificado** |
| "capex zero" | **investimento mínimo**, com dois tablets comprados para teste |
| sensor: "48% das horas bateram até 5 min" | **cerca de 9 min/h de erro, viés perto de zero**, nos turnos fechados |
| adesão "89%, 82%, 26%" | os números saíram; o texto diz só que a adesão é desigual e menor à noite |
| "28 listas" | **mais de 30 listas** |
| "unidades" na lista de requisitos de Forest City | a linha saiu do Quadro 8 |

---

## Camada 1: as 12 do slide 13

Para cada uma, decore a linha **"Uso para"**. Se a banca perguntar algo além disso, responda pelo uso: "uso esse autor para X".

### ANSI/ISA-95 (2010): norma de integração empresa-controle
- **O que é:** norma que divide a fábrica em níveis. Nível 4 é o ERP (planejamento), nível 3 é o MES (execução), níveis 0 a 2 são o controle físico (máquina, sensor, CLP).
- **Uso para:** dizer **onde o GMS mora**: no nível 3, entre o SAP (nível 4) e as máquinas, que ainda não têm sensor. Por isso o dado nasce do apontamento. Slides 4 e 10.
- **Pegadinha:** a ISA-95 **não** define as 11 funções. Quem define é a MESA. A ISA-95 define os **níveis**.

### MESA International (1997): *MES Explained*, White Paper nº 6
- **O que é:** o documento que consolidou as **11 funções** de um MES.
- **Uso para:** o placar do slide 10: **6 implementadas, 1 em expansão, 2 parciais, 2 fora do escopo.**
- **Pegadinha: "referência de 1997?"** "É o modelo clássico, que ainda serve de régua para MES. Uso como régua, não como estado da arte; o estado da arte está em Mantravadi et al. (2023)."

### Nakajima (1988): *Introduction to TPM*
- **O que é:** o criador da manutenção produtiva total. Formalizou o **OEE = disponibilidade × desempenho × qualidade**.
- **Uso para:** o OEE era inviável no papel, porque os três fatores pedem registro consistente por turno. Slide 2.
- **Pegadinha:** "seu OEE é simplificado porque a velocidade é **cadastrada**, não medida; sem sensor, o desempenho não é real."

### Imai (2012): *Gemba Kaizen*
- **O que é:** obra clássica do *kaizen*. *Gemba* é o lugar onde o valor é criado; o *Gemba Walk* é ir lá e observar.
- **Uso para:** o levantamento de requisitos: 2 semanas, 3 turnos, 12 processos, anotando o que o operador escrevia, consultava e para onde a ficha ia. Slide 3.

### Martin (1991): *Rapid Application Development*
- **O que é:** o livro que formalizou o RAD: protótipo rápido e iteração com o usuário, em vez de especificar tudo antes.
- **Uso para:** o ciclo diário: de manhã na estação, à tarde desenvolvendo, versão nova no turno seguinte. Slide 3.
- **Pegadinha: "por que não Scrum ou ágil?"** "O RAD cabe porque a plataforma trabalha por abstração visual (Di Ruscio et al., 2022) e porque o usuário estava ali na estação todo dia. Ciclo de um dia não pede *sprint*."

### Miguel et al. (2012): metodologia de pesquisa em engenharia de produção
- **O que é:** livro-base de metodologia de pesquisa da área no Brasil.
- **Uso para:** classificar o trabalho como **estudo de caso aplicado e exploratório**: uma célula real, em produção, sem ambiente de teste e sem pretensão de generalização estatística.
- ⚠ **Não aparece em nenhum slide**, só nas referências. Cite na fala do slide 3, no cartão "Estudo de caso: uma célula real".

### Michael e Wortmann (2024): *low-code* na manufatura (IEEE ETFA)
- **O que é:** artigo sobre o potencial do *low-code* na manufatura.
- **Uso para:** usar uma plataforma *low-code* **já aprovada pela empresa** para digitalizar sem depender da fila de TI. Slide 3.
- **Pegadinha: "2023 ou 2024?"** O congresso foi em 2023 e os anais saíram em 2024. A referência traz as duas datas.

### Silva et al. (2025): adoção de *low-code* em vários setores (*Applied Sciences*)
- **O que é:** estudo multissetorial sobre padrões de adoção e limites do *low-code*.
- **Uso para:** o desenvolvimento passa para **quem conhece o problema de negócio**. No GMS, quem levantou o requisito escreveu a tela.
- ⚠ **Também não aparece em nenhum slide.** Cite no slide 3, quando falar de *low-code*.

### Atkin et al. (2017): barreiras organizacionais à adoção (*Quarterly Journal of Economics*)
- **O que é:** experimento com fabricantes de bolas de futebol em Sialkot, no Paquistão.
- **Uso para:** "a barreira foi a adoção, não a técnica": dois meses de desenvolvimento e sete de implantação. Slide 6.
- **A história em 20 s:** "Ofereceram de graça aos fabricantes um molde de corte que desperdiçava menos couro, e quase ninguém adotou. Os cortadores eram pagos por peça e ficavam mais lentos no começo, então resistiam. A adoção só veio quando o incentivo mudou. Benefício claro e custo zero não bastam quando a tecnologia muda a rotina de quem opera."

### Jesus et al. (2025): Indústria 4.0 e estudo de tempos (*Production & Manufacturing Research*)
- **O que é:** estudo piloto que mediu ganhos de eficiência numa estação multioperacional depois de práticas da Indústria 4.0.
- **Uso para:** o termo **cegueira operacional**: a gestão não enxerga o estado do processo a tempo de reagir. Slide 2.

### Wu, Xu e Zheng (2024): proposta de fábrica inteligente (*Int. J. Adv. Manuf. Technol.*)
- **O que é:** revisão e proposta de implantação de fábrica inteligente. É a referência mais citada do seu trabalho.
- **Uso para:** a definição de visibilidade: o estado da produção chega à gestão **no mesmo intervalo do evento físico**. Slides 2 e 9.
- **Pegadinha:** é a sua defesa do "tempo real": "o que marca a visibilidade é o intervalo, não o volume de dados. Na lista e na TV eu atendo; no BI, não."

### Lin (2025): controle de chão de fábrica para PMEs (*Scientific Reports*)
- **O que é:** sistema de controle de chão de fábrica para pequenas e médias empresas chegarem à Indústria 4.0, **usando *blockchain***.
- **Uso para:** o ganho da digitalização é **informacional**: o dado deixa de ser garimpado. Slide 9.
- **Pegadinha (provável):** "O que *blockchain* tem a ver?" → "Nada na tecnologia. Cito o argumento: o ganho central é informacional. A tecnologia dele é outra." E no slide 9 o "(LIN, 2025)" está ao lado dos 74%: "o 74% é meu; Lin sustenta a ideia de que o ganho é ver o que antes estava escondido."

---

## Camada 2: as outras 37, por tema

Uma frase de cada. Agrupadas pela seção do texto, que é como você vai lembrar delas.

**Indústria 4.0 e dado de produção (seção 1 e 2.1)**
| Referência | Uma frase | Onde |
|---|---|---|
| Kusiak (2018) | manufatura inteligente começa pelo dado coletado na origem | 1 |
| Tao et al. (2018) | dado é o insumo central; coleta e integração são a parte difícil | 1 |
| Xu, Xu e Li (2018) | panorama da Indústria 4.0: IoT, ciberfísicos, *big data*, todos dependem do dado | 2.1 |
| Scholten (2007) | guia prático da ISA-95: seguir a norma mantém o MES coerente com ERP e controle | 2.1 |
| Mantravadi, Srai e Møller (2023) | casos de MES/MOM de nova geração e da ligação TI × tecnologia operacional; apoia as camadas | 2.1, 3.3 |
| Schiraldi e Varisco (2020) | a definição de OEE varia; é preciso conferir a consistência dos três fatores | 2.1, 3.6 |

**Low-code e governança (2.2)**
| Referência | Uma frase | Onde |
|---|---|---|
| Di Ruscio et al. (2022) | *low-code* é a outra face da engenharia dirigida a modelos (abstração maior) | 2.2, 3.2 |
| Bock e Frank (2021) | define plataforma *low-code* e aponta a **dependência do fornecedor** | 2.2, 4.10 |
| Ajimati, Carroll e Maher (2025) | revisão sistemática: *low-code* facilita começar, complica governança, depuração e manutenção | 2.2 |
| Luo et al. (2021) | relato de praticantes (Stack Overflow, Reddit): limites e manutenção | 2.2, 4.10 |
| Haag e Eckhardt (2017) | define *Shadow IT*: sistema da área de negócio sem aprovação da TI | 2.2 |
| Li, Avgeriou e Liang (2015) | classifica a dívida técnica em **dez tipos**; no GMS é fórmula copiada e tela extensa | 2.2 |

**Qualidade de dado e rastreio (2.4)**
| Referência | Uma frase | Onde |
|---|---|---|
| Goknil et al. (2023) | qualidade do dado = **completude, consistência, acurácia** | 2.4, 4.4 |
| Speicher et al. (2026) | fábrica da Pensilvânia se preparando para MES: o MES depende de dado oportuno e preciso | 2.4, Quadro 1 |
| Abdel-Aty e Negri (2024) | *digital thread*, o fio de dados do produto; no GMS é a ficha por OP; genealogia N:N fica para depois | 2.4, 5 |
| Tapia et al. (2024) | monitoramento em tempo real de uma fresadora: coleta, processamento, painel, com sinal de máquina | 2.4, Quadro 1, 4.8 |

**Fator humano (2.5)**
| Referência | Uma frase | Onde |
|---|---|---|
| Kaasinen et al. (2020) | Operator 4.0: soluções feitas **com** operadores; o engajamento decide o resultado | 2.5, 3.1 |
| Venkatesh, Thong e Xu (2016) | UTAUT, 20 anos de teoria de aceitação de tecnologia (**você não aplicou o modelo**) | 2.5 |
| Leng et al. (2022) | Indústria 5.0: o humano no centro | 2.5 |
| Wan e Leirmo (2023) | defeito zero centrado no humano: o operador não é só fonte de erro | 2.5 |

**EUA e replicação (2.6, 4.9)**
| Referência | Uma frase | Onde |
|---|---|---|
| Koprov e Starly (2025) | *low-code* com Node-RED e MQTT ligando máquinas a gêmeos digitais em PMEs (protocolos abertos) | 2.6, Quadro 1, 4.8 |
| Helu et al. (2020) | NIST: *pipeline* de dados escalável para várias fontes do chão de fábrica | 2.6, 5 |
| Alameer e Halfond (2016) | falhas de internacionalização na web: trocar idioma quebra texto e layout | 2.6, 5 |
| Couto, Miranda e Cartaxo (2026) | mapeamento sobre teste de i18n e l10n: replicar é teste, não só tradução | 2.6, 4.9, 5 |

**Trabalhos relacionados (Quadro 1 e 4.8)**
| Referência | Uma frase | Diferença para o GMS |
|---|---|---|
| Heuer et al. (2024) | catálogo de usos de *low-code* na manufatura | eles catalogam; você implanta vários usos numa célula |
| Santos et al. (2025) | ciclo iBPM: *low-code* + hiperautomação em processos de negócio | foco em negócio; você leva ao chão de fábrica e ao SAP |
| Bianchini et al. (2024) | MES em PMEs gerando indicadores; obstáculos de orçamento e tecnologia | você contorna com desenvolvimento interno e investimento mínimo |
| Gomes et al. (2024) | fatores que levam PMEs a adotar MES | eles listam; você testa numa implantação real |
| Novochadlo e Paladini (2024) | OEE em tempo real com IoT: **+12,3%** de eficiência em 7 meses, com ressalva de prazo e sazonalidade | OEE deles vem de sensor; você não quantificou produtividade |

**Método e implantação (3 e 4.1)**
| Referência | Uma frase | Onde |
|---|---|---|
| Womack e Jones (1996) | *Lean Thinking*: observar o fluxo onde o valor é criado (junto de Imai) | 3.1 |
| Tabim et al. (2024) | MES comercial sofre assimetria de informação entre comprador e fornecedor | 3.1 |
| Weinreich, Groher e Miesbauer (2015) | decisões de projeto costumam ficar sem registro; base do diário de decisões | 3.5, 5 |
| Frank, Dalenogare e Ayala (2019) | empresas implantam a Indústria 4.0 por etapas | 4.1 |
| Mittal et al. (2018) | modelos de maturidade da Indústria 4.0 para PMEs | 4.1 |
| Dalenogare et al. (2018) | contribuição **esperada** da Indústria 4.0 no desempenho, em indústrias brasileiras | 4.5 |
| Lu, Xu e Wang (2020) | padrões de automação; só nos trabalhos futuros (níveis 1 e 2) | 5 |
| Banco Central do Brasil (2026) | cotação PTAX usada para converter euro em real (R$ 6,00, 29/10/2026) | 4.5 |

---

## Camada 3: as pegadinhas

1. **Lin e o *blockchain*** (acima). É a mais provável.
2. **ISA-95 × MESA:** níveis × funções. Não troque.
3. **Referências antigas** (MESA 1997, Nakajima 1988, Martin 1991): "são os clássicos que definem o conceito; o estado da arte vem das referências de 2022 a 2026."
4. **Venkatesh:** "usou o UTAUT?" → "Não apliquei o modelo. Cito como a base teórica da aceitação de tecnologia; o que tenho sobre adoção é observação de campo."
5. **Tabim:** segundo a curadoria, não havia resumo nas bases. Não fale além do uso: "no MES comercial há assimetria entre comprador e fornecedor; no GMS, quem levantou o requisito escreveu a tela."
6. **Gomes et al. (2024):** é o periódico mais fraco do conjunto. Se perguntarem do Qualis: "é o mais fraco do conjunto, e eu sei disso; entrou por ser um estudo brasileiro sobre fatores de adoção de MES."
7. **Couto et al. (2026):** a edição de nov/2026 ainda está em andamento. Confira o número final do artigo.
8. **Qualis estimado:** em vários casos o estrato saiu do percentil do periódico, não do Sucupira. Se perguntarem: "estimei pelo percentil do periódico; posso conferir no Sucupira."
9. **"Por que essas referências?"** → "Curadoria: artigos de periódicos e congressos recentes, com DOI conferido, de veículos de estrato alto. Ficaram de fora documentação de fornecedor e páginas sem DOI. Os clássicos entram para definir os conceitos."
10. **Miguel e Silva estão no slide 13, mas em nenhum outro slide.** Cite os dois na fala do slide 3.

---

## A regra de ouro

Se a banca perguntar algo de um autor que você não leu a fundo:

> "Uso esse autor para [a linha 'Uso para']. Não aprofundei o restante do trabalho dele."

**Nunca invente o conteúdo de um artigo.** Admitir que não leu tudo é aceitável; ser pego inventando não é.

**Leia o resumo no DOI antes da defesa** (a curadoria leu só o título destes): Schiraldi e Varisco, Goknil et al., Tabim et al., Venkatesh et al., Kusiak, Xu et al. (2018), Frank et al., Dalenogare et al., Lu et al., Alameer e Halfond, Couto et al. Os quatro primeiros são os que mais rendem pergunta.
