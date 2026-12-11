If(
    !IsBlank(txt_id_palete_1.Text) &&
    !IsBlank(txt_local_descarga_1.Text) &&
    !IsBlank(txt_produto_1.Text) &&
    !IsBlank(txt_quantidade_1.Text)

,

    Set(qtd,
        Text(
            Concat(
                Split(txt_quantidade_1.Text, ""),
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
            Left(Upper(txt_produto_1.Text), 1) = Upper("P")// &&
            //Mid(Upper(txt_produto.Text),2,1) <> Upper("P")
        ,
            Mid(txt_produto_1.Text, 2, Len(txt_produto_1.Text) -1)
        ,
            txt_produto_1.Text
        )
    );

    //Primeiro popula a lista no sharepoint
    Patch(Transbordo_W03, Defaults(Transbordo_W03),
        {
            Title: Blank(),
            Produto: Upper(produto_ajustado),
            Quantidade: Value(qtd),
            Palete: txt_id_palete_1.Text,
            Local: txt_local_descarga_1.Text
            //Sequencia: CountRows(col_transbordo) + 1
        }
    );

    Set(last_id,Last(Transbordo_W03).ID); //Obtem o ID registrado
    
    //Grava os dados na coleção que exibe os dados na tela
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
    /*Collect(
        col_transbordo,
        {
            ID: last_id,
            Produto: Upper(produto_ajustado),
            Quantidade: Value(qtd),
            Palete: txt_id_palete_1.Text,
            Local: txt_local_descarga_1.Text,
            Seq: CountRows(col_transbordo) + 1
        }
    );*/

    Reset(txt_produto_1);
    Reset(txt_quantidade_1);
    Set(qtd, Blank());
    SetFocus(txt_produto_1);
    Set(playAudio, true);
    Reset(Audio1);
,
    Notify(
        "Erro: Preenchimento incompleto! Todos os campos devem ser informados.",
        NotificationType.Error,
        4000
    )  
)