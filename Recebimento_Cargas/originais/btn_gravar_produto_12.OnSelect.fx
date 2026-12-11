Set(processo, txtBuscaProcesso_2.Text);
Reset(Checkbox1_2);

/*
Verificar a possibilidade de chamar a funcao de comparação para os casos do usuário digitar apenas o número do processo

*/

If(
    !IsBlank(txtBuscaProcesso_2.Text),
    // Aqui vai rodar toda a lõgica do col_res...
    ClearCollect(
        col_bipagem_produtos,
        ForAll(
            Filter(controle_recebimento, Title = processo),
            {
                Produto: ThisRecord.produto,
                DN: ThisRecord.delivery_note,
                Quantidade: ThisRecord.quantidade,
                Palete: ThisRecord.id_palete,
                ID: ThisRecord.ID,
                Local_descarga: ThisRecord.local_descarga,
                HU: ThisRecord.hu,
                Planta: ThisRecord.planta_,
                Seq: ThisRecord.sequencia
            }
        )
    );

    // Primeiro criar uma col com agrupamento por material + delivery e soma do material no processo
    ClearCollect(
        col_bipagem_agrupada,
        AddColumns(
            GroupBy(
                col_bipagem_produtos,
                Produto,
                DN,
                Grupo_material
            ),
            Total,
            Sum(Grupo_material, Quantidade)
        )
    );

    ClearCollect(
        col_dados_processo,
        AddColumns(
            GroupBy(
                Filter(dados_processos, Processo = processo),
                Material,
                DN,
                Grupo_material
            ),
            Total,
            Sum(Grupo_material, Quantidade)
        )
    );

    Clear(col_res_comparacao);

    // Primeira parte compara a bipagem com base nos itens previamente cadastrados no processo sistêmico
    ForAll(
        col_dados_processo As ProcessoItem,
        With(
            {
                qtd_bipada: LookUp(
                    col_bipagem_agrupada,
                    Produto = ProcessoItem.Material && DN = Trim(ProcessoItem.DN)
                )
            },
            Collect(
                col_res_comparacao,
                {
                    Material: ProcessoItem.Material,
                    DN: Trim(ProcessoItem.DN),
                    Qtd_planejada: ProcessoItem.Total,
                    Qtd_bipada: Coalesce(qtd_bipada.Total, 0),
                    Diff: Coalesce(qtd_bipada.Total, 0) - ProcessoItem.Total,
                    Status:
                        If(
                            Coalesce(qtd_bipada.Total, 0) = ProcessoItem.Total, "Ok",
                            Coalesce(qtd_bipada.Total, 0) > ProcessoItem.Total, "Físico maior",
                            "NF maior"
                        ),
                    Status_geral:
                        If(
                            Coalesce(qtd_bipada.Total, 0) = ProcessoItem.Total, "Ok",
                            "Divergente"
                        )
                }
            )
        )
    );

    // Na segunda parte inclui os itens que não constam no processo
    ForAll(
        col_bipagem_agrupada As BipagemAgrupada,
        If(
            IsBlank(
                LookUp(
                    col_dados_processo,
                    Material = BipagemAgrupada.Produto && Trim(DN) = BipagemAgrupada.DN
                )
            ),
            Collect(
                col_res_comparacao,
                {
                    Material: BipagemAgrupada.Produto,
                    DN: BipagemAgrupada.DN,
                    Qtd_planejada: 0,
                    Qtd_bipada: BipagemAgrupada.Total,
                    Diff: BipagemAgrupada.Total,
                    Status: "Físico maior",
                    Status_geral: "Divergente"
                }
            )
        )
    );
);


ClearCollect(
    filtro,
    AddColumns(
        Filter(
            controle_recebimento,
            (IsBlank(txtBuscaProcesso_2.Text) || Title = txtBuscaProcesso_2.Text)
        ),
        Status,
        First(
            Filter(
                col_res_comparacao,
                DN = delivery_note   // <-- pega o status da coleção pelo DN da linha
            )
        ).Status
    )
);

/*
ClearCollect(
    filtro,
    Filter(
        controle_recebimento,

        (IsBlank(txtBuscaDN.Text) || delivery_note = txtBuscaDN.Text),
        (IsBlank(txtBuscaPalete.Text) || id_palete = txtBuscaPalete.Text),
        (IsBlank(txtBuscaLocalDescarga.Text) || local_descarga = txtBuscaLocalDescarga.Text),
        (IsBlank(txtBuscaHU.Text) || hu = txtBuscaHU.Text),
        (IsBlank(txtBuscaProduto.Text) || produto = txtBuscaProduto.Text),
        (IsBlank(txtBuscaProcesso.Text) || Title = txtBuscaProcesso.Text)
    )
);
*/


