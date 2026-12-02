# Autonomia de fio no Painel da Célula (MEL-280, proposta de 02/12/2026)

Objetivo: o Painel mostra quando a trançadeira para por falta de arame, ao lado da autonomia de tubo, e acusa no andon quando o fio acaba primeiro.

**Para o operador não muda nada:** nenhum campo novo, nenhuma medição. Ele continua só apertando Buscar LI e fio, como já faz; a gravação do consumo vai junto, sem tela nem clique a mais. Se o carrinho não bater com a OP, o LI é copiado do mesmo jeito e ele só vê um aviso.

## Lógica (simples e com folga)

1. **Arame que entrou na máquina** = `Metragem` da bobina do carrinho na FIFO (`FifoBobinadeira`) × **0,90** (10% de folga para ponta, refugo e erro de bobinagem). A `Metragem` é **por bobina**: bate com a METRAGEM PADRÃO da planilha (1.300, 1.400, 2.700, 3.600 m) e as bobinas do carrinho acabam juntas. Conferido no export de 06/11: todas as 512 linhas BC têm metragem; se faltar, usa a METRAGEM PADRÃO da mangueira.
2. **Quanto tubo esse arame trança** = arame ÷ `Constante` da mangueira. A constante vem da planilha (m de arame por m de mangueira); com 2 decks, vale a **maior** delas, a que gasta mais fio, para ficar do lado seguro. Sem constante cadastrada, a autonomia de fio fica em branco ("sem dado"), nunca 0.
3. **Início do carrinho** = hora em que o operador aperta **Buscar LI e fio** na Trançagem (botão que já existe). O botão passa a gravar também `DataHoraConsumo`, `FichaID_Consumo` e `OP_Consumo` na linha da FIFO; esses campos já existem e estão vazios. O `Status` não muda.
4. **Tubo já trançado desde o início**: mesma conta do `_consM` do Painel, só trocando a hora de início:
   - janela aberta agora: velocidade × minutos
   - janela fechada **sem apontamento**: velocidade × minutos (conta como se tivesse rodado: protege contra apontamento atrasado)
   - janela fechada **apontada**: o Real, mas **limitado a 110% de velocidade × minutos** (protege contra apontamento errado, ex.: 1000 no lugar de 100). Real abaixo disso vale como está, porque pode ter tido parada.
5. **Autonomia de fio (min)** = (tubo que o arame trança − tubo já trançado) ÷ velocidade × 60.
6. **Autonomia da máquina** = a menor entre tubo e fio; o Painel mostra qual das duas manda.
7. **Andon**: alerta quando o fio acaba antes do tubo **e** faltam menos de **30 min** (mesmo limite do "Crítico" do Monitor Mandril).
8. **Sem carrinho buscado** na trançadeira (operador não apertou o botão): mostra "sem carrinho" em vez de número. O operador não é cobrado por isso no andon na primeira versão.

Proteção contra carrinho errado: o Buscar LI e fio só grava o consumo se a mangueira e a trançadeira da bobina batem com as da OP; se não batem, avisa e não grava.

## Fases

| Fase | O quê | Arquivos |
|---|---|---|
| F1 | Script lê a aba "DADOS 2" da planilha e gera a tabela `fx_ConstanteArame` (Mangueira canônica + Constante, a maior dos decks, e Metragem padrão como reserva). Linhas quebradas (#DIV/0!, negativas, duplicadas) ficam fora e viram pendência. Validar: GH681-06 RB2, deck 1 → constante 1,641. | `GMS/Analises/Autonomia_Fio/gerar_constante.py`, `Telas/Formulas.txt` |
| F2 | Trançagem: Buscar LI e fio grava `DataHoraConsumo`/`FichaID_Consumo`/`OP_Consumo` + checagem de mangueira e máquina. | `Telas/scr_Trancagem_4.txt` |
| F3 | Painel: lê a última bobina consumida de cada trançadeira (FIFO, `DataHoraConsumo` nos últimos 4 dias, na mesma consulta do Concurrent), calcula `AutonomiaFioMin`, mostra "fio X min · tubo Y min" com o limitante destacado e o alerta no andon. | `Telas/scr_PainelCelula_1.txt` |
| Fecho | `gms_qa_yaml.py` em cada .txt, `GMS_Indice.md`, linhas no `GMS_Diario.md`, `gms.py --check`, `revisor` (regra de parada) antes de entregar. William cola no Studio e publica. Um commit por fase. | — |

Sem lista SharePoint nova. O Painel parte da v0.15.1 (`Telas/`, aguarda publish).

## Fora desta rodada
- Monitor Mandril (prevê só por tubo): pode receber a mesma conta depois.
- Corrigir a planilha de origem (linhas quebradas, deck invertido).
