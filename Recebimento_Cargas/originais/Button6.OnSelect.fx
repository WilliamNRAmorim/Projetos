If(
   IsBlank(txt_busca_material_1.Text) && IsBlank(txt_busca_palete_2.Text)
,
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
,

    ClearCollect(
        filtro_transb,
        Filter(
            Transbordo_W03,
            (IsBlank(txt_busca_material_1.Text) || Produto = txt_busca_material_1.Text) &&
            (IsBlank(txt_busca_palete_2.Text) || Palete = txt_busca_palete_2.Text)
            //(IsBlank(txt_busca_palete_2.Text) || txt_busca_palete_2.Text) in Palete))
        )   
    );
)

/*ClearCollect(
    filtro_transb_2,
    Filter(
        Transbordo_W03,
        (IsBlank(txt_busca_material_1.Text) || Produto = txt_busca_material_1.Text) &&
        (IsBlank(txt_busca_palete_2.Text) || Palete = txt_busca_palete_2.Text)
        //(IsBlank(txt_busca_palete_2.Text) || Lower(txt_busca_palete_2.Text) in Lower(Palete))
    )   
)*/


/*

ClearCollect(
    filtro,
    Filter(
        controle_recebimento,// produto = txtBuscaProduto.Text

        ( IsBlank(txtBuscaDN.Text) || delivery_note = txtBuscaDN.Text),
        ( IsBlank(txtBuscaPalete.Text) || id_palete = txtBuscaPalete.Text),
        ( IsBlank(txtBuscaLocalDescarga.Text) || local_descarga = txtBuscaLocalDescarga.Text),
        ( IsBlank(txtBuscaHU.Text) || hu = txtBuscaHU.Text),
        ( IsBlank(txtBuscaProduto.Text) || produto = txtBuscaProduto.Text),
        ( IsBlank(txtBuscaProcesso.Text) || Title = txtBuscaProcesso.Text ) // Assumindo coluna 'Processo'
    )
);

*/