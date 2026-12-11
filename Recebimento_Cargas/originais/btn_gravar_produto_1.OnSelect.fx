
// CONSULTAR RECEBIMENTOS - APLICATIVO ORIGINAL
// Comparacao por Processo + Material + DN
// Preserva todos os filtros de pesquisa

// 1. Identificar processo pesquisado
Set(
    processo,
    Upper(Trim(txtBuscaProcesso.Text))
);

Reset(Checkbox1);

// 2. Limpar resultados anteriores
Clear(col_res_comparacao);
Clear(col_bipagem_agrupada);
Clear(col_dados_processo);
Clear(col_bipagem_produtos);

// 3. Atualizar dados originais
Refresh(controle_recebimento);
Refresh(dados_processos);

// 4. Calcular comparacao quando houver processo
If(
    !IsBlank(processo),

    // Carregar bipagens do processo
    ClearCollect(
        col_bipagem_produtos,
        ForAll(
            Filter(
                controle_recebimento,
                Title = processo
            ) As Registro,
            {
                ID: Registro.ID,
                Produto: Registro.produto,
                DN: Registro.delivery_note,
                Quantidade: Registro.quantidade,
                Palete: Registro.id_palete,
                Local_descarga: Registro.local_descarga,
                HU: Registro.hu,
                Planta: Registro.planta_,
                Seq: Registro.sequencia
            }
        )
    );

    // 5. Normalizar materiais e DNs bipados
    ClearCollect(
        col_bipagem_normalizada,
        ForAll(
            col_bipagem_produtos As Item,
            {
                Produto: Upper(Trim(Item.Produto)),
                DN: If(
                    IsBlank(Trim(Coalesce(Item.DN, ""))) ||
                    Trim(Coalesce(Item.DN, "")) = "0",
                    "0",
                    Upper(Trim(Item.DN))
                ),
                Quantidade: Item.Quantidade
            }
        )
    );

    // 6. Agrupar bipagens por Material + DN
    ClearCollect(
        col_bipagem_agrupada,
        AddColumns(
            GroupBy(
                col_bipagem_normalizada,
                Produto,
                DN,
                Grupo_material
            ),
            Total,
            Sum(Grupo_material, Quantidade)
        )
    );

    // 7. Carregar planejamento do processo
    ClearCollect(
        col_planejamento_normalizado,
        ForAll(
            Filter(
                dados_processos,
                Processo = processo
            ) As Item,
            {
                Material: Upper(Trim(Item.Material)),
                DN: If(
                    IsBlank(Trim(Coalesce(Item.DN, ""))) ||
                    Trim(Coalesce(Item.DN, "")) = "0",
                    "0",
                    Upper(Trim(Item.DN))
                ),
                Quantidade: Item.Quantidade
            }
        )
    );

    // 8. Agrupar planejamento por Material + DN
    ClearCollect(
        col_dados_processo,
        AddColumns(
            GroupBy(
                col_planejamento_normalizado,
                Material,
                DN,
                Grupo_material
            ),
            Total,
            Sum(Grupo_material, Quantidade)
        )
    );

    // 9. Reunir combinacoes planejadas e bipadas
    ClearCollect(
        col_materiais_e_dn_unificados,
        ShowColumns(
            col_dados_processo,
            Material,
            DN
        )
    );

    Collect(
        col_materiais_e_dn_unificados,
        RenameColumns(
            ShowColumns(
                col_bipagem_agrupada,
                Produto,
                DN
            ),
            Produto,
            Material
        )
    );

    // 10. Eliminar combinacoes repetidas
    ClearCollect(
        col_itens_unicos,
        DropColumns(
            GroupBy(
                col_materiais_e_dn_unificados,
                Material,
                DN,
                Grupo
            ),
            Grupo
        )
    );

    // 11. Comparar cada Material + DN
    ForAll(
        col_itens_unicos As ItemUnico,

        With(
            {
                planejada: Coalesce(
                    Sum(
                        Filter(
                            col_dados_processo As Planejamento,
                            Planejamento.Material = ItemUnico.Material &&
                            Planejamento.DN = ItemUnico.DN
                        ),
                        Total
                    ),
                    0
                ),

                bipada: Coalesce(
                    Sum(
                        Filter(
                            col_bipagem_agrupada As Bipagem,
                            Bipagem.Produto = ItemUnico.Material &&
                            Bipagem.DN = ItemUnico.DN
                        ),
                        Total
                    ),
                    0
                )
            },

            Collect(
                col_res_comparacao,
                {
                    Processo: processo,
                    Material: ItemUnico.Material,
                    DN: ItemUnico.DN,
                    Qtd_planejada: planejada,
                    Qtd_bipada: bipada,
                    Diff: Round(bipada - planejada, 3),

                    Status: If(
                        Round(bipada - planejada, 3) = 0,
                        "Ok",
                        bipada > planejada,
                        "Físico maior",
                        "NF maior"
                    ),

                    Status_geral: If(
                        Round(bipada - planejada, 3) = 0,
                        "Ok",
                        "Divergente"
                    )
                }
            )
        )
    )
);

// 12. Montar resultado respeitando filtros originais
ClearCollect(
    filtro,
    AddColumns(
        Filter(
            controle_recebimento,

            IsBlank(txtBuscaDN.Text) ||
                delivery_note = txtBuscaDN.Text,

            IsBlank(txtBuscaPalete.Text) ||
                id_palete = txtBuscaPalete.Text,

            IsBlank(txtBuscaLocalDescarga.Text) ||
                local_descarga = txtBuscaLocalDescarga.Text,

            IsBlank(txtBuscaHU.Text) ||
                hu = txtBuscaHU.Text,

            IsBlank(txtBuscaProduto.Text) ||
                produto = txtBuscaProduto.Text,

            IsBlank(processo) ||
                Title = processo
        ) As Registro,

        Status,

        LookUp(
            col_res_comparacao As Comparacao,

            Comparacao.Processo = Registro.Title &&
            Comparacao.Material = Upper(Trim(Registro.produto)) &&

            Comparacao.DN =
                If(
                    IsBlank(Trim(Coalesce(Registro.delivery_note, ""))) ||
                    Trim(Coalesce(Registro.delivery_note, "")) = "0",
                    "0",
                    Upper(Trim(Registro.delivery_note))
                ),

            Comparacao.Status
        )
    )
);

// 13. Confirmar pesquisa
Notify(
    "Pesquisa concluida.",
    NotificationType.Success,
    2000
)
