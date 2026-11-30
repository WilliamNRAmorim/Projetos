# Cartões de apresentação (defesa, 14 slides, 20 min)

Um cartão por slide, para ensaiar e para levar impresso. A fala completa está em `roteiro.md`; aqui ficam só a abertura, o que não pode faltar, o que não dizer e a ponte para o próximo slide.

**Decore palavra por palavra só três trechos:** a abertura (slide 1), a tese (slide 12) e o fechamento (slide 14). O resto, fale pelas palavras-chave: lido, soa lido.

O tempo à direita é o acumulado em que o slide deve **terminar**.

---

### 1 · Capa — termina em 0:40
**Decorado:** "Meu nome é William Nathan Ribeiro de Amorim, e este é o meu trabalho de conclusão de curso: Digitalização de Processos em Manufatura Multinacional, a implementação de um MES via ecossistema *low-code*. O sistema se chama GMS, Guaratinguetá Manufacturing System. Na qualificação eu mostrei a proposta; hoje mostro o sistema completo, o que ele mediu e o que ainda não prova."
**Como:** de pé, olhando para a banca, não para a tela.
**Ponte:** "Começo pelo problema."

### 2 · O problema — 2:55
**Abertura:** "Tudo o que a célula sabia sobre si mesma estava escrito numa ficha de papel."
**Não pode faltar:**
- **1 a 2 dias** da estação à supervisão (diga e faça uma pausa de dois segundos).
- Três paradas (ficha, planilha, SAP), e nenhuma acrescentava informação: era o mesmo dado, copiado.
- Cegueira operacional; OEE inviável; achar uma OP fechada custava uma manhã.
**Frase-chave (devagar):** "O dado já existia; o custo era chegar até ele." E esse custo aparece em três planos: **tempo, visibilidade e conexão.**
**Ponte:** "Antes de escrever qualquer tela, fui ver o trabalho onde ele acontece."

### 3 · O método — 4:40
**Não pode faltar:**
- Gemba Walk: **2 semanas, 3 turnos, 12 processos** (são 12 processos em 8 estações; não confunda).
- RAD em ciclo diário: de manhã na estação, à tarde desenvolvendo, versão nova no turno seguinte.
- *Low-code* **por restrição de governança**: o Power Platform já estava homologado. Evita o Shadow IT, não a dívida técnica.
- **Avisar, não bloquear**; só metragem em branco ou zero impede o envio.
**Não diga:** "escolhi por causa do Shadow IT" (inverte o sentido).
**Ponte:** "Com isso, o desenho da solução."

### 4 · A solução: GMS — 6:40
**Abertura:** "O evento capturado na origem."
**Não pode faltar:**
- **Na lista, no instante do registro; na TV, em até dois minutos.**
- Quatro camadas: Power Apps, Microsoft Lists, Power Automate, Power BI.
- O cálculo pesado não roda no tablet: o Power Automate calcula e grava pronto.
- ISA-95: GMS no nível 3, SAP no 4; as máquinas ainda não têm sensor, **por isso o dado nasce do apontamento.**
- Aplicativo tratado como software: norma, diário, código versionado.
**Não diga:** "no mesmo segundo" nem "tempo real" (o subtítulo do slide diz "no mesmo segundo"; na fala, troque por "no instante, na lista").
**Ponte:** "Por dentro, o dado segue um caminho em camadas."

### 5 · Arquitetura de dados — 7:40
**Não pode faltar:**
- Fontes: listas do SharePoint (**mais de 30**, é o que o texto diz), Excel de dados mestres, export do SAP.
- Bronze, Prata (tipagem, OP por etapa, data de referência, turno), Ouro.
- **Aponte o centro da estrela:** fato Etapas, uma linha por OP e etapa.
- Saem daí: ciclo por etapa, *lead time*, gargalo, idade da OP, Hora-Hora.
**Não diga:** "28 listas" (é o número de fontes **antes** do GMS).
**Ponte:** "E foi assim que isso entrou na fábrica."

### 6 · Implantação e expansão — 9:40
**Não pode faltar:**
- Ago/2025 início; out/2025 primeiras telas; fev a mai/2026 papel e digital em paralelo; mai/2026 a ficha sai.
- **Nove meses**: dois de desenvolvimento, **sete de implantação**.
- "A barreira foi a adoção, não a técnica." A célula só confiou quando os números bateram com o chão.
- Hoje: cinco áreas.
**Ponte:** "Em telas reais, foi assim."

### 7 · Evolução do GMS — 10:40
**Como:** não narre as oito telas. Escolha três: a pilha de fichas, a primeira versão (nov/2025) e o Layout Vivo (set/2026).
**Não pode faltar:** "As datas são as das capturas de tela" (evita a pergunta out × nov). "Cada versão entrou em uso no turno seguinte."
**Ponte:** "Agora, ao vivo."

### 8 · Demonstração ao vivo — 14:20
**Entrada:** "Vou pegar o tablet, e vocês acompanham pelo que eu descrever. São três coisas."
**Como:** narre em voz alta o que está fazendo, no presente ("escolho a OP… digito a metragem…"). Faça a ação, levante os olhos, diga o que aconteceu. Não fique de cabeça baixa no tablet.
1. **Apontar** (1:10): OP da lista, metragem; se der, mostre o aviso que deixa seguir.
2. **Painel reagir** (1:10): o apontamento já está na fila da etapa.
3. **Achar a OP** (0:50): **nunca corte este passo.** "No papel, isso custava uma manhã."
**Saída:** "O dado não mudou: mudou o custo de chegar até ele. Vamos ver o que isso produziu."
**Se a rede cair:** narre os três passos com o slide na tela e siga, sem pedir desculpa.

### 9 · Resultados — 16:35
**Não pode faltar:**
- Os três planos: tempo (dias para instante e 2 min), visibilidade (fila à vista com a idade da OP), conexão (SAP todo dia, de terça a sábado).
- "**Conferi contra fontes que eu não controlo.**"
- 96,4%: diga a palavra **cobertura** ("cobertura, não garantia de que o SAP esteja certo").
- Sensor: **cerca de 9 minutos por hora, viés perto de zero**, numa máquina, por quinze dias.
- **8,3 vezes** (pausa) e 74% de tempo excedido: "o sistema auditou os próprios indicadores".
- Kaizen: "**leio com reserva**: são estimativas da equipe."
**Ponte:** "E como isso se compara ao que um MES deve fazer."

### 10 · Aderência ao modelo MES — 17:25
**Não pode faltar:** "O modelo MESA-11, da MESA International": **6 implementadas, 1 em expansão, 2 parciais, 2 fora do escopo.** "Nenhuma função mudou de situação desde a qualificação: **mudou a prova**."
**Não diga:** "11 funções da ISA" nem percentuais.
**Ponte:** "Daqui para frente."

### 11 · Próximos passos: Forest City — 18:40
**Abertura:** "O que deu defeito aqui virou requisito lá."
**Não pode faltar:** três exemplos só (data invertida, decimal 0,254 lido como 254, fuso fixo de −3 h). "**Internacionalizar não é traduzir rótulo.**" Sem data nem escopo fechados.
**Ponte:** pausa curta, sem frase.

### 12 · A tese — 19:25
**Decorado e devagar:** "A mangueira não cria pressão: leva a força até onde o trabalho acontece. O GMS não cria o dado: leva o dado até quem decide. (pausa) **Não criamos o dado: ele já existia.** O que mudou foi o custo de chegar até ele, que se reduziu a quase nada, no tempo, na visibilidade e na conexão."
**Não diga:** nada sobre "substituir a ficha".

### 13 · Referências — 0:00
Passe direto, sem falar ("as referências ficam aqui").

### 14 · Muito obrigado — 19:45
**Decorado:** "Obrigado. Este trabalho tem um nome na capa, mas foi construído por todas estas pessoas: quem apontou, testou, reclamou e ajudou a melhorar cada versão. Agradeço também ao meu orientador e ao meu coorientador. **Fico à disposição da banca.**"
**Depois:** pare de falar e espere a primeira pergunta. Não preencha o silêncio.
