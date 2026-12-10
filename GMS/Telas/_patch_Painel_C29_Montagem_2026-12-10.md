# Patch C29 Fase 1 - Painel Montagem le Resultados_Painel (turno fechado) - 2026-12-10

Ref: C29 Fase 1 (`Planejamento/C29_Fase1_PainelMontagem.md`). Tela: `scr_PainelMontagem_1`. **Nao cole antes de a lista e o fluxo existirem e de voce conferir os numeros (ver "Antes de colar").**

> **NAO COLAR ESTA VERSAO (revisao de 10/12).** Faltam as correcoes P1, P3, P4 e P5 de `Planejamento/Fluxo_ResultadosPainel_Sync.md`.

## O que muda (so 2 propriedades, nenhum layout)

| Controle | Propriedade | O que muda |
|---|---|---|
| `btn_CalcMon` | `OnSelect` | 9 metricas por celula (Fechadas, Pecas, SomaMeta, SomaReal, Acima, AcimaMin, SemMetaF, ParadaReal, Excedido) passam a ler `Resultados_Painel` quando o periodo e TURNO FECHADO; senao e igual a hoje |
| `btn_FichaAbrirMon` | `OnSelect` | so o bloco `colFichaTurMon` (producao por turno da ficha: NF, Pecas, Eff) |

Nao mudam: X/Y/Width/Height, Fill, cor, fonte, nenhum outro controle. KPIs, cards, rodape, andon "NO TURNO" e eficiencias derivam de `colEstMon`, entao acompanham sozinhos (SomaMeta/SomaReal -> eficiencia; `SomaReal = 0` continua "—"/"SEM META", nunca 0%).

## Regra (como o app decide)

- **Turno fechado** (`_fechado` no `btn_CalcMon`): modo 1/2/3 (nao VIVO, nao HORA, nao DIA) **e** nao e o turno corrente do dia produtivo atual (`_dia = fx_DataRefEm(ctxAgoraMon)` e `fx_TurnoNum(_per) = fx_TurnoEm(ctxAgoraMon)`). Na ficha, a mesma regra por turno `T` da linha.
- Nesses casos, `_r` = `LookUp(Resultados_Painel, Title = "MON|"&Upper(Trim(celula))&"|"&yyyy-mm-dd&"|"&turno)`. Fora do turno fechado, `_r` e vazio (nenhuma consulta de rede).
- Cada metrica vira `Coalesce(_r.Coluna, <expressao viva exata de hoje>)`: sem linha na lista = cai no calculo vivo. VIVO, HORA, DIA, turno corrente, estado, cronometro, Prog, RealMin, Andons de tempo e contadores de OT aberta ficam intactos.
- Carga: no modo turno fechado, ate 12 LookUps (1 por celula) a cada 30 s do relogio, so enquanto William/operador estiver olhando historico (volta ao VIVO sozinho em `fx_HistVoltaMin`). Anotar na medicao da Fase 1.

## Antes de colar (pendencias do William)

1. Criar a lista SharePoint `Resultados_Painel` (colunas da secao 2 do C29_Fase1) e o fluxo `GMS_Resultados_Painel_Sync` (Office Script `GMS_ResultadosPainel.ts`).
2. **Adicionar `Resultados_Painel` como fonte de dados no app (Studio > Dados > Adicionar dados > SharePoint).** Sem isso as duas formulas dao erro de nome.
3. Conferir os numeros da lista x painel vivo (mesmo turno fechado) antes de publicar.
4. So entao colar as 2 propriedades abaixo e publicar. Colar antes da lista existir so mantem o calculo vivo (fallback), mas exige a fonte de dados conectada.

## Cola 1 - `btn_CalcMon` > `OnSelect`

Antes (para localizar): `=If( // Nenhuma rede aqui: so le colProdMon e colParMon...` (mesma propriedade, mesmo inicio). Tres pontos mudaram nela: campo `_fechado` (bloco `_ini/_fim/_iniDia/_vh`), campo `_r` (primeiro campo do `With` por celula, antes de `_ab`) e as 9 linhas `_nF`...`_te` (agora `Coalesce(_r.X, ...)`).

Cole substituindo a propriedade inteira (inclua o `=` inicial):

```
=If(
    // Nenhuma rede aqui: so le colProdMon e colParMon. Roda depois de cada carga e a cada 30 s (relogio).
    // Sem Now() aqui: o instante e ctxAgoraMon, gravado UMA vez por ciclo.
    ctxCarregouMon && !IsBlank(ctxAgoraMon),
    With(
        {
            _vivo: ctxModoMon = "VIVO",
            _per:  If(ctxModoMon = "VIVO", Text(fx_TurnoEm(ctxAgoraMon), "[$-en-US]0"), ctxModoMon),
            _dia:  If(ctxModoMon = "VIVO", fx_DataRefEm(ctxAgoraMon), ctxDiaMon)
        },
        With(
            {
                _ini:    fx_PeriodoIniEm(_dia, _per, ctxHoraMon),
                _fim:    fx_PeriodoFimEm(_dia, _per, ctxHoraMon),
                _iniDia: fx_PeriodoIniEm(_dia, "DIA", 1),
                _vh:     ctxModoMon = "VIVO" || ctxModoMon = "HORA",
                // C29 Fase 1: TURNO FECHADO = modo 1/2/3 e nao e o turno corrente do dia produtivo atual. VIVO, HORA, DIA e turno corrente seguem 100% vivos.
                _fechado: !_vivo && _per <> "HORA" && _per <> "DIA" && !(_dia = fx_DataRefEm(ctxAgoraMon) && fx_TurnoNum(_per) = fx_TurnoEm(ctxAgoraMon))
            },
            With(
                {
                    // Instante de referencia: agora; na hora H (passada) e o fim da janela.
                    _ref: If(_per = "HORA" && _fim <= ctxAgoraMon, _fim, ctxAgoraMon)
                },
                With(
                    {
                        _tRef: Text(fx_TurnoEm(DateAdd(_ref, -1, TimeUnit.Minutes)), "[$-en-US]0")
                    },
                    With(
                        { _iniT: fx_PeriodoIniEm(_dia, _tRef, 1) },
                        ClearCollect(
                            colEstMon,
                            ForAll(
                                fx_CelulasMontagem As _c,
                                With(
                                    {
                                        // C29 Fase 1: linha do agregado (celula x dia x turno). Blank fora do turno fechado ou se a linha nao existir: cai no calculo vivo.
                                        _r: If(_fechado, LookUp(Resultados_Painel, Title = "MON|" & Upper(Trim(_c.Celula)) & "|" & Text(_dia, "[$-en-US]yyyy-mm-dd") & "|" & Text(fx_TurnoNum(_per), "[$-en-US]0"))),
                                        // OTs ABERTAS: ao vivo = Status EmAndamento; hora H = InicioEm <= H e FimEm vazio ou depois de H.
                                        _ab: Sort(
                                            Filter(
                                                colProdMon As _a,
                                                Upper(Trim(_a.Celula)) = Upper(_c.Celula) &&
                                                If(
                                                    _vivo,
                                                    _a.Status = "EmAndamento",
                                                    _per = "HORA" && _a.InicioEm <= _ref && (IsBlank(_a.FimEm) || _a.FimEm > _ref)
                                                )
                                            ),
                                            InicioEm,
                                            SortOrder.Ascending
                                        ),
                                        // OTs FECHADAS no periodo com a meta pela MetaHora da OT. Turno e dia: carimbo Data + Turno do INICIAR (decisao 3, como o menu). Hora: FimEm (inicio fechado, fim aberto).
                                        _fe: AddColumns(
                                            Filter(
                                                colProdMon As _b,
                                                Upper(Trim(_b.Celula)) = Upper(_c.Celula) && _b.Status = "Finalizado" &&
                                                If(
                                                    _per = "HORA",
                                                    !IsBlank(_b.FimEm) && _b.FimEm >= _ini && _b.FimEm < _fim,
                                                    _b.Data = _dia && (_per = "DIA" || fx_TurnoNum(_b.Turno) = fx_TurnoNum(_per))
                                                )
                                            ),
                                            MetaMin,
                                            fx_MetaMontagemMin(QtdOT, MetaHora)
                                        ),
                                        // Paradas do periodo: hora = RegistradoEm na janela; turno/dia = Data (+ Turno).
                                        _pa: Filter(
                                            colParMon As _p,
                                            Upper(Trim(_p.Celula)) = Upper(_c.Celula) &&
                                            If(
                                                _per = "HORA",
                                                !IsBlank(_p.RegistradoEm) && _p.RegistradoEm >= _ini && _p.RegistradoEm < _fim,
                                                _p.Data = _dia && (_per = "DIA" || fx_TurnoNum(_p.Turno) = fx_TurnoNum(_per))
                                            )
                                        ),
                                        _ult: First(
                                            Sort(
                                                Filter(
                                                    colProdMon As _u,
                                                    Upper(Trim(_u.Celula)) = Upper(_c.Celula) && _u.Status = "Finalizado" &&
                                                    !IsBlank(_u.FimEm) && _u.FimEm <= _ref
                                                ),
                                                FimEm,
                                                SortOrder.Descending
                                            )
                                        ).FimEm
                                    },
                                    With(
                                        { _f: First(_ab) },
                                        With(
                                            {
                                                _chave: _f.PN & " (OT " & Text(_f.OT, "[$-en-US]0") & ")",
                                                _meta:  fx_MetaMontagemMin(_f.QtdOT, _f.MetaHora),
                                                _ontem: !IsBlank(_f.ID) && _f.InicioEm < _iniDia
                                            },
                                            With(
                                                {
                                                    // Desconto = paradas vinculadas a OT que NAO sao TE (mesma conta do menu).
                                                    _desc: If(
                                                        IsBlank(_f.ID),
                                                        0,
                                                        Sum(
                                                            Filter(
                                                                colParMon As _d,
                                                                Upper(Trim(_d.Celula)) = Upper(_c.Celula) && _d.OPVinculada = _chave &&
                                                                _d.Motivo <> fx_MotivoTempoExcedido &&
                                                                (IsBlank(_d.RegistradoEm) || _d.RegistradoEm <= _ref)
                                                            ),
                                                            TempoParadoMin
                                                        )
                                                    )
                                                },
                                                With(
                                                    {
                                                        _real: fx_RealMontagemMin(_f.InicioEm, _desc, _ref),
                                                        // C29 Fase 1: turno fechado le Resultados_Painel (_r); sem linha (_r vazio) ou turno corrente = calculo vivo de sempre.
                                                        _nF:   Coalesce(_r.Fechadas, CountRows(_fe)),
                                                        _sM:   Coalesce(_r.SomaMeta, Sum(Filter(_fe, MetaMin > 0), MetaMin)),
                                                        _sR:   Coalesce(_r.SomaReal, Sum(Filter(_fe, MetaMin > 0), DuracaoRealMin)),
                                                        _ac:   Coalesce(_r.Acima, CountRows(Filter(_fe As _x, fx_ExcedeuMeta(_x.DuracaoRealMin, _x.MetaMin)))),
                                                        _acM:  Coalesce(_r.AcimaMin, Sum(Filter(_fe As _y, fx_ExcedeuMeta(_y.DuracaoRealMin, _y.MetaMin)), DuracaoRealMin - MetaMin)),
                                                        _smF:  Coalesce(_r.SemMetaF, CountRows(Filter(_fe, MetaMin <= 0))),
                                                        _pc:   Coalesce(_r.Pecas, Sum(_fe, QtdProduzida)),
                                                        // PARADA REAL e TEMPO EXCEDIDO: duas somas separadas, nunca somadas entre si.
                                                        _par:  Coalesce(_r.ParadaRealMin, Sum(Filter(_pa As _q, fx_ParadaRealMontagem(_q.Motivo)), TempoParadoMin)),
                                                        _te:   Coalesce(_r.ExcedidoMin, Sum(Filter(_pa, Motivo = fx_MotivoTempoExcedido), TempoParadoMin)),
                                                        _atv:  (!IsBlank(_ult) && _ult >= _iniT) ||
                                                               CountRows(
                                                                   Filter(
                                                                       colParMon As _z,
                                                                       Upper(Trim(_z.Celula)) = Upper(_c.Celula) && _z.Data = _dia &&
                                                                       fx_TurnoNum(_z.Turno) = fx_TurnoNum(_tRef)
                                                                   )
                                                               ) > 0
                                                    },
                                                    With(
                                                        {
                                                            _abN:  CountRows(_ab),
                                                            _exc:  !IsBlank(_f.ID) && fx_ExcedeuMeta(_real, _meta),
                                                            _eff:  If(_sR > 0, _sM / _sR * 100, Blank())
                                                        },
                                                        With(
                                                            {
                                                                _est: If(
                                                                    _vh,
                                                                    If(
                                                                        _abN > 0,
                                                                        If(_ontem, "OT DE ONTEM", _meta <= 0, "SEM META", _exc, "ACIMA DA META", "PRODUZINDO"),
                                                                        _atv, "SEM OT",
                                                                        "SEM REGISTRO"
                                                                    ),
                                                                    If(
                                                                        _nF = 0 && _par = 0 && _te = 0, "SEM REGISTRO",
                                                                        _nF = 0,                        "SEM OT",
                                                                        _ac > 0,                        "ACIMA DA META",
                                                                        _sR = 0,                        "SEM META",
                                                                        "PRODUZINDO"
                                                                    )
                                                                )
                                                            },
                                                            {
                                                                Ord:      _c.Ord,
                                                                Celula:   _c.Celula,
                                                                Estado:   _est,
                                                                Faixa:    If(
                                                                              _vh || _est = "SEM REGISTRO",
                                                                              _est,
                                                                              Text(_nF, "[$-en-US]0") & " OT" &
                                                                              If(
                                                                                  _ac > 0, " · " & Text(_ac, "[$-en-US]0") & " acima",
                                                                                  _sR > 0, " · " & Text(Round(_sM / _sR * 100, 0), "[$-en-US]0") & "%",
                                                                                  " · sem meta"
                                                                              )
                                                                          ),
                                                                Num:      If(
                                                                              _vh,
                                                                              If(
                                                                                  _abN > 0,
                                                                                  If(_ontem, fx_CronoLongo(_f.InicioEm, _ref), Text(_real, "[$-en-US]0")),
                                                                                  _atv,
                                                                                  If(IsBlank(_ult), "—", Text(DateDiff(_ult, _ref, TimeUnit.Minutes), "[$-en-US]0")),
                                                                                  "—"
                                                                              ),
                                                                              If(_est = "SEM REGISTRO", "—", Text(_pc, "[$-en-US]0"))
                                                                          ),
                                                                Uni:      If(
                                                                              _vh,
                                                                              If(
                                                                                  _abN > 0,
                                                                                  If(_ontem, "", _meta > 0, "/ " & Text(_meta, "[$-en-US]0") & " min", "min"),
                                                                                  _atv && !IsBlank(_ult), "min",
                                                                                  ""
                                                                              ),
                                                                              If(_est = "SEM REGISTRO", "", "pç")
                                                                          ),
                                                                Prog:     If(
                                                                              _vh,
                                                                              If(_abN > 0, If(_ontem, 1, _meta > 0, Min(1, _real / _meta), Blank()), Blank()),
                                                                              If(_sR > 0, Min(1, _sM / _sR), Blank())
                                                                          ),
                                                                OTTxt:    If(
                                                                              _vh,
                                                                              If(
                                                                                  _abN > 0,
                                                                                  "OT " & Text(_f.OT, "[$-en-US]0") & If(_abN > 1, "  +" & Text(_abN - 1, "[$-en-US]0"), ""),
                                                                                  _atv,
                                                                                  If(IsBlank(_ult), "sem OT aberta", "fechou " & Text(_ult, "hh:mm")),
                                                                                  "nada no turno"
                                                                              ),
                                                                              If(_est = "SEM REGISTRO", "nada no período", "parada " & Text(_par, "[$-en-US]0") & " min")
                                                                          ),
                                                                Abertas:  _abN,
                                                                Ontem:    _ontem,
                                                                Excede:   _exc,
                                                                MetaMin:  _meta,
                                                                RealMin:  _real,
                                                                Inicio:   _f.InicioEm,
                                                                OT:       _f.OT,
                                                                PN:       _f.PN,
                                                                Ativa:    _atv,
                                                                UltFim:   _ult,
                                                                Fechadas: _nF,
                                                                Pecas:    _pc,
                                                                SomaMeta: _sM,
                                                                SomaReal: _sR,
                                                                Acima:    _ac,
                                                                AcimaMin: _acM,
                                                                SemMetaF: _smF,
                                                                ParadaReal: _par,
                                                                Excedido: _te
                                                            }
                                                        )
                                                    )
                                                )
                                            )
                                        )
                                    )
                                )
                            )
                        );
                        // ---- ANDON: uma linha por problema; Sev 1 vermelho, 2 laranja, 3 azul.
                        ClearCollect(
                            colAndonMon,
                            ForAll(
                                Filter(colEstMon As _x, _vh && _x.Abertas > 0 && _x.Ontem) As _e,
                                {
                                    Ord: 100 + _e.Ord, Sev: 1, Celula: fx_RotuloCelulaTV(_e.Celula),
                                    Detalhe: "aberta desde " & Text(_e.Inicio, "dd/mm") & " · OT " & Text(_e.OT, "[$-en-US]0")
                                }
                            )
                        );
                        Collect(
                            colAndonMon,
                            ForAll(
                                Filter(colEstMon As _x, _vh && _x.Abertas > 0 && !_x.Ontem && _x.Excede) As _e,
                                {
                                    Ord: 200 + _e.Ord, Sev: 2, Celula: fx_RotuloCelulaTV(_e.Celula),
                                    Detalhe: "+" & Text(_e.RealMin - _e.MetaMin, "[$-en-US]0") & " min da meta"
                                }
                            )
                        );
                        Collect(
                            colAndonMon,
                            ForAll(
                                Filter(
                                    colEstMon As _x,
                                    _vh && _x.Abertas = 0 && _x.Ativa && !IsBlank(_x.UltFim) &&
                                    DateDiff(_x.UltFim, _ref, TimeUnit.Minutes) >= fx_MontSemOTAlertaMin
                                ) As _e,
                                {
                                    Ord: 300 + _e.Ord, Sev: 2, Celula: fx_RotuloCelulaTV(_e.Celula),
                                    Detalhe: "sem OT há " & Text(DateDiff(_e.UltFim, _ref, TimeUnit.Minutes), "[$-en-US]0") & " min"
                                }
                            )
                        );
                        Collect(
                            colAndonMon,
                            ForAll(
                                Filter(colEstMon As _x, _vh && _x.Abertas > 0 && !_x.Ontem && _x.MetaMin <= 0) As _e,
                                {
                                    Ord: 400 + _e.Ord, Sev: 3, Celula: fx_RotuloCelulaTV(_e.Celula),
                                    Detalhe: "PN sem meta · " & _e.PN
                                }
                            )
                        );
                        // ---- Historico por turno/dia ("NO TURNO"): parada real longa, OTs acima da meta, OTs sem meta.
                        Collect(
                            colAndonMon,
                            ForAll(
                                Filter(colEstMon As _x, !_vh && _x.ParadaReal >= fx_MontSemOTAlertaMin) As _e,
                                {
                                    Ord: 100 + _e.Ord, Sev: 1, Celula: fx_RotuloCelulaTV(_e.Celula) & " · parada",
                                    Detalhe: Text(_e.ParadaReal, "[$-en-US]0") & " min de parada real"
                                }
                            )
                        );
                        Collect(
                            colAndonMon,
                            ForAll(
                                Filter(colEstMon As _x, !_vh && _x.Acima > 0) As _e,
                                {
                                    Ord: 200 + _e.Ord, Sev: 2, Celula: fx_RotuloCelulaTV(_e.Celula),
                                    Detalhe: Text(_e.Acima, "[$-en-US]0") & " OT acima · +" & Text(_e.AcimaMin, "[$-en-US]0") & " min"
                                }
                            )
                        );
                        Collect(
                            colAndonMon,
                            ForAll(
                                Filter(colEstMon As _x, !_vh && _x.SemMetaF > 0) As _e,
                                {
                                    Ord: 400 + _e.Ord, Sev: 3, Celula: fx_RotuloCelulaTV(_e.Celula),
                                    Detalhe: Text(_e.SemMetaF, "[$-en-US]0") & " OT sem meta"
                                }
                            )
                        )
                    )
                )
            )
        )
    )
)
```

## Cola 2 - `btn_FichaAbrirMon` > `OnSelect`

Antes (para localizar): `=With( // v0.2.0: monta as listas da ficha...`. Mudou so o `ClearCollect(colFichaTurMon, ...)`: campo `_r` novo, `_sM`/`_sR` e `NF`/`Pecas` com `Coalesce(_r.X, ...)`.

Cole substituindo a propriedade inteira (inclua o `=` inicial):

```
=With(
    // v0.2.0: monta as listas da ficha da celula tocada (ctxFichaMon). Nenhuma rede: so le colProdMon e colParMon,
    // com os MESMOS filtros de periodo do btn_CalcMon (fx_PeriodoIniEm/FimEm, fx_TurnoNum, fx_DataRefEm).
    {
        _vivo: ctxModoMon = "VIVO",
        _cel:  Upper(Trim(ctxFichaMon))
    },
    With(
        {
            _per: If(_vivo, Text(fx_TurnoEm(ctxAgoraMon), "[$-en-US]0"), ctxModoMon),
            _dia: If(_vivo, fx_DataRefEm(ctxAgoraMon), ctxDiaMon)
        },
        With(
            {
                _ini: fx_PeriodoIniEm(_dia, _per, ctxHoraMon),
                _fim: fx_PeriodoFimEm(_dia, _per, ctxHoraMon)
            },
            // OTs FECHADAS do periodo (turno/dia: carimbo Data + Turno; hora: FimEm na janela) com meta pela MetaHora da OT.
            ClearCollect(
                colFichaFechMon,
                AddColumns(
                    AddColumns(
                        Filter(
                            colProdMon As _b,
                            Upper(Trim(_b.Celula)) = _cel && _b.Status = "Finalizado" &&
                            If(
                                _per = "HORA",
                                !IsBlank(_b.FimEm) && _b.FimEm >= _ini && _b.FimEm < _fim,
                                _b.Data = _dia && (_per = "DIA" || fx_TurnoNum(_b.Turno) = fx_TurnoNum(_per))
                            )
                        ),
                        MetaMin,
                        fx_MetaMontagemMin(QtdOT, MetaHora)
                    ),
                    Excede,
                    fx_ExcedeuMeta(DuracaoRealMin, MetaMin),
                    Pct,
                    If(MetaMin > 0 && DuracaoRealMin > 0, Round(MetaMin / DuracaoRealMin * 100, 0), Blank())
                )
            );
            // PARADAS do periodo (hora: RegistradoEm na janela; turno/dia: Data + Turno). Rot = motivo sem o codigo; Tag separa PARADA, TE e o resto.
            ClearCollect(
                colFichaParMon,
                AddColumns(
                    Filter(
                        colParMon As _p,
                        Upper(Trim(_p.Celula)) = _cel &&
                        If(
                            _per = "HORA",
                            !IsBlank(_p.RegistradoEm) && _p.RegistradoEm >= _ini && _p.RegistradoEm < _fim,
                            _p.Data = _dia && (_per = "DIA" || fx_TurnoNum(_p.Turno) = fx_TurnoNum(_per))
                        )
                    ),
                    Rot,
                    If(
                        IsBlank(Trim(Motivo)), "Sem motivo",
                        IsBlank(Find(" - ", Motivo)), Trim(Motivo),
                        Trim(Mid(Motivo, Find(" - ", Motivo) + 3, 200))
                    ),
                    Tag,
                    If(
                        IsBlank(Trim(Motivo)), "—",
                        fx_ParadaRealMontagem(Motivo), "PARADA",
                        Motivo = fx_MotivoTempoExcedido, "TE",
                        If(StartsWith(Upper(Trim(Motivo)), "RF"), "REFEIÇÃO", "OUTRO")
                    )
                )
            );
            // PRODUCAO POR TURNO da celula no dia produtivo (OTs Finalizadas carimbadas Data + Turno).
            ClearCollect(
                colFichaTurMon,
                ForAll(
                    Table({ T: 1 }, { T: 2 }, { T: 3 }) As _t,
                    With(
                        {
                            // C29 Fase 1: turno fechado (nao e o turno corrente do dia produtivo atual) le Resultados_Painel; sem linha = calculo vivo.
                            _r: If(
                                !(_dia = fx_DataRefEm(ctxAgoraMon) && _t.T = fx_TurnoEm(ctxAgoraMon)),
                                LookUp(Resultados_Painel, Title = "MON|" & _cel & "|" & Text(_dia, "[$-en-US]yyyy-mm-dd") & "|" & Text(_t.T, "[$-en-US]0"))
                            ),
                            _f: AddColumns(
                                Filter(
                                    colProdMon As _b2,
                                    Upper(Trim(_b2.Celula)) = _cel && _b2.Status = "Finalizado" &&
                                    _b2.Data = _dia && fx_TurnoNum(_b2.Turno) = _t.T
                                ),
                                MetaMin,
                                fx_MetaMontagemMin(QtdOT, MetaHora)
                            )
                        },
                        With(
                            {
                                _sM: Coalesce(_r.SomaMeta, Sum(Filter(_f, MetaMin > 0), MetaMin)),
                                _sR: Coalesce(_r.SomaReal, Sum(Filter(_f, MetaMin > 0), DuracaoRealMin))
                            },
                            {
                                T:     _t.T,
                                NF:    Coalesce(_r.Fechadas, CountRows(_f)),
                                Pecas: Coalesce(_r.Pecas, Sum(_f, QtdProduzida)),
                                Eff:   If(_sR > 0, _sM / _sR * 100, Blank())
                            }
                        )
                    )
                )
            );
            Reset(gal_FichaFechMon);
            Reset(gal_FichaParMon);
            UpdateContext({
                ctxFichaDiaMon:   _dia,
                ctxFichaSincMon:  ctxAgoraMon,
                ctxFichaRefMon:   If(_per = "HORA" && _fim <= ctxAgoraMon, _fim, Blank()),
                ctxFichaSubMon:   If(
                                      _vivo, "AO VIVO · " & _per & "º turno · dia " & Text(_dia, "dd/mm"),
                                      _per = "DIA", "DIA INTEIRO · " & Text(_dia, "dd/mm"),
                                      _per = "HORA", "HORA " & Left(Index(fx_GradeHoraHora, Max(1, Min(CountRows(fx_GradeHoraHora), ctxHoraMon))).Rotulo, 2) & "h · dia " & Text(_dia, "dd/mm"),
                                      _per & "º turno · dia " & Text(_dia, "dd/mm")
                                  ),
                ctxFichaToqueMon: Now(),
                ctxFichaAbertaMon: true
            })
        )
    )
)
```

## Pontos de atencao

- `Text(_dia, "[$-en-US]yyyy-mm-dd")` precisa casar com a chave gravada pelo fluxo (`yyyy-mm-dd`); `fx_TurnoNum(_per)` entrega 1/2/3 e a celula usa `Upper(Trim())`, como no fluxo.
- Linha da lista pode existir com numeros defasados de um ciclo (frescor = `CalculadoEm`); o turno fechado recalcula dentro de D-2..D por design.
- Rollup do DIA segue vivo (adiado pelo William); a ficha em modo DIA mostra os turnos fechados pela lista e o total de OTs pelo vivo.
