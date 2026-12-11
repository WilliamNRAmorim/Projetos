# Upload_processo: o que colar no Studio

Fórmulas para Studio em português (; e ;;). Tela completa já corrigida: [Upload_processo.txt](Upload_processo.txt).

Em cada item: selecione o controle, escolha a propriedade, apague tudo e cole o bloco inteiro.

## 1. Button3 > OnSelect

Ponto e vírgula. Aceita ponto ou vírgula; bloqueia quantidade ambígua, como 1,234. Aqui 1.234 continua valendo 1 vírgula 234, como já era.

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
