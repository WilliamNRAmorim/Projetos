If(
    !IsBlank(txt_novo_palete_1.Text) &&
    !IsBlank(txt_novo_local_1.Text) &&
    !IsBlank(txt_novo_produto_1.Text) &&
    !IsBlank(txt_nova_qtd_1.Text)

,

    Set(qtd,
        Text(
            Concat(
                Split(txt_nova_qtd_1.Text, ""),
                If(
                    IsNumeric(Value) || Value = "," || Value = ".",
                    Value,
                    ""
                )
            )
        )
    );

    Set(produto_ajustado,
        If(
            Left(Upper(txt_novo_produto_1.Text), 1) = Upper("P")// &&
            //Mid(Upper(txt_produto.Text),2,1) <> Upper("P")
        ,
            Mid(txt_novo_produto_1.Text, 2, Len(txt_novo_produto_1.Text) -1)
        ,
            txt_novo_produto_1.Text
        )
    );

    //Primeiro popula a lista no sharepoint
    Patch(Transbordo_W03, LookUp(Transbordo_W03, ID = id_item),
        {
            Produto: Upper(produto_ajustado),
            Quantidade: Value(qtd),
            Palete: txt_novo_palete_1.Text,
            Local: txt_novo_local_1.Text
        }
    );

    Set(last_id,Last(Transbordo_W03).ID); //Obtem o ID registrado
    
    //Grava os dados na coleção que exibe os dados na tela
    /*Patch(col_transbordo, LookUp(col_transbordo, ID = id_item),
        {
            Produto: Upper(produto_ajustado),
            Quantidade: Value(qtd),
            Palete: txt_novo_palete_1.Text,
            Local: txt_novo_local_1.Text
        }
    );*/

    Refresh(Transbordo_W03);
    ClearCollect(
        filtro_transb,
        FirstN(
            Sort(
                Transbordo_W03,
                ID,
                SortOrder.Descending
            ),
            2000
        )
    );

    Reset(txt_novo_produto_1);
    Reset(txt_nova_qtd_1);
    Set(qtd, Blank());
    Set(vis_edita_item_1, false)
,
    Notify(
        "Erro: Preenchimento incompleto! Todos os campos devem ser informados.",
        NotificationType.Error,
        4000
    )  
)