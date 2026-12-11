
 // GRAVAR PRODUTO - ORIGINAL OTIMIZADO
 // Preserva P/Q, decimais, DN opcional e status
 // Usa planejamento local com fallback para SharePoint
 // PROTECAO: colecao com 2000 linhas pode estar incompleta
 // TESTE DE DESEMPENHO - NAO PUBLICAR

 // 0. Preparar a quantidade
 Set(
     qtd,
     Substitute(
         Trim(
             If(
                 Left(
                     Upper(Trim(txt_quantidade.Text)),
                     1
                 ) = "Q",
                 Mid(
                     Trim(txt_quantidade.Text),
                     2,
                     Len(Trim(txt_quantidade.Text))
                 ),
                 Trim(txt_quantidade.Text)
             )
         ),
         ",",
         "."
     )
 );

 // 1. Validar campos obrigatorios
 If(
     IsBlank(Trim(txt_id_palete.Text)) ||
     IsBlank(Trim(txt_local_descarga.Text)) ||
     IsBlank(Trim(txt_produto.Text)) ||
     IsBlank(qtd) ||
     IsBlank(processo),

     Notify(
         "Preencha processo, palete, local, produto e quantidade.",
         NotificationType.Error,
         4000
     ),

     // 2. Validar quantidade decimal
     !IsMatch(
         qtd,
         "[0-9]+(\.[0-9]{1,3})?",
         MatchOptions.Complete
     ),

     Notify(
         "Quantidade invalida. Use Q100, Q7.5, Q7,5, Q245.93 ou Q245,93.",
         NotificationType.Error,
         4000
     ),

     Value(qtd, "en-US") <= 0,

     Notify(
         "A quantidade deve ser maior que zero.",
         NotificationType.Error,
         4000
     ),

     // 3. Preparar DN opcional
     Set(
         dn_ajustada,
         Upper(Trim(Right(txt_dn.Text, 10)))
     );

     Set(
         varSemDN,
         IsBlank(dn_ajustada) ||
         dn_ajustada = "0" ||
         dn_ajustada = "S/N" ||
         dn_ajustada = "SN"
     );

     // 4. Verificar se a colecao local
     // atingiu o limite configurado
     // Se tiver 2000 linhas, usar SharePoint nas validacoes
     Set(
         varPlanejamentoLocalSeguro,
         CountRows(col_planejamento_processo) < 2000
     );

     // 5. Preparar produto
     // Preserva P quando faz parte do material
     Set(
         varProdutoDigitado,
         Upper(Trim(txt_produto.Text))
     );

     Set(
         varProdutoSemPrefixo,
         If(
             Left(varProdutoDigitado, 1) = "P",
             Mid(
                 varProdutoDigitado,
                 2,
                 Len(varProdutoDigitado) - 1
             ),
             varProdutoDigitado
         )
     );

     // 6. Procurar codigo exato primeiro
     // Local quando abaixo do limite
     // SharePoint como alternativa
     Set(
         varMaterialExatoEncontrado,
         (
             varPlanejamentoLocalSeguro &&
             !IsBlank(
                 LookUp(
                     col_planejamento_processo,
                     Processo = processo &&
                     Material = varProdutoDigitado,
                     Material
                 )
             )
         ) ||
         !IsBlank(
             LookUp(
                 dados_processos,
                 Processo = processo &&
                 Material = varProdutoDigitado,
                 Material
             )
         )
     );

     // 7. Procurar material sem P quando necessario
     Set(
         varMaterialSemPrefixoEncontrado,
         If(
             !varMaterialExatoEncontrado &&
             Left(varProdutoDigitado, 1) = "P",

             (
                 varPlanejamentoLocalSeguro &&
                 !IsBlank(
                     LookUp(
                         col_planejamento_processo,
                         Processo = processo &&
                         Material = varProdutoSemPrefixo,
                         Material
                     )
                 )
             ) ||
             !IsBlank(
                 LookUp(
                     dados_processos,
                     Processo = processo &&
                     Material = varProdutoSemPrefixo,
                     Material
                 )
             ),

             false
         )
     );

     Set(
         produto_ajustado,
         If(
             varMaterialExatoEncontrado,
             varProdutoDigitado,

             varMaterialSemPrefixoEncontrado,
             varProdutoSemPrefixo,

             varProdutoDigitado
         )
     );

     // 8. Preparar HU
     // HU continua opcional
     Set(
         hu_ajustada,
         Trim(Right(txt_hu.Text, 16))
     );

     // 9. Identificar planta
     // Sem DN: material
     // Com DN: colecao de DN e planta
     Set(
         planta_,
         If(
             varSemDN,

             If(
                 varPlanejamentoLocalSeguro,
                 Coalesce(
                     LookUp(
                         col_planejamento_processo,
                         Processo = processo &&
                         Material = produto_ajustado,
                         Planta
                     ),
                     LookUp(
                         dados_processos,
                         Processo = processo &&
                         Material = produto_ajustado,
                         Planta
                     )
                 ),

                 LookUp(
                     dados_processos,
                     Processo = processo &&
                     Material = produto_ajustado,
                     Planta
                 )
             ),

             If(
                 varPlanejamentoLocalSeguro,
                 LookUp(
                     col_dn_planta_,
                     Upper(Trim(DN)) = dn_ajustada,
                     Planta
                 ),

                 LookUp(
                     dados_processos,
                     Processo = processo &&
                     DN = dn_ajustada,
                     Planta
                 )
             )
         )
     );

     // 10. Atualizar e validar status do processo
     // Mantido para proteger processos finalizados
     Refresh(lista_processos_1);

     Set(
         varProcessoOriginal,
         LookUp(
             lista_processos_1,
             Processo = processo
         )
     );

     If(
         IsBlank(varProcessoOriginal.ID) ||
         (
             varProcessoOriginal.Status <> 0 &&
             varProcessoOriginal.Status <> 2
         ),

         Notify(
             "Processo inexistente, finalizado ou indisponivel. Bipagem cancelada.",
             NotificationType.Error,
             4000
         ),

         // 11. Validar material no planejamento
         // Local primeiro quando abaixo de 2000 linhas
         // SharePoint se necessario

         Set(
             varMaterialDNLocalEncontrado,
             varPlanejamentoLocalSeguro &&
             !IsBlank(
                 LookUp(
                     col_planejamento_processo,
                     Processo = processo &&
                     Material = produto_ajustado &&
                     (
                         varSemDN ||
                         DN = dn_ajustada
                     ),
                     Material
                 )
             )
         );

         Set(
             varMaterialDNOriginal,
             If(
                 varMaterialDNLocalEncontrado,
                 Blank(),

                 If(
                     varSemDN,
                     LookUp(
                         dados_processos,
                         Processo = processo &&
                         Material = produto_ajustado
                     ),

                     LookUp(
                         dados_processos,
                         Processo = processo &&
                         Material = produto_ajustado &&
                         DN = dn_ajustada
                     )
                 )
             )
         );

         If(
             !varMaterialDNLocalEncontrado &&
             IsBlank(varMaterialDNOriginal.ID),

             // 12. Confirmar material nao previsto
             Set(foco, "novo_item");
             Set(vis_verifica_produto, true);

             Notify(
                 If(
                     varSemDN,
                     "Material " & produto_ajustado &
                     " nao previsto no processo " & processo &
                     ". Confirme para gravar.",

                     "Material " & produto_ajustado &
                     " + DN " & dn_ajustada &
                     " nao previsto no processo. Confirme para gravar."
                 ),
                 NotificationType.Warning,
                 4000
             ),

             // 13. Gravar bipagem no SharePoint
             Set(
                 varNovaBipagemOriginal,
                 IfError(
                     Patch(
                         controle_recebimento,
                         Defaults(controle_recebimento),
                         {
                             Title: Upper(processo),
                             produto: produto_ajustado,

                             quantidade: Value(qtd, "en-US"),

                             id_palete: Trim(txt_id_palete.Text),

                             delivery_note: dn_ajustada,

                             local_descarga: Trim(txt_local_descarga.Text),

                             hu: hu_ajustada,

                             sequencia: CountRows(col_bipagem_produtos) + 1,

                             usuario_bipagem: User().FullName,

                             data_hora_bipagem: Text(
                                 Now(),
                                 "dd/mm/yyyy hh:mm"
                             ),

                             planta_: If(
                                 IsBlank(planta_),
                                 "DN ne",
                                 planta_
                             )
                         }
                     ),
                     Blank()
                 )
             );

             // 14. Verificar resultado da gravacao
             If(
                 IsBlank(varNovaBipagemOriginal.ID),

                 Notify(
                     "Erro ao gravar o produto.",
                     NotificationType.Error,
                     4000
                 ),

                 // 15. Guardar ID criado
                 Set(
                     last_id,
                     varNovaBipagemOriginal.ID
                 );

                 // 16. Atualizar status de novo processo
                 If(
                     varProcessoOriginal.Status = 0,

                     Set(
                         varStatusAtualizadoOriginal,
                         IfError(
                             Patch(
                                 lista_processos_1,
                                 varProcessoOriginal,
                                 {
                                     Status: 2
                                 }
                             ),
                             Blank()
                         )
                     );

                     If(
                         IsBlank(varStatusAtualizadoOriginal.ID),

                         Notify(
                             "Produto gravado, mas houve erro ao atualizar o status.",
                             NotificationType.Warning,
                             4000
                         )
                     )
                 );

                 // 17. Atualizar lista de bipagens
                 // TESTE DE DESEMPENHO
                 // Refresh temporariamente desativado
                 // Refresh(controle_recebimento);;

                 // 18. Invalidar comparacao anterior
                 Clear(col_res_comparacao);

                 // 19. Preparar proxima bipagem
                 Reset(txt_produto);
                 Reset(txt_quantidade);
                 Reset(txt_dn);
                 Reset(txt_hu);

                 Set(qtd, Blank());

                 Notify(
                     "Produto registrado com sucesso!",
                     NotificationType.Success,
                     2000
                 );

                 SetFocus(txt_dn)
             )
         )
     )
 )
