// --- INÍCIO DA LÓGICA CORRIGIDA E UNIFICADA ---
Set(processo, txtBuscaProcesso_10.Text);
Set(status_processo, LookUp(lista_processos_1, Processo = processo).Status);
Set(finalizacao, LookUp(lista_processos_1, Processo = processo).data_hora_conclusao);
Set(finalizado_por, LookUp(lista_processos_1, Processo = processo).usuario_conclusao);


// 1. Criar uma lista única com todos os pares de Material/DN de ambas as fontes.
//    (Esta parte permanece a mesma)
ClearCollect(
    col_materiais_e_dn_unificados,
    ShowColumns(col_dados_processo, Material, DN),
    ShowColumns(RenameColumns(col_bipagem_agrupada, Produto, Material), Material, DN)
);

ClearCollect(
    col_itens_unicos,
    GroupBy(
        AddColumns(
            col_materiais_e_dn_unificados,
            DN_Normalizada,
            If(Or(IsBlank(DN), Trim(DN) = "0"), "0", Trim(DN))
        ),
        Material,
        DN_Normalizada,
        _grupo // <-- BASTA ADICIONAR ESTE TERCEIRO NOME
    )
);

// 2. Limpar a coleção de resultado e iterar UMA ÚNICA VEZ sobre a lista de itens unicos.
Clear(col_res_comparacao);

ForAll(
    col_itens_unicos As UnicoItem, // UnicoItem agora tem as colunas .Material e .DN_Normalizada
    With(
        {
            // CORREÇÃO 2: Usar Sum(Filter(...)) em vez de LookUp(...).
            // Isso garante que ele SOME os valores de linhas com DN vazia e com DN "0".
            var_qtd_planejada: Sum(
                Filter(
                    col_dados_processo,
                    Material = UnicoItem.Material &&
                    // Aplica a MESMA lógica de normalização aqui no filtro
                    If(Or(IsBlank(DN), Trim(DN) = "0"), "0", Trim(DN)) = UnicoItem.DN_Normalizada
                ),
                Total
            ),
            
            var_qtd_bipada: Sum(
                Filter(
                    col_bipagem_agrupada,
                    Produto = UnicoItem.Material &&
                    // Aplica a MESMA lógica de normalização aqui no filtro
                    If(Or(IsBlank(DN), Trim(DN) = "0"), "0", Trim(DN)) = UnicoItem.DN_Normalizada
                ),
                Total
            )
        },
        // 3. Monta a linha de resultado final com os dados consolidados.
        Collect(
            col_res_comparacao,
            {
                Material: UnicoItem.Material,
                DN: UnicoItem.DN_Normalizada, // Usamos o valor normalizado para exibição
                Qtd_planejada: var_qtd_planejada,
                Qtd_bipada: var_qtd_bipada,
                Diff: var_qtd_bipada - var_qtd_planejada,
                Status:
                    If(
                        var_qtd_bipada = var_qtd_planejada, "Ok",
                        var_qtd_bipada > var_qtd_planejada, "Físico maior",
                        "NF maior"
                    ),
                Status_geral:
                    If(
                        var_qtd_bipada = var_qtd_planejada, "Ok",
                        "Divergente"
                    )
            }
        )
    )
);
// --- FIM DA LÓGICA CORRIGIDA ---