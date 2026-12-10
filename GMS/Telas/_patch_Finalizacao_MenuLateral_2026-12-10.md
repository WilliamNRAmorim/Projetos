# Patch scr_Finalizacao_1: arrumação do menu lateral (10/12/2026)

Só layout (X, Y, Width, Height, alinhamento, tamanho de fonte). Nenhuma fórmula mudou. O arquivo `Telas/scr_Finalização_1.txt` já está com tudo aplicado; no Studio, ajustar cada controle pela barra de propriedades.

## O que estava errado
- "Versão 0.4.3" ficava escondida atrás do Packing manual (710–736 contra 690–734).
- "Imprimir Exportação" com 26 px de altura (norma: nada interativo abaixo de 44) e colado na borda de baixo.
- Botões em X 1168 / largura 183 e cards em X 1157 / largura 196: bordas desalinhadas.
- "1º/2º/3º Turno" quebrava em duas linhas (rótulo estreito, caixa do valor por cima do rótulo, alturas diferentes).
- Números grandes alinhados à esquerda, fora do eixo dos títulos.

## Nova ordem (cima para baixo, coluna X 1157, largura 196)
MENU LATERAL → Delineamento → Editar Plano → Imprimir Ficha → Imprimir Exportação → Packing manual → card HOJE NA CABINE → card da OP → Versão

## Controles alterados (X / Y / Largura / Altura)
| Controle | X | Y | W | H | Outras |
|---|---|---|---|---|---|
| lbl_MenuLateralExt | 1157 | 12 | 183 | 24 | |
| btn_DelineamentoExt | 1157 | 40 | 196 | fx_AlturaAcaoS | Size fx_FonteCorpo |
| btn_EditarPlanoExt | 1157 | 96 | 196 | fx_AlturaAcaoS | |
| ico_EditarPlanoExt | 1175 | 108 | 24 | 24 | |
| btn_ImprimirExt | 1157 | 152 | 196 | fx_AlturaAcaoS | |
| ico_ImprimirExt | 1175 | 164 | 24 | 24 | |
| btn_ImprimirExportExt | 1157 | 208 | 196 | fx_AlturaCampo | Size fx_FonteCorpo |
| btn_PackingManualExt | 1157 | 260 | 196 | fx_AlturaCampo | |
| btn_CardResumoExt | 1157 | 316 | 196 | 232 | |
| lbl_SecaoResumoExt | 1173 | 328 | 164 | 24 | |
| lbl_RotT1Ext / T2 / T3 | 1168 | 356 / 388 / 420 | 74 | 32 | Size fx_FonteApoio, Wrap false |
| lbl_ValT1Ext / T2 / T3 | 1242 | 356 / 388 / 420 | 107 | 32 | Wrap false |
| rct_DivisorResumoExt | 1173 | 460 | 165 | 1 | |
| lbl_RotTotalDiaExt | 1157 | 468 | 196 | 20 | Align.Center |
| lbl_ValTotalDiaExt | 1157 | 488 | 196 | 44 | Align.Center, Wrap false |
| btn_CardTotalOpExt | 1157 | 556 | 196 | 150 | |
| lbl_RotTotalOpExt | 1157 | 568 | 196 | 20 | Align.Center |
| lbl_ValTotalOpExt | 1157 | 588 | 196 | 44 | Align.Center, Wrap false |
| lbl_RotRefugoOpExt | 1157 | 638 | 196 | 22 | Align.Center |
| lbl_ValRefugoOpExt | 1157 | 658 | 196 | 32 | Align.Center, Wrap false |
| lbl_VersaoExt | 1157 | 718 | 196 | 26 | |

`Wrap: =false` em Label@2.5.1 é versão provada (scr_Catenaria_1).
Sem Wrap=false o rótulo "1º Turno" volta a quebrar; se a fonte renderizar maior que o esperado, o texto corta em vez de quebrar.
