# Patch Packlist de Exportação (08/12/2026)

Botão "Imprimir Exportação" na Finalização; mesma folha do packlist local, com coluna QTY (ft), TOTAL (ft) e código de barras Code 39 do total em pés. Local fica idêntico quando `varExportImp = false`.

Arquivos de origem já gravados em Telas/: `scr_Finalização_1.txt`, `scr_ConsultaOP_1.txt`, `TelaImpressao.txt`. Formulas.txt não muda.

## Passo 0 (antes de colar): coluna nova na fonte

1. A coluna Yes/No `Exportacao` precisa existir na lista SharePoint `Packing_Pallets` (o chefe está criando).
2. No Studio: Dados > `Packing_Pallets` > ... > Atualizar. Sem isso `Exportacao` dá erro de nome em Finalização e ConsultaOP.

Variáveis novas (globais, sem declarar): `varPedeExport`, `varExportImp`, `varLancesImp`.

## scr_Finalização_1

### 1. Controle NOVO `btn_ImprimirExportExt` (colar na barra de fórmulas/tela, abaixo de `ico_ImprimirExt`)

Posição X=1168, Y=738, 183x26 (a lateral está cheia; é o único vão livre, abaixo de Packing manual). Nenhum controle existente mudou de X/Y/Width/Height.

```yaml
- btn_ImprimirExportExt:
    Control: Classic/Button@2.2.0
    Properties:
      BorderColor: =fx_CorBorda
      BorderThickness: =1
      Color: =fx_CorTexto
      DisplayMode: =btn_ImprimirExt.DisplayMode
      Fill: =fx_CorSuperficie
      Font: =fx_FonteFamilia
      Height: =26
      HoverFill: =fx_CorInfoSuave
      OnSelect: |-
        =If(
            CountRows(colLancesExt) > 12,
            Notify("A exportação aceita no máximo 12 lances por packlist. Divida o pallet (Dividir pallet) e imprima de novo.", NotificationType.Warning, 8000),
            Set(varPedeExport, true);
            Select(btn_ImprimirExt)
        )
      PressedFill: =fx_CorInfoSuave
      RadiusBottomLeft: =fx_RaioS
      RadiusBottomRight: =fx_RaioS
      RadiusTopLeft: =fx_RaioS
      RadiusTopRight: =fx_RaioS
      Size: =fx_FonteApoio
      Text: ="Imprimir Exportação"
      Width: =183
      X: =1168
      Y: =738
```

### 2. `btn_ImprimirExt` > OnSelect (propriedade inteira)

Mudanças: 2 linhas no início, `Exportacao` na condição e no Patch, `Set(varLancesImp...)`.

```powerfx
OnSelect: |-
  =Set(varExportImp, Coalesce(varPedeExport, false));
  Set(varPedeExport, false);
  If(
      CountRows(colLancesExt) > 26,
      Notify("Esta OP tem mais de 26 lances. A ficha impressa mostra os 26 primeiros; o total impresso continua sendo o total real.", NotificationType.Warning, 10000)
  );
  Set(varFichaIDImp, gal_FilaExt.Selected.ID);
  Set(varFalhaRegManual, false);
  Set(varPackingManual, false);
  Set(varPalletTxt, "");
  If(
      CountRows(colLancesExt) > 0
      && CountRows(colLancesExt) <= 26
      && (
          IsBlank(LookUp(Packing_Pallets, FichaID = gal_FilaExt.Selected.ID).ID)
          || LookUp(Packing_Pallets, FichaID = gal_FilaExt.Selected.ID).QtdLances <> CountRows(colLancesExt)
          || LookUp(Packing_Pallets, FichaID = gal_FilaExt.Selected.ID).TotalM <> Sum(colLancesExt, Quantidade)
          || Coalesce(LookUp(Packing_Pallets, FichaID = gal_FilaExt.Selected.ID).Exportacao, false) <> varExportImp
      ),
      Set(varProcessando, true);
      IfError(
          Patch(
              Packing_Pallets,
              Coalesce(LookUp(Packing_Pallets, FichaID = gal_FilaExt.Selected.ID), Defaults(Packing_Pallets)),
              {
                  Title: Text(gal_FilaExt.Selected.OP, "[$-en-US]0"),
                  FichaID: gal_FilaExt.Selected.ID,
                  Pallet: 1,
                  LanceIDs: Concat(colLancesExt, Text(ID, "[$-en-US]0"), ";"),
                  QtdLances: CountRows(colLancesExt),
                  TotalM: Sum(colLancesExt, Quantidade),
                  Exportacao: varExportImp,
                  Turno: fx_TurnoEm(Now()),
                  DataHoraImp: Now()
              }
          );
          true,
          Notify("A impressão segue. O registro do pallet será feito ao finalizar. (" & FirstError.Message & ")", NotificationType.Warning, 8000);
          true
      );
      Set(varProcessando, false)
  );
  Set(varImpQtd, CountRows(colLancesExt));
  Set(varImpTotal, Sum(colLancesExt, Quantidade));
  Set(VarMangueiraOP, gal_FilaExt.Selected.OP);
  Set(varMangueiraImp, gal_FilaExt.Selected.Mangueira);
  Set(varTotalImp, fx_QtdBR(Coalesce(Sum(colLancesExt, Quantidade), 0)));
  Set(varLancesImp, ForAll(colLancesExt, {Qtd: Quantidade}));
  Set(
      varHTMLLances,
      "<table style='border-collapse:collapse;width:100%'>"
      & "<tr style='background:#d0d0d0'><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:8%'>N°</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:27%'>QTY (m)</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:8%'>N°</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px'>QTY (m)</th></tr>"
      & Concat(
          ForAll(
              Sequence(13) As _i,
              {
                  linha:
                      "<tr><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & Text(_i.Value, "[$-en-US]0")
                      & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & If(
                          CountRows(colLancesExt) >= _i.Value,
                          fx_QtdBR(Index(colLancesExt, _i.Value).Quantidade),
                          "0,00"
                      )
                      & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & Text(_i.Value + 13, "[$-en-US]0")
                      & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & If(
                          CountRows(colLancesExt) >= _i.Value + 13,
                          fx_QtdBR(Index(colLancesExt, _i.Value + 13).Quantidade),
                          "0,00"
                      )
                      & "</td></tr>"
              }
          ),
          linha
      )
      & "</table>"
  );
  Navigate(TelaImpressao, ScreenTransition.None)
```

### 3. `btn_PackingManualExt` > OnSelect (inteira; só entrou `Set(varExportImp, false)`)

```powerfx
OnSelect: |-
  =Set(varPackingManual, true);
  Set(varExportImp, false);
  Set(varFalhaRegManual, false);
  Set(varFichaIDImp, Blank());
  Set(varPalletTxt, "");
  // Blank() sozinho não dá tipo à variável (Studio: "No type found for variable"). LookUp que nunca acha devolve vazio COM o tipo do registro.
  Set(varManualFicha, LookUp(ficha_producao, ID = -1));
  Set(varManualReg, LookUp(Packing_Manual, ID = -1));
  Set(VarMangueiraOP, Blank());
  Set(varMangueiraImp, "");
  Set(varTotalImp, "");
  Set(varHTMLLances, "");
  ClearCollect(colLancesMan, ForAll(Sequence(26), {Idx: Value, Txt: ""}));
  Navigate(TelaImpressao, ScreenTransition.None)
```

### 4. `btn_ImprimirPalletExt` > OnSelect (inteira; entraram `Set(varExportImp, false)` e `Exportacao: false` no Patch: pallet dividido é sempre local e não herda a marca do pallet 1)

```powerfx
OnSelect: |-
  =ClearCollect(colPalletImp, Filter(colPalletSel, Sel));
  Set(varFalhaRegManual, false);
  IfError(
      With(
          { _ex: LookUp(Packing_Pallets, FichaID = gal_FilaExt.Selected.ID && Pallet = Value(inp_PalletNumExt.Text)) },
          Patch(
              Packing_Pallets,
              If(IsBlank(_ex.ID), Defaults(Packing_Pallets), _ex),
              {
                  Title: Text(gal_FilaExt.Selected.OP, "[$-en-US]0"),
                  FichaID: gal_FilaExt.Selected.ID,
                  Pallet: Value(inp_PalletNumExt.Text),
                  LanceIDs: Concat(colPalletImp, Text(ID, "[$-en-US]0"), ";"),
                  QtdLances: CountRows(colPalletImp),
                  TotalM: Sum(colPalletImp, Qtd),
                  Exportacao: false,
                  Turno: fx_TurnoEm(Now()),
                  DataHoraImp: Now()
              }
          )
      );
      true,
      Set(varFalhaRegManual, true);
      true
  );
  Set(varFichaIDImp, gal_FilaExt.Selected.ID);
  Set(varPackingManual, false);
  Set(varExportImp, false);
  Set(VarMangueiraOP, gal_FilaExt.Selected.OP);
  Set(varMangueiraImp, gal_FilaExt.Selected.Mangueira);
  Set(varPalletTxt, "  ·  PALLET " & Text(Value(inp_PalletNumExt.Text), "[$-en-US]0"));
  Set(varTotalImp, fx_QtdBR(Coalesce(Sum(colPalletImp, Qtd), 0)));
  Set(
      varHTMLLances,
      "<table style='border-collapse:collapse;width:100%'>"
      & "<tr style='background:#d0d0d0'><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:8%'>N°</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:27%'>QTY (m)</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:8%'>N°</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px'>QTY (m)</th></tr>"
      & Concat(
          ForAll(
              Sequence(13) As _i,
              {
                  linha:
                      "<tr><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & Text(_i.Value, "[$-en-US]0")
                      & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & If(
                          CountRows(colPalletImp) >= _i.Value,
                          fx_QtdBR(Index(colPalletImp, _i.Value).Qtd),
                          "0,00"
                      )
                      & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & Text(_i.Value + 13, "[$-en-US]0")
                      & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & If(
                          CountRows(colPalletImp) >= _i.Value + 13,
                          fx_QtdBR(Index(colPalletImp, _i.Value + 13).Qtd),
                          "0,00"
                      )
                      & "</td></tr>"
              }
          ),
          linha
      )
      & "</table>"
  );
  Set(varModalPalletExt, false);
  Navigate(TelaImpressao, ScreenTransition.None)
```

## scr_ConsultaOP_1

### 5. `btn_ReimprimirPackCOP` > OnSelect (inteira; entraram `varExportImp` e `varLancesImp`)

```powerfx
OnSelect: |-
  =IfError(
      ClearCollect(colInspPackCOP, Filter(RegistrosInspeção, OP_ID = gal_FilaCOP.Selected.OP));
      ClearCollect(
          colPalletImp,
          ForAll(
              MatchAll(";" & ThisItem.LanceIDs, "[>;](?<id>\d+)") As _l,
              { ID: Value(_l.id), Qtd: LookUp(colInspPackCOP, ID = Value(_l.id)).Quantidade }
          )
      );
      If(
          CountRows(Filter(colPalletImp, IsBlank(Qtd))) > 0 || CountRows(colPalletImp) <> ThisItem.QtdLances,
          Notify("Não achei todos os lances deste pallet (" & CountRows(Filter(colPalletImp, !IsBlank(Qtd))) & " de " & Text(ThisItem.QtdLances, "[$-en-US]0") & "). Avise a supervisão.", NotificationType.Error, 8000),
          Set(varFichaIDImp, gal_FilaCOP.Selected.ID);
          Set(varFalhaRegManual, false);
          Set(varPackingManual, false);
          Set(varExportImp, Coalesce(ThisItem.Exportacao, false) && ThisItem.QtdLances <= 12);
          Set(varLancesImp, ForAll(colPalletImp, {Qtd: Qtd}));
          Set(varReimpressaoImp, true);
          Set(varDataImp, Text(ThisItem.DataHoraImp, "yyyy-mm-dd hh:mm"));
          Set(VarMangueiraOP, gal_FilaCOP.Selected.OP);
          Set(varMangueiraImp, gal_FilaCOP.Selected.Mangueira);
          Set(varPalletTxt, "  ·  PALLET " & Text(ThisItem.Pallet, "[$-en-US]0"));
          Set(varTotalImp, fx_QtdBR(Coalesce(Sum(colPalletImp, Qtd), 0)));
          Set(
              varHTMLLances,
              "<table style='border-collapse:collapse;width:100%'>"
              & "<tr style='background:#d0d0d0'><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:8%'>N°</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:27%'>QTY (m)</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:8%'>N°</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px'>QTY (m)</th></tr>"
              & Concat(
                  ForAll(
                      Sequence(13) As _i,
                      {
                          linha:
                              "<tr><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                              & Text(_i.Value, "[$-en-US]0")
                              & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                              & If(
                                  CountRows(colPalletImp) >= _i.Value,
                                  fx_QtdBR(Index(colPalletImp, _i.Value).Qtd),
                                  "0,00"
                              )
                              & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                              & Text(_i.Value + 13, "[$-en-US]0")
                              & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                              & If(
                                  CountRows(colPalletImp) >= _i.Value + 13,
                                  fx_QtdBR(Index(colPalletImp, _i.Value + 13).Qtd),
                                  "0,00"
                              )
                              & "</td></tr>"
                      }
                  ),
                  linha
              )
              & "</table>"
          );
          UpdateContext({ctxModalPackCOP: false});
          Navigate(TelaImpressao, ScreenTransition.None)
      ),
      Notify("Não consegui montar o packlist. Confira a rede e tente de novo.", NotificationType.Error, 8000)
  )
```

## TelaImpressao

### 6. `html_lances_1` > HtmlText (inteira)

```powerfx
HtmlText: |-
  =If(
      varPackingManual,
      "<table style='border-collapse:collapse;width:100%'>"
      & "<tr style='background:#d0d0d0'><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:8%'>N°</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:27%'>QTY (m)</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:8%'>N°</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px'>QTY (m)</th></tr>"
      & Concat(
          ForAll(
              Sequence(13) As _i,
              {
                  linha:
                      "<tr><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & Text(_i.Value, "[$-en-US]0")
                      & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & fx_QtdBR(Coalesce(fx_Num(LookUp(colLancesMan, Idx = _i.Value).Txt), 0))
                      & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & Text(_i.Value + 13, "[$-en-US]0")
                      & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                      & fx_QtdBR(Coalesce(fx_Num(LookUp(colLancesMan, Idx = _i.Value + 13).Txt), 0))
                      & "</td></tr>"
              }
          ),
          linha
      )
      & "</table>",
      If(
          varExportImp,
          "<table style='border-collapse:collapse;width:100%'>"
          & "<tr style='background:#d0d0d0'><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:8%'>N°</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:27%'>QTY (m)</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px;width:8%'>N°</th><th style='border:1px solid #000;padding:10px 12px;font-size:20px'>QTY (ft)</th></tr>"
          & Concat(
              ForAll(
                  Sequence(12) As _i,
                  {
                      linha:
                          "<tr><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                          & Text(_i.Value, "[$-en-US]0")
                          & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                          & If(
                              CountRows(varLancesImp) >= _i.Value,
                              fx_QtdBR(Index(varLancesImp, _i.Value).Qtd),
                              "&nbsp;"
                          )
                          & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                          & Text(_i.Value, "[$-en-US]0")
                          & "</td><td style='border:1px solid #000;padding:10px 12px;font-size:20px'>"
                          & If(
                              CountRows(varLancesImp) >= _i.Value,
                              Text(Round(Index(varLancesImp, _i.Value).Qtd / 0.3048, 0), "[$-en-US]0"),
                              "&nbsp;"
                          )
                          & "</td></tr>"
                  }
              ),
              linha
          )
          & "</table>",
          varHTMLLances
      )
  )
```

### Controle NOVO `lbl_totalft_header_1` (colar abaixo de `img_barcode_total_1`)

```yaml
- lbl_totalft_header_1:
    Control: Label@2.5.1
    Properties:
      Align: =Align.Center
      BorderColor: =RGBA(0, 0, 0, 1)
      BorderThickness: =2
      Fill: =RGBA(208, 208, 208, 1)
      Font: =Font.'Open Sans'
      FontWeight: =FontWeight.Bold
      Height: =58
      Size: =fx_FonteTitulo
      Text: ="TOTAL (ft)"
      Visible: =varExportImp && !varPackingManual
      Width: =150
      X: =608
      Y: =690
```

### Controle NOVO `lbl_totalft_val_1` (colar abaixo de `img_barcode_total_1`)

```yaml
- lbl_totalft_val_1:
    Control: Label@2.5.1
    Properties:
      Align: =Align.Center
      BorderColor: =RGBA(0, 0, 0, 1)
      BorderThickness: =2
      Fill: =RGBA(255, 255, 0, 1)
      Font: =Font.'Open Sans'
      FontWeight: =FontWeight.Bold
      Height: =58
      Size: =fx_FonteNumero
      Text: =Text(Round(Sum(varLancesImp, Qtd) / 0.3048, 0), "[$-en-US]0")
      Visible: =varExportImp && !varPackingManual
      Width: =150
      X: =758
      Y: =690
```

### Controle NOVO `img_barcode_totalft_1` (colar abaixo de `img_barcode_total_1`)

```yaml
- img_barcode_totalft_1:
    Control: Image@2.2.3
    Properties:
      BorderColor: =RGBA(0, 0, 0, 0)
      Height: =58
      Image: |-
        =With(
            { _f: Round(Sum(varLancesImp, Qtd) / 0.3048, 0) },
            If(
                !varExportImp || varPackingManual || _f <= 0,
                "",
                "data:image/svg+xml," & EncodeUrl(fx_CodigoBarras39(Text(_f, "[$-en-US]0"), 78))
            )
        )
      Visible: =varExportImp && !varPackingManual
      Width: =420
      X: =918
      Y: =690
```

### 7. `html_lances_1` > Height (era `=688`; no local continua 688)

```
=If(varExportImp && !varPackingManual, 610, 688)
```

Na exportação a tabela de 12 linhas termina antes de Y=682, sem cobrir o bloco TOTAL (ft) em Y=690.

## Teste no Studio

1. OP com 2 lances (56,2 e 20): Imprimir Exportação > folha com 184 / 66 ft, TOTAL (m) 76,20, TOTAL (ft) 250 e código de barras. Imprimir Ficha comum > folha local igual à de antes, sem TOTAL (ft).
2. OP com mais de 12 lances: Imprimir Exportação só avisa; Imprimir Ficha segue normal.
3. Consulta OP > Reimprimir de um pallet de exportação > sai no layout de exportação; de pallet comum > local.
4. Packing manual e pallet dividido continuam no layout local.
5. Conferir na impressão que a tabela de 12 linhas termina antes do bloco TOTAL (ft), em Y=690.
