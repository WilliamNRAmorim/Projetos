# Novo_recebimento: o que colar no Studio

Fórmulas para Studio em português (; e ;;). Tela completa já corrigida: [Novo_recebimento.txt](Novo_recebimento.txt).

Em cada item: selecione o controle, escolha a propriedade, apague tudo e cole o bloco inteiro.

## 1. txt_quantidade > Default

Ponto e vírgula. O campo não muda mais sozinho durante a gravação.

```
""
```

## 2. Label9_1 > Text

Ponto e vírgula. Resumo: Qtd bipada.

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

## 3. Label9_2 > Text

Ponto e vírgula. Resumo: Qtd planejada.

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

## 4. Label9_3 > Text

Ponto e vírgula. Resumo: Diferença.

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

## 5. btn_gravar_produto > OnSelect

Lentidão. Bipagem: procura na memória antes de ir ao SharePoint. Também corrige a sequência repetida e aceita 1.234,5.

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

## 6. btn_iniciar_recebimento > OnSelect

Lentidão. Carrega bipagens e planejamento ao mesmo tempo, sem consulta repetida.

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

## 7. btn_gravar_recebimento > Visible

Lentidão. Não conta mais a galeria linha a linha.

```
status_recebimento && Gallery2.AllItemsCount > 0
```

## 8. txt_busca_material > DelayOutput

Lentidão. Espera parar de digitar antes de consultar.

```
true
```

## 9. txt_busca_palete_1 > DelayOutput

Lentidão. Espera parar de digitar antes de consultar.

```
true
```
