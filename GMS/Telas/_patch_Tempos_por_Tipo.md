# Tempos por tipo: montagem, corte e bundle (02/12/2026)

Substitui `_patch_Tempos_Montagem_fonte.md`. Formulas v3.0.21, scr_Montagem_HoraHora v0.5.2, scr_selecaosetor_Montagem (troca de 1 linha). Layout não muda (nenhum X, Y, Width, Height).

## O que muda
A lista `Tempos_Montagem` ganha a coluna `Tipo` (MONTAGEM, CORTE, BUNDLE) e o app passa a ler o tempo pelo tipo da célula: CORTE-* usa o tempo de corte (min/peça), BUNDLE o de bundle (min/bundle), o resto o de montagem. Duas funções novas no App.Formulas (`fx_TipoTempo`, `fx_TempoMinPc`) e 7 chamadas `LookUp(Tempos, ...)` trocadas. Abrir OT usa `fx_TempoMinPc(PN, célula)` e grava a MetaHora; tudo o que vem depois (galeria, popup de excesso, finalizar/TE, menu) lê o tempo da **MetaHora gravada na OT** (60 / MetaHora) e só consulta a lista quando a OT não tem MetaHora. Assim tela, TE e BI usam a mesma meta. A conta da meta em minutos passa a ser `RoundDown(Round(QtdOT * _t, 6), 0)` para o arredondamento de 4 casas da MetaHora não tirar 1 min.

## Passos no Studio (você publica)
**(a) Só depois da carga do fluxo conferida** (`Planejamento/Fluxo_Tempos_Sync.md`, seção v1.1.0): lista com Tipo preenchido em todos os materiais que estão na planilha (itens sem Tipo só de material que saiu da aba de montagem) e 2ª execução com `novos` = 0 e `alterados` = 0.

**(b) Dados > Adicionar dados > `Tempos_Montagem`** (site Operations Guaratingueta). Se a fonte já existir, atualize-a (menu `...` da fonte > Atualizar) para o app enxergar a coluna `Tipo`.

**(c) App > Formulas**: colar o bloco novo de `Telas/Formulas.txt` (seção §15, logo antes de `fx_MotivoTempoExcedido`) e atualizar o cabeçalho para v3.0.21:

```powerfx
fx_TipoTempo(celula: Text): Text =
    If(StartsWith(Upper(celula), "CORTE"), "CORTE", Upper(celula) = "BUNDLE", "BUNDLE", "MONTAGEM");
fx_TempoMinPc(pn: Text, celula: Text): Number =
    With({_m: Upper(Trim(pn)), _k: fx_TipoTempo(celula)},
        LookUp(Tempos_Montagem, Material = _m && Tipo = _k).TempoMinPc);
```

**(d) Telas, colar cada propriedade inteira na barra de fórmulas** (o código completo de cada uma está no `.txt` da tela, na linha indicada; cole a propriedade inteira):

scr_Montagem_HoraHora (`Telas/scr_Montagem_HoraHora.txt`):
1. Botão de iniciar OT, `OnSelect` (inicia na linha 528; troca na 552): `{_t: fx_TempoMinPc(txt_prod_pn_m_1.Text, varCelulaMontagem)},`
2. Label do tempo da OT na galeria, `Color` (inicia na 801; troca nas 808-809): `{_t: If(Coalesce(ThisItem.MetaHora, 0) > 0, 60 / ThisItem.MetaHora, fx_TempoMinPc(ThisItem.PN, varCelulaMontagem))},` e `Round(ThisItem.QtdOT * _t, 6)`
3. Outro label da galeria, `Color` (inicia na 879; troca nas 886-887): `{_t: If(Coalesce(ThisItem.MetaHora, 0) > 0, 60 / ThisItem.MetaHora, fx_TempoMinPc(ThisItem.PN, varCelulaMontagem))},` e `Round(ThisItem.QtdOT * _t, 6)`
4. Label de meta, `Text` (inicia na 898; troca nas 900 e 904): mesma linha do `_t` e `RoundDown(Round(ThisItem.QtdOT * _t, 6), 0)`
5. Botão da galeria, `OnSelect` (inicia na 921; troca nas 951, 968 e 971): `_t` pela MetaHora como acima e `RoundDown(Round(ThisItem.QtdOT * _t, 6), 0)`
6. Botão de finalizar, `OnSelect` (inicia na 1752; troca nas 1782-1783): `{_t: If(Coalesce(varPNAtivo.MetaHora, 0) > 0, 60 / varPNAtivo.MetaHora, fx_TempoMinPc(varPNAtivo.PN, varCelulaMontagem))},` e `RoundDown(Round(varPNAtivo.QtdOT * _t, 6), 0)`

scr_selecaosetor_Montagem (`Telas/scr_selecaosetor_Montagem.txt`):
7. Timer/OnVisible que monta `colAbertasSelM` e os cards (linhas 70-150): `MetaHora: _r.MetaHora` no `colAbertasSelM` (linha 78); `_t` = `Coalesce(If(Coalesce(_f.MetaHora, 0) > 0, 60 / _f.MetaHora, fx_TempoMinPc(_f.PN, _c.Celula)), 0)` (linha 138); `RoundDown(Round(_f.QtdOT * _t, 6), 0)` (linha 149)

Também: `OnSelect` do botão da linha 1902 só mudou de formato (`|-`, para o QA ler); não precisa colar.

Para achar o controle e a propriedade exatos, abra o `.txt` na linha indicada e suba até o nome do controle; cole a propriedade inteira, não só a linha.

**(e)** Conferir que as fórmulas do app ficam sem erro vermelho e sem triângulo de delegação nas linhas com `fx_TempoMinPc`.

**(f)** Remover a fonte estática `Tempos` (Dados). Antes, `Tempos` não pode mais aparecer em nenhuma fórmula (busca do Studio).

**(g)** Salvar, publicar, reabrir o app.

## Teste
- PN de montagem, ex.: 71401756 numa célula FF1: 1,5172 min/peça, MetaHora 39,5464.
- Mesmo PN numa CORTE-FF: 1,0005 min/peça.
- AXE13076-BRA2 na BUNDLE: 18 min/bundle, MetaHora 3,3333.
- PN sem tempo: meta 0 (como antes).
- OT de CORTE-* ou BUNDLE aberta antes do publish: segue com a meta gravada na abertura até fechar (tela, TE e BI iguais); a meta nova vale para as OTs abertas depois.
- Menu da Montagem: valores dos cards iguais aos de antes nas células de montagem.

## Reverter
Voltar os blocos antigos (estão no git: `LookUp(Tempos, Material = Upper(Trim(X))).TempoMinPc`). Se a fonte `Tempos` já foi removida, reimportar pela versão anterior do app no histórico. As funções novas podem ficar no App.Formulas.

## Observações
- Lição 4.4: as labels da galeria só consultam a lista quando a OT não tem MetaHora (OT antiga); nas outras usam a MetaHora da própria linha, sem rede.
- O QA da HoraHora ainda acusa `ModernDropdown@1.0.3` (cmb_par_motivo_m_1, cmb_par_op_m_1) fora da lista: já estava publicado, não é deste patch.
- `fx_TempoMinPc` lê a lista (exceção ao item 4 do cabeçalho do Formulas, como `fx_VelocidadeTeorica`).
