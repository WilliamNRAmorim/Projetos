# Longo novo 1: A Vela das Almas (terror rural, 16:9)

Roteiro para YouTube `@Uiloumusk`, 1920x1080, 12 a 15 min. Uma história contínua, em primeira pessoa, no interior de Minas, na Quaresma. Cor dominante: **âmbar e ocre queimado** (pôr do sol de poeira, luz de vela), com preto-terra. Escrito em 05/12/2026. Só roteiro; nada renderizado, commitado nem publicado.

> **Aviso técnico (ler antes de renderizar).** Todos os cenários de `motor.js` e `contos*.js` / `soltos*.js` desenham em 1080x1920 (`W = 1080, H = 1920` no topo do motor). Para o longo em 1920x1080, os cenários marcados "reuso" precisam de uma variante larga (parâmetro `c.wide` ou um modo de motor 16:9), e os "NOVO" já devem nascer 16:9. Isso ainda não existe no motor: é a primeira tarefa do passo de produção. Os nomes abaixo são exatos; o desenho 16:9 de cada um é o que falta.


## 1. Títulos
1. Se a procissão passar na Quaresma, NÃO ESPIE PELA FRESTA (regra)
2. 3 sextas de Quaresma: a vela que virou osso (número)
3. Sítio da vovó Tereza: a regra da janela fechada (lugar)

**Recomendada: a 1** (57 caracteres, regra em caixa alta, mesmo padrão dos Shorts "Se ..., NÃO ..."). Sufixo opcional na descrição: "Terror rural brasileiro, história completa".

## 2. Miniatura
- Título grande à esquerda, em duas linhas: "NÃO ESPIE" (branco) e "PELA FRESTA" (âmbar `#E8892B`), Geist/Oswald pesada, contorno preto.
- Cenário: uma janela de madeira escura ocupando a metade direita, com uma fresta fina por onde entra uma faixa de luz de vela. Dentro da fresta, um olho de criança. No canto inferior, três velas pequenas com a do meio virando um osso branco.
- Cor de destaque: âmbar sobre preto-terra. Sem sangue, sem rosto de monstro.
- Número opcional no canto: "3 SEXTAS".

## 3. Personagens e elenco
| Personagem | Aparência | Voz edge-tts | Observação |
|---|---|---|---|
| Narrador (Davi adulto) e Davi menino de 11 anos | menino de camisa mostarda e calça bege (pele média, cabelo curto escuro) | `pt-BR-AntonioNeural`, rate -14%, pitch -8Hz | A voz do Davi menino (falas "Tonico.") é a do narrador, sem troca |
| Lia, irmã de 6 anos | vestido azul desbotado, duas tranças, descalça | `pt-BR-ThalitaMultilingualNeural`, rate +6%, pitch +28Hz | Tom agudo e calmo demais quando fala dormindo |
| Vovó Tereza | cabelo branco em coque, vestido xadrez marrom, xale cinza, mãos grossas | `pt-BR-FranciscaNeural`, rate -18%, pitch -16Hz | Rouca e lenta; é a mais grave das vozes femininas |
| Tonico (figura pequena da fila) | camisola branca e capuz tão fundo que não há rosto, descalço, vela na mão | sem voz | Sempre o último da fila; passo leve |
| Encapuzados (12) | capuzes brancos, velas, andar arrastado | sem voz; canto sem letra sintetizado (`sfx_contos.js`) | NOVO como personagem de fundo (silhueta repetida) |

Contraste de tom: Antonio grave e firme (narrador), Thalita aguda (Lia), Francisca rouca e lenta (vovó).

## 4. Estrutura de retenção
| Ato | Início | Palavras | Virada ou cliffhanger |
|---|---|---|---|
| Ato 1: A janela fechada | 00:00 | 464 | A luz de vela para na frente da fresta, a Lia fica quieta |
| Ato 2: O osso na mesa | 03:16 | 312 | Matraca numa quinta-feira; o osso nem queima nem afunda |
| Ato 3: A segunda sexta | 05:30 | 302 | "Agora não, Tonico!": a vovó dá o nome que escondia |
| Ato 4: O nome que a vovó escondeu | 07:39 | 315 | Davi decide levar o osso para a estrada, de olhos fechados |
| Ato 5: A última sexta | 09:53 | 474 | Climax: o osso volta; a vovó olha; treze batidas e mais uma |

- Gancho com o perigo (osso morno) e pergunta ("por que a vovó não se surpreendeu?") nos primeiros 10 s.
- Recado do que vem na cena 2 (três sextas) e uma regra a guardar ("ninguém olha").
- Cada ato termina em virada: a Lia quieta diante da fresta (ato 1), a matraca numa quinta-feira (ato 2), o nome "Tonico" gritado pela vovó (ato 3), Davi decide sair (ato 4), o final.
- Pontos para o anúncio do meio (opcional): depois do ato 2 e depois do ato 3, onde há corte seco de som.

## 5. Tabela de cenas
Colunas: cenário (nome exato do motor; "NOVO" quando precisa ser desenhado), personagens e poses (pose do `POSES` do motor; esq./dir. = lado do quadro 16:9), objetos, sons, duração estimada e palavras, narração. `[N]` = narrador; `[VOVÓ]`, `[LIA]`, `[DAVI]`, `[VOZ]` = falas. Os rótulos não são lidos (não contam como palavra).

| Nº | Ato | Cenário | Personagens e poses | Objetos | Sons | Dur. | Narração / falas |
|---|---|---|---|---|---|---|---|
| 1 | 1 | fresta_janela (NOVO) | Lia: olhando, de costas, na ponta dos pés (esquerda); luz de vela riscando a fresta (direita) | vela (reflexo), fresta | matraca ao longe, canto sem letra, respiração | 20s (48p) | [N] Na primeira sexta da Quaresma, a minha irmã de seis anos espiou pela fresta da janela. Na manhã seguinte, havia um osso de gente sobre a mesa da cozinha. Ele ainda estava morno. De quem era aquele osso? E por que a minha avó não pareceu nada surpresa? |
| 2 | 1 | roca_fora (entardecer ocre) | Davi menino: neutro (esq.); casa ao fundo | poeira, cerca | vento seco, cigarras | 16s (38p) | [N] Esta é a história de três sextas-feiras de Quaresma, em um sítio do interior de Minas. Eu tinha onze anos. Antes de começar, guarde uma regra, porque ela vai voltar: quando a procissão das almas passar, ninguém olha. |
| 3 | 1 | roca_fora | Vovó Tereza: neutro (dir.); Davi: acenando; Lia: neutro (centro) | trapos nas mãos da vovó, estrada de terra | galo, passos no chão de terra | 23s (54p) | [N] O sítio da vovó Tereza ficava no fim de uma estrada de terra, a duas horas da cidade. Eu e a minha irmã, a Lia, passávamos a Quaresma lá, porque a nossa mãe trabalhava longe. Na quarta-feira de cinzas, a vovó pegou panos velhos e tapou, uma por uma, todas as frestas da casa. |
| 4 | 1 | cozinha (motor, tom ocre) | Vovó: sentada, mãos no colo (dir.); Davi: hesitante (esq.); Lia: neutro | trapos, lampião | tique de relógio, vento no telhado | 32s (77p) | [N] Eu perguntei por quê.<br>[VOVÓ] Nas sextas, depois que o sino da capela bate nove vezes, passa uma gente que não é daqui. Reza baixo, carrega vela e não gosta de ser vista. Quem espia ganha uma vela deles. Por isso, janela fechada, boca fechada e olho fechado.<br>[N] Do lado de fora da janela, ela deixava um pires com água e um toco de vela. Eu achei que era para o gato. Nunca vi gato nenhum no sítio. |
| 5 | 1 | varanda_oferenda (NOVO, noite) | Vovó: sussurrando, de costas, junto à janela (dir.); Davi: olhando de longe, no vão da porta (esq.) | pires com água, toco de vela, trapo na fresta | vento baixo, copo d'água sendo posto, voz baixa | 16s (38p) | [N] Uma noite, a vovó achou que eu dormia. Debruçou-se na janela e falou em voz baixa, com a boca perto do vidro:\n[VOVÓ] Bebe, meu filho. Hoje a água está fresca.\n[N] Ela falava com alguém. Eu não vi ninguém. |
| 6 | 1 | quarto_avo (NOVO) | Davi: olhando pela fresta da porta (esq.); Vovó: seria, de costas, junto à cama (dir.) | prego com camisolinha branca de criança, lata de biscoitos sob a cama | rangido de porta, sino distante | 20s (47p) | [N] Naquela noite, vi a porta do quarto dela entreaberta. Em um prego, na parede, pendia uma camisolinha branca de criança, passada, como se alguém fosse usá-la. Embaixo da cama havia uma lata de biscoitos.<br>[VOVÓ] Tonico, vá dormir.<br>[N] Ela piscou e corrigiu.<br>[VOVÓ] Davi.<br>[N] Eu não conhecia nenhum Tonico. |
| 7 | 1 | quarto_roca (pôr do sol ferrugem na janela) | Vovó: sussurrando (dir.); Davi e Lia: abracando (esq., no colchão) | lampião apagando, colchão, frestas tapadas | sino da capela (9 batidas), silêncio, matraca: toc x12, suspiro da vovó | 26s (62p) | [N] A primeira sexta chegou com um pôr do sol cor de ferrugem. A vovó apagou o lampião e nos pôs os dois no mesmo colchão. O sino da capela bateu nove vezes. Então, ouvimos a matraca, de madeira, seca: toc, toc, toc. A vovó contava baixinho, só com os lábios. Contou doze. E suspirou depois da última, como quem esperava mais uma. |
| 8 | 1 | quarto_roca (c.fogoJ: luz amarela na parede) | Davi: assustado (dir.); colchão vazio ao lado (esq.) | cobertor jogado, faixa de luz amarela no teto | canto sem letra, grave, vindo do chão | 18s (42p) | [N] Depois, veio um canto sem letra, baixo, que parecia subir do chão. Uma luz amarela riscou o teto, por uma fresta que a vovó não achou. E o colchão, do meu lado, ficou vazio. A Lia tinha saído de baixo do cobertor. |
| 9 | 1 | fresta_janela (NOVO) | Lia: olhando, na ponta dos pés (esq.); Davi: medo (dir., ao fundo) | fresta com luz de vela que anda, sombra do capuz passando | passos de muitos pés, a matraca para, silêncio total | 24s (58p) | [N] Eu a vi de pé, na ponta dos pés, com o olho colado na fresta. A luz de vela passava no rosto dela, e andava, e andava. Eu abri a boca para chamar. Então, a luz parou. Do lado de fora, alguma coisa parou bem em frente à fresta. E a Lia, que nunca ficava quieta, ficou quieta. |
| 10 | 2 | campo_manha | Lia: cansada, dormindo na janela (esq.); casa ao fundo | neblina, galo | galo, passarinhos, cerca batendo | 18s (43p) | [N] Quando amanheceu, a Lia dormia como uma pedra, com a boca aberta. Eu juro que não a vi voltar para a cama. Na mesa da cozinha, sobre o pano de prato, havia uma coisa comprida e branca. Eu pensei que era uma vela. |
| 11 | 2 | mesa_osso (NOVO) | mãos da vovó entrando em quadro (dir.); Davi: encarando (esq.) | osso pequeno sobre pano de prato, vapor fino saindo dele | tique de relógio, respiração curta | 17s (40p) | [N] Não era. Era um osso, do tamanho do meu dedo mindinho, ainda morno, como se alguém o tivesse tirado do bolso agora. A vovó entrou, olhou, e não gritou. Ela só sentou na cadeira e perguntou, bem devagar:<br>[VOVÓ] Quem pegou? |
| 12 | 2 | cozinha (motor) | Lia: hesitante (esq.); Vovó: sentada (dir.); Davi: segurando (centro) | osso sobre a mesa, xícara | vento nas frestas, voz baixa | 22s (53p) | [N] Acordamos a Lia. Ela não lembrava de quase nada. Só de um moço de capuz branco, que sorriu e lhe entregou uma vela para guardar.<br>[LIA] Ele disse que ia voltar para buscar.<br>[VOVÓ] Quem recebe a vela é chamado. Pela tradição, só na Quaresma do ano que vem. Mas esta procissão está com pressa. |
| 13 | 2 | cozinha (motor) | Vovó: seria, segurando o osso (centro); Davi: encarando (esq.) | osso, lata de biscoitos | silêncio, tique do relógio, uma batida seca | 21s (50p) | [N] Ela olhou o osso mais de perto. Vi a cor sumir do rosto dela.<br>[VOVÓ] É osso de criança.<br>[N] E acrescentou, em um fio de voz:<br>[VOVÓ] Ele tem dono, Davi. Precisa voltar para as mãos do dono antes da terceira sexta. Se não voltar, a procissão vem buscar quem o segura. |
| 14 | 2 | rio_noite (entardecer, ocre) | Davi: neutro, arremessando (esq.); água escura (dir.) | osso na mão, ondas concêntricas, bolso da calça | água batendo, pedra caindo, silêncio, pulso grave | 21s (50p) | [N] Antes de qualquer coisa, tentei me livrar dele. Fui até o riacho, no fim do pasto, e joguei o osso o mais longe que consegui. Ele afundou sem fazer barulho. Eu respirei. Quando enfiei a mão no bolso da calça, o osso estava lá, morno, como se nunca tivesse saído. |
| 15 | 2 | cemiterio_noite (c.dia; variante c.cruzSemNome, NOVO parâmetro) | Davi: procurando (esq.), osso na mão; cruz pequena sem nome (dir.) | cruz de madeira baixa, flores frescas, terra limpa | vento, galho estalando, passos | 20s (48p) | [N] À tarde, fui ao cemitério ao lado da capela, procurar o dono do osso. Havia mais de cem cruzes, todas com nome. Menos uma. Era pequena, sem nome, perto do muro, e o chão ao redor estava sempre limpo, com flores trocadas toda semana. Eu sabia quem trocava. |
| 16 | 2 | cemiterio_noite (anoitecendo) | Davi: assustado (esq.); cruz pequena (dir.) | osso encostado na terra, cruz, luz de vela distante na estrada | pulso grave, terra rangendo, matraca ao longe: toc, toc, toc | 12s (28p) | [N] Encostei o osso na terra da cruz pequena. A terra estava morna. E, de longe, vindo da estrada, eu ouvi uma matraca. Toc. Toc. Toc. Mas era quinta-feira. |
| 17 | 3 | roca_fora (anoitecer) | Davi: correndo (esq.→dir.); Vovó: lanterna na porta (dir.) | lanterna, lata de biscoitos | passos correndo, ofegar, matraca a distância | 17s (39p) | [N] Voltei correndo. A vovó me esperava na porta, com a lanterna.<br>[VOVÓ] Eles estão impacientes.<br>[N] Aquela noite, ela amarrou o pulso da Lia no meu com uma fita de pano e guardou o osso na lata, debaixo da cama dela. |
| 18 | 3 | cozinha (motor, fogão aceso) | Vovó: decidida, joga o osso no fogo (dir.); Davi: encarando (esq.) | fogão a lenha com brasas, osso entre as brasas, chama azulada | fogo estalando, chiado agudo, apito fino, fogo abafado | 20s (48p) | [N] Na quinta-feira à noite, a vovó tentou queimar o osso no fogão a lenha. Ele ficou entre as brasas, branco, sem escurecer, e começou a apitar, fininho, como uma chaleira. A vovó o tirou com a pinça, as mãos tremendo.<br>[VOVÓ] Não adianta. O que é devido não queima. |
| 19 | 3 | quarto_roca (noite) | Vovó: sussurrando (dir.); Davi e Lia: abracando, fita no pulso (esq.) | fita de pano, lata | sino (9 batidas), matraca: toc x13 | 17s (39p) | [N] Na segunda sexta, o sino bateu nove vezes e a matraca recomeçou. Eu contei com a vovó. Dez. Onze. Doze. E, desta vez, ela não suspirou. Houve uma batida a mais. Treze. A vovó levou a mão à boca. |
| 20 | 3 | quarto_roca (c.fogoJ) | Lia: sentada, olhos abertos e fixos, osso fechado na mão (centro); Davi: assustado (esq.) | fita desamarrada no chão, osso na mão da Lia | canto sem letra, respiração lenta | 16s (38p) | [N] A fita estava no chão, desamarrada. A Lia estava sentada na cama, com os olhos abertos e o osso fechado na mão, que ninguém tinha lhe dado.<br>[LIA] O último não tem sapato. Ele disse que está com frio. |
| 21 | 3 | quarto_roca (noite, só uma lamparina) | Lia: sentada, olhos abertos (dir.); Davi: sussurrando (esq.) | osso sobre o travesseiro, lamparina fraca | canto sem letra, respiração lenta | 20s (46p) | [N] Eu fiquei acordado. A Lia, não. Falava dormindo, com uma voz mais velha, calma demais.<br>[LIA] Davi, o moço do capuz tem voz de menino. Ele pediu para você não ter medo. Ele disse que só quer a camisola.<br>[N] Eu perguntei que camisola. Ela não respondeu mais. |
| 22 | 3 | soleira_sombras (NOVO) | Lia: segurando o osso, diante da porta (dir.); Davi: mãos no rosto, olhos fechados (esq.) | porta entreaberta, sombras compridas de capuzes sobre as tábuas (13), a última bem pequena | porta rangendo, chiado de pés arrastados, vela crepitando | 18s (43p) | [N] Ela caminhou até a porta e a abriu uma fresta. Eu fechei os olhos com as duas mãos, mas, pelo chão, através dos dedos, vi as sombras estendidas sobre as tábuas. Treze sombras, em fila. Doze altas. E uma muito pequena, no final. |
| 23 | 3 | soleira_sombras (NOVO) | Vovó: abraçando Lia pelas costas (centro); Davi: medo (esq.) | porta batendo, barra de ferro, camisolinha no prego (ao fundo, balançando) | porta batendo, barra caindo, pés descalços leves, silêncio | 21s (49p) | [N] A sombra pequena parou na soleira. O chão rangeu sob um pé leve, descalço, que não deixou marca. A vovó chegou de camisola, arrancou a Lia da porta, bateu a madeira e fechou a barra.<br>[VOVÓ] Agora não, Tonico! Agora não!<br>[N] Era a segunda vez que eu ouvia esse nome. |
| 24 | 4 | cozinha (madrugada) | Vovó: sentada, mãos no colo (dir.); Davi: encarando (esq.) | lampião, pires com água | tique de relógio, vela crepitando | 17s (39p) | [VOVÓ] Eu tinha oito anos, e meu irmão Tonico, cinco. Numa Quaresma, nós dois espiamos pela fresta. Eu recebi a vela. De manhã, o osso. Meu pai não soube o que fazer. Eu ainda não sabia que osso tem dono. |
| 25 | 4 | quarto_avo (NOVO, vela acesa) | Vovó: lamentando, olhos fechados (dir.); camisolinha no prego (esq.) | camisolinha branca, lata de biscoitos aberta, velas pequenas guardadas | vento, crepitar, voz embargada | 19s (44p) | [VOVÓ] Na terceira sexta, a procissão veio buscar. E meu irmão, que era corajoso e me amava, pegou a minha vela e saiu pela porta, no meu lugar. Eu fiquei de olhos fechados, como mandaram. Na manhã seguinte, só encontramos a camisolinha dele no portão. |
| 26 | 4 | cemiterio_noite (c.dia, c.cruzSemNome) | Vovó: chorando, diante da cruz pequena (centro); Davi: abraçando a vovó (esq.) | cruz sem nome, flores, pires | vento, sino distante | 19s (45p) | [VOVÓ] Nunca houve corpo. Eu fiz a cruz sem nome, porque ninguém me deixou escrever o dele. Todo ano eu deixo água e vela, para ele não passar sede. Dizem que as almas têm sede. Eu nunca tive coragem de olhar para ver se ele bebia. |
| 27 | 4 | cozinha (madrugada) | Davi: decidida (esq.); Vovó: negando (dir.) | osso sobre a mesa, pires, lampião | relógio, batida de coração | 18s (41p) | [VOVÓ] O osso é dele, Davi. Ele quer a mão de volta. E quer a mim. A Lia foi só o recado. Eu não posso entregar, porque quem olha entra. Você pode. Você ainda tem olhos que não sabem o que viram. |
| 28 | 4 | cozinha (madrugada) | Vovó: sentada (dir.); Davi: segurando o caderno de contas, riscando batidas (esq.) | caderno com riscos de giz, lampião, matraca de brinquedo | tique de relógio, giz riscando, matraca seca ao longe | 26s (62p) | [VOVÓ] Todo ano a matraca bate doze, porque doze são os que andam de pés pesados. O décimo terceiro nunca bate, porque é leve demais. Se bateu, é porque está ganhando peso. E ele só ganha peso quando está perto de levar alguém.\n[N] A vovó nunca tinha me contado que sabia contar tão bem. Naquele instante, entendi por que ela suspirava no fim. |
| 29 | 4 | quarto_roca (madrugada) | Lia: abracando o travesseiro, acordada (dir.); Davi: sentado na beira da cama (esq.) | lamparina, janela com trapos, osso no bolso de Davi | respiração, vento fino, pulso suave | 19s (45p) | [LIA] Se eu for, a vovó fica sozinha?<br>[DAVI] Você não vai.<br>[LIA] Mas se eu for, ela fica?<br>[N] Eu não soube responder. Foi a primeira vez que percebi que uma menina de seis anos já tinha entendido tudo, e eu, com onze, ainda tinha vergonha de entender. |
| 30 | 4 | roca_fora (anoitecer) | Davi: decidida, osso e pires nas mãos (esq.); Vovó: apontando para a estrada (dir.); Lia dormindo na janela | osso, pires, fita no bolso | sino (9 batidas), vento morrendo | 17s (39p) | [N] Eu não queria. Mas a Lia dormia, a vovó tremia, e o sino bateu nove vezes. Peguei o osso e o pires e saí para a estrada, de olhos fechados, como a vovó mandou. A terceira sexta tinha chegado. |
| 31 | 5 | procissao_estrada (NOVO) | Davi: olhos fechados, andando (esq.); fila de encapuzados (centro→dir.), vela na mão de cada um | velas, capuzes brancos, estrada ocre-escura, pires com água | matraca ritmada, canto sem letra, pés pesados e um passo leve | 18s (43p) | [N] Eu andava contando os passos de quem passava. Doze pés pesados, que arrastavam a terra. E, bem no fim, um passo leve, descalço, que só tocava o chão de vez em quando. Cheirava a cera derretida e a terra molhada. Ninguém me tocou. |
| 32 | 5 | procissao_estrada (NOVO) | Davi: olhos fechados, orelhas (esq.); fila de encapuzados parada (centro) | velas apagando e acendendo, estrada vazia ao fundo | voz da mãe de Davi chamando longe, matraca parada, vento fraco | 24s (58p) | [N] Do meio da fila, uma voz me chamou pelo nome. Era a voz da minha mãe, que estava a duas horas dali, no trabalho.<br>[VOZ] Davi, abre os olhos, filho. Está tudo bem.<br>[N] Eu quase abri. Mas a minha mãe nunca me chamou de filho em tom de ordem. Segurei o osso com as duas mãos e continuei andando. |
| 33 | 5 | procissao_estrada (NOVO) | Davi: olhos fechados, mão estendida (esq.); encapuzado de perfil, mão sobre o ombro de Davi (centro) | mão pálida sobre o ombro, vela | canto parando, respiração fria, a matraca para | 19s (45p) | [N] Então uma mão pesou no meu ombro. Fria, mas sem força, como a de quem só quer ver se você está ali. Eu tive vontade de abrir os olhos. Todos os meus músculos pediam. Pensei na Lia. Apertei as pálpebras, e a mão me soltou. |
| 34 | 5 | procissao_estrada (NOVO) | Davi: abrindo os olhos (esq.); Tonico: encapuzado pequeno, descalço, vela (dir.) | figura pequena de camisolinha e capuz, vela, pés descalços na poeira | respiração, vela chiando, silêncio | 21s (50p) | [N] Cheguei ao fim da fila. O passo leve parou diante de mim. Só então abri os olhos. Era pequeno, do meu tamanho, com uma camisola branca e o capuz tão fundo que não havia rosto dentro. Eu estendi o osso.<br>[DAVI] Tonico.<br>[N] O capuz se inclinou para mim, como quem escuta. |
| 35 | 5 | procissao_estrada (NOVO) | Tonico: pegando o osso (centro); encapuzados: virados para a casa (dir.); Vovó: na porta, descalça (extrema dir.) | osso na mão pequena, porta da casa aberta com luz de lampião | canto subindo, doze capuzes virando juntos, vela estalando | 18s (43p) | [N] A mão pequena fechou-se sobre o osso, e a vela dele brilhou como a primeira do dia. Os doze capuzes viraram todos juntos, para a casa. A vovó estava na porta, descalça, sem lanterna, olhando de frente.<br>[VOVÓ] Tonico. Me perdoa por ter ficado. |
| 36 | 5 | procissao_estrada (NOVO) | Vovó: caminhando e ajoelhando (centro); Tonico: estendendo a mão (dir.); fila (ao fundo) | vela passando de mão em mão, mãos dadas | canto suave, matraca bate lenta, passos se afastando | 23s (55p) | [N] Ela andou até ele devagar, como alguém que carrega setenta anos nas costas. Ajoelhou na terra. O menino colocou a vela na mão dela e pegou a outra. A procissão voltou a andar, e eu vi, sem querer, os dois, de mãos dadas, no fim da fila.<br>[N] A matraca bateu treze. E ainda mais uma. |
| 37 | 5 | procissao_estrada (NOVO, última cena da fila) | Davi: de joelhos, olhando a estrada vazia (esq.); poeira baixando (centro) | estrada vazia, restos de cera no chão em fila, pires caído | vento, silêncio, primeiro pássaro da madrugada | 16s (37p) | [N] Quando abri os olhos de vez, a estrada estava vazia. Só havia pingos de cera no chão, em fila, indo embora. Eu não chorei. Fiquei ali, sentado na poeira, esperando o coração voltar para dentro do corpo. |
| 38 | 5 | roca_fora (manhã, luz limpa) | Lia: neutro, acordando (esq.); Davi: cansada (centro); cadeira de balanço vazia com a vovó (dir.) | vela de cera comum sobre a mesa, camisolinha ausente do prego | galo, passarinhos, vento leve | 24s (56p) | [N] Na manhã seguinte, a vela sobre a mesa era de cera, comum, apagada. A camisolinha não estava mais no prego. A vovó estava na cadeira de balanço da varanda, com um sorriso pequeno e as mãos no colo. Ela não acordou. A Lia perguntou o que tinha acontecido, e eu respondi que ela tinha dormido bem. |
| 39 | 5 | varanda_oferenda (NOVO) | Davi adulto: de costas, na janela (esq.); pires e vela inteira no parapeito (dir.) | pires com água, vela inteira acesa | vento, sino distante, matraca bem longe: 14 batidas | 36s (87p) | [N] Descobri com a vovó que a culpa que a gente cala vira procissão. Ela andou setenta anos sem dizer o nome dele em voz alta. Bastou uma vez.<br>[N] Todo ano, na primeira sexta da Quaresma, deixo uma vela inteira na janela. Na manhã seguinte, ela está sempre acesa. Eu nunca olhei para ver quem a acendeu. A vovó me ensinou que o medo não mora na estrada. Mora na gaveta onde a gente guarda o que não quer dizer.<br>[N] Esta foi a história da Procissão das Almas. |

## 6. Cenários
**Reuso (nome exato; precisam da variante 16:9):**
`roca_fora` (contos.js, com c.manha para o amanhecer), `quarto_roca` (contos.js), `cozinha` (motor.js, tom ocre), `campo_manha` (contos5.js), `cemiterio_noite` (contos6.js; com c.dia), `rio_noite` (contos6.js).

**NOVO (6 cenários + 1 parâmetro + 1 personagem de fundo):**
1. `fresta_janela`: visto de dentro, madeira escura da janela, uma fresta vertical com luz de vela que anda; uma sombra de capuz passa pela luz.
2. `varanda_oferenda`: parapeito externo da janela da cozinha, à noite; pires com água e toco de vela (c.vela acesa na cena final).
3. `quarto_avo`: quarto da vovó: cama estreita, prego na parede com a camisolinha branca de criança, lata de biscoitos sob a cama (c.vela para a cena de confissão).
4. `mesa_osso`: close da mesa da cozinha, pano de prato e um osso pequeno com vapor fino subindo.
5. `soleira_sombras`: porta entreaberta vista de dentro, treze sombras compridas de capuzes sobre as tábuas (doze altas e uma muito pequena no final).
6. `procissao_estrada`: estrada de terra em perfil, na largura do quadro, fila de doze encapuzados com velas e um pequeno e descalço no fim; fundo preto-ocre e céu sem lua.
7. Parâmetro novo `c.cruzSemNome` em `cemiterio_noite`: cruz pequena de madeira, sem nome, com flores frescas e chão limpo.
8. Personagem de fundo `encapuzado` (silhueta de capuz branco com vela), repetível em fila.

Total de cenários NOVOS: **6** (mais 1 parâmetro e 1 silhueta).

## 7. Pistas plantadas e onde são pagas
| Pista (onde nasce) | Onde é paga |
|---|---|
| Pires com água e toco de vela na janela, "achei que era para o gato" (cena 4) | Ato 4: a vovó deixa água e vela para o irmão não passar sede; cena final repete a vela na janela |
| Camisolinha branca no prego e a vovó chamando o neto de "Tonico" (cena 6) | Ato 3, cena do grito "Agora não, Tonico!"; Ato 4, confissão; cena final: a camisolinha some do prego |
| Matraca bate doze e a vovó suspira como quem espera mais uma (cena 7) | Ato 3: treze batidas; Ato 4: a vovó explica o décimo terceiro, leve demais para bater; final: treze e mais uma |
| Vovó falando com a janela, "Bebe, meu filho" (cena 5) | Ato 4: ela fala com o irmão desde sempre |
| "Ele disse que ia voltar para buscar" e "é osso de criança" (Ato 2) | Ato 4/5: o osso é do Tonico e ele quer a mão de volta |
| Cruz pequena sem nome com flores frescas (Ato 2) | Ato 4: a vovó chora diante dela; nunca houve corpo |
| Matraca numa quinta-feira (fim do Ato 2) | Ato 3, cena 1: "eles estão impacientes" |
| Doze pés pesados e um passo leve (Ato 5) | Ato 5: o passo leve é o Tonico, o último da fila |
| Regra "ninguém olha" (cena 2) | Ato 5: Davi anda de olhos fechados; a vovó olha de frente e é aceita |

## 8. Contagem de palavras e duração
- Narração e falas somadas: **1867 palavras** (alvo 1.800 a 2.200).
- 39 cenas. Duração estimada a 150 palavras por minuto, mais 1,2 s de respiro por cena: **13:14** (faixa 12:00 a 15:00).
- A estimativa fica a conferir depois de gerar o MP3 com o edge-tts; as vozes lentas (-14% a -34%) tendem a puxar para cima, então o risco é passar de 15 min, não ficar abaixo de 12.
- Para o anúncio no meio do vídeo: o vídeo passa de 8 min, e os pontos naturais de corte (fim dos atos 2 e 3) estão marcados na seção 4.

## 9. Capítulos do YouTube (estimados)
```
00:00 A janela fechada
03:15 O osso na mesa
05:30 A segunda sexta
07:40 O nome que a vovó escondeu
09:55 A última sexta
```
Ajustar os tempos depois que a voz for gerada.

## 10. Fontes e o que é invenção
**Lenda real: Procissão das Almas / Encomendação das Almas (confirmado na pesquisa de 05/12/2026).**
- Rito de Quaresma, de origem portuguesa, ligado à crença medieval no purgatório; em algumas cidades saíam encapuzados, com velas, ossos e correntes; em Mariana (MG) vestem branco com capuz; a recomendação popular é manter portas e janelas fechadas e não espiar pelas frestas.
- Crença: quem é visto espiando o cortejo recebe uma vela das almas; ao amanhecer, a vela é um osso humano; quem recebe fica marcado para integrar o cortejo na Quaresma seguinte. Variantes: quem entrega é um frade sem cabeça ou uma velha.
- Fontes: Diário do Litoral, "Quaresma: por que não se deve espiar por frestas de janelas às sextas" (https://www.diariodolitoral.com.br/variedades/cultura/quaresma-por-que-nao-se-deve-espiar-por-frestas-de-janelas-as-sextas/); estudo da encomendação de almas em Minas (https://periodicos.uem.br/ojs/index.php/RbhrAnpuh/article/download/30210/15756); Tribuna de Minas (https://tribunademinas.com.br/colunas/maistendencias/?p=10830); cobertura de Santa Luzia (MG), Estado de Minas, 12/04/2019.
- Não consegui abrir a página do Diário do Litoral (erro 403); usei o resumo dos resultados de busca. A atribuição a Câmara Cascudo não foi confirmada: não cite o autor sem checar o verbete do Dicionário do Folclore Brasileiro.

**Invenção minha (marcar como ficção na descrição):** os personagens, o sítio, a regra de que o osso tem dono e precisa voltar antes da terceira sexta, a "pressa" da procissão (a tradição fala em "Quaresma seguinte"), a contagem de doze e treze batidas da matraca, o irmão Tonico, o pires e a camisolinha. Nada de dado real da empresa, número do Kaizen ou nome de pessoa real. Sem sangue e sem violência com animal.

## 11. Encerramento
Última fala: "Esta foi a história ..." (uma linha, sem pedir like nem inscrição).
