
 // INICIAR RECEBIMENTO - APLICATIVO ORIGINAL
 // Status 0 = Novo
 // Status 1 = Finalizado OK
 // Status 2 = Em andamento
 // Status 3 = Finalizado com divergencia

 // 1. Identificar o processo
 Set(
     varNumeroProcessoInicio,
     Upper(Trim(txt_processo.Text))
 );

 If(
     IsBlank(varNumeroProcessoInicio),

     Notify(
         "Nenhum numero de processo foi informado.",
         NotificationType.Error,
         4000
     ),

     // 2. Atualizar as listas originais
     Refresh(lista_processos_1);
     Refresh(dados_receb_nacional);

     // 3. Consultar processo na lista principal
     Set(
         varRegistroProcessoInicio,
         LookUp(
             lista_processos_1,
             Processo = varNumeroProcessoInicio
         )
     );

     // 4. Manter consulta ao recebimento nacional
     Set(
         varRegistroNacionalInicio,
         LookUp(
             dados_receb_nacional,
             processo = varNumeroProcessoInicio
         )
     );

     // 5. Validar existencia do processo
     If(
         IsBlank(varRegistroProcessoInicio.ID),

         If(
             !IsBlank(varRegistroNacionalInicio),

             Notify(
                 "Processo localizado apenas no recebimento nacional. Utilize o fluxo nacional correspondente.",
                 NotificationType.Information,
                 5000
             ),

             Notify(
                 "Processo " & varNumeroProcessoInicio &
                 " nao foi localizado.",
                 NotificationType.Error,
                 4000
             )
         ),

         // 6. Identificar status
         Set(
             status_processo,
             varRegistroProcessoInicio.Status
         );

         If(
             status_processo = 1,

             Notify(
                 "Este processo ja foi finalizado com sucesso.",
                 NotificationType.Error,
                 4000
             ),

             status_processo = 3,

             Notify(
                 "Este processo ja foi finalizado com divergencia.",
                 NotificationType.Error,
                 4000
             ),

             status_processo <> 0 &&
             status_processo <> 2,

             Notify(
                 "O processo possui um status que nao permite iniciar a conferencia.",
                 NotificationType.Error,
                 4000
             ),

             // 7. Processo permitido: status 0 ou 2
             Set(
                 processo,
                 varNumeroProcessoInicio
             );

             // 8. Atualizar bipagens
             Refresh(controle_recebimento);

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

             // 9. Atualizar planejamento
             Refresh(dados_processos);

             // NOVO - Carregar materiais do processo
             // Colecao separada das colecoes existentes
             ClearCollect(
                 col_planejamento_processo,
                 ShowColumns(
                     Filter(
                         dados_processos,
                         Processo = processo
                     ),
                     Material,
                     DN,
                     Planta,
                     Quantidade,
                     Processo
                 )
             );

             // NOVO - Guardar quantidade carregada
             Set(
                 varTotalPlanejamentoCarregado,
                 CountRows(col_planejamento_processo)
             );

             // 10. Manter colecao original de DN e planta
             ClearCollect(
                 col_dn_planta_,
                 ShowColumns(
                     Filter(
                         dados_processos,
                         Processo = processo
                     ),
                     DN,
                     Planta
                 )
             );

             // 11. Limpar comparacoes antigas
             Clear(col_res_comparacao);

             // 12. Abrir conferencia
             Set(status_recebimento, true);
             Set(vis_ctnr_novo_recebimento, true);

             // 13. Limpar campos
             Reset(txt_dn);
             Reset(txt_id_palete);
             Reset(txt_local_descarga);
             Reset(txt_produto);
             Reset(txt_quantidade);

             Set(qtd, Blank());

             // 14. Informar usuario
             If(
                 status_processo = 2,

                 Notify(
                     "Conferencia em andamento. Dados carregados.",
                     NotificationType.Information,
                     3000
                 ),

                 Notify(
                     "Processo localizado. Pode iniciar a conferencia.",
                     NotificationType.Success,
                     3000
                 )
             );

             // NOVO - Informar total local carregado
             Notify(
                 "Planejamento carregado localmente: " &
                 varTotalPlanejamentoCarregado &
                 " registros.",
                 NotificationType.Information,
                 5000
             );

             SetFocus(txt_id_palete)
         )
     )
 )
