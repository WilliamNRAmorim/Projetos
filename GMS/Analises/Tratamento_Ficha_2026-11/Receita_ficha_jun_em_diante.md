# Receita para o GitHub Copilot: tratar a ficha_producao de junho/2026 em diante

Papel: você é o enfermeiro. Eu (Claude) fiz o diagnóstico e escrevi a receita. William é quem autoriza cada gravação.
Base: export `ficha_producao (46).csv` (05/11/2026). A lista de fichas com problema (ID, problema, etapa, campo, dia) está em
`C:\Users\U445131\Downloads\Receita_ficha_jun_em_diante_problemas.csv`. Escopo: só dia de referência >= 01/06/2026 (dia = data/hora de fim da última etapa − 05:20).

## Regras que valem para tudo
1. Corrija na origem (lista SharePoint `ficha_producao`), nunca só no CSV. Nunca mexa nos campos `defeito_*`.
2. Nada é gravado sem o "sim" do William por lote. Para cada item: proponha em CSV (ID, campo, valor atual, valor proposto, motivo, confiança), mostre o resumo e espere.
3. Ao gravar: releia o valor atual e só grave se for igual ao esperado (guarda); use MERGE com `IF-MATCH: *`; a lista tem versionamento (50 versões). Guarde o log do que foi gravado (ID, campo, antes, depois) em JSON para reverter.
4. Quando não houver evidência clara, não invente: deixe como está e liste em "sem solução".
5. Não publique, não faça commit, não envie nada para fora. Dados com nome ficam fora do Git (use a pasta Downloads).
6. Ao terminar cada lote, reexporte a lista e me mande a contagem antes e depois por problema.

## Receita (em ordem de risco, do menor ao maior)

### 1. Status duplicado (1 ficha)
`Cancelada` → `Cancelado` (padrão do resto). Sem dúvida; pode propor junto com o lote 2.

### 2. Máquina da trançadeira vazia ou fora da lista (21 fichas: 19 vazias, 2 com TH4)
Máquinas válidas: TH01–TH07, TM01, TM04, TO04 e Spiral. TH4 não é válida.
- Descubra a máquina pela família de mangueira/OP (GH493 só roda na Spiral), pelas fichas vizinhas da mesma OP e pelo mesmo operador/turno/dia.
- TH4: veja se o operador/OP coincide com TH1, TH6 ou TH7 naquele dia antes de propor; se não houver evidência, deixe em "sem solução".
- Padronize a escrita pelo formato mais usado hoje na coluna.

### 3. Operador vazio com data de fim (138 apontamentos)
Concentração: Bandagem 108 (103 em junho), Vulcanização 14, Mandril 11, Cobertura 4, Debandagem 1.
- Proponha o operador pelo histórico: quem apontou essa mesma etapa no mesmo dia e turno (rótulos de turno por hora de fim: 05:20–13:57, 13:57–22:20, 22:20–05:20) e quem é o titular da célula nas fichas vizinhas.
- Só proponha com evidência de uma pessoa (mesma etapa, mesmo dia, mesmo turno) ou uma maioria clara (>=80% dos apontamentos daquela semana). Se houver duas pessoas igualmente prováveis, não decida: liste.
- Use o nome padronizado da lista de colaboradores (`Colaboradores (1).csv`), em maiúsculas e sem abreviação.

### 4. Quantidade zerada (110) e quantidade vazia com data de fim (144)
Zerada: Trançagem 31 (26 em junho, 23 em agosto), Mandril 11, Vulcanização 11, Tubo 4, outras poucas.
Vazia: Bandagem 98 (97 em junho), Cobertura 17, Debandagem 15, Vulcanização 11, Extração 2, Mandril 1.
- Regra do projeto: quantidade da etapa seguinte = quantidade anterior + refugo da etapa; plausibilidade 500–650 m por ficha (confirme o intervalo olhando a mediana da própria etapa). Use essa regra e as quantidades das etapas vizinhas da mesma ficha para propor um valor.
- Se a etapa vizinha também estiver vazia ou zerada, ou se a diferença do refugo não fechar, não preencha.
- Zero legítimo (ficha cancelada ou reprocesso sem metro) fica como está; só liste quando houver dúvida.
- Trazer separado o que for estimativa: coluna `confianca` (alta = derivada de etapa vizinha e refugo; média = mediana da etapa; baixa = não propor).

### 5. Ordem das etapas invertida (2 fichas)
Cobertura terminando antes da Trançagem (1 em junho, 1 em setembro). Só liste: mostre as duas datas e sugira qual parece errada (a que destoa das fichas vizinhas). Não corrija sozinho.

### 6. Fichas abertas (31)
30 são de novembro (normal, estão em processo). 1 é de outubro: liste e pergunte ao William se pode finalizar ou cancelar.

## O que eu faço depois
Reexporto, rodo o diagnóstico de novo (mesmo script) e comparo com o antes. Se algum problema subir, você reverte pelo log.

## Entregáveis do Copilot
1. `Proposta_lote_N.csv` por lote (ID, campo, antes, proposto, motivo, confiança).
2. Depois do "sim": `Gravado_lote_N.json` (log para reverter) e a contagem antes/depois.
3. Uma lista final "sem solução" com tudo que ficou de fora e por quê.
