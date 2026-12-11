# Transbordo: o que colar no Studio

Fórmulas para Studio em português (; e ;;). Tela completa já corrigida: [Transbordo.txt](Transbordo.txt).

Em cada item: selecione o controle, escolha a propriedade, apague tudo e cole o bloco inteiro.

## 1. btn_gravar_produto_10 > OnSelect

Ponto e vírgula. Grava 245.93 e 245,93 igual. Também deixa de recarregar 2000 linhas a cada gravação.

```
If(
    IsBlank(txt_id_palete_1.Text) ||
    IsBlank(txt_local_descarga_1.Text) ||
    IsBlank(txt_produto_1.Text) ||
    IsBlank(txt_quantidade_1.Text);
    Notify(
        "Preenchimento incompleto! Todos os campos devem ser informados.";
        NotificationType.Error;
        4000
    );

    // Manter so numeros, ponto e virgula
    Set(
        qtd;
        Concat(
            Split(txt_quantidade_1.Text; "");
            If(IsNumeric(Value) || Value = "," || Value = "."; Value; "")
        )
    );;
    // Aceita ponto e virgula: com os dois juntos (1.234,5), o ultimo e o decimal
    Set(
        qtd;
        If(
            "," in qtd && "." in qtd;
            If(
                IsMatch(qtd; "[0-9]{1,3}(\.[0-9]{3})+,[0-9]+"; MatchOptions.Complete);
                Substitute(Substitute(qtd; "."; ""); ","; ".");
                IsMatch(qtd; "[0-9]{1,3}(,[0-9]{3})+\.[0-9]+"; MatchOptions.Complete);
                Substitute(qtd; ","; "");
                qtd
            );
            Substitute(qtd; ","; ".")
        )
    );;

    If(
        !IsMatch(qtd; "[0-9]+(\.[0-9]{1,3})?"; MatchOptions.Complete);
        Notify(
            "Quantidade invalida. Use 100, 7.5, 7,5 ou 245,93 (ate 3 casas).";
            NotificationType.Error;
            4000
        );

        // Tirar o P da etiqueta
        Set(
            produto_ajustado;
            Upper(
                If(
                    Left(Upper(txt_produto_1.Text); 1) = "P";
                    Mid(txt_produto_1.Text; 2);
                    txt_produto_1.Text
                )
            )
        );;

        Set(
            varRegistroTransbordo;
            IfError(
                Patch(
                    Transbordo_W03;
                    Defaults(Transbordo_W03);
                    {
                        Produto: produto_ajustado;
                        Quantidade: Value(qtd; "en-US");
                        Palete: txt_id_palete_1.Text;
                        Local: txt_local_descarga_1.Text
                    }
                );
                Blank()
            )
        );;

        If(
            IsBlank(varRegistroTransbordo.ID);
            Notify("Erro ao gravar o produto. Tente novamente."; NotificationType.Error; 4000);

            // Acrescentar so o registro novo, sem recarregar 2000 linhas
            Collect(filtro_transb; varRegistroTransbordo);;
            Reset(txt_produto_1);;
            Reset(txt_quantidade_1);;
            Set(qtd; Blank());;
            SetFocus(txt_produto_1);;
            Set(playAudio; true);;
            Reset(Audio1)
        )
    )
)
```

## 2. btn_gravar_recebimento_5 > OnSelect

Ponto e vírgula. Edição: ponto e vírgula gravam o mesmo número; não recarrega 2000 linhas.

```
If(
    IsBlank(txt_novo_palete_1.Text) ||
    IsBlank(txt_novo_local_1.Text) ||
    IsBlank(txt_novo_produto_1.Text) ||
    IsBlank(txt_nova_qtd_1.Text);
    Notify(
        "Preenchimento incompleto! Todos os campos devem ser informados.";
        NotificationType.Error;
        4000
    );

    // Manter so numeros, ponto e virgula
    Set(
        qtd;
        Concat(
            Split(txt_nova_qtd_1.Text; "");
            If(IsNumeric(Value) || Value = "," || Value = "."; Value; "")
        )
    );;
    // Aceita ponto e virgula: com os dois juntos (1.234,5), o ultimo e o decimal
    Set(
        qtd;
        If(
            "," in qtd && "." in qtd;
            If(
                IsMatch(qtd; "[0-9]{1,3}(\.[0-9]{3})+,[0-9]+"; MatchOptions.Complete);
                Substitute(Substitute(qtd; "."; ""); ","; ".");
                IsMatch(qtd; "[0-9]{1,3}(,[0-9]{3})+\.[0-9]+"; MatchOptions.Complete);
                Substitute(qtd; ","; "");
                qtd
            );
            Substitute(qtd; ","; ".")
        )
    );;

    If(
        !IsMatch(qtd; "[0-9]+(\.[0-9]{1,3})?"; MatchOptions.Complete);
        Notify(
            "Quantidade invalida. Use 100, 7.5, 7,5 ou 245,93 (ate 3 casas).";
            NotificationType.Error;
            4000
        );

        // Tirar o P da etiqueta
        Set(
            produto_ajustado;
            Upper(
                If(
                    Left(Upper(txt_novo_produto_1.Text); 1) = "P";
                    Mid(txt_novo_produto_1.Text; 2);
                    txt_novo_produto_1.Text
                )
            )
        );;

        Set(
            varRegistroTransbordo;
            IfError(
                Patch(
                    Transbordo_W03;
                    LookUp(Transbordo_W03; ID = id_item);
                    {
                        Produto: produto_ajustado;
                        Quantidade: Value(qtd; "en-US");
                        Palete: txt_novo_palete_1.Text;
                        Local: txt_novo_local_1.Text
                    }
                );
                Blank()
            )
        );;

        If(
            IsBlank(varRegistroTransbordo.ID);
            Notify("Erro ao salvar a alteracao. Tente novamente."; NotificationType.Error; 4000);

            // Trocar so este registro na tela, sem recarregar 2000 linhas
            RemoveIf(filtro_transb; ID = id_item);;
            Collect(filtro_transb; varRegistroTransbordo);;
            Set(qtd; Blank());;
            Set(vis_edita_item_1; false)
        )
    )
)
```

## 3. txt_quantidade_1 > Default

Ponto e vírgula. O campo não muda mais sozinho durante a gravação.

```
""
```

## 4. btn_excluir_produto_3 > OnSelect

Lentidão. Exclui sem recarregar 2000 linhas.

```
IfError(
    Remove(
        Transbordo_W03;
        LookUp(Transbordo_W03; ID = id)
    );
    Notify("Erro ao excluir o registro."; NotificationType.Error; 4000);

    // Tirar so este registro da tela, sem recarregar 2000 linhas
    RemoveIf(filtro_transb; ID = id);;
    Set(vis_ctnr_excluir_1; false);;
    Notify("Registro excluído com sucesso!"; NotificationType.Success; 2000)
)
```

## 5. Button6 > OnSelect

Lentidão. Procurar: passa a buscar também o que outros aparelhos gravaram.

```
// Buscar tambem o que outros aparelhos gravaram
Refresh(Transbordo_W03);;

If(
   IsBlank(txt_busca_material_1.Text) && IsBlank(txt_busca_palete_2.Text)
;
    ClearCollect(
        filtro_transb;
        FirstN(
            Sort(
                Transbordo_W03;
                ID;
                SortOrder.Descending
            );
            2000
        )
    );;
;

    ClearCollect(
        filtro_transb;
        Filter(
            Transbordo_W03;
            (IsBlank(txt_busca_material_1.Text) || Produto = txt_busca_material_1.Text) &&
            (IsBlank(txt_busca_palete_2.Text) || Palete = txt_busca_palete_2.Text)
            //(IsBlank(txt_busca_palete_2.Text) || txt_busca_palete_2.Text) in Palete))
        )   
    );;
)
```
