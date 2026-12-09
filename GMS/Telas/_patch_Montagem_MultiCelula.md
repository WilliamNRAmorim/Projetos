# Patch Montagem multi-célula (colar no Studio)

Base: os `.txt` vigentes de `Telas/`. As cópias de `Telas/_aguarda_publicar/` não têm este patch: quem trouxer uma entrega de lá para a Hora-Hora ou para a seleção da Montagem tem que manter os blocos abaixo.

## Antes, na lista MapeamentoSetor
Na linha do computador, preencha:
- `Celula` = `CORTE-HIGH/FIRE, CORTE-AUW` (nome com vírgula; separe as células por vírgula)
- `TelaSetor` = `scr_selecaosetor_Montagem`
- Os nomes têm que ser iguais aos de `fx_CelulasMontagem` (a comparação ignora maiúscula e espaço nas pontas). Se nenhum nome bater, o app mostra todas as células.
- Computador com uma só célula continua igual: vai direto para a Hora-Hora.
- Cuidado com nome escrito errado: se só um dos dois nomes bater (ex.: `CORTE AUW` sem hífen), o app trata o computador como de uma célula só, abre direto nela e o operador perde a outra sem aviso. Confira a grafia antes de salvar.
- Teste num computador de uma célula só depois de publicar: se ele cair na seleção em vez de abrir a Hora-Hora, avise (o OnStart pode estar terminando depois da tela).

## 1. App > OnStart (substituir o OnStart inteiro)
```
Set(varMapa, LookUp(MapeamentoSetor, EmailComputador = User().Email));
Set(varAcessoRestrito, Coalesce(varMapa.AcessoRestrito, false));
ClearCollect(
    colCelulasPermitidas,
    With(
        {_l: ForAll(Split(Coalesce(varMapa.Celula, ""), ","), Upper(Trim(Value)))},
        If(
            CountRows(Filter(fx_CelulasMontagem, Upper(Celula) in _l.Value)) = 0,
            fx_CelulasMontagem,
            Filter(fx_CelulasMontagem, Upper(Celula) in _l.Value)
        )
    )
);
Set(varCelulaMontagem, If(CountRows(colCelulasPermitidas) = 1, First(colCelulasPermitidas).Celula, Blank()));
Concurrent(
    ClearCollect(
        colTrancadeiras,
        [
            "Spiral", "TH01", "TH02", "TH03", "TH04", "TH05", "TH06", "TH07",
            "TM04", "TO04", "TM01"
        ]
    ),
    ClearCollect(
        colMangueiras,
        ForAll(
            [
                "2583-12", "2556-10", "2556-12", "2556-16", "2556-3", "2556-4", "2807-10", "2807-12",
                "2556-5", "2556-6", "2556-8", "EC115-04L", "EC115-06L", "EC115-08L", "EC115-10L", "EC115-12L",
                "EC115-16L", "EC115-04LRL", "EC115-06LRL", "EC115-08LRL", "EC115-10LRL", "EC115-12LRL", "EC115-16LRL",
                "EC118-04L", "EC118-04L-2", "EC118-06L", "EC118-08L", "EC118-10L", "EC600-16", "EC118-12L",
                "EC118-16L", "EC118-04LRL", "EC118-04LRL-2", "EC118-06LRL", "EC118-08LRL", "EC118-10LRL",
                "EC118-12LRL", "EC118-16LRL", "EC215-06L", "EC215-06L-2", "EC215-08L", "EC215-04",
                "EC215-06LRL", "EC215-06LRL-2", "EC215-08LRL", "EC215-10L", "EC215-10LRL",
                "EC215-12L", "EC215-12LRL", "EC215-16L", "EC215-16LRL", "EC415-08", "EC415-10", "EC415-10L",
                "EC415-12", "EC415-16", "FC598-08", "FC598-10", "FC639-16",
                "FC598-12", "FC735-04", "FC735-06", "FC735-08", "FC735-10", "FC735-12",
                "FC839B-04", "FC839B-04-2", "FC839B-06", "FC839B-08", "FC849-08", "GH493-10", "GH493-12",
                "GH493-16", "GH493-6", "GH493-8", "GH681-12", "GH681-16", "GH681-4",
                "GH681-6", "GH681-8", "GH681-10", "GH781-10", "GH781-12", "GH781-16", "GH781-4",
                "GH781-6", "GH781-6-2", "GH781-8", "H28004-250R", "H28006-250R", "H28008-250R",
                "HC101-4", "HC101-6", "HC101-8", "HC139-7", "HC139-7_S-GX"
            ],
            { NomeMangueira: Value }
        )
    ),
    ClearCollect(
        Turno,
        ["1", "2", "3"]
    ),
    ClearCollect(colDM_MANDREL, DM_MANDREL),
    ClearCollect(colDM_BANDAGEM, DM_BANDAGEM),
    ClearCollect(colDM_LAYLINE, DM_LAYLINE)
);
ClearCollect(colMangEscTubo, colMangueiras, {NomeMangueira: fx_MangueiraOutra})
```

## 2. scr_selecaosetor_Montagem > gal_CelulasSelM > Items
```
=colCelulasPermitidas
```

## 3. scr_selecaosetor_Montagem > btn_VoltarSelM > Visible e ico_VoltarSelM > Visible
Os dois controles recebem a mesma fórmula (o ícone é o que o operador toca):
```
=!varAcessoRestrito && CountRows(colCelulasPermitidas) = CountRows(fx_CelulasMontagem)
```
Atualizado em 09/12: computador com células limitadas na `Celula` também perde o Voltar para o menu, mesmo com `AcessoRestrito` = false. Só vê o Voltar quem não é restrito e enxerga as 12 células.

## 4. scr_Montagem_HoraHora > OnVisible (inteiro)
```
=Set(varAgora, Now());
Set(varDataTela, fx_DataRefEm(varAgora));
Set(varTurnoTela, fx_TurnoLabelEm(varAgora));
Set(varCelulaMontagem,
    Coalesce(varCelulaMontagem, If(CountRows(colCelulasPermitidas) = 1, First(colCelulasPermitidas).Celula))
);
Set(varProcM, false);
Set(varPNAtivo, Blank());
Set(varPopupFinalizar_M, false);
UpdateContext({ctxPopExcesso: false});
Concurrent(
    Refresh(Producao_Montagem),
    Refresh(Paradas_Montagem)
);
ClearCollect(colOPsAbertas, Table({Value: "— Sem OP —"}));
Collect(colOPsAbertas,
    ForAll(
        Filter(Producao_Montagem,
            Celula = varCelulaMontagem && Status = "EmAndamento"
        ) As r,
        {Value: r.PN & " (OT " & Text(r.OT, "[$-en-US]0") & ")"}
    )
);
ClearCollect(colParadasM,
    Filter(Paradas_Montagem,
        Celula = varCelulaMontagem &&
        Data >= DateAdd(varDataTela, -2, TimeUnit.Days)
    )
);
ClearCollect(colDescM,
    ForAll(
        Distinct(
            Filter(colParadasM,
                Motivo <> "TE - Tempo Excedido" && !IsBlank(OPVinculada)
            ),
            OPVinculada
        ) As d,
        {
            Chave: d.Value,
            MinDesc: Sum(
                Filter(colParadasM,
                    OPVinculada = d.Value && Motivo <> "TE - Tempo Excedido"
                ),
                TempoParadoMin
            )
        }
    )
)
```

## 5. scr_Montagem_HoraHora > ico_voltar_m_1 > Visible
```
=!varAcessoRestrito || CountRows(colCelulasPermitidas) > 1
```

## 6. scr_Montagem_HoraHora > btn_iniciar_m_1 > DisplayMode
```
=If(
    !IsBlank(varCelulaMontagem) &&
    !IsBlank(txt_prod_pn_m_1.Text) &&
    !IsBlank(txt_prod_ot_m_1.Text) &&
    Coalesce(Value(txt_prod_qtd_m_1.Text), 0) > 0 &&
    !IsBlank(txt_prod_cracha_m.Text) &&
    !varProcM,
    DisplayMode.Edit,
    DisplayMode.Disabled
)
```

## 7. scr_Montagem_HoraHora > btn_registrar_parada_m_1 > DisplayMode
```
=If(
    !IsBlank(varCelulaMontagem) &&
    !IsBlank(Trim(cmb_par_motivo_m_1.Selected.Value)) &&
    Coalesce(Value(txt_par_tempo_m_1.Text), 0) > 0 &&
    !varProcM,
    DisplayMode.Edit,
    DisplayMode.Disabled
)
```

## 8. scr_selecaosetor_Montagem > lbl_ResumoSelM > Text
Conta só as células que o computador enxerga.
```
=With(
    {
        _prod: CountRows(Filter(colEstadoCelSelM As _e, _e.Abertas > 0 && _e.Celula in colCelulasPermitidas.Celula)),
        _exc:  CountRows(
                   Filter(
                       colEstadoCelSelM As _e,
                       _e.Celula in colCelulasPermitidas.Celula &&
                       fx_ExcedeuMeta(fx_RealMontagemMin(_e.Inicio, _e.DescMin, ctxAgora), _e.MetaMin)
                   )
               )
    },
    Text(_prod, "[$-en-US]0") & " de " & Text(CountRows(colCelulasPermitidas), "[$-en-US]0") & " produzindo" &
    If(_exc > 0, "  ·  " & Text(_exc, "[$-en-US]0") & " acima da meta", "")
)
```

## 9. App > StartScreen (substituir inteiro)
Atualizado em 09/12: o Studio não aceita `Navigate` no OnVisible ("would automatically always navigate away"), então o bloco 4 não manda mais para a seleção. Quem decide é o StartScreen: computador com `TelaSetor` = `scr_Montagem_HoraHora` só abre direto na Hora-Hora se exatamente uma célula da `Celula` bater com `fx_CelulasMontagem`; senão abre na seleção.
```
=With(
    {
        registroMapeamento: LookUp(
            MapeamentoSetor,
            EmailComputador = User().Email
        )
    },
    If(
        IsBlank(registroMapeamento) || registroMapeamento.AcessoRestrito <> true,
        Menu_1,
        Switch(
            registroMapeamento.TelaSetor,
            "scr_ExtrusoraMandril_1", scr_ExtrusoraMandril_1,
            "scr_mandril_1", scr_mandril_1,
            "scr_tubo_1", scr_tubo_1,
            "scr_trançagem_1", scr_Trancagem_4,
            "scr_Cobertura_1", scr_Cobertura_2,
            "scr_Bandagem_1", scr_Bandagem_1,
            "scr_Vulcanização_1", scr_Vulcanizacao_1,
            "scr_debandagem_1", scr_Debandagem_2,
            "scr_Finalização_1", scr_Finalização_1,
            "scr_selecaosetor_1", scr_selecaosetor_1,
            "scr_selecaosetor_Montagem", scr_selecaosetor_Montagem,
            "scr_Montagem_HoraHora",
                If(
                    CountRows(
                        Filter(
                            fx_CelulasMontagem,
                            Upper(Celula) in ForAll(Split(Coalesce(registroMapeamento.Celula, ""), ","), Upper(Trim(Value))).Value
                        )
                    ) = 1,
                    scr_Montagem_HoraHora,
                    scr_selecaosetor_Montagem
                ),
            "Menu_1", Menu_1,
            Menu_1
        )
    )
)
```

Depois de colar, rode o OnStart (App > ... > Executar OnStart) ou reabra o app.
