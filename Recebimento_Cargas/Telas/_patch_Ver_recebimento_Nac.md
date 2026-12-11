# Ver_recebimento_Nac: o que colar no Studio

Fórmulas para Studio em português (; e ;;). Tela completa já corrigida: [Ver_recebimento_Nac.txt](Ver_recebimento_Nac.txt).

Em cada item: selecione o controle, escolha a propriedade, apague tudo e cole o bloco inteiro.

## 1. btn_gravar_produto_12 > OnSelect

Ponto e vírgula. Arredonda em 3 casas; sem isso, somas iguais apareciam como Divergente.

```
Set(processo; txtBuscaProcesso_2.Text);;
Reset(Checkbox1_2);;

/*
Verificar a possibilidade de chamar a funcao de comparação para os casos do usuário digitar apenas o número do processo

*/

If(
    !IsBlank(txtBuscaProcesso_2.Text);
    // Aqui vai rodar toda a lõgica do col_res...
    ClearCollect(
        col_bipagem_produtos;
        ForAll(
            Filter(controle_recebimento; Title = processo);
            {
                Produto: ThisRecord.produto;
                DN: ThisRecord.delivery_note;
                Quantidade: ThisRecord.quantidade;
                Palete: ThisRecord.id_palete;
                ID: ThisRecord.ID;
                Local_descarga: ThisRecord.local_descarga;
                HU: ThisRecord.hu;
                Planta: ThisRecord.planta_;
                Seq: ThisRecord.sequencia
            }
        )
    );;

    // Primeiro criar uma col com agrupamento por material + delivery e soma do material no processo
    ClearCollect(
        col_bipagem_agrupada;
        AddColumns(
            GroupBy(
                col_bipagem_produtos;
                Produto;
                DN;
                Grupo_material
            );
            Total;
            Round(Sum(Grupo_material; Quantidade); 3)
        )
    );;

    ClearCollect(
        col_dados_processo;
        AddColumns(
            GroupBy(
                Filter(dados_processos; Processo = processo);
                Material;
                DN;
                Grupo_material
            );
            Total;
            Round(Sum(Grupo_material; Quantidade); 3)
        )
    );;

    Clear(col_res_comparacao);;

    // Primeira parte compara a bipagem com base nos itens previamente cadastrados no processo sistêmico
    ForAll(
        col_dados_processo As ProcessoItem;
        With(
            {
                qtd_bipada: LookUp(
                    col_bipagem_agrupada;
                    Produto = ProcessoItem.Material && DN = Trim(ProcessoItem.DN)
                )
            };
            Collect(
                col_res_comparacao;
                {
                    Material: ProcessoItem.Material;
                    DN: Trim(ProcessoItem.DN);
                    Qtd_planejada: ProcessoItem.Total;
                    Qtd_bipada: Coalesce(qtd_bipada.Total; 0);
                    Diff: Round(Coalesce(qtd_bipada.Total; 0) - ProcessoItem.Total; 3);
                    Status:
                        If(
                            Coalesce(qtd_bipada.Total; 0) = ProcessoItem.Total; "Ok";
                            Coalesce(qtd_bipada.Total; 0) > ProcessoItem.Total; "Físico maior";
                            "NF maior"
                        );
                    Status_geral:
                        If(
                            Coalesce(qtd_bipada.Total; 0) = ProcessoItem.Total; "Ok";
                            "Divergente"
                        )
                }
            )
        )
    );;

    // Na segunda parte inclui os itens que não constam no processo
    ForAll(
        col_bipagem_agrupada As BipagemAgrupada;
        If(
            IsBlank(
                LookUp(
                    col_dados_processo;
                    Material = BipagemAgrupada.Produto && Trim(DN) = BipagemAgrupada.DN
                )
            );
            Collect(
                col_res_comparacao;
                {
                    Material: BipagemAgrupada.Produto;
                    DN: BipagemAgrupada.DN;
                    Qtd_planejada: 0;
                    Qtd_bipada: BipagemAgrupada.Total;
                    Diff: BipagemAgrupada.Total;
                    Status: "Físico maior";
                    Status_geral: "Divergente"
                }
            )
        )
    );;
);;


ClearCollect(
    filtro;
    AddColumns(
        Filter(
            controle_recebimento;
            (IsBlank(txtBuscaProcesso_2.Text) || Title = txtBuscaProcesso_2.Text)
        );
        Status;
        First(
            Filter(
                col_res_comparacao;
                DN = delivery_note   // <-- pega o status da coleção pelo DN da linha
            )
        ).Status
    )
);;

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
```

## 2. btn_procurar_processo_lista_2 > OnSelect

Ponto e vírgula. Histórico nacional: arredonda em 3 casas.

```
// --- INÍCIO DA LÓGICA CORRIGIDA E UNIFICADA ---
Set(processo; txtBuscaProcesso_10.Text);;
Set(status_processo; LookUp(lista_processos_1; Processo = processo).Status);;
Set(finalizacao; LookUp(lista_processos_1; Processo = processo).data_hora_conclusao);;
Set(finalizado_por; LookUp(lista_processos_1; Processo = processo).usuario_conclusao);;


// 1. Criar uma lista única com todos os pares de Material/DN de ambas as fontes.
//    (Esta parte permanece a mesma)
ClearCollect(
    col_materiais_e_dn_unificados;
    ShowColumns(col_dados_processo; Material; DN);
    ShowColumns(RenameColumns(col_bipagem_agrupada; Produto; Material); Material; DN)
);;

ClearCollect(
    col_itens_unicos;
    GroupBy(
        AddColumns(
            col_materiais_e_dn_unificados;
            DN_Normalizada;
            If(Or(IsBlank(DN); Trim(DN) = "0"); "0"; Trim(DN))
        );
        Material;
        DN_Normalizada;
        _grupo // <-- BASTA ADICIONAR ESTE TERCEIRO NOME
    )
);;

// 2. Limpar a coleção de resultado e iterar UMA ÚNICA VEZ sobre a lista de itens unicos.
Clear(col_res_comparacao);;

ForAll(
    col_itens_unicos As UnicoItem; // UnicoItem agora tem as colunas .Material e .DN_Normalizada
    With(
        {
            // CORREÇÃO 2: Usar Sum(Filter(...)) em vez de LookUp(...).
            // Isso garante que ele SOME os valores de linhas com DN vazia e com DN "0".
            var_qtd_planejada: Round(Sum(
                Filter(
                    col_dados_processo;
                    Material = UnicoItem.Material &&
                    // Aplica a MESMA lógica de normalização aqui no filtro
                    If(Or(IsBlank(DN); Trim(DN) = "0"); "0"; Trim(DN)) = UnicoItem.DN_Normalizada
                );
                Total
            ); 3);
            
            var_qtd_bipada: Round(Sum(
                Filter(
                    col_bipagem_agrupada;
                    Produto = UnicoItem.Material &&
                    // Aplica a MESMA lógica de normalização aqui no filtro
                    If(Or(IsBlank(DN); Trim(DN) = "0"); "0"; Trim(DN)) = UnicoItem.DN_Normalizada
                );
                Total
            ); 3)
        };
        // 3. Monta a linha de resultado final com os dados consolidados.
        Collect(
            col_res_comparacao;
            {
                Material: UnicoItem.Material;
                DN: UnicoItem.DN_Normalizada; // Usamos o valor normalizado para exibição
                Qtd_planejada: var_qtd_planejada;
                Qtd_bipada: var_qtd_bipada;
                Diff: Round(var_qtd_bipada - var_qtd_planejada; 3);
                Status:
                    If(
                        var_qtd_bipada = var_qtd_planejada; "Ok";
                        var_qtd_bipada > var_qtd_planejada; "Físico maior";
                        "NF maior"
                    );
                Status_geral:
                    If(
                        var_qtd_bipada = var_qtd_planejada; "Ok";
                        "Divergente"
                    )
            }
        )
    )
);;
// --- FIM DA LÓGICA CORRIGIDA ---
```
