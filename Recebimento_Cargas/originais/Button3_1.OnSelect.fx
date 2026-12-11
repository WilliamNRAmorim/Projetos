// 1. Limpa e processa o texto com a lógica correta para Nacional/Importado
ClearCollect(
    dadosProcessados,
    ForAll(
        Split(txt_carga_processos_1.Text, Char(10)),
        With(
            { parts: Split(ThisRecord.Value, ";") }, // Divide a linha em partes uma única vez
            {
                Delivery: Index(parts, 1).Value,
                Item: Index(parts, 2).Value,
                Material: Index(parts, 3).Value,

                // --- LÓGICA CONDICIONAL PARA PROCESSO E DN ---
                Processo: If(
                    Index(parts, 5).Value = "0", // SE o 5º item é "0" (Nacional)...
                    Index(parts, 4).Value,      // ENTÃO o Processo é o 4º item.
                    Index(parts, 5).Value       // SENÃO, o Processo continua sendo o 5º.
                ),
                DN: If(
                    Index(parts, 5).Value = "0", // SE o 5º item é "0" (Nacional)...
                    Blank(),                    // ENTÃO a DN fica vazia.
                    Index(parts, 4).Value       // SENÃO, a DN é o 4º item.
                ),
                
                Planta: Index(parts, 6).Value,
                Quantidade: Substitute(Last(parts).Value, ".", ".")
            }
        )
    )
);

// 2. Cria a coleção com a lista de processos únicos (sem repetição) - ATUALIZADO
IfError(
ClearCollect(
    col_lista_processos,
    Distinct(
        ForAll(
            Split(txt_carga_processos_1.Text, Char(10)),
            With(
                { parts: Split(ThisRecord.Value, ";") },
                {
                    Processo: If(
                        Index(parts, 5).Value = "0",
                        Index(parts, 4).Value,
                        Index(parts, 5).Value
                    )
                }
            )
        ),
        Processo
    )
);

// 3. Salva cada linha da coleção principal na fonte de dados 'dados_processos'
ForAll(
    dadosProcessados,
    Patch(
        dados_processos,
        Defaults(dados_processos),
        {
            Delivery: ThisRecord.Delivery,
            Item: Value(ThisRecord.Item),
            Material: ThisRecord.Material,
            Processo: ThisRecord.Processo,
            DN: ThisRecord.DN,
            Planta: ThisRecord.Planta,
            Quantidade: Value(ThisRecord.Quantidade)
        }
    )
), Notify(
    "OCORREU UM ERRO. NOTIFIQUE O PROPRIETÁRIO DO APLICATIVO E TENTE REALIZAR UPLOAD NOVAMENTE",
    NotificationType.Error
));

// 4. Salva cada processo único na fonte de dados 'lista_processos_1' com status 0
ForAll(
    col_lista_processos,
    Patch(
        lista_processos_1,
        Defaults(lista_processos_1),
        {
            Processo: ThisRecord.Value,
            Status: 0
        }
    )
);

// 5. Limpa a caixa de texto para a próxima carga
Reset(txt_carga_processos_1);

// 6. Notifica o usuário que o carregamento foi finalizado com sucesso
Notify(
    "Carregamento finalizado",
    NotificationType.Success
);