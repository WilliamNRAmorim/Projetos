# Pendencias da tabela fx_ConstanteArame (gerado em 02/12/2026)

Chaves na tabela: 23

## Linhas descartadas
- linha 3: TESTE - linha TESTE
- linha 16: EC215-08 TM - constante invalida (1DECK='#DIV/0!', 2DECK=None)
- linha 17: EC215-06 RB2 - constante invalida (1DECK='#DIV/0!', 2DECK=None)
- linha 22: EC115-16 OMA - constante invalida (1DECK='#DIV/0!', 2DECK=None)
- linha 34: FC849-12X - metragem padrao vazia
- linha 35: FORNECEDOR W001 - fornecedor (W001/W002), nao e mangueira
- linha 36: FORNECEDOR W002 - fornecedor (W001/W002), nao e mangueira

## Fusoes (maior constante, menor metragem padrao)
- 2556-10: L29 2556-10 c=1.5650 m=1200; L30 2556-10 c=1.5650 m=800 -> c=1.5650, m=800
- EC118-16L: L26 2D EC118-16  OMA c=1.8243 m=840; L38 1D EC118-16  OMA c=1.8243 m=830 -> c=1.8243, m=830
- EC118-6L: L19 EC118-06  RB2 c=1.7659 m=1974; L20 EC118-06  RB2 c=1.7659 m=2000 -> c=1.7659, m=1974
- GH781-6: L9 GH781-06 RB2 c=1.8504 m=2896; L25 2D GH781-06  MAYER c=1.8367 m=1630; L37 1D GH781-06 MAYER c=1.8367 m=1630 -> c=1.8504, m=1630
- GH781-8: L7 GH781-08  TH c=1.8374 m=1300; L8 GH781-08  MAYER c=1.8374 m=1300 -> c=1.8374, m=1300

## Chaves da tabela que nao casam com mangueira real (FIFO 06/11 + ficha_producao)
- FC849-12X

## Mangueiras da FIFO sem constante na tabela (autonomia de fio fica 'sem dado')
- 2583-12
- EC115-16L
- EC115-6L
- EC115-8L
- EC118-12L
- EC215-12L
- EC215-4
- EC215-6L
- EC215-8L
- FC735-10
- FC735-8
- FC839B-4
- FC839B-8
- FC849-8
- GH681-12
- GH681-4
- GH781-6-2
