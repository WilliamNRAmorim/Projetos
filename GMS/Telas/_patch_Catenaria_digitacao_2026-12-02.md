# Patch de 02/12/2026: Catenária com prevenção de digitação (scr_Catenaria_1)

Base: a tela que o William colou em 02/12 (versão publicada, com o cmb_MaquinaBob_2 novo). Nenhum controle muda de lugar ou de tamanho.

## O que muda para o operador
- Cada número mostra embaixo como o app entendeu ("= 0.30 pol", "= 88.90 mm", "= 1.00 kg"), ou o erro em vermelho ("número inválido", "fora da faixa", "Tabela 1: 88.90").
- Nº de fios de 3 a 16 ou 22 (o que existe na Tabela 1) e o diâmetro espec. (mm) tem que ser exatamente o da Tabela 1 para esse nº de fios (114,10 não passa: é 114,13).
- Diâmetro espec. (pol) de 0,15 a 0,50 ("300" vira 0.300). Diâmetro atual até 400 mm; acima do espec. aparece "> espec!" em laranja; se o toggle estiver em APROVADO, vira "acima: reprove" em vermelho e o Registrar trava (decisão do William 02/12).
- Tensão em kg: aceita "1", "1K", "1 kg", "1,0", até 10 kg. O rótulo deixa de dizer "pol".
- Máquina começa vazia (antes vinha BA13 preenchida e dependia da fila da Bobinadeira; o botão gravava com nome de controle que não existe na tela).
- E-Number vira Operador escolhido na lista Colaboradores (mesmo padrão do Refugo da Bobinadeira). A coluna ENumber passa a receber o nome.
- Registrar só habilita com tudo válido; o ícone de enviar passa a clicar.
- Lixeira pede 2 toques (o 1º pinta a lixeira, o 2º exclui) e avisa se der erro.
- Zebra da tabela por ID (antes pintava por aprovado/reprovado).

## Ordem
1. No cartão **ENumber_DataCard_cat**: apagar o controle `DataCardValue_enumber_cat` e colar dentro do cartão o controle da seção A (botão direito no cartão > Colar código, ou no modo YAML).
2. Colar cada propriedade da seção B por cima da atual, na barra de fórmulas.
3. Conferir que a fonte **Colaboradores** está no app (já está: Refugo e Finalização usam).
4. Publicar e testar no tablet: digitar "8" fios + "88,9", "88.90" e "8890" no espec. mm; "1K" na tensão; tentar registrar sem máquina/operador; tocar a lixeira uma vez e esperar.

## A. Controle novo dentro do ENumber_DataCard_cat

```yaml
- cmb_operador_cat:
    Control: Classic/ComboBox@2.4.0
    MetadataKey: FieldValue
    Properties:
      AccessibleLabel: ="Operador que mediu a catenária"
      BorderColor: =If(IsBlank(Self.Selected.Nome), fx_CorErro, Parent.BorderColor)
      ChevronBackground: =fx_CorInfo
      ChevronFill: =fx_CorSuperficie
      ChevronHoverBackground: =ColorFade(fx_CorInfo, -20%)
      ChevronHoverFill: =fx_CorSuperficie
      DisplayFields: =["field_1"]
      DisplayMode: =If(varProcessando, DisplayMode.Disabled, Parent.DisplayMode)
      Font: =Font.'Open Sans'
      HoverFill: =fx_CorInfoSuave
      InputTextPlaceholder: ="Selecione na lista"
      IsSearchable: =true
      Items: =Colaboradores
      PressedColor: =fx_CorSuperficie
      PressedFill: =fx_CorInfo
      SearchFields: =["field_1"]
      SelectMultiple: =false
      SelectionColor: =fx_CorSuperficie
      SelectionFill: =fx_CorInfo
      Width: =Parent.Width - 40
      X: =30
      Y: =DataCardKey_enumber_cat.Y + DataCardKey_enumber_cat.Height + 4
```

## B. Propriedades alteradas

### scr_Catenaria_1 · OnVisible

```
=Set(varProcessando, false);
UpdateContext({ctxLimpar_cat: false, ctxExcluirCat: 0, locCorte_cat: DateAdd(Now(), -24, TimeUnit.Hours)});
ResetForm(frm_catenaria);
Reset(cmb_MaquinaBob_2);
Reset(tgl_aprovado_cat)
```

### NFios_DataCard_cat · Default

```
=Blank()
```

### DataCardValue_nfios_cat · BorderColor

```
=If(StartsWith(ErrorMessage_nfios_cat.Text, "="), Parent.BorderColor, fx_CorErro)
```

### DataCardValue_nfios_cat · HintText

```
="Ex: 8"
```

### ErrorMessage_nfios_cat · Color

```
=If(StartsWith(Self.Text, "="), fx_CorTextoSuave, fx_CorErro)
```

### ErrorMessage_nfios_cat · Text

```
=With(
    {_t: Trim(DataCardValue_nfios_cat.Text)},
    With(
        {_n: If(fx_EhNum(_t), fx_Num(_t), Blank())},
        If(
            IsBlank(_t), "",
            IsBlank(_n) || _n <> RoundDown(_n, 0), "número inválido",
            _n < 3 || (_n > 16 && _n <> 22), "sem Tabela 1",
            "= " & Text(_n, "0") & " fios"
        )
    )
)
```

### ErrorMessage_nfios_cat · Wrap

```
=false
```

### cmb_mangueira_cat · BorderColor

```
=If(IsBlank(Self.Selected.NomeMangueira), fx_CorErro, RGBA(226, 232, 240, 1))
```

### DataCardValue_especpol_cat · BorderColor

```
=If(StartsWith(ErrorMessage_especpol_cat.Text, "="), Parent.BorderColor, fx_CorErro)
```

### ErrorMessage_especpol_cat · Color

```
=If(StartsWith(Self.Text, "="), fx_CorTextoSuave, fx_CorErro)
```

### ErrorMessage_especpol_cat · Text

```
=With(
    {_t: Trim(DataCardValue_especpol_cat.Text)},
    With(
        {_v: fx_DiametroPol(_t)},
        If(
            IsBlank(_t), "",
            IsBlank(_v) || _v <= 0, "número inválido",
            _v < 0.15 || _v > 0.5, "fora da faixa",
            "= " & Text(_v, "[$-en-US]0.00##") & " pol"
        )
    )
)
```

### ErrorMessage_especpol_cat · Wrap

```
=false
```

### DataCardValue_especmm_cat · BorderColor

```
=If(StartsWith(ErrorMessage_especmm_cat.Text, "="), Parent.BorderColor, fx_CorErro)
```

### ErrorMessage_especmm_cat · Color

```
=If(StartsWith(Self.Text, "="), fx_CorTextoSuave, fx_CorErro)
```

### ErrorMessage_especmm_cat · Text

```
=With(
    {_t: Trim(DataCardValue_especmm_cat.Text)},
    With(
        {
            _v: fx_NumMedida(_t),
            _n: If(fx_EhNum(DataCardValue_nfios_cat.Text), fx_Num(DataCardValue_nfios_cat.Text), Blank())
        },
        With(
            {_tab: If(((_n >= 3 && _n <= 16) || _n = 22) && _n = RoundDown(_n, 0), If(_n = 10, 114.13, 12.7 * (_n - 1)), Blank())},
            If(
                IsBlank(_t), "",
                IsBlank(_v) || _v <= 0, "número inválido",
                _v < 10 || _v > 300, "fora da faixa",
                !IsBlank(_tab) && Abs(_v - _tab) > 0.05, "Tabela 1: " & Text(_tab, "[$-en-US]0.00"),
                "= " & Text(_v, "[$-en-US]0.00##") & " mm"
            )
        )
    )
)
```

### ErrorMessage_especmm_cat · Wrap

```
=false
```

### DataCardValue_atual_cat · BorderColor

```
=If(StartsWith(ErrorMessage_atual_cat.Text, "="), Parent.BorderColor, fx_CorErro)
```

### ErrorMessage_atual_cat · Color

```
=If(
    !StartsWith(Self.Text, "="), fx_CorErro,
    "> espec" in Self.Text, fx_CorAlerta,
    fx_CorTextoSuave
)
```

### ErrorMessage_atual_cat · Text

```
=With(
    {_t: Trim(DataCardValue_atual_cat.Text)},
    With(
        {
            _v: fx_NumMedida(_t),
            _e: fx_NumMedida(DataCardValue_especmm_cat.Text)
        },
        If(
            IsBlank(_t), "",
            IsBlank(_v) || _v <= 0, "número inválido",
            _v > 400, "fora da faixa",
            _e > 0 && _v > _e && tgl_aprovado_cat.Checked, "acima: reprove",
            _e > 0 && _v > _e, "= " & Text(_v, "[$-en-US]0.00##") & " > espec!",
            "= " & Text(_v, "[$-en-US]0.00##") & " mm"
        )
    )
)
```

### ErrorMessage_atual_cat · Wrap

```
=false
```

### TensaoPol_DataCard_cat · DisplayName

```
="Tensão (kg)"
```

### DataCardValue_tensao_cat · BorderColor

```
=If(StartsWith(ErrorMessage_tensao_cat.Text, "="), Parent.BorderColor, fx_CorErro)
```

### ErrorMessage_tensao_cat · Color

```
=If(StartsWith(Self.Text, "="), fx_CorTextoSuave, fx_CorErro)
```

### ErrorMessage_tensao_cat · Text

```
=With(
    {_t: Trim(DataCardValue_tensao_cat.Text)},
    With(
        {_v: fx_NumMedida(Substitute(Substitute(Upper(_t), "KG", ""), "K", ""))},
        If(
            IsBlank(_t), "",
            IsBlank(_v) || _v <= 0, "número inválido",
            _v > 10, "fora da faixa",
            "= " & Text(_v, "[$-en-US]0.00##") & " kg"
        )
    )
)
```

### ErrorMessage_tensao_cat · Wrap

```
=false
```

### ENumber_DataCard_cat · DisplayName

```
="Operador"
```

### ENumber_DataCard_cat · Update

```
=cmb_operador_cat.Selected.Nome
```

### ErrorMessage_enumber_cat · Y

```
=cmb_operador_cat.Y + cmb_operador_cat.Height
```

### cmb_MaquinaBob_2 · AllowEmptySelection

```
=true
```

### cmb_MaquinaBob_2 · BorderColor

```
=If(IsBlank(Self.Selected.Value), fx_CorErro, fx_CorBorda)
```

### cmb_MaquinaBob_2 · Default

```
=""
```

### cmb_MaquinaBob_2 · DisplayMode

```
=If(varProcessando, DisplayMode.Disabled, DisplayMode.Edit)
```

### btn_registrar_cat · DisplayMode

```
=If(
    !varProcessando &&
    !IsBlank(cmb_MaquinaBob_2.Selected.Value) &&
    !IsBlank(cmb_mangueira_cat.Selected.NomeMangueira) &&
    !IsBlank(cmb_operador_cat.Selected.Nome) &&
    StartsWith(ErrorMessage_nfios_cat.Text, "=") &&
    StartsWith(ErrorMessage_especpol_cat.Text, "=") &&
    StartsWith(ErrorMessage_especmm_cat.Text, "=") &&
    StartsWith(ErrorMessage_atual_cat.Text, "=") &&
    StartsWith(ErrorMessage_tensao_cat.Text, "="),
    DisplayMode.Edit,
    DisplayMode.Disabled
)
```

### btn_registrar_cat · OnSelect

```
=Set(varProcessando, true);
With(
    {
        _agora: Now(),
        _nfios: fx_Num(DataCardValue_nfios_cat.Text),
        _pol: fx_DiametroPol(DataCardValue_especpol_cat.Text),
        _emm: fx_NumMedida(DataCardValue_especmm_cat.Text),
        _atual: fx_NumMedida(DataCardValue_atual_cat.Text),
        _tensao: fx_NumMedida(Substitute(Substitute(Upper(DataCardValue_tensao_cat.Text), "KG", ""), "K", ""))
    },
    If(
        IsBlank(cmb_MaquinaBob_2.Selected.Value) || IsBlank(cmb_mangueira_cat.Selected.NomeMangueira) || IsBlank(cmb_operador_cat.Selected.Nome),
        Notify("Escolha máquina, mangueira e operador.", NotificationType.Warning, 6000);
        Set(varProcessando, false),
        !StartsWith(ErrorMessage_nfios_cat.Text, "=") || !StartsWith(ErrorMessage_especpol_cat.Text, "=") || !StartsWith(ErrorMessage_especmm_cat.Text, "=") || !StartsWith(ErrorMessage_atual_cat.Text, "=") || !StartsWith(ErrorMessage_tensao_cat.Text, "="),
        Notify("Confira os campos em vermelho.", NotificationType.Warning, 6000);
        Set(varProcessando, false),
        Patch(
            Controle_Catenaria,
            Defaults(Controle_Catenaria),
            {
                Title: Text(_agora, "yyyymmddhhmmss"),
                DataHora: _agora,
                Maquina: cmb_MaquinaBob_2.Selected.Value,
                Mangueira: cmb_mangueira_cat.Selected.NomeMangueira,
                NFios: _nfios,
                DiamEspecPol: Text(_pol, "[$-en-US]0.00##"),
                DiamEspecMM: Text(_emm, "[$-en-US]0.00##"),
                DiamAtualMM: Text(_atual, "[$-en-US]0.00##"),
                TensaoPol: Text(_tensao, "[$-en-US]0.00##"),
                Aprovado: tgl_aprovado_cat.Checked,
                ENumber: cmb_operador_cat.Selected.Nome,
                Observacoes: Trim(DataCardValue_obs_cat.Text),
                Turno: fx_TurnoEm(_agora)
            }
        );
        If(
            !IsEmpty(Errors(Controle_Catenaria)),
            Notify("Erro ao registrar: " & First(Errors(Controle_Catenaria)).Message, NotificationType.Error, 10000);
            Set(varProcessando, false),
            UpdateContext({locCorte_cat: DateAdd(Now(), -24, TimeUnit.Hours), ctxExcluirCat: 0});
            IfError(Refresh(Controle_Catenaria), Blank());
            ResetForm(frm_catenaria);
            Reset(cmb_MaquinaBob_2);
            Reset(tgl_aprovado_cat);
            Set(varProcessando, false);
            Notify("Registro salvo!", NotificationType.Success, 3000)
        )
    )
)
```

### ico_registrar_cat · OnSelect

```
=If(btn_registrar_cat.DisplayMode = DisplayMode.Edit, Select(btn_registrar_cat))
```

### lbl_th_tensao_cat · Text

```
="TEN.(kg)"
```

### lbl_th_enumber_cat · Text

```
="OPERADOR"
```

### gal_registros_cat · TemplateFill

```
=If(Mod(ThisItem.ID, 2) = 0, RGBA(248, 250, 252, 1), RGBA(255, 255, 255, 1))
```

### lbl_row_enumber_cat · Size

```
=11
```

### lbl_row_enumber_cat · Text

```
=With(
    {_p: Split(Trim(ThisItem.ENumber), " ")},
    First(_p).Value & If(CountRows(_p) > 1, " " & Left(Last(_p).Value, 1) & ".", "")
)
```

### Image14 · Image

```
="data:image/svg+xml;utf8," & EncodeUrl(
    "<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' viewBox='0 0 24 24' fill='" & If(ctxExcluirCat = ThisItem.ID, "#FECACA", "none") & "' stroke='" & If(ctxExcluirCat = ThisItem.ID, "#7F1D1D", "#DC2626") & "' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>
      <path d='M3 6h18'/>
      <path d='M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6'/>
      <path d='M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2'/>
      <line x1='10' x2='10' y1='11' y2='17'/>
      <line x1='14' x2='14' y1='11' y2='17'/>
    </svg>"
)
```

### Image14 · OnSelect

```
=If(
    ctxExcluirCat = ThisItem.ID,
    Set(varProcessando, true);
    Remove(Controle_Catenaria, ThisItem);
    If(
        IsEmpty(Errors(Controle_Catenaria)),
        Notify("Registro removido.", NotificationType.Success, 2000),
        Notify("Erro ao remover: " & First(Errors(Controle_Catenaria)).Message, NotificationType.Error, 8000)
    );
    UpdateContext({ctxExcluirCat: 0});
    Set(varProcessando, false),
    UpdateContext({ctxExcluirCat: ThisItem.ID});
    Notify("Toque de novo na lixeira para excluir este registro.", NotificationType.Warning, 3000)
)
```

