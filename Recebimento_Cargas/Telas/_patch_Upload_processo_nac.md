# Upload_processo_nac: o que colar no Studio

Fórmulas para Studio em português (; e ;;). Tela completa já corrigida: [Upload_processo_nac.txt](Upload_processo_nac.txt).

Em cada item: selecione o controle, escolha a propriedade, apague tudo e cole o bloco inteiro.

## 1. Button3_1 > OnSelect

Ponto e vírgula. Aceita ponto ou vírgula; bloqueia 1,234 e 1.234, que são ambíguos. Também ignora linha em branco e só cadastra o processo se os materiais gravaram.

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
