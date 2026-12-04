# Patch de 04/12/2026: Kanban de Mandril (MEL-283)

Prévia aprovada: `GMS/Mockups/kanban_mandril_layout.html` (commit 66a45bab). Os `.txt` de `GMS/Telas/` já estão com tudo aplicado; este arquivo é o passo a passo para colar no Studio. Cada propriedade vem **inteira**: selecione o controle, escolha a propriedade na barra de fórmulas, apague tudo e cole.

O que muda:
- Tela nova **Kanban de Mandril**: 10 colunas, 15 vagas, carretéis "Cheio" de cada FM nas vagas do FM do mais antigo para o mais novo, CHEIO / PARCIAL / PRODUZIR, rodapé com extrusora, solda, cheio fora do kanban e legenda. Só leitura, atualiza sozinha a cada 60 s.
- **Carretel de ferro** na Extrusora: FM00980 e FM00248 (vagas "Ferro" do `fx_KanbanMandril`) enchem um carretel de processo livre da `lista_carreteis`. Ao iniciar, o carretel fica com `op = "MANDRIL"` (Tubo, Trançagem e Solda deixam de oferecer) e ganha um espelho `F-<nº>` na `CarreteisMandril`. Quando o espelho esvazia (Esvaziar, Cancelar extrusão, fim e descarte na Solda), o carretel volta livre.
- **Solda pelo PN**: o carretel de mandril novo é escolhido pelo PN (FM00480 e FM00500 deixam de se misturar). A lista de bitolas da Extrusora conta por PN.

## Ordem de colagem

1. SharePoint: coluna nova na `CarreteisMandril` (já criada em 04/12; passo 1 abaixo). **Antes de colar qualquer fórmula**, atualize a fonte no Studio, senão a Extrusora e a Solda acusam `carretel_processo` inexistente.
2. App.Formulas (seção 2).
3. Tela nova `scr_KanbanMandril_1` (seção 3).
4. Extrusora (seção 4), Solda (seção 5), Seleção de Gestão (seção 6).
5. App Checker sem erro novo, testes de aceite (seção 7), publicar.

## 1. Coluna nova na `CarreteisMandril`

**Já feito em 04/12** (com o sim do William, por REST): coluna `carretel_processo`, Linha única de texto (255), não obrigatória, nome interno `carretel_processo`. Conferida por REST depois de criada; os 20 itens existentes ficam com ela vazia.

Falta só, no Studio: Dados > `CarreteisMandril` > Atualizar.

Nada mais muda no SharePoint. A `lista_carreteis` já tem `op`, `etapa_processo`, `metros_restantes` e `Status` (conferido por REST em 04/12: 110 carretéis, 49 livres sem sobra, Status vazio em todos).

## 2. App.Formulas (colar no fim do App.Formulas)

Formulas.txt vai para a **v3.0.23**. Só acrescenta; nada existente muda.

```
//  §20 · KANBAN DE MANDRIL (C10 · MEL-283)  ═══════════════════════════════
//  [v3.0.23 · 04/12/2026] Prateleira de carretéis de mandril entre a extrusora e a solda, desenhada
//  pelo William (prévia aprovada: GMS/Mockups/kanban_mandril_layout.html). Só aditiva.
//  Uma linha = uma VAGA da prateleira. Coluna 1..10 da esquerda para a direita; Linha 0 = vaga inteira,
//  1 = em cima, 2 = embaixo. OrdemPN = qual vaga do mesmo PN ela é (1 = a de cima/esquerda): o carretel
//  "Cheio" mais antigo (data_enchimento) do PN fica na OrdemPN 1, o seguinte na 2, e assim por diante.
//  Capacidade em metros, do desenho. A COR É DA VAGA (resposta do William), não do carretel.
//  Ferro = a vaga recebe carretel de ferro, que é um carretel de processo da lista_carreteis
//  (a Extrusora reserva com op = "MANDRIL" e cria o espelho "F-<nº>" na CarreteisMandril).
//  Vaga nova, PN novo ou capacidade nova = mexer só aqui.
fx_KanbanMandril =
    Table(
        {Vaga: 1,  Coluna: 1,  Linha: 0, PartNumber: "FM00980", Traco: 16, Capacidade: 600,  CorNome: "Ferro",    Ferro: true,  OrdemPN: 1},
        {Vaga: 2,  Coluna: 2,  Linha: 0, PartNumber: "FM00248", Traco: 4,  Capacidade: 6000, CorNome: "Ferro",    Ferro: true,  OrdemPN: 1},
        {Vaga: 3,  Coluna: 3,  Linha: 0, PartNumber: "FM00315", Traco: 5,  Capacidade: 5000, CorNome: "Vinho",    Ferro: false, OrdemPN: 1},
        {Vaga: 4,  Coluna: 4,  Linha: 1, PartNumber: "FM00370", Traco: 6,  Capacidade: 3000, CorNome: "Laranja",  Ferro: false, OrdemPN: 1},
        {Vaga: 5,  Coluna: 4,  Linha: 2, PartNumber: "FM00370", Traco: 6,  Capacidade: 3000, CorNome: "Laranja",  Ferro: false, OrdemPN: 2},
        {Vaga: 6,  Coluna: 5,  Linha: 1, PartNumber: "FM00425", Traco: 7,  Capacidade: 2800, CorNome: "Vermelho", Ferro: false, OrdemPN: 1},
        {Vaga: 7,  Coluna: 5,  Linha: 2, PartNumber: "FM00480", Traco: 8,  Capacidade: 2500, CorNome: "Preto",    Ferro: false, OrdemPN: 1},
        {Vaga: 8,  Coluna: 6,  Linha: 1, PartNumber: "FM00500", Traco: 8,  Capacidade: 2500, CorNome: "Amarelo",  Ferro: false, OrdemPN: 1},
        {Vaga: 9,  Coluna: 6,  Linha: 2, PartNumber: "FM00500", Traco: 8,  Capacidade: 2500, CorNome: "Amarelo",  Ferro: false, OrdemPN: 2},
        {Vaga: 10, Coluna: 7,  Linha: 0, PartNumber: "FM00500", Traco: 8,  Capacidade: 2500, CorNome: "Amarelo",  Ferro: false, OrdemPN: 3},
        {Vaga: 11, Coluna: 8,  Linha: 1, PartNumber: "FM00610", Traco: 10, Capacidade: 1200, CorNome: "Verde",    Ferro: false, OrdemPN: 1},
        {Vaga: 12, Coluna: 8,  Linha: 2, PartNumber: "FM00610", Traco: 10, Capacidade: 1200, CorNome: "Verde",    Ferro: false, OrdemPN: 2},
        {Vaga: 13, Coluna: 9,  Linha: 1, PartNumber: "FM00730", Traco: 12, Capacidade: 1100, CorNome: "Cinza",    Ferro: false, OrdemPN: 1},
        {Vaga: 14, Coluna: 9,  Linha: 2, PartNumber: "FM00730", Traco: 12, Capacidade: 1100, CorNome: "Cinza",    Ferro: false, OrdemPN: 2},
        {Vaga: 15, Coluna: 10, Linha: 0, PartNumber: "FM00730", Traco: 12, Capacidade: 1100, CorNome: "Cinza",    Ferro: false, OrdemPN: 3}
    );

// Vaga CHEIA quando metros >= Capacidade × este fator (1 = só quando alcança a capacidade do desenho).
fx_KanbanMandCheioPct = 1;

// Cor de cada vaga (faixa no topo do card e anel do carretel). Ferro = cinza-aço.
fx_CorVagaFerro    = ColorValue("#5B6B7A");
fx_CorVagaVinho    = ColorValue("#7B1E3A");
fx_CorVagaLaranja  = ColorValue("#F97316");
fx_CorVagaVermelho = ColorValue("#DC2626");
fx_CorVagaPreto    = ColorValue("#111827");
fx_CorVagaAmarelo  = ColorValue("#FACC15");
fx_CorVagaVerde    = ColorValue("#16A34A");
fx_CorVagaCinza    = ColorValue("#9CA3AF");

fx_CorVagaMandril(cor: Text): Color =
    Switch(
        cor,
        "Ferro",    fx_CorVagaFerro,
        "Vinho",    fx_CorVagaVinho,
        "Laranja",  fx_CorVagaLaranja,
        "Vermelho", fx_CorVagaVermelho,
        "Preto",    fx_CorVagaPreto,
        "Amarelo",  fx_CorVagaAmarelo,
        "Verde",    fx_CorVagaVerde,
        "Cinza",    fx_CorVagaCinza,
        fx_CorRotulo
    );

// PN que enche carretel de ferro (lista_carreteis) em vez de CM. Lido das vagas Ferro acima.
fx_MandrilDeFerro(pn: Text): Boolean =
    pn in Filter(fx_KanbanMandril, Ferro).PartNumber;
```

## 3. Tela nova `scr_KanbanMandril_1`

Copie o arquivo inteiro `GMS/Telas/scr_KanbanMandril_1.txt` (1.267 linhas, 78 controles) e cole na árvore de telas (botão direito > Colar) ou crie a tela em branco `scr_KanbanMandril_1` e cole os controles. É tela nova, sem nome repetido de nenhuma outra (sufixo `Kan`). Só leitura: nenhum `Patch`; o timer de 60 s só chama `btn_CarregarKan` (Refresh + ClearCollect).

## 4. Extrusora de Mandril (`scr_ExtrusoraMandril_1`, v0.2.1 → v0.2.2)

### 1. `scr_ExtrusoraMandril_1` · `gal_FilaExt_1` · `Items`  
Conta por PN (cod_mandril) e não mais por bitola: FM00480 e FM00500 são os dois bitola 8.
```
=ForAll(
    colBitolasExt As _b,
    With(
        {
            _cheios: CountRows(Filter(colCarrExt As _c, _c.Status = "Cheio" && _c.cod_mandril = _b.PartNumber)),
            _metros: Sum(Filter(colCarrExt As _c, _c.Status = "Cheio" && _c.cod_mandril = _b.PartNumber), quantidade_metros),
            _emUso: CountRows(Filter(colCarrExt As _c, _c.Status = "Em uso" && _c.cod_mandril = _b.PartNumber)),
            _soldando: CountRows(Filter(colSoldaExt As _s, _s.cod_mandril = _b.PartNumber))
        },
        {
            Bitola:     _b.Bitola,
            PartNumber: _b.PartNumber,
            Cheios:     _cheios,
            Metros:     Coalesce(_metros, 0),
            EmUso:      _emUso,
            Soldando:   _soldando,
            Nivel: If(
                _emUso > 0 && _cheios = 0,    "FALTA",
                _soldando > 0 && _cheios = 0, "ATENCAO",
                _cheios > 0,                  "ESTOQUE",
                "VAZIO"
            )
        }
    )
)
```

### 2. `scr_ExtrusoraMandril_1` · `btn_ContinuarDelinExt` · `OnSelect`  
Carrega os carretéis de processo quando o FM é de vaga Ferro.
```
=Refresh(CarreteisMandril);
ClearCollect(colCarrExt, CarreteisMandril);
If(
    fx_MandrilDeFerro(ctxBitolaExt.PartNumber),
    Refresh(lista_carreteis);
    ClearCollect(colCarrProcExt, lista_carreteis)
);
Reset(cmb_CarretelIniExt);
UpdateContext({ctxModalDelinExt: false, ctxModalIniExt: true})
```

### 3. `scr_ExtrusoraMandril_1` · `lbl_RotCarretelIniExt` · `Text`
```
=If(fx_MandrilDeFerro(ctxBitolaExt.PartNumber), "CARRETEL DE FERRO LIVRE *", "CARRETEL VAZIO *")
```

### 4. `scr_ExtrusoraMandril_1` · `cmb_CarretelIniExt` · `Items`  
Cole também `Items.Value` = `Title` (não mudou).
```
=If(
    fx_MandrilDeFerro(ctxBitolaExt.PartNumber),
    // MEL-283: FM de vaga Ferro (fx_KanbanMandril) enche carretel de processo livre da lista_carreteis
    ForAll(
        Sort(
            Filter(
                colCarrProcExt,
                IsBlank(op) &&
                Coalesce(metros_restantes, 0) = 0 &&
                (IsBlank(Status) || Status = "Vazio")
            ),
            Value(Title),
            SortOrder.Ascending
        ) As _p,
        { Title: "F-" & _p.Title, Carretel: _p.Title }
    ),
    // demais FMs: CM vazio; o espelho F-<nº> de carretel de ferro não entra aqui
    ForAll(
        Sort(Filter(colCarrExt, Status = "Vazio" && IsBlank(carretel_processo)), Title) As _m,
        { Title: _m.Title, Carretel: "" }
    )
)
```

### 5. `scr_ExtrusoraMandril_1` · `lbl_StatusCarretelIniExt` · `Text`
```
=With(
    { _ferro: fx_MandrilDeFerro(ctxBitolaExt.PartNumber) },
    If(
        IsBlank(cmb_CarretelIniExt.Selected.Title),
        If(
            IsEmpty(cmb_CarretelIniExt.Items),
            If(
                _ferro,
                "Nenhum carretel de ferro livre na lista de carretéis.",
                "Nenhum carretel vazio. Libere um em Carretéis."
            ),
            If(_ferro, "Escolha um carretel de ferro livre.", "Escolha um carretel vazio.")
        ),
        If(
            _ferro,
            "Carretel de ferro " & cmb_CarretelIniExt.Selected.Carretel & " livre e pronto para receber o mandril.",
            "Carretel " & cmb_CarretelIniExt.Selected.Title & " vazio e pronto para receber material."
        )
    )
)
```

### 6. `scr_ExtrusoraMandril_1` · `lbl_AvisoIniExt` · `Text`
```
=If(
    fx_MandrilDeFerro(ctxBitolaExt.PartNumber),
    "Ao confirmar, o carretel de ferro fica reservado para o mandril (Tubo, Trançagem e Solda não o oferecem) e aparece no estoque como F-<nº>.",
    "Ao confirmar, o carretel fica como Enchendo e a solda passa a vê-lo quando você enviar para o estoque."
)
```

### 7. `scr_ExtrusoraMandril_1` · `btn_ConfirmarIniExt` · `OnSelect`  
Reserva do carretel de ferro com rollback (Controle → lista_carreteis → espelho F-<nº>).
```
=UpdateContext({
    ctxProcExt: true,
    ctxTitIniExt: cmb_CarretelIniExt.Selected.Title,
    ctxNumFerroExt: cmb_CarretelIniExt.Selected.Carretel
});
Refresh(CarreteisMandril);
Refresh(ControleExtrusora_estrutura);
If(!IsBlank(ctxNumFerroExt), Refresh(lista_carreteis));
ClearCollect(colCarrExt, CarreteisMandril);
ClearCollect(
    colAbertosExt,
    Filter(
        ControleExtrusora_estrutura,
        data_hora_inicio >= DateAdd(Now(), -7, TimeUnit.Days)
    )
);
With(
    {
        _car: LookUp(CarreteisMandril, Title = ctxTitIniExt),
        _proc: If(IsBlank(ctxNumFerroExt), Blank(), LookUp(lista_carreteis, Title = ctxNumFerroExt)),
        _aberto: LookUp(
            colAbertosExt As _r,
            IsBlank(_r.data_hora_final) &&
            !IsBlank(_r.Title) &&
            !IsBlank(LookUp(colCarrExt As _c, _c.Title = _r.Title && _c.Status = "Enchendo").ID)
        ),
        _agora: Now(),
        _b: ctxBitolaExt,
        _ferro: !IsBlank(ctxNumFerroExt)
    },
    If(
        !IsBlank(_aberto.ID),
        Notify(
            "A extrusora já tem uma extrusão aberta (carretel " & _aberto.Title & "). Feche ou cancele antes de iniciar outra.",
            NotificationType.Error,
            10000
        );
        UpdateContext({ctxModalIniExt: false});
        Select(btn_CarregarExt);
        UpdateContext({ctxProcExt: false}),
        IsBlank(_b.PartNumber),
        Notify("Escolha a bitola na lista antes de iniciar.", NotificationType.Warning, 6000);
        UpdateContext({ctxProcExt: false}),
        _ferro <> fx_MandrilDeFerro(_b.PartNumber),
        Notify("A bitola mudou depois de escolher o carretel. Escolha o carretel de novo.", NotificationType.Warning, 8000);
        Reset(cmb_CarretelIniExt);
        UpdateContext({ctxProcExt: false}),
        !_ferro && (IsBlank(_car.ID) || _car.Status <> "Vazio"),
        Notify("Este carretel não está mais vazio. Escolha outro.", NotificationType.Error, 8000);
        Reset(cmb_CarretelIniExt);
        UpdateContext({ctxProcExt: false}),
        _ferro && (
            IsBlank(_proc.ID) ||
            !IsBlank(_proc.op) ||
            Coalesce(_proc.metros_restantes, 0) <> 0 ||
            !(IsBlank(_proc.Status) || _proc.Status = "Vazio")
        ),
        Notify("O carretel de ferro " & ctxNumFerroExt & " acabou de ser ocupado em outra etapa. Escolha outro.", NotificationType.Error, 8000);
        ClearCollect(colCarrProcExt, lista_carreteis);
        Reset(cmb_CarretelIniExt);
        UpdateContext({ctxProcExt: false}),
        _ferro && !IsBlank(_car.ID) && _car.Status <> "Vazio",
        Notify(
            "O carretel " & _car.Title & " ainda está como " & _car.Status &
            " no estoque de mandril. Esvazie em Carretéis antes de usar o carretel de ferro " & ctxNumFerroExt & ".",
            NotificationType.Error,
            12000
        );
        UpdateContext({ctxProcExt: false}),
        With(
            {
                _novo: Patch(
                    ControleExtrusora_estrutura,
                    Defaults(ControleExtrusora_estrutura),
                    {
                        Title: ctxTitIniExt,
                        cod_mandril: _b.PartNumber,
                        Bitola: _b.Bitola,
                        desmoldante: ctxDesmExt,
                        data_hora_inicio: _agora,
                        Turno: Text(fx_TurnoEm(_agora)) & "º Turno"
                    }
                )
            },
            If(
                !IsEmpty(Errors(ControleExtrusora_estrutura)),
                Notify(
                    "NÃO iniciou: " & First(Errors(ControleExtrusora_estrutura)).Message,
                    NotificationType.Error,
                    12000
                );
                UpdateContext({ctxProcExt: false}),
                // MEL-283: carretel de ferro = carretel de processo travado para Tubo/Trançagem/Solda (IsBlank(op))
                If(
                    _ferro,
                    Patch(
                        lista_carreteis,
                        _proc,
                        {op: "MANDRIL", etapa_processo: "Extrusora Mandril"}
                    )
                );
                If(
                    _ferro && !IsEmpty(Errors(lista_carreteis)),
                    Patch(
                        ControleExtrusora_estrutura,
                        _novo,
                        {
                            data_hora_final: _agora,
                            quantidade: 0,
                            Observacao: "[início desfeito: carretel de ferro " & ctxNumFerroExt & " não foi reservado]"
                        }
                    );
                    Notify(
                        "NÃO iniciou: o carretel de ferro " & ctxNumFerroExt & " não foi reservado (" &
                        First(Errors(lista_carreteis)).Message & "). Tente de novo.",
                        NotificationType.Error,
                        12000
                    );
                    UpdateContext({ctxProcExt: false}),
                    // CM vazio ou espelho F-<nº> (cria na 1ª vez, reaproveita depois)
                    If(
                        IsBlank(_car.ID),
                        Patch(
                            CarreteisMandril,
                            Defaults(CarreteisMandril),
                            {
                                Title: ctxTitIniExt,
                                carretel_processo: ctxNumFerroExt,
                                Status: "Enchendo",
                                cod_mandril: _b.PartNumber,
                                Bitola: _b.Bitola
                            }
                        ),
                        Patch(
                            CarreteisMandril,
                            _car,
                            {
                                Status: "Enchendo",
                                cod_mandril: _b.PartNumber,
                                Bitola: _b.Bitola,
                                quantidade_metros: Blank(),
                                OP_solda: Blank(),
                                data_consumo: Blank(),
                                carretel_processo: If(_ferro, ctxNumFerroExt, _car.carretel_processo)
                            }
                        )
                    );
                    If(
                        !IsEmpty(Errors(CarreteisMandril)),
                        If(
                            _ferro,
                            Patch(lista_carreteis, _proc, {op: Blank(), etapa_processo: Blank()})
                        );
                        Patch(
                            ControleExtrusora_estrutura,
                            _novo,
                            {
                                data_hora_final: _agora,
                                quantidade: 0,
                                Observacao: "[início desfeito: carretel " & ctxTitIniExt & " não foi reservado]"
                            }
                        );
                        Notify(
                            "NÃO iniciou: o carretel " & ctxTitIniExt & " não foi reservado (" &
                            First(Errors(CarreteisMandril)).Message & "). Tente de novo." &
                            If(
                                _ferro && !IsEmpty(Errors(lista_carreteis)),
                                " O carretel de ferro " & ctxNumFerroExt & " ficou travado: libere na Solda (Liberar carretel).",
                                ""
                            ),
                            NotificationType.Error,
                            12000
                        );
                        UpdateContext({ctxProcExt: false}),
                        UpdateContext({
                            ctxRegExt: _novo,
                            ctxProduzindoExt: true,
                            ctxDesmExt: Coalesce(_novo.desmoldante, "")
                        });
                        Reset(cmb_CarretelIniExt);
                        UpdateContext({ctxModalIniExt: false});
                        Select(btn_CarregarExt);
                        UpdateContext({ctxProcExt: false});
                        Notify(
                            "Extrusão iniciada: bitola " & Text(_b.Bitola) & " no carretel " & ctxTitIniExt &
                            If(_ferro, " (carretel de ferro " & ctxNumFerroExt & ")", "") & ".",
                            NotificationType.Success,
                            5000
                        )
                    )
                )
            )
        )
    )
)
```

### 8. `scr_ExtrusoraMandril_1` · `btn_EsvaziarExt` · `OnSelect`  
Espelho F-<nº> esvaziado devolve o carretel de ferro.
```
=UpdateContext({ctxProcExt: true});
Refresh(CarreteisMandril);
Refresh(ficha_producao);
Refresh(lista_carreteis);
ClearCollect(
    colSoldaExt,
    Filter(ficha_producao, processo = "Mandril", status_processo = "Em processo")
);
With(
    { _c: LookUp(CarreteisMandril, Title = ctxCarrSelExt) },
    With(
        { _solda: LookUp(colSoldaExt As _s, Text(_s.ID) = Coalesce(_c.OP_solda, "")) },
        If(
            IsBlank(_c.ID),
            Notify("Carretel não encontrado. Atualize a tela.", NotificationType.Error, 8000);
            UpdateContext({ctxProcExt: false}),
            _c.Status = "Enchendo" && _c.Title = Coalesce(ctxRegExt.Title, ""),
            Notify("Este é o carretel da extrusão aberta. Use Cancelar extrusão na ficha.", NotificationType.Warning, 8000);
            UpdateContext({ctxProcExt: false}),
            _c.Status = "Em uso" && !IsBlank(_solda.ID),
            Notify(
                "Este carretel está sendo consumido pela solda na OP " & Text(_solda.ID) &
                ". A baixa acontece quando ela enviar para o Tubo.",
                NotificationType.Warning,
                10000
            );
            UpdateContext({ctxProcExt: false}),
            Patch(
                CarreteisMandril,
                _c,
                {
                    Status: "Vazio",
                    cod_mandril: Blank(),
                    Bitola: Blank(),
                    quantidade_metros: Blank(),
                    OP_extrusora: Blank(),
                    operador_extrusora: Blank(),
                    OP_solda: Blank(),
                    data_enchimento: Blank(),
                    data_consumo: Blank()
                }
            );
            If(
                !IsEmpty(Errors(CarreteisMandril)),
                Notify("Não esvaziou: " & First(Errors(CarreteisMandril)).Message, NotificationType.Error, 10000);
                UpdateContext({ctxProcExt: false}),
                // MEL-283: espelho F-<nº> vazio devolve o carretel de ferro à lista_carreteis
                If(
                    !IsBlank(_c.carretel_processo),
                    With(
                        { _p: LookUp(lista_carreteis, Title = _c.carretel_processo) },
                        If(
                            !IsBlank(_p.ID) && _p.op = "MANDRIL",
                            Patch(lista_carreteis, _p, {op: Blank(), etapa_processo: Blank()});
                            If(
                                !IsEmpty(Errors(lista_carreteis)),
                                Notify(
                                    "Carretel " & _c.Title & " esvaziado, mas o carretel de ferro " & _c.carretel_processo &
                                    " continua travado: " & First(Errors(lista_carreteis)).Message &
                                    ". Libere na Solda (Liberar carretel).",
                                    NotificationType.Error,
                                    12000
                                )
                            )
                        )
                    )
                );
                ClearCollect(colCarrExt, CarreteisMandril);
                UpdateContext({ctxCarrSelExt: "", ctxProcExt: false});
                Notify("Carretel " & _c.Title & " esvaziado.", NotificationType.Success, 4000)
            )
        )
    )
)
```

### 9. `scr_ExtrusoraMandril_1` · `btn_ConfirmarCancExt` · `OnSelect`  
Extrusão cancelada num carretel de ferro devolve o carretel.
```
=UpdateContext({ctxProcExt: true});
Refresh(ControleExtrusora_estrutura);
Refresh(CarreteisMandril);
Refresh(lista_carreteis);
With(
    {
        _r: LookUp(ControleExtrusora_estrutura, ID = ctxRegExt.ID),
        _agora: Now(),
        _motivo: Trim(inp_MotivoCancExt.Text)
    },
    With(
        { _car: LookUp(CarreteisMandril, Title = _r.Title) },
        If(
            IsBlank(_r.ID) || !IsBlank(_r.data_hora_final),
            Notify("Esta extrusão já não está aberta. A tela foi recarregada.", NotificationType.Error, 8000);
            UpdateContext({ctxModalCancExt: false});
            Select(btn_CarregarExt);
            UpdateContext({ctxProcExt: false}),
            IsBlank(_motivo),
            Notify("Escreva o motivo do cancelamento.", NotificationType.Warning, 6000);
            UpdateContext({ctxProcExt: false}),
            Patch(
                ControleExtrusora_estrutura,
                _r,
                {
                    data_hora_final: _agora,
                    quantidade: 0,
                    operador: Coalesce(cmb_OperadorExt_1.Selected.Nome, _r.operador),
                    Observacao: Trim(
                        Coalesce(_r.Observacao, "") &
                        "  [EXTRUSÃO CANCELADA " & Text(_agora, "[$-pt-BR]dd/mm hh:mm") & " - " & _motivo & "]"
                    )
                }
            );
            If(
                !IsEmpty(Errors(ControleExtrusora_estrutura)),
                Notify(
                    "NÃO cancelou: " & First(Errors(ControleExtrusora_estrutura)).Message,
                    NotificationType.Error,
                    12000
                );
                UpdateContext({ctxProcExt: false}),
                If(
                    !IsBlank(_car.ID) && _car.Status = "Enchendo",
                    Patch(
                        CarreteisMandril,
                        _car,
                        {
                            Status: "Vazio",
                            cod_mandril: Blank(),
                            Bitola: Blank(),
                            quantidade_metros: Blank()
                        }
                    );
                    If(
                        !IsEmpty(Errors(CarreteisMandril)),
                        Notify(
                            "Extrusão cancelada, mas o carretel " & _car.Title & " continua como Enchendo. Esvazie em Carretéis.",
                            NotificationType.Error,
                            12000
                        ),
                        // MEL-283: espelho F-<nº> vazio devolve o carretel de ferro à lista_carreteis
                        If(
                            !IsBlank(_car.carretel_processo),
                            With(
                                { _p: LookUp(lista_carreteis, Title = _car.carretel_processo) },
                                If(
                                    !IsBlank(_p.ID) && _p.op = "MANDRIL",
                                    Patch(lista_carreteis, _p, {op: Blank(), etapa_processo: Blank()});
                                    If(
                                        !IsEmpty(Errors(lista_carreteis)),
                                        Notify(
                                            "Extrusão cancelada, mas o carretel de ferro " & _car.carretel_processo &
                                            " continua travado: " & First(Errors(lista_carreteis)).Message &
                                            ". Libere na Solda (Liberar carretel).",
                                            NotificationType.Error,
                                            12000
                                        )
                                    )
                                )
                            )
                        )
                    )
                );
                Reset(inp_QtdExt_1);
                Reset(inp_OpExt);
                Reset(inp_ObsExt);
                Reset(inp_MotivoCancExt);
                UpdateContext({ctxDesmExt: "", ctxModalCancExt: false});
                Select(btn_CarregarExt);
                UpdateContext({ctxProcExt: false});
                Notify("Extrusão cancelada. Carretel " & Coalesce(_r.Title, "—") & " liberado.", NotificationType.Success, 6000)
            )
        )
    )
)
```

### 10. `scr_ExtrusoraMandril_1` · `lbl_VersaoTelaExt` · `Text`
```
="Versão 0.2.2"
```

### 11. `scr_ExtrusoraMandril_1` · controles novos: `btn_KanbanExt`, `ico_KanbanExt`  
Menu lateral, logo abaixo de Carretéis (Y 540). Nenhum controle existente muda de lugar.
```yaml
- btn_KanbanExt:
    Control: Classic/Button@2.2.0
    Properties:
      Align: =Align.Left
      BorderColor: =fx_CorBorda
      BorderThickness: =1
      Color: =fx_CorTexto
      DisabledFill: =fx_CorBorda
      DisplayMode: =If(ctxProcExt, DisplayMode.Disabled, DisplayMode.Edit)
      Fill: =fx_CorSuperficie
      Font: =fx_FonteFamilia
      Height: =58
      HoverFill: =fx_CorInfoSuave
      OnSelect: =Navigate(scr_KanbanMandril_1, ScreenTransition.Fade)
      PressedFill: =fx_CorInfoSuave
      RadiusBottomLeft: =fx_RaioS
      RadiusBottomRight: =fx_RaioS
      RadiusTopLeft: =fx_RaioS
      RadiusTopRight: =fx_RaioS
      Size: =fx_FonteCorpo
      Text: ="ㅤㅤKanban de mandril"
      Width: =183
      X: =1168
      Y: =540
- ico_KanbanExt:
    Control: Classic/Icon@2.5.0
    Properties:
      Color: =fx_CorInfo
      Height: =24
      Icon: =Icon.DetailList
      OnSelect: =Select(btn_KanbanExt)
      Width: =24
      X: =1179
      Y: =557
```

## 5. Solda de Mandril (`scr_mandril_1`, v0.5.5 → v0.6.0)

### 12. `scr_mandril_1` · `cmb_EntradaMpMand_2` · `Items`  
Carretel de mandril novo pelo PN escolhido, não pela bitola. Cole também `Items.Value` = `Rotulo` (não mudou).
```
=AddColumns(
    Filter(
        colCarreteisMpMand,
        Status = "Cheio",
        cod_mandril = varMandrilSelecionado.PartNumber
    ),
    Rotulo,
    Title & "   " & fx_MetrosUn(quantidade_metros)
)
```

### 13. `scr_mandril_1` · `btn_EnviarMand_2` · `OnSelect`  
Mesma fórmula publicada + devolve o carretel de ferro quando o espelho F-<nº> zera.
```
=Set(varProcessando, true);
Refresh(ficha_producao);
With(
    {
        _r: LookUp(ficha_producao, ID = varFichaAtiva.ID),
        _agora: Now(),
        _consumo: fx_Num(inp_QtdMand_2.Text),
        _cod: Coalesce(varMandrilSelecionado.PartNumber, varFichaAtiva.cod_mandril)
    },
    With(
        {
            _posto: Coalesce(varFichaAtiva.maquina_mandril, varPostoAtivo),
            _carretelSaida: varFichaAtiva.'Carretel Saida',
            _idFicha: varFichaAtiva.ID,
            _turno: fx_TurnoEm(_agora),
            _carrMP: LookUp(CarreteisMandril, Title = varCarretelMpMand),
            _diam: IfError(
                Value(Substitute(Upper(Coalesce(_cod, "")), "FM", "")) / 1000,
                Blank()
            ),
            _bitola: Coalesce(varMandrilSelecionado.Bitola, varFichaAtiva.Bitola),
            _ja: Coalesce(_r.Qtd_Turno1, 0) +
                 Coalesce(_r.Qtd_Turno2, 0) +
                 Coalesce(_r.Qtd_Turno3, 0)
        },
        With(
            {
                _sobra: If(
                    IsBlank(_carrMP),
                    0,
                    Max(0, Coalesce(_carrMP.quantidade_metros, 0) - _consumo)
                )
            },
            If(
                IsBlank(_r.ID),
                Notify("Esta OP não existe mais no servidor. Atualize a tela.", NotificationType.Error, 8000);
                Select(btn_CarregarPostoMand_2);
                Set(varProcessando, false),
                _r.Modified <> varFichaAtiva.Modified,
                Notify("Este registro foi alterado por outro usuário. A tela foi recarregada.", NotificationType.Error, 8000);
                Select(btn_CarregarPostoMand_2);
                Set(varProcessando, false),
                fx_EstadoContinuo(_r.status_processo) <> "PRODUZINDO",
                Notify("Esta OP não está mais em processo. Atualize a tela.", NotificationType.Error, 8000);
                Select(btn_CarregarPostoMand_2);
                Set(varProcessando, false),
                !fx_MetragemOk(_consumo),
                Notify("Informe a quantidade soldada (maior que zero) antes de enviar para o Tubo.", NotificationType.Warning, 8000);
                Set(varProcessando, false),
                Patch(
                    ficha_producao,
                    _r,
                    {
                        desmoldante_mandril: ctxDesmoldanteMand,
                        quantidade_mandril: _consumo,
                        operador_mandril: cmb_OperadorMand_2.Selected.Nome,
                        lote_mandril: Trim(inp_LoteMand_2.Text),
                        Observação_mandril: inp_ObsMand_2.Text,
                        'Carretel Entrada': _carretelSaida,
                        'Carretel Saida': Blank(),
                        data_hora_final_mandril: _agora,
                        Turno_mandril: Text(_turno),
                        diametro_mandril: _diam,
                        processo: "Tubo",
                        status_processo: "Aguardando",
                        InicioAguardando_Tubo: _agora,
                        cod_mandril: _cod,
                        Bitola: _bitola,
                        Qtd_Turno1: If(_turno = 1, Max(0, Coalesce(_r.Qtd_Turno1, 0) + (_consumo - _ja)), _r.Qtd_Turno1),
                        Qtd_Turno2: If(_turno = 2, Max(0, Coalesce(_r.Qtd_Turno2, 0) + (_consumo - _ja)), _r.Qtd_Turno2),
                        Qtd_Turno3: If(_turno = 3, Max(0, Coalesce(_r.Qtd_Turno3, 0) + (_consumo - _ja)), _r.Qtd_Turno3)
                    }
                );
                If(
                    !IsEmpty(Errors(ficha_producao)),
                    Notify(
                        "NÃO enviou pro Tubo: " & First(Errors(ficha_producao)).Message,
                        NotificationType.Error,
                        15000
                    );
                    Set(varProcessando, false),
                    If(
                        !IsBlank(LookUp(lista_carreteis, op = _idFicha)),
                        Patch(
                            lista_carreteis,
                            LookUp(lista_carreteis, op = _idFicha),
                            {etapa_processo: "Tubo"}
                        );
                        If(
                            !IsEmpty(Errors(lista_carreteis)),
                            Notify(
                                "Enviado, mas o carretel NÃO foi marcado como Tubo: " &
                                First(Errors(lista_carreteis)).Message,
                                NotificationType.Error,
                                10000
                            )
                        )
                    );
                    Patch(
                        Eventos_Producao,
                        Defaults(Eventos_Producao),
                        {
                            Title: Text(_idFicha) & "-Mandril-Fim",
                            origem: {Value: "ficha_producao"},
                            origem_ID: _idFicha,
                            etapa: {Value: "Mandril"},
                            tipo: {Value: "Fim"},
                            data_hora: _agora,
                            data_ref: fx_DataRefEm(_agora),
                            turno: _turno,
                            bitola: _bitola,
                            metros: _consumo - _ja,
                            sobra: _sobra,
                            carretel: _carretelSaida,
                            recurso: _posto,
                            operador: cmb_OperadorMand_2.Selected.Nome
                        }
                    );
                    If(
                        !IsEmpty(Errors(Eventos_Producao)),
                        Notify(
                            "Evento de fim não gravou — a meta do turno vai ficar defasada: " &
                            First(Errors(Eventos_Producao)).Message,
                            NotificationType.Error,
                            12000
                        )
                    );
                    If(
                        !IsBlank(_carrMP),
                        If(
                            _sobra <= 0,
                            Patch(
                                CarreteisMandril,
                                _carrMP,
                                {
                                    Status: "Vazio",
                                    quantidade_metros: Blank(),
                                    cod_mandril: Blank(),
                                    Bitola: Blank(),
                                    OP_extrusora: Blank(),
                                    operador_extrusora: Blank(),
                                    OP_solda: Text(_idFicha),
                                    data_consumo: _agora
                                }
                            ),
                            Patch(
                                CarreteisMandril,
                                _carrMP,
                                {
                                    Status: "Cheio",
                                    quantidade_metros: _sobra,
                                    OP_solda: Text(_idFicha),
                                    data_consumo: _agora
                                }
                            )
                        );
                        If(
                            !IsEmpty(Errors(CarreteisMandril)),
                            Notify(
                                "OP enviada, mas a baixa do mandril de entrada NÃO gravou: " &
                                First(Errors(CarreteisMandril)).Message,
                                NotificationType.Error,
                                10000
                            ),
                            // MEL-283: espelho F-<nº> esvaziado devolve o carretel de ferro à lista_carreteis
                            If(
                                _sobra <= 0 && !IsBlank(_carrMP.carretel_processo),
                                With(
                                    { _p: LookUp(lista_carreteis, Title = _carrMP.carretel_processo) },
                                    If(
                                        !IsBlank(_p.ID) && _p.op = "MANDRIL",
                                        Patch(lista_carreteis, _p, {op: Blank(), etapa_processo: Blank()});
                                        If(
                                            !IsEmpty(Errors(lista_carreteis)),
                                            Notify(
                                                "OP enviada, mas o carretel de ferro " & _carrMP.carretel_processo &
                                                " continua travado: " & First(Errors(lista_carreteis)).Message &
                                                ". Libere em Liberar carretel.",
                                                NotificationType.Error,
                                                12000
                                            )
                                        )
                                    )
                                )
                            )
                        )
                    );
                    Patch(
                        colPostosMandril,
                        LookUp(colPostosMandril, Posto = _posto),
                        {
                            FichaID:    0,
                            Inicio:     Blank(),
                            CodMandril: Blank(),
                            Bitola:     0,
                            Produzindo: false
                        }
                    );
                    Set(varUltimoLote3, Trim(inp_LoteMand_2.Text));
                    Set(varCarretelMpMand, "");
                    Set(varProduzindo, false);
                    Set(varFichaAtiva, Blank());
                    Select(btn_CarregarPostoMand_2);
                    Set(varProcessando, false);
                    Notify(
                        "Enviado para o Tubo. " &
                        Coalesce(LookUp(colMaquinasMandril, Posto = _posto).Rotulo, "Solda") &
                        " liberada, carretel " & Coalesce(_carretelSaida, "—") & " na entrada do Tubo.",
                        NotificationType.Success,
                        6000
                    )
                )
            )
        )
    )
)
```

### 14. `scr_mandril_1` · `btn_DescartarCorrMand_1` · `OnSelect`  
**Substitui** o `_patch_Mandril_Cancelada_2026-11-05.md` (MEL-260, nunca colado): esta versão já traz o bloco da MEL-260 e a devolução do carretel de ferro. Não cole o patch de 05/11 depois deste.
```
=Set(varProcessando, true);
Refresh(ficha_producao);
Refresh(lista_carreteis);
With(
    {
        _r: LookUp(ficha_producao, ID = varFichaAtiva.ID),
        _agora: Now(),
        _motivo: Trim(
            ctxMotivoCorrMand &
            If(
                !IsBlank(Trim(inp_MotivoCorrMand_1.Text)),
                " - " & Trim(inp_MotivoCorrMand_1.Text),
                ""
            )
        )
    },
    With(
        {
            _turno: fx_TurnoEm(_agora),
            _refugo: Max(
                Coalesce(_r.quantidade_mandril, 0),
                Coalesce(_r.Qtd_Turno1, 0) +
                Coalesce(_r.Qtd_Turno2, 0) +
                Coalesce(_r.Qtd_Turno3, 0)
            ),
            _carretel: _r.'Carretel Saida',
            _posto: Coalesce(_r.maquina_mandril, varPostoAtivo),
            _quem: Coalesce(cmb_OperadorMand_2.Selected.Nome, _r.operador_mandril)
        },
        If(
            IsBlank(_r.ID),
            Notify("Esta OP não existe mais no servidor. Atualize a tela.", NotificationType.Error, 8000);
            Select(btn_CarregarPostoMand_2);
            Set(varProcessando, false),
            _r.Modified <> varFichaAtiva.Modified,
            Notify("Este registro foi alterado por outro usuário. A tela foi recarregada.", NotificationType.Error, 8000);
            Select(btn_CarregarPostoMand_2);
            Set(varProcessando, false),
            fx_EstadoContinuo(_r.status_processo) <> "PRODUZINDO",
            Notify("Esta OP não está mais em processo. Atualize a tela.", NotificationType.Error, 8000);
            Select(btn_CarregarPostoMand_2);
            Set(varProcessando, false),
            IsBlank(_motivo),
            Notify("Escolha o motivo antes de descartar.", NotificationType.Warning, 6000);
            Set(varProcessando, false),
            Patch(
                ficha_producao,
                _r,
                {
                    status_processo: "Cancelado",
                    data_hora_final_mandril: _agora,
                    Turno_mandril: Text(_turno),
                    operador_mandril: _quem,
                    Observação_mandril: Trim(
                        Coalesce(_r.Observação_mandril, "") &
                        "  [OP DESCARTADA " & Text(_agora, "[$-pt-BR]dd/mm hh:mm") &
                        " por " & Coalesce(_quem, "—") & " - " & _motivo &
                        If(
                            _refugo > 0,
                            " - " & Text(_refugo, "[$-pt-BR]#.##0") & " m viraram refugo",
                            ""
                        ) & "]"
                    )
                }
            );
            If(
                !IsEmpty(Errors(ficha_producao)),
                Notify("Não descartou a OP: " & First(Errors(ficha_producao)).Message, NotificationType.Error, 15000);
                Set(varProcessando, false),
                If(
                    !IsBlank(LookUp(lista_carreteis, op = _r.ID)),
                    Patch(
                        lista_carreteis,
                        LookUp(lista_carreteis, op = _r.ID),
                        {op: Blank(), etapa_processo: Blank()}
                    );
                    If(
                        !IsEmpty(Errors(lista_carreteis)),
                        Notify(
                            "OP descartada, mas o carretel " & Coalesce(_carretel, "—") &
                            " NÃO foi liberado — libere na tela de carretéis: " &
                            First(Errors(lista_carreteis)).Message,
                            NotificationType.Error,
                            15000
                        )
                    )
                );
                With(
                    { _mpUso: LookUp(CarreteisMandril, Status = "Em uso" && OP_solda = Text(_r.ID)) },
                    If(
                        !IsBlank(_mpUso.ID),
                        If(
                            Coalesce(_mpUso.quantidade_metros, 0) - _refugo <= 0,
                            Patch(
                                CarreteisMandril,
                                _mpUso,
                                {
                                    Status: "Vazio",
                                    quantidade_metros: Blank(),
                                    cod_mandril: Blank(),
                                    Bitola: Blank(),
                                    OP_extrusora: Blank(),
                                    operador_extrusora: Blank(),
                                    data_consumo: _agora
                                }
                            ),
                            Patch(
                                CarreteisMandril,
                                _mpUso,
                                {
                                    Status: "Cheio",
                                    quantidade_metros: Coalesce(_mpUso.quantidade_metros, 0) - _refugo,
                                    data_consumo: _agora
                                }
                            )
                        );
                        If(
                            !IsEmpty(Errors(CarreteisMandril)),
                            Notify(
                                "OP descartada, mas o mandril novo " & _mpUso.Title &
                                " NÃO voltou para o estoque — ajuste na tela da Extrusora (Carretéis): " &
                                First(Errors(CarreteisMandril)).Message,
                                NotificationType.Error,
                                15000
                            ),
                            // MEL-283: espelho F-<nº> esvaziado devolve o carretel de ferro à lista_carreteis
                            If(
                                Coalesce(_mpUso.quantidade_metros, 0) - _refugo <= 0 &&
                                !IsBlank(_mpUso.carretel_processo),
                                With(
                                    { _p: LookUp(lista_carreteis, Title = _mpUso.carretel_processo) },
                                    If(
                                        !IsBlank(_p.ID) && _p.op = "MANDRIL",
                                        Patch(lista_carreteis, _p, {op: Blank(), etapa_processo: Blank()});
                                        If(
                                            !IsEmpty(Errors(lista_carreteis)),
                                            Notify(
                                                "OP descartada, mas o carretel de ferro " & _mpUso.carretel_processo &
                                                " continua travado: " & First(Errors(lista_carreteis)).Message &
                                                ". Libere em Liberar carretel.",
                                                NotificationType.Error,
                                                15000
                                            )
                                        )
                                    )
                                )
                            )
                        )
                    )
                );
                Patch(
                    Eventos_Producao,
                    Defaults(Eventos_Producao),
                    {
                        Title: Text(_r.ID) & "-Mandril-Cancelado",
                        origem: {Value: "ficha_producao"},
                        origem_ID: _r.ID,
                        etapa: {Value: "Mandril"},
                        tipo: {Value: "Cancelado"},
                        data_hora: _agora,
                        data_ref: fx_DataRefEm(_agora),
                        turno: _turno,
                        bitola: Coalesce(_r.Bitola, 0),
                        metros: 0,
                        sobra: _refugo,
                        carretel: _carretel,
                        recurso: _posto,
                        operador: _quem
                    }
                );
                If(
                    !IsEmpty(Errors(Eventos_Producao)),
                    Notify(
                        "OP descartada, mas o evento de cancelamento NÃO gravou — o histórico vai ficar sem o motivo: " &
                        First(Errors(Eventos_Producao)).Message,
                        NotificationType.Error,
                        15000
                    )
                );
                // MEL-260: OP descartada nao conta como producao. Parcial ja gravado fica com 0 m.
                ClearCollect(
                    colParcCancMand,
                    Filter(
                        Filter(Eventos_Producao, origem_ID = _r.ID) As _e0,
                        _e0.tipo.Value = "Parcial" && _e0.etapa.Value = "Mandril"
                    )
                );
                // MEL-283 (revisor): IsError no próprio ForAll, para um erro do evento Cancelado acima não virar aviso falso aqui (lição 2.23)
                If(
                    IsError(
                        ForAll(
                            colParcCancMand As _ep,
                            Patch(Eventos_Producao, LookUp(Eventos_Producao, ID = _ep.ID), {metros: 0})
                        )
                    ),
                    Notify(
                        "OP descartada, mas os parciais NÃO foram zerados e seguem no painel. Confira no Histórico do turno.",
                        NotificationType.Error,
                        15000
                    )
                );
                Patch(
                    colPostosMandril,
                    LookUp(colPostosMandril, Posto = _posto),
                    {
                        FichaID:    0,
                        Inicio:     Blank(),
                        CodMandril: Blank(),
                        Bitola:     0,
                        Produzindo: false
                    }
                );
                Set(varCarretelMpMand, "");
                Set(varProduzindo, false);
                Set(varFichaAtiva, Blank());
                UpdateContext({ctxModalCorrigirMand: false, ctxMotivoCorrMand: ""});
                Reset(inp_MotivoCorrMand_1);
                Select(btn_CarregarPostoMand_2);
                Select(btn_KanbanMand_2);
                Set(varProcessando, false);
                Notify(
                    "OP " & Text(_r.ID) & " descartada (" & _motivo & "). Carretel " &
                    Coalesce(_carretel, "—") & " liberado e " &
                    Coalesce(LookUp(colMaquinasMandril, Posto = _posto).Rotulo, "solda") &
                    " livre." &
                    If(
                        _refugo > 0,
                        " " & Text(_refugo, "[$-pt-BR]#.##0") & " m registrados como refugo.",
                        ""
                    ),
                    NotificationType.Success,
                    10000
                )
            )
        )
    )
)
```

### 15. `scr_mandril_1` · `cmb_LimparCarretelMand_2` · `Items`  
Liberar carretel: carretel de ferro (op MANDRIL) só aparece quando o espelho F-<nº> está vazio. Cole também `Items.Value` = `Title` (não mudou).
```
=Filter(
    colCarreteisMand As _l,
    !IsBlank(_l.op) &&
    // MEL-283: carretel de ferro (op MANDRIL) só aparece quando o espelho F-<nº> já está vazio
    (
        _l.op <> "MANDRIL" ||
        IsBlank(
            LookUp(
                colCarreteisMpMand As _m,
                _m.carretel_processo = _l.Title && _m.Status <> "Vazio"
            ).ID
        )
    )
)
```

### 16. `scr_mandril_1` · `btn_LimparCarretelMand_2` · `OnSelect`  
Confere de novo no servidor antes de liberar: não solta carretel de ferro com mandril em cima.
```
=Set(varProcessando, true);
Refresh(lista_carreteis);
Refresh(CarreteisMandril);
With(
    { _l: LookUp(lista_carreteis, Title = cmb_LimparCarretelMand_2.Selected.Title) },
    With(
        { _esp: LookUp(CarreteisMandril, carretel_processo = _l.Title) },
        If(
            IsBlank(_l.ID),
            Notify("Carretel não encontrado. Atualize a tela.", NotificationType.Error, 8000),
            // MEL-283: não solta carretel de ferro que ainda tem mandril em cima
            _l.op = "MANDRIL" && !IsBlank(_esp.ID) && _esp.Status <> "Vazio",
            Notify(
                "O carretel " & _l.Title & " ainda tem mandril (" & _esp.Title & ", " & _esp.Status &
                "). Ele volta sozinho quando a solda consumir tudo ou quando a Extrusora esvaziar o " & _esp.Title & ".",
                NotificationType.Warning,
                10000
            ),
            Patch(
                lista_carreteis,
                _l,
                {
                    op: Blank(),
                    etapa_processo: Blank()
                }
            );
            If(
                !IsEmpty(Errors(lista_carreteis)),
                Notify("Falha ao liberar o carretel: " & First(Errors(lista_carreteis)).Message, NotificationType.Error, 10000),
                Refresh(lista_carreteis);
                ClearCollect(colCarreteisMand, lista_carreteis);
                Reset(cmb_LimparCarretelMand_2);
                Notify("Carretel liberado.", NotificationType.Success, 4000)
            )
        )
    )
);
ClearCollect(colCarreteisMpMand, CarreteisMandril);
Set(varProcessando, false)
```

### 17. `scr_mandril_1` · `lbl_VersaoTelaMand_2` · `Text`
```
="Versão 0.6.0"
```

## 6. Seleção de Gestão (`scr_SelecaoGestao_1`, v0.4.0 → v0.5.0)

### 18. `scr_SelecaoGestao_1` · controles novos: `btn_CardKanbanGest`, `btn_FaixaKanbanGest`, `ico_KanbanGest`, `lbl_TituloKanbanGest`, `lbl_DescKanbanGest`, `lbl_AcaoKanbanGest`, `btn_NavKanbanGest`  
Faixa de 44 px no rodapé (Y 720), abaixo dos 4 cards. Nenhum controle existente muda de lugar. Cole na ordem (o `btn_NavKanbanGest` por último, por cima).
```yaml
- btn_CardKanbanGest:
    Control: Classic/Button@2.2.0
    Properties:
      BorderColor: =fx_CorBorda
      BorderThickness: =1
      DisplayMode: =DisplayMode.View
      Fill: =fx_CorSuperficie
      Font: =fx_FonteFamilia
      Height: =44
      HoverFill: =fx_CorSuperficie
      PressedFill: =fx_CorSuperficie
      RadiusBottomLeft: =fx_RaioS
      RadiusBottomRight: =fx_RaioS
      RadiusTopLeft: =fx_RaioS
      RadiusTopRight: =fx_RaioS
      Text: =""
      Width: =1160
      X: =103
      Y: =720
- btn_FaixaKanbanGest:
    Control: Classic/Button@2.2.0
    Properties:
      BorderColor: =Color.Transparent
      BorderThickness: =0
      DisplayMode: =DisplayMode.View
      Fill: =fx_CorEtapaExtMandril
      Font: =fx_FonteFamilia
      Height: =44
      HoverFill: =fx_CorEtapaExtMandril
      PressedFill: =fx_CorEtapaExtMandril
      RadiusBottomLeft: =fx_RaioS
      RadiusBottomRight: =0
      RadiusTopLeft: =fx_RaioS
      RadiusTopRight: =0
      Text: =""
      Width: =6
      X: =103
      Y: =720
- ico_KanbanGest:
    Control: Classic/Icon@2.5.0
    Properties:
      Color: =fx_CorEtapaExtMandril
      Height: =24
      Icon: =Icon.DetailList
      Width: =24
      X: =127
      Y: =730
- lbl_TituloKanbanGest:
    Control: Label@2.5.1
    Properties:
      Color: =fx_CorTexto
      Font: =fx_FonteFamilia
      FontWeight: =FontWeight.Bold
      Height: =44
      PaddingLeft: =0
      Size: =fx_FonteDestaque
      Text: ="Kanban de Mandril"
      Width: =200
      X: =163
      Y: =720
- lbl_DescKanbanGest:
    Control: Label@2.5.1
    Properties:
      Color: =fx_CorTextoSuave
      Font: =fx_FonteFamilia
      Height: =44
      PaddingLeft: =0
      Size: =fx_FonteApoio
      Text: |-
        ="Carretéis de mandril entre a extrusora e a solda: vaga cheia, parcial e o que falta produzir."
      Width: =680
      X: =371
      Y: =720
- lbl_AcaoKanbanGest:
    Control: Label@2.5.1
    Properties:
      Align: =Align.Right
      Color: =fx_CorEtapaExtMandril
      Font: =fx_FonteFamilia
      FontWeight: =FontWeight.Bold
      Height: =44
      PaddingLeft: =0
      Size: =fx_FonteApoio
      Text: ="Abrir kanban  →"
      Width: =180
      X: =1063
      Y: =720
- btn_NavKanbanGest:
    Control: Classic/Button@2.2.0
    Properties:
      BorderColor: =Color.Transparent
      Fill: =Color.Transparent
      Font: =fx_FonteFamilia
      Height: =44
      HoverBorderColor: =fx_CorEtapaExtMandril
      HoverFill: =Color.Transparent
      OnSelect: =Navigate(scr_KanbanMandril_1, ScreenTransition.Fade)
      PressedBorderColor: =fx_CorEtapaExtMandril
      PressedFill: =Color.Transparent
      RadiusBottomLeft: =fx_RaioS
      RadiusBottomRight: =fx_RaioS
      RadiusTopLeft: =fx_RaioS
      RadiusTopRight: =fx_RaioS
      Text: =""
      Width: =1160
      X: =103
      Y: =720
```

### 19. `scr_SelecaoGestao_1` · `lbl_VersaoGest` · `Text`
```
="Versão 0.5.0"
```

## 7. Teste de aceite

Faça no app publicado em teste, com um carretel de ferro que você sabe que está vazio no chão.

1. **Kanban abre** pela Extrusora (menu lateral > Kanban de mandril) e pela Gestão (faixa no rodapé). Voltar retorna para a tela de origem.
2. **Distribuição** bate com a prévia: FM00500 com CM-006 (01/12) na coluna 6 em cima, CM-007 embaixo e CM-008 na coluna 7; FM00980 com CM-017 (27/10) na coluna 1 e CM-019 em "cheio fora do kanban (vagas do FM cheias)"; CM-005 (FM00375) e CM-016 (FM00195) em "cheio fora do kanban (FM sem posição no kanban)". Nenhuma vaga CHEIO hoje (nenhum carretel alcança a capacidade).
3. **Timer**: deixe a tela aberta 1 min; o "atualizado dd/mm hh:mm" muda e nada é gravado.
4. **Ferro, início**: na Extrusora escolha FM00980 > Iniciar > Continuar. A lista mostra `F-<nº>` só dos carretéis livres da lista de carretéis (sem OP, sem sobra). Confirme num deles. Confira no SharePoint: `lista_carreteis` desse nº com op `MANDRIL` e etapa `Extrusora Mandril`; `CarreteisMandril` com `F-<nº>`, carretel_processo = nº, Status Enchendo. Na Solda (carretel de saída), no Tubo e na Trançagem o nº não aparece mais como livre.
5. **Ferro, cancelar**: Cancelar extrusão com motivo. O espelho vira Vazio e o carretel volta livre (op e etapa em branco).
6. **Ferro, ciclo completo**: inicie de novo no mesmo nº (o espelho é reaproveitado, sem criar outro), Envie p/ Estoque. No kanban o F-<nº> aparece na vaga do FM00980 ou em "fora do kanban". Na Solda, escolha FM00980 > mandril NOVO: só aparecem carretéis FM00980. Envie para o Tubo consumindo tudo: o F-<nº> vira Vazio e o carretel de ferro volta livre.
7. **CM continua igual**: FM00500 > Iniciar: a lista mostra só CM vazios (nenhum F-). Na Solda, FM00480 não mostra mais os CM de FM00500.
8. **Esvaziar**: na Extrusora > Carretéis, esvazie um F-<nº> Cheio: o carretel de ferro volta livre.

Se o carretel de ferro ficar travado por falha de rede (o app avisa), libere na Solda > carretel de saída > Liberar carretel. Ele só aparece ali quando o espelho F-<nº> já está vazio; com mandril em cima, o app recusa.

9. **Liberar com mandril**: com um F-<nº> Cheio, abra na Solda o carretel de saída > Liberar: o nº não aparece na lista.

## Pendências

- CM-005 (FM00375) e CM-016 (FM00195) não têm vaga no desenho: ficam em "cheio fora do kanban". Se tiverem posição, é uma linha no `fx_KanbanMandril`.
- CM-005 está como **FM00375**, que não existe na lista de PNs do app (`fx_PNMandril`). Pela bitola (6) a Solda oferecia ele junto com o FM00370; pelo PN, deixa de oferecer. Se for erro de digitação de FM00370, corrija o `cod_mandril` dele na `CarreteisMandril` (2.117 m cheio desde 12/08). Os outros 13 carretéis Cheio têm PN conferido (REST, 04/12).
- O Copilot Uiu trata `op` da `lista_carreteis` como ID de OP: ensinar que `op = "MANDRIL"` é carretel de ferro reservado para o mandril.
- `_aguarda_publicar/scr_ExtrusoraMandril_1.txt` (OP por dropdown do plano, `_patch_OP_Dropdown_Plano.md`) foi feito para colar a tela inteira e parte de uma base antiga: se for colado inteiro, apaga este patch. Refazer por propriedade sobre o `.txt` vigente; pelo próprio patch ele mexe em `btn_CarregarExt`, `btn_EnviarExt`, `btn_SalvarExt` e troca `inp_OpExt` por `cmb_OpExt`, nenhum deles mudou aqui.
