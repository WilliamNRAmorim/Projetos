# Controle de recebimento de cargas: fórmulas corrigidas

Versão para Studio em português (separador ; e ;;).

Antes de colar: salve uma cópia do app e cole nela. Em cada item, selecione o controle, escolha a propriedade, apague tudo e cole o bloco inteiro. Se aparecer erro vermelho, não publique.


## 1. Ponto e vírgula (colar primeiro)

### 1. Transbordo > btn_gravar_produto_10 > OnSelect

Grava 245.93 e 245,93 igual. Também deixa de recarregar 2000 linhas a cada gravação.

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

### 2. Transbordo > btn_gravar_recebimento_5 > OnSelect

O mesmo, na edição.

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

### 3. Transbordo > txt_quantidade_1 > Default

O campo não muda mais sozinho durante a gravação.

```
""
```

### 4. Novo_recebimento > txt_quantidade > Default

O mesmo, na bipagem.

```
""
```

### 5. Upload_processo > Button3 > OnSelect

Aceita ponto ou vírgula; bloqueia quantidade ambígua, como 1,234. Aqui 1.234 continua valendo 1 vírgula 234, como já era.

```
ClearCollect(
    dadosProcessados;
    ForAll(
        Filter(
            Split(txt_carga_processos.Text; Char(10)) As linhaTexto;
            !IsBlank(Trim(linhaTexto.Value))
        ) As linha;
        {
            Delivery: Trim(First(Split(linha.Value; ";")).Value);
            Item: Trim(Last(FirstN(Split(linha.Value; ";"); 2)).Value);
            Material: Trim(Last(FirstN(Split(linha.Value; ";"); 3)).Value);
            Processo: Trim(Last(FirstN(Split(linha.Value; ";"); 5)).Value);
            DN: Trim(Last(FirstN(Split(linha.Value; ";"); 4)).Value);
            Planta: Trim(Last(FirstN(Split(linha.Value; ";"); 6)).Value);
            Quantidade: Trim(Substitute(Substitute(Last(Split(linha.Value; ";")).Value; Char(13); ""); Char(9); ""))
        }
    )
);;

// Identifica os processos preenchidos
ClearCollect(
    col_lista_processos;
    Distinct(
        Filter(
            dadosProcessados;
            !IsBlank(Trim(Processo))
        );
        Processo
    )
);;

// Verifica processos existentes nas duas listas
// Falhas de consulta tambem bloqueiam a importacao
ClearCollect(
    col_processos_duplicados;
    Filter(
        col_lista_processos As proc;

        !IsBlank(
            IfError(
                LookUp(
                    lista_processos_1 As existente;
                    existente.Processo = proc.Value;
                    existente.ID
                );
                -1
            )
        )
        ||
        !IsBlank(
            IfError(
                LookUp(
                    dados_processos As materialExistente;
                    materialExistente.Processo = proc.Value;
                    materialExistente.ID
                );
                -1
            )
        )
    )
);;

// Quantidades que nao da para interpretar com seguranca
// Ex.: 1,234 pode ser 1234 ou 1 virgula 234
ClearCollect(
    col_upload_qtd_invalida;
    Filter(
        dadosProcessados As linha;
        !IsMatch(
            linha.Quantidade;
            "([0-9]+(\.[0-9]+)?|0,[0-9]+|[0-9]+,([0-9]{1,2}|[0-9]{4,})|[0-9]{1,3}(\.[0-9]{3})+,[0-9]+|[0-9]{1,3}(,[0-9]{3})+\.[0-9]+)";
            MatchOptions.Complete
        )
    )
);;

// So continua quando nao existem processos duplicados
If(
    CountRows(dadosProcessados) = 0;

    Notify(
        "Nenhum material encontrado para importar.";
        NotificationType.Warning
    );

    CountRows(col_lista_processos) = 0;

    Notify(
        "Nenhum processo valido foi encontrado.";
        NotificationType.Error;
        10000
    );

    CountRows(col_upload_qtd_invalida) > 0;
    Notify(
        "Upload bloqueado! Quantidade invalida em " &
        CountRows(col_upload_qtd_invalida) &
        " linha(s). Ex.: " &
        First(col_upload_qtd_invalida).Material & " = " &
        First(col_upload_qtd_invalida).Quantidade &
        ". Use 1234 ou 245,93, sem separador de milhar.";
        NotificationType.Error;
        10000
    );

    CountRows(col_processos_duplicados) > 0;

    Notify(
        "Upload bloqueado! Processo ja existente ou falha na consulta ao SharePoint. Confira as listas antes de tentar novamente.";
        NotificationType.Error;
        10000
    );

    // Prepara os materiais
    ClearCollect(
        col_upload_registros;
        ForAll(
            dadosProcessados As linha;
            {
                Delivery: linha.Delivery;
                Item: Value(linha.Item);
                Material: linha.Material;
                Processo: linha.Processo;
                DN: linha.DN;
                Planta: linha.Planta;
                Quantidade: Value(
                    If(
                        "," in linha.Quantidade && "." in linha.Quantidade;
                        If(
                            Find(","; linha.Quantidade) > Find("."; linha.Quantidade);
                            Substitute(Substitute(linha.Quantidade; "."; ""); ","; ".");
                            Substitute(linha.Quantidade; ","; "")
                        );
                        Substitute(linha.Quantidade; ","; ".")
                    );
                    "en-US"
                )
            }
        )
    );;

    // Divide em duas partes
    ClearCollect(
        col_upload_parte1;
        FirstN(
            col_upload_registros;
            RoundUp(
                CountRows(col_upload_registros) / 2;
                0
            )
        )
    );;

    ClearCollect(
        col_upload_parte2;
        LastN(
            col_upload_registros;
            RoundDown(
                CountRows(col_upload_registros) / 2;
                0
            )
        )
    );;

    // Inicializa erros da parte 1
    ClearCollect(
        col_upload_erros1;
        {
            Delivery: "";
            Item: 0;
            Processo: ""
        }
    );;

    Clear(col_upload_erros1);;

    // Inicializa erros da parte 2
    ClearCollect(
        col_upload_erros2;
        {
            Delivery: "";
            Item: 0;
            Processo: ""
        }
    );;

    Clear(col_upload_erros2);;

    // Inicio da medicao
    Set(varInicioGravacao; Now());;

    // Grava os materiais em dois grupos
    Concurrent(
        ForAll(
            col_upload_parte1 As linha;
            If(
                IsBlank(
                    IfError(
                        Patch(
                            dados_processos;
                            Defaults(dados_processos);
                            {
                                Delivery: linha.Delivery;
                                Item: linha.Item;
                                Material: linha.Material;
                                Processo: linha.Processo;
                                DN: linha.DN;
                                Planta: linha.Planta;
                                Quantidade: linha.Quantidade
                            }
                        );
                        Blank()
                    )
                );
                Collect(
                    col_upload_erros1;
                    {
                        Delivery: linha.Delivery;
                        Item: linha.Item;
                        Processo: linha.Processo
                    }
                )
            )
        );

        ForAll(
            col_upload_parte2 As linha;
            If(
                IsBlank(
                    IfError(
                        Patch(
                            dados_processos;
                            Defaults(dados_processos);
                            {
                                Delivery: linha.Delivery;
                                Item: linha.Item;
                                Material: linha.Material;
                                Processo: linha.Processo;
                                DN: linha.DN;
                                Planta: linha.Planta;
                                Quantidade: linha.Quantidade
                            }
                        );
                        Blank()
                    )
                );
                Collect(
                    col_upload_erros2;
                    {
                        Delivery: linha.Delivery;
                        Item: linha.Item;
                        Processo: linha.Processo
                    }
                )
            )
        )
    );;

    // Final da medicao
    Set(varFimGravacao; Now());;

    Set(
        varTempoGravacao;
        DateDiff(
            varInicioGravacao;
            varFimGravacao;
            TimeUnit.Seconds
        )
    );;

    Set(
        varTotalErrosUpload;
        CountRows(col_upload_erros1) +
        CountRows(col_upload_erros2)
    );;

    // Verifica falhas de gravacao
    If(
        varTotalErrosUpload > 0;

        Notify(
            "Falha na importacao. Registros com erro: " &
            varTotalErrosUpload &
            ". Confira o SharePoint antes de tentar novamente.";
            NotificationType.Error;
            10000
        );

        // Inicializa erros dos processos
        ClearCollect(
            col_erros_processos;
            {
                Processo: ""
            }
        );;

        Clear(col_erros_processos);;

        // Cadastra os processos
        ForAll(
            col_lista_processos As proc;
            If(
                IsBlank(
                    IfError(
                        Patch(
                            lista_processos_1;
                            Defaults(lista_processos_1);
                            {
                                Processo: proc.Value;
                                Status: 0
                            }
                        );
                        Blank()
                    )
                );
                Collect(
                    col_erros_processos;
                    {
                        Processo: proc.Value
                    }
                )
            )
        );;

        If(
            CountRows(col_erros_processos) > 0;

            Notify(
                "Materiais gravados, mas houve erro ao cadastrar processos. Confira o SharePoint.";
                NotificationType.Error;
                10000
            );

            Reset(txt_carga_processos);;

            Notify(
                "Carregamento finalizado. Materiais: " &
                CountRows(col_upload_registros) &
                ". Tempo: " &
                varTempoGravacao &
                " segundos.";
                NotificationType.Success;
                10000
            )
        )
    )
);;
```

### 6. Upload_processo_nac > Button3_1 > OnSelect

Aceita ponto ou vírgula; bloqueia 1,234 e 1.234, que são ambíguos. Também ignora linha em branco e só cadastra o processo se os materiais gravaram.

```
// 1. Limpa e processa o texto com a lógica correta para Nacional/Importado
ClearCollect(
    dadosProcessados;
    ForAll(
        Filter(
            Split(txt_carga_processos_1.Text; Char(10));
            !IsBlank(Trim(Value))
        );
        With(
            { parts: Split(ThisRecord.Value; ";") }; // Divide a linha em partes uma única vez
            {
                Delivery: Index(parts; 1).Value;
                Item: Index(parts; 2).Value;
                Material: Index(parts; 3).Value;

                // --- LÓGICA CONDICIONAL PARA PROCESSO E DN ---
                Processo: If(
                    Index(parts; 5).Value = "0"; // SE o 5º item é "0" (Nacional)...
                    Index(parts; 4).Value;      // ENTÃO o Processo é o 4º item.
                    Index(parts; 5).Value       // SENÃO, o Processo continua sendo o 5º.
                );
                DN: If(
                    Index(parts; 5).Value = "0"; // SE o 5º item é "0" (Nacional)...
                    Blank();                    // ENTÃO a DN fica vazia.
                    Index(parts; 4).Value       // SENÃO, a DN é o 4º item.
                );
                
                Planta: Index(parts; 6).Value;
                Quantidade: Trim(Substitute(Substitute(Last(parts).Value; Char(13); ""); Char(9); ""))
            }
        )
    )
);;

// 2. Lista de processos unicos
ClearCollect(
    col_lista_processos;
    Distinct(
        Filter(dadosProcessados; !IsBlank(Trim(Processo)));
        Processo
    )
);;

// Quantidades que nao da para interpretar com seguranca
// Ex.: 1.234 ou 1,234 pode ser 1234 ou 1 virgula 234
ClearCollect(
    col_upload_qtd_invalida;
    Filter(
        dadosProcessados As linha;
        !IsMatch(
            linha.Quantidade;
            "([0-9]+(\.([0-9]{1,2}|[0-9]{4,}))?|0[.,][0-9]+|[0-9]+,([0-9]{1,2}|[0-9]{4,})|[0-9]{1,3}(\.[0-9]{3})+,[0-9]+|[0-9]{1,3}(,[0-9]{3})+\.[0-9]+)";
            MatchOptions.Complete
        )
    )
);;

If(
    CountRows(dadosProcessados) = 0;
    Notify("Nenhum material encontrado para importar."; NotificationType.Warning);

    CountRows(col_upload_qtd_invalida) > 0;
    Notify(
        "Upload bloqueado! Quantidade invalida em " &
        CountRows(col_upload_qtd_invalida) &
        " linha(s). Ex.: " &
        First(col_upload_qtd_invalida).Material & " = " &
        First(col_upload_qtd_invalida).Quantidade &
        ". Use 1234 ou 245,93, sem separador de milhar.";
        NotificationType.Error;
        10000
    );

    // 3. Preparar e gravar os materiais
    ClearCollect(
        col_upload_registros;
        ForAll(
            dadosProcessados As linha;
            {
                Delivery: linha.Delivery;
                Item: Value(linha.Item);
                Material: linha.Material;
                Processo: linha.Processo;
                DN: linha.DN;
                Planta: linha.Planta;
                Quantidade: Value(
                    If(
                        "," in linha.Quantidade && "." in linha.Quantidade;
                        If(
                            Find(","; linha.Quantidade) > Find("."; linha.Quantidade);
                            Substitute(Substitute(linha.Quantidade; "."; ""); ","; ".");
                            Substitute(linha.Quantidade; ","; "")
                        );
                        Substitute(linha.Quantidade; ","; ".")
                    );
                    "en-US"
                )
            }
        )
    );;
    Set(varTotalErrosUpload; 0);;
    IfError(
        ForAll(
            col_upload_registros As linha;
            Patch(
                dados_processos;
                Defaults(dados_processos);
                {
                    Delivery: linha.Delivery;
                    Item: linha.Item;
                    Material: linha.Material;
                    Processo: linha.Processo;
                    DN: linha.DN;
                    Planta: linha.Planta;
                    Quantidade: linha.Quantidade
                }
            )
        );
        Set(varTotalErrosUpload; 1)
    );;

    If(
        varTotalErrosUpload > 0;
        Reset(txt_carga_processos_1);;
        Notify(
            "Falha na importacao. Confira o SharePoint antes de tentar novamente.";
            NotificationType.Error;
            10000
        );

        // 4. Cadastrar os processos com status 0
        IfError(
            ForAll(
                col_lista_processos As proc;
                Patch(
                    lista_processos_1;
                    Defaults(lista_processos_1);
                    {
                        Processo: proc.Value;
                        Status: 0
                    }
                )
            );
            Notify(
                "Materiais gravados, mas houve erro ao cadastrar processos. Confira o SharePoint.";
                NotificationType.Error;
                10000
            );
            Reset(txt_carga_processos_1);;
            Notify("Carregamento finalizado"; NotificationType.Success)
        )
    )
)
```

### 7. Novo_recebimento > Label9_1 > Text

Resumo: Qtd bipada.

```
If(
    IsBlank(ThisItem.Qtd_bipada);
    "";
    Round(ThisItem.Qtd_bipada; 3) = Round(ThisItem.Qtd_bipada; 0);
    Text(Round(ThisItem.Qtd_bipada; 0); "0");
    Substitute(
        Text(ThisItem.Qtd_bipada; "[$-en-US]0.###"; "en-US");
        ".";
        ","
    )
)
```

### 8. Novo_recebimento > Label9_2 > Text

Resumo: Qtd planejada.

```
If(
    IsBlank(ThisItem.Qtd_planejada);
    "";
    Round(ThisItem.Qtd_planejada; 3) = Round(ThisItem.Qtd_planejada; 0);
    Text(Round(ThisItem.Qtd_planejada; 0); "0");
    Substitute(
        Text(ThisItem.Qtd_planejada; "[$-en-US]0.###"; "en-US");
        ".";
        ","
    )
)
```

### 9. Novo_recebimento > Label9_3 > Text

Resumo: Diferença.

```
If(
    IsBlank(ThisItem.Diff);
    "";
    Round(ThisItem.Diff; 3) = Round(ThisItem.Diff; 0);
    Text(Round(ThisItem.Diff; 0); "0");
    Substitute(
        Text(ThisItem.Diff; "[$-en-US]0.###"; "en-US");
        ".";
        ","
    )
)
```

### 10. Ver_recebimento > Label4_20 > Text

Histórico: Qtd planejada.

```
Text(
    ThisItem.Qtd_planejada;
    "[$-en-US]0.000";
    "pt-BR"
)
```

### 11. Ver_recebimento > Label4_21 > Text

Histórico: Qtd bipada.

```
Text(
    ThisItem.Qtd_bipada;
    "[$-en-US]0.000";
    "pt-BR"
)
```

### 12. Ver_recebimento > Label4_22 > Text

Histórico: Diff.

```
Text(
    ThisItem.Diff;
    "[$-en-US]0.000";
    "pt-BR"
)
```

### 13. Ver_recebimento_Nac > btn_gravar_produto_12 > OnSelect

Arredonda em 3 casas; sem isso, somas iguais apareciam como Divergente.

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

### 14. Ver_recebimento_Nac > btn_procurar_processo_lista_2 > OnSelect

O mesmo, no histórico nacional.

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


## 2. Lentidão

### 15. Novo_recebimento > btn_gravar_produto > OnSelect

Bipagem: procura na memória antes de ir ao SharePoint. Também corrige a sequência repetida e aceita 1.234,5.

```
// GRAVAR PRODUTO - ORIGINAL OTIMIZADO
 // Preserva P/Q, decimais, DN opcional e status
 // Usa planejamento local com fallback para SharePoint
 // PROTECAO: colecao com 2000 linhas pode estar incompleta

 // 0. Preparar a quantidade (tira o Q da etiqueta)
 Set(
     qtd;
     Trim(
         If(
             Left(Upper(Trim(txt_quantidade.Text)); 1) = "Q";
             Mid(Trim(txt_quantidade.Text); 2);
             Trim(txt_quantidade.Text)
         )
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

 // 1. Validar campos obrigatorios
 If(
     IsBlank(Trim(txt_id_palete.Text)) ||
     IsBlank(Trim(txt_local_descarga.Text)) ||
     IsBlank(Trim(txt_produto.Text)) ||
     IsBlank(qtd) ||
     IsBlank(processo);

     Notify(
         "Preencha processo, palete, local, produto e quantidade.";
         NotificationType.Error;
         4000
     );

     // 2. Validar quantidade decimal
     !IsMatch(
         qtd;
         "[0-9]+(\.[0-9]{1,3})?";
         MatchOptions.Complete
     );

     Notify(
         "Quantidade invalida. Use Q100, Q7.5, Q7,5, Q245.93 ou Q245,93.";
         NotificationType.Error;
         4000
     );

     Value(qtd; "en-US") <= 0;

     Notify(
         "A quantidade deve ser maior que zero.";
         NotificationType.Error;
         4000
     );

     // 3. Preparar DN opcional
     Set(
         dn_ajustada;
         Upper(Trim(Right(txt_dn.Text; 10)))
     );;

     Set(
         varSemDN;
         IsBlank(dn_ajustada) ||
         dn_ajustada = "0" ||
         dn_ajustada = "S/N" ||
         dn_ajustada = "SN"
     );;

     // 4. Verificar se a colecao local
     // atingiu o limite configurado
     // Se tiver 2000 linhas, usar SharePoint nas validacoes
     Set(
         varPlanejamentoLocalSeguro;
         CountRows(col_planejamento_processo) < 2000
     );;

     // 5. Preparar produto
     // Preserva P quando faz parte do material
     Set(
         varProdutoDigitado;
         Upper(Trim(txt_produto.Text))
     );;

     Set(
         varProdutoSemPrefixo;
         If(
             Left(varProdutoDigitado; 1) = "P";
             Mid(
                 varProdutoDigitado;
                 2;
                 Len(varProdutoDigitado) - 1
             );
             varProdutoDigitado
         )
     );;

     // 6. Procurar material na colecao local: exato e, depois, sem o P
     Set(
         varMaterialExatoEncontrado;
         varPlanejamentoLocalSeguro &&
         !IsBlank(
             LookUp(
                 col_planejamento_processo;
                 Processo = processo &&
                 Material = varProdutoDigitado;
                 Material
             )
         )
     );;
     Set(
         varMaterialSemPrefixoEncontrado;
         !varMaterialExatoEncontrado &&
         varPlanejamentoLocalSeguro &&
         Left(varProdutoDigitado; 1) = "P" &&
         !IsBlank(
             LookUp(
                 col_planejamento_processo;
                 Processo = processo &&
                 Material = varProdutoSemPrefixo;
                 Material
             )
         )
     );;

     // 7. Consultar o SharePoint somente se nao achou localmente
     If(
         !varMaterialExatoEncontrado &&
         !varMaterialSemPrefixoEncontrado;
         Set(
             varMaterialExatoEncontrado;
             !IsBlank(
                 LookUp(
                     dados_processos;
                     Processo = processo &&
                     Material = varProdutoDigitado;
                     Material
                 )
             )
         );;
         If(
             !varMaterialExatoEncontrado &&
             Left(varProdutoDigitado; 1) = "P";
             Set(
                 varMaterialSemPrefixoEncontrado;
                 !IsBlank(
                     LookUp(
                         dados_processos;
                         Processo = processo &&
                         Material = varProdutoSemPrefixo;
                         Material
                     )
                 )
             )
         )
     );;

     Set(
         produto_ajustado;
         If(
             varMaterialExatoEncontrado;
             varProdutoDigitado;

             varMaterialSemPrefixoEncontrado;
             varProdutoSemPrefixo;

             varProdutoDigitado
         )
     );;

     // 8. Preparar HU
     // HU continua opcional
     Set(
         hu_ajustada;
         Trim(Right(txt_hu.Text; 16))
     );;

     // 9. Identificar planta
     // Sem DN: material
     // Com DN: colecao de DN e planta
     Set(
         planta_;
         If(
             varSemDN;

             If(
                 varPlanejamentoLocalSeguro;
                 Coalesce(
                     LookUp(
                         col_planejamento_processo;
                         Processo = processo &&
                         Material = produto_ajustado;
                         Planta
                     );
                     LookUp(
                         dados_processos;
                         Processo = processo &&
                         Material = produto_ajustado;
                         Planta
                     )
                 );

                 LookUp(
                     dados_processos;
                     Processo = processo &&
                     Material = produto_ajustado;
                     Planta
                 )
             );

             If(
                 varPlanejamentoLocalSeguro;
                 LookUp(
                     col_dn_planta_;
                     Upper(Trim(DN)) = dn_ajustada;
                     Planta
                 );

                 LookUp(
                     dados_processos;
                     Processo = processo &&
                     DN = dn_ajustada;
                     Planta
                 )
             )
         )
     );;

     // 10. Atualizar e validar status do processo
     // Mantido para proteger processos finalizados
     Refresh(lista_processos_1);;

     Set(
         varProcessoOriginal;
         LookUp(
             lista_processos_1;
             Processo = processo
         )
     );;

     If(
         IsBlank(varProcessoOriginal.ID) ||
         (
             varProcessoOriginal.Status <> 0 &&
             varProcessoOriginal.Status <> 2
         );

         Notify(
             "Processo inexistente, finalizado ou indisponivel. Bipagem cancelada.";
             NotificationType.Error;
             4000
         );

         // 11. Validar material no planejamento
         // Local primeiro quando abaixo de 2000 linhas
         // SharePoint se necessario

         Set(
             varMaterialDNLocalEncontrado;
             varPlanejamentoLocalSeguro &&
             !IsBlank(
                 LookUp(
                     col_planejamento_processo;
                     Processo = processo &&
                     Material = produto_ajustado &&
                     (
                         varSemDN ||
                         DN = dn_ajustada
                     );
                     Material
                 )
             )
         );;

         Set(
             varMaterialDNOriginal;
             If(
                 varMaterialDNLocalEncontrado;
                 Blank();

                 If(
                     varSemDN;
                     LookUp(
                         dados_processos;
                         Processo = processo &&
                         Material = produto_ajustado
                     );

                     LookUp(
                         dados_processos;
                         Processo = processo &&
                         Material = produto_ajustado &&
                         DN = dn_ajustada
                     )
                 )
             )
         );;

         If(
             !varMaterialDNLocalEncontrado &&
             IsBlank(varMaterialDNOriginal.ID);

             // 12. Confirmar material nao previsto
             Set(foco; "novo_item");;
             Set(vis_verifica_produto; true);;

             Notify(
                 If(
                     varSemDN;
                     "Material " & produto_ajustado &
                     " nao previsto no processo " & processo &
                     ". Confirme para gravar.";

                     "Material " & produto_ajustado &
                     " + DN " & dn_ajustada &
                     " nao previsto no processo. Confirme para gravar."
                 );
                 NotificationType.Warning;
                 4000
             );

             // 13. Gravar bipagem no SharePoint
             Set(
                 varNovaBipagemOriginal;
                 IfError(
                     Patch(
                         controle_recebimento;
                         Defaults(controle_recebimento);
                         {
                             Title: Upper(processo);
                             produto: produto_ajustado;

                             quantidade: Value(qtd; "en-US");

                             id_palete: Trim(txt_id_palete.Text);

                             delivery_note: dn_ajustada;

                             local_descarga: Trim(txt_local_descarga.Text);

                             hu: hu_ajustada;

                             sequencia: CountRows(col_bipagem_produtos) + 1;

                             usuario_bipagem: User().FullName;

                             data_hora_bipagem: Text(
                                 Now();
                                 "dd/mm/yyyy hh:mm"
                             );

                             planta_: If(
                                 IsBlank(planta_);
                                 "DN ne";
                                 planta_
                             )
                         }
                     );
                     Blank()
                 )
             );;

             // 14. Verificar resultado da gravacao
             If(
                 IsBlank(varNovaBipagemOriginal.ID);

                 Notify(
                     "Erro ao gravar o produto.";
                     NotificationType.Error;
                     4000
                 );

                 // 15. Guardar ID criado
                 Set(
                     last_id;
                     varNovaBipagemOriginal.ID
                 );;

                 // 16. Atualizar status de novo processo
                 If(
                     varProcessoOriginal.Status = 0;

                     Set(
                         varStatusAtualizadoOriginal;
                         IfError(
                             Patch(
                                 lista_processos_1;
                                 varProcessoOriginal;
                                 {
                                     Status: 2
                                 }
                             );
                             Blank()
                         )
                     );;

                     If(
                         IsBlank(varStatusAtualizadoOriginal.ID);

                         Notify(
                             "Produto gravado, mas houve erro ao atualizar o status.";
                             NotificationType.Warning;
                             4000
                         )
                     )
                 );;

                 // 17. Acrescentar a bipagem na colecao local
                 // Sem isso a sequencia repetia o mesmo numero
                 Collect(
                     col_bipagem_produtos;
                     {
                         ID: varNovaBipagemOriginal.ID;
                         Produto: varNovaBipagemOriginal.produto;
                         DN: varNovaBipagemOriginal.delivery_note;
                         Quantidade: varNovaBipagemOriginal.quantidade;
                         Palete: varNovaBipagemOriginal.id_palete;
                         Local_descarga: varNovaBipagemOriginal.local_descarga;
                         HU: varNovaBipagemOriginal.hu;
                         Planta: varNovaBipagemOriginal.planta_;
                         Seq: varNovaBipagemOriginal.sequencia
                     }
                 );;

                 // 18. Invalidar comparacao anterior
                 Clear(col_res_comparacao);;

                 // 19. Preparar proxima bipagem
                 Reset(txt_produto);;
                 Reset(txt_quantidade);;
                 Reset(txt_dn);;
                 Reset(txt_hu);;

                 Set(qtd; Blank());;

                 Notify(
                     "Produto registrado com sucesso!";
                     NotificationType.Success;
                     2000
                 );;

                 SetFocus(txt_dn)
             )
         )
     )
 )
```

### 16. Novo_recebimento > btn_iniciar_recebimento > OnSelect

Carrega bipagens e planejamento ao mesmo tempo, sem consulta repetida.

```
// INICIAR RECEBIMENTO - APLICATIVO ORIGINAL
 // Status 0 = Novo
 // Status 1 = Finalizado OK
 // Status 2 = Em andamento
 // Status 3 = Finalizado com divergencia

 // 1. Identificar o processo
 Set(
     varNumeroProcessoInicio;
     Upper(Trim(txt_processo.Text))
 );;

 If(
     IsBlank(varNumeroProcessoInicio);

     Notify(
         "Nenhum numero de processo foi informado.";
         NotificationType.Error;
         4000
     );

     // 2. Atualizar as listas originais
     Refresh(lista_processos_1);;

     // 3. Consultar processo na lista principal
     Set(
         varRegistroProcessoInicio;
         LookUp(
             lista_processos_1;
             Processo = varNumeroProcessoInicio
         )
     );;

     // 4 e 5. Validar existencia do processo
     If(
         IsBlank(varRegistroProcessoInicio.ID);

         If(
             !IsBlank(
                 LookUp(
                     dados_receb_nacional;
                     processo = varNumeroProcessoInicio
                 )
             );

             Notify(
                 "Processo localizado apenas no recebimento nacional. Utilize o fluxo nacional correspondente.";
                 NotificationType.Information;
                 5000
             );

             Notify(
                 "Processo " & varNumeroProcessoInicio &
                 " nao foi localizado.";
                 NotificationType.Error;
                 4000
             )
         );

         // 6. Identificar status
         Set(
             status_processo;
             varRegistroProcessoInicio.Status
         );;

         If(
             status_processo = 1;

             Notify(
                 "Este processo ja foi finalizado com sucesso.";
                 NotificationType.Error;
                 4000
             );

             status_processo = 3;

             Notify(
                 "Este processo ja foi finalizado com divergencia.";
                 NotificationType.Error;
                 4000
             );

             status_processo <> 0 &&
             status_processo <> 2;

             Notify(
                 "O processo possui um status que nao permite iniciar a conferencia.";
                 NotificationType.Error;
                 4000
             );

             // 7. Processo permitido: status 0 ou 2
             Set(
                 processo;
                 varNumeroProcessoInicio
             );;

             // 8 e 9. Carregar bipagens e planejamento ao mesmo tempo
             Concurrent(
                 Refresh(controle_recebimento);;
                 ClearCollect(
                     col_bipagem_produtos;
                     ForAll(
                         Filter(
                             controle_recebimento;
                             Title = processo
                         ) As Registro;
                         {
                             ID: Registro.ID;
                             Produto: Registro.produto;
                             DN: Registro.delivery_note;
                             Quantidade: Registro.quantidade;
                             Palete: Registro.id_palete;
                             Local_descarga: Registro.local_descarga;
                             HU: Registro.hu;
                             Planta: Registro.planta_;
                             Seq: Registro.sequencia
                         }
                     )
                 );

                 Refresh(dados_processos);;
                 ClearCollect(
                     col_planejamento_processo;
                     ShowColumns(
                         Filter(
                             dados_processos;
                             Processo = processo
                         );
                         Material;
                         DN;
                         Planta;
                         Quantidade;
                         Processo
                     )
                 )
             );;

             // NOVO - Guardar quantidade carregada
             Set(
                 varTotalPlanejamentoCarregado;
                 CountRows(col_planejamento_processo)
             );;

             // 10. DN e planta saem da colecao ja carregada
             ClearCollect(
                 col_dn_planta_;
                 ShowColumns(
                     col_planejamento_processo;
                     DN;
                     Planta
                 )
             );;

             // 11. Limpar comparacoes antigas
             Clear(col_res_comparacao);;

             // 12. Abrir conferencia
             Set(status_recebimento; true);;
             Set(vis_ctnr_novo_recebimento; true);;

             // 13. Limpar campos
             Reset(txt_dn);;
             Reset(txt_id_palete);;
             Reset(txt_local_descarga);;
             Reset(txt_produto);;
             Reset(txt_quantidade);;

             Set(qtd; Blank());;

             // 14. Informar usuario
             If(
                 status_processo = 2;

                 Notify(
                     "Conferencia em andamento. Dados carregados.";
                     NotificationType.Information;
                     3000
                 );

                 Notify(
                     "Processo localizado. Pode iniciar a conferencia.";
                     NotificationType.Success;
                     3000
                 )
             );;

             // NOVO - Informar total local carregado
             Notify(
                 "Planejamento carregado localmente: " &
                 varTotalPlanejamentoCarregado &
                 " registros.";
                 NotificationType.Information;
                 5000
             );;

             SetFocus(txt_id_palete)
         )
     )
 )
```

### 17. Novo_recebimento > btn_gravar_recebimento > Visible

Não conta mais a galeria linha a linha.

```
status_recebimento && Gallery2.AllItemsCount > 0
```

### 18. Novo_recebimento > txt_busca_material > DelayOutput

Espera parar de digitar antes de consultar.

```
true
```

### 19. Novo_recebimento > txt_busca_palete_1 > DelayOutput

O mesmo.

```
true
```

### 20. Ver_recebimento > btn_gravar_produto_1 > OnSelect

Procurar: cargas em paralelo.

```
// CONSULTAR RECEBIMENTOS - APLICATIVO ORIGINAL
// Comparacao por Processo + Material + DN
// Preserva todos os filtros de pesquisa

// 1. Identificar processo pesquisado
Set(
    processo;
    Upper(Trim(txtBuscaProcesso.Text))
);;

Reset(Checkbox1);;

// 2. Limpar resultados anteriores
Clear(col_res_comparacao);;
Clear(col_bipagem_agrupada);;
Clear(col_dados_processo);;
Clear(col_bipagem_produtos);;

// 3. Atualizar dados originais
Concurrent(
    Refresh(controle_recebimento);
    Refresh(dados_processos)
);;

// 4. Calcular comparacao quando houver processo
If(
    !IsBlank(processo);

    // Carregar bipagens do processo
    Concurrent(
        ClearCollect(
            col_bipagem_produtos;
            ForAll(
                Filter(
                    controle_recebimento;
                    Title = processo
                ) As Registro;
                {
                    ID: Registro.ID;
                    Produto: Registro.produto;
                    DN: Registro.delivery_note;
                    Quantidade: Registro.quantidade;
                    Palete: Registro.id_palete;
                    Local_descarga: Registro.local_descarga;
                    HU: Registro.hu;
                    Planta: Registro.planta_;
                    Seq: Registro.sequencia
                }
            )
        );
        ClearCollect(
            col_planejamento_normalizado;
            ForAll(
                Filter(
                    dados_processos;
                    Processo = processo
                ) As Item;
                {
                    Material: Upper(Trim(Item.Material));
                    DN: If(
                        IsBlank(Trim(Coalesce(Item.DN; ""))) ||
                        Trim(Coalesce(Item.DN; "")) = "0";
                        "0";
                        Upper(Trim(Item.DN))
                    );
                    Quantidade: Item.Quantidade
                }
            )
        )
    );;

    // 5. Normalizar materiais e DNs bipados
    ClearCollect(
        col_bipagem_normalizada;
        ForAll(
            col_bipagem_produtos As Item;
            {
                Produto: Upper(Trim(Item.Produto));
                DN: If(
                    IsBlank(Trim(Coalesce(Item.DN; ""))) ||
                    Trim(Coalesce(Item.DN; "")) = "0";
                    "0";
                    Upper(Trim(Item.DN))
                );
                Quantidade: Item.Quantidade
            }
        )
    );;

    // 6. Agrupar bipagens por Material + DN
    ClearCollect(
        col_bipagem_agrupada;
        AddColumns(
            GroupBy(
                col_bipagem_normalizada;
                Produto;
                DN;
                Grupo_material
            );
            Total;
            Sum(Grupo_material; Quantidade)
        )
    );;

    // 7. Carregar planejamento do processo
    // (carregado em paralelo com as bipagens, acima)

    // 8. Agrupar planejamento por Material + DN
    ClearCollect(
        col_dados_processo;
        AddColumns(
            GroupBy(
                col_planejamento_normalizado;
                Material;
                DN;
                Grupo_material
            );
            Total;
            Sum(Grupo_material; Quantidade)
        )
    );;

    // 9. Reunir combinacoes planejadas e bipadas
    ClearCollect(
        col_materiais_e_dn_unificados;
        ShowColumns(
            col_dados_processo;
            Material;
            DN
        )
    );;

    Collect(
        col_materiais_e_dn_unificados;
        RenameColumns(
            ShowColumns(
                col_bipagem_agrupada;
                Produto;
                DN
            );
            Produto;
            Material
        )
    );;

    // 10. Eliminar combinacoes repetidas
    ClearCollect(
        col_itens_unicos;
        DropColumns(
            GroupBy(
                col_materiais_e_dn_unificados;
                Material;
                DN;
                Grupo
            );
            Grupo
        )
    );;

    // 11. Comparar cada Material + DN
    ForAll(
        col_itens_unicos As ItemUnico;

        With(
            {
                planejada: Coalesce(
                    Sum(
                        Filter(
                            col_dados_processo As Planejamento;
                            Planejamento.Material = ItemUnico.Material &&
                            Planejamento.DN = ItemUnico.DN
                        );
                        Total
                    );
                    0
                );

                bipada: Coalesce(
                    Sum(
                        Filter(
                            col_bipagem_agrupada As Bipagem;
                            Bipagem.Produto = ItemUnico.Material &&
                            Bipagem.DN = ItemUnico.DN
                        );
                        Total
                    );
                    0
                )
            };

            Collect(
                col_res_comparacao;
                {
                    Processo: processo;
                    Material: ItemUnico.Material;
                    DN: ItemUnico.DN;
                    Qtd_planejada: planejada;
                    Qtd_bipada: bipada;
                    Diff: Round(bipada - planejada; 3);

                    Status: If(
                        Round(bipada - planejada; 3) = 0;
                        "Ok";
                        bipada > planejada;
                        "Físico maior";
                        "NF maior"
                    );

                    Status_geral: If(
                        Round(bipada - planejada; 3) = 0;
                        "Ok";
                        "Divergente"
                    )
                }
            )
        )
    )
);;

// 12. Montar resultado respeitando filtros originais
ClearCollect(
    filtro;
    AddColumns(
        Filter(
            controle_recebimento;

            IsBlank(txtBuscaDN.Text) ||
                delivery_note = txtBuscaDN.Text;

            IsBlank(txtBuscaPalete.Text) ||
                id_palete = txtBuscaPalete.Text;

            IsBlank(txtBuscaLocalDescarga.Text) ||
                local_descarga = txtBuscaLocalDescarga.Text;

            IsBlank(txtBuscaHU.Text) ||
                hu = txtBuscaHU.Text;

            IsBlank(txtBuscaProduto.Text) ||
                produto = txtBuscaProduto.Text;

            IsBlank(processo) ||
                Title = processo
        ) As Registro;

        Status;

        LookUp(
            col_res_comparacao As Comparacao;

            Comparacao.Processo = Registro.Title &&
            Comparacao.Material = Upper(Trim(Registro.produto)) &&

            Comparacao.DN =
                If(
                    IsBlank(Trim(Coalesce(Registro.delivery_note; ""))) ||
                    Trim(Coalesce(Registro.delivery_note; "")) = "0";
                    "0";
                    Upper(Trim(Registro.delivery_note))
                );

            Comparacao.Status
        )
    )
);;

// 13. Confirmar pesquisa
Notify(
    "Pesquisa concluida.";
    NotificationType.Success;
    2000
)
```

### 21. Ver_recebimento > btn_procurar_processo_lista_1 > OnSelect

Histórico: cargas em paralelo.

```
// PESQUISA DO HISTORICO - APLICATIVO ORIGINAL
// Comparacao por Material + DN
// Atualiza os dados do processo pesquisado
// Permite consultar processos finalizados
// Nao altera registros no SharePoint

// 1. Identificar o processo
Set(
    processo;
    Upper(Trim(txtBuscaProcesso_6.Text))
);;

// 2. Limpar os resultados da pesquisa anterior
Clear(col_res_comparacao);;
Clear(col_materiais_e_dn_unificados);;
Clear(col_itens_unicos);;
Clear(col_bipagem_produtos);;
Clear(col_bipagem_agrupada);;
Clear(col_dados_processo);;

// 3. Verificar se o processo foi informado
If(
    IsBlank(processo);

    Notify(
        "Informe o numero do processo para consultar o historico.";
        NotificationType.Warning;
        4000
    );

    // 4. Atualizar as listas originais
    Concurrent(
        Refresh(lista_processos_1);
        Refresh(controle_recebimento);
        Refresh(dados_processos)
    );;

    // 5. Localizar o processo
    Set(
        varProcessoHistorico;
        LookUp(
            lista_processos_1;
            Processo = processo
        )
    );;

    If(
        IsBlank(varProcessoHistorico.ID);

        Set(status_processo; Blank());;
        Set(finalizacao; Blank());;
        Set(finalizado_por; Blank());;

        Notify(
            "Processo nao encontrado na lista de processos.";
            NotificationType.Error;
            4000
        );

        // 6. Guardar informacoes da finalizacao
        Set(
            status_processo;
            varProcessoHistorico.Status
        );;

        Set(
            finalizacao;
            varProcessoHistorico.data_hora_conclusao
        );;

        Set(
            finalizado_por;
            varProcessoHistorico.usuario_conclusao
        );;

        // 7. Carregar bipagens do processo pesquisado
        Concurrent(
            ClearCollect(
                col_bipagem_produtos;
                ForAll(
                    Filter(
                        controle_recebimento;
                        Title = processo
                    ) As Registro;
                    {
                        ID: Registro.ID;
                        Produto: Registro.produto;
                        DN: Registro.delivery_note;
                        Quantidade: Registro.quantidade;
                        Palete: Registro.id_palete;
                        Local_descarga: Registro.local_descarga;
                        HU: Registro.hu;
                        Planta: Registro.planta_;
                        Seq: Registro.sequencia
                    }
                )
            );
            ClearCollect(
                col_planejamento_normalizado;
                ForAll(
                    Filter(
                        dados_processos;
                        Processo = processo
                    ) As Item;
                    {
                        Material: Upper(Trim(Item.Material));

                        DN: If(
                            IsBlank(Trim(Coalesce(Item.DN; ""))) ||
                            Trim(Coalesce(Item.DN; "")) = "0";
                            "0";
                            Upper(Trim(Item.DN))
                        );

                        Quantidade: Item.Quantidade
                    }
                )
            )
        );;

        // 8. Normalizar material e DN das bipagens
        ClearCollect(
            col_bipagem_normalizada;
            ForAll(
                col_bipagem_produtos As Item;
                {
                    Produto: Upper(Trim(Item.Produto));

                    DN: If(
                        IsBlank(Trim(Coalesce(Item.DN; ""))) ||
                        Trim(Coalesce(Item.DN; "")) = "0";
                        "0";
                        Upper(Trim(Item.DN))
                    );

                    Quantidade: Item.Quantidade
                }
            )
        );;

        // 9. Somar bipagens por Material + DN
        ClearCollect(
            col_bipagem_agrupada;
            AddColumns(
                GroupBy(
                    col_bipagem_normalizada;
                    Produto;
                    DN;
                    Grupo_material
                );
                Total;
                Sum(
                    Grupo_material;
                    Quantidade
                )
            )
        );;

        // 10. Carregar planejamento do processo
        // (carregado em paralelo com as bipagens, acima)

        // 11. Somar planejamento por Material + DN
        ClearCollect(
            col_dados_processo;
            AddColumns(
                GroupBy(
                    col_planejamento_normalizado;
                    Material;
                    DN;
                    Grupo_material
                );
                Total;
                Sum(
                    Grupo_material;
                    Quantidade
                )
            )
        );;

        // 12. Verificar se existe planejamento
        If(
            CountRows(col_dados_processo) = 0;

            Notify(
                "Nenhum planejamento encontrado para este processo.";
                NotificationType.Warning;
                4000
            );

            // 13. Reunir os pares do planejamento
            ClearCollect(
                col_materiais_e_dn_unificados;
                ShowColumns(
                    col_dados_processo;
                    Material;
                    DN
                )
            );;

            // 14. Incluir materiais e DNs bipados
            Collect(
                col_materiais_e_dn_unificados;
                RenameColumns(
                    ShowColumns(
                        col_bipagem_agrupada;
                        Produto;
                        DN
                    );
                    Produto;
                    Material
                )
            );;

            // 15. Eliminar combinacoes repetidas
            ClearCollect(
                col_itens_unicos;
                DropColumns(
                    GroupBy(
                        col_materiais_e_dn_unificados;
                        Material;
                        DN;
                        Grupo
                    );
                    Grupo
                )
            );;

            // 16. Gerar comparacao de cada Material + DN
            ForAll(
                col_itens_unicos As ItemUnico;

                With(
                    {
                        planejada: Coalesce(
                            Sum(
                                Filter(
                                    col_dados_processo As Planejamento;
                                    Planejamento.Material = ItemUnico.Material &&
                                    Planejamento.DN = ItemUnico.DN
                                );
                                Total
                            );
                            0
                        );

                        bipada: Coalesce(
                            Sum(
                                Filter(
                                    col_bipagem_agrupada As Bipagem;
                                    Bipagem.Produto = ItemUnico.Material &&
                                    Bipagem.DN = ItemUnico.DN
                                );
                                Total
                            );
                            0
                        )
                    };

                    Collect(
                        col_res_comparacao;
                        {
                            Processo: processo;
                            Material: ItemUnico.Material;
                            DN: ItemUnico.DN;

                            Qtd_planejada: planejada;
                            Qtd_bipada: bipada;

                            Diff: Round(
                                bipada - planejada;
                                3
                            );

                            Status: If(
                                Round(bipada - planejada; 3) = 0;
                                "Ok";
                                bipada > planejada;
                                "Físico maior";
                                "NF maior"
                            );

                            Status_geral: If(
                                Round(bipada - planejada; 3) = 0;
                                "Ok";
                                "Divergente"
                            )
                        }
                    )
                )
            )
        )
    )
)
```

### 22. Transbordo > btn_excluir_produto_3 > OnSelect

Exclui sem recarregar 2000 linhas.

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

### 23. Transbordo > Button6 > OnSelect

Procurar: passa a buscar também o que outros aparelhos gravaram.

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
