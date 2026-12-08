# GMS — Índice do Projeto
### Qual arquivo é a versão vigente de cada coisa · atualizado em 04/12/2026

> **Regra de leitura para o Claude:**
> 1. Leia este índice para saber **onde** está cada coisa.
> 2. Antes de patchear uma tela, leia o `.txt` dela em `Telas/` (verdade absoluta em 01/10/2026). Só peça export novo se o William disser que mexeu à mão depois.
> 3. Normas: `GMS_Mestre.md` (+ NORMAs do Diário). Aprendizado: `GMS_Licoes.md`.
>
> **Regra de manutenção:** entregou versão nova de uma tela? Atualize a linha dela aqui e **apague a YAML anterior** do projeto. O COLAR da versão anterior só sai depois que as linhas de diário dele estiverem dentro do `GMS_Diario.md`.

> **Nota da pasta local (01/10/2026):** este índice foi copiado do Knowledge do Project. Os caminhos `claude/...` abaixo
> se referem ao Knowledge. Nesta pasta, a versão vigente de cada tela é `Telas/scr_*.txt` (verdade absoluta em
> 01/10/2026, mantida em sincronia a cada mudança; ver CLAUDE.md). A coluna "YAML no projeto" da tabela abaixo
> é histórico: vale o arquivo de `Telas/`. Os COLAR, PATCH, conceitos e auditorias continuam só no Knowledge.

---

## Norma, estado e ferramentas

| O quê | Arquivo | Situação |
|---|---|---|
| Norma do app | `GMS_Mestre.md` | v2.0 (17/08). NORMAs posteriores ainda não consolidadas |
| Norma do BI | `claude/GMS_Mestre_BI.md` + `claude/GMS_Tema_BI.json` | 31/08 |
| Diário | `GMS_Diario.md` | **Reconstruído em 01/10/2026** (616 linhas, `--check` 0 erro). Exato até 03/09 (MEL-140); 04–30/09 aproximado, MEL-141..195 com tag `#recon`. Próximo ID: MEL-196 |
| Lotes de diário não colados | `claude/GMS_Diario_linhas_*` (8 arquivos, 19/08 → 02/09) | Absorvidos no diário reconstruído. Podem sair do Knowledge depois que o Diário subir para o Project |
| Derivação de estado | `gms.py` | `--estado`, `--backlog`, `--novo`, `--check`, `--consolidar` |
| QA de YAML | `gms_qa_yaml.py` (03/09) + `claude/PATCH_gms_qa_yaml_BarcodeReaderSize.md` (14/09) | Não testa propriedade × controle (Lições 1.11) |
| Lições | `claude/GMS_Licoes.md` | vivo |
| Conferência GMS × SAP × Packing (MEL-196) | `Conferencia_SAP/` — `GMS_ConferenciaDiaria.ts` v1.0.0, `GMS_LerPacking.ts` v1.0.0, `LEIA-ME_Montagem.md` (lista + fluxo), exemplo de e-mail | 02/10. Fluxo `GMS_Conferencia_Diaria` a montar. App.Formulas v3.0.4 (§16) em `Telas/Formulas.txt` |

## App.Formulas

> **Vigente (04/12/2026): `Telas/Formulas.txt` v3.0.23** (aguarda publish) — a v3.0.22 do pacote de 03/12 mais a §20 Kanban de Mandril (fx_KanbanMandril, fx_KanbanMandCheioPct, fx_CorVaga*, fx_CorVagaMandril, fx_MandrilDeFerro; MEL-283, `Telas/_patch_KanbanMandril_2026-12-04.md`). Só aditiva.
>
> **Antes (02/12/2026): `Telas/Formulas.txt` v3.0.21** (aguarda publish) — §15 ganha fx_TipoTempo e fx_TempoMinPc (tempo padrão por PN e célula: montagem, corte ou bundle, lista Tempos_Montagem com coluna Tipo; `_patch_Tempos_por_Tipo.md`). Só aditiva.
>
> **Antes (02/12/2026): v3.0.20** — §14 ganha fx_ConstanteArame, fx_FolgaArame e fx_LimiteFioMin (autonomia de fio do Painel da Célula, MEL-280, F1). Só aditiva.
>
> **Antes (13/11/2026): `Telas/Formulas.txt` v3.0.18** — §6 ganha fx_PrecisaCimento e fx_EstadoTranc; §12 ganha "CIMENTO" em fx_CorEstadoPosto (MEL-272). Só aditiva.

> **Antes (26/10/2026): `Telas/Formulas.txt` v3.0.14** — §11 ganha fx_TravaHHMin, fx_DataRefHH, fx_JanelaTravada, fx_AcertoHH e fx_ParadaPropHH (Hora-Hora Trançagem v0.7.0, MEL-248). Só aditiva. Antes dela (22/10): v3.0.13 — §18 nova (painéis de TV: fontes 20/24/28/40/48, cores de texto de parede, histórico, Montagem). Só aditiva. QA: `gms_qa_yaml.py` ganhou os testes 18 a 20 e sai com código 1 quando há FALHOU.

| Camada | Arquivo |
|---|---|
| Base completa | `claude/App_Formulas_v2.8.powerfx` (21/09, montada a partir do arquivo real, que estava em v2.7.3) |
| Acréscimo §14 Painel | `claude/App_Formulas_patch_v2.9_Painel.powerfx` (22/09) |
| Acréscimos posteriores | Dentro dos COLAR do Painel v0.8.x/v0.9.0 (ex.: `fx_DetFechaSeg = 90`) |
| Notas de patch com lição | `claude/PATCH_AppFormulas_v2.6.1_TM04.md`, `claude/PATCH_AppFormulas_v2.7.3_LocaleVelocidade.md` |
| OnStart | `claude/OnStart_colVelocidadeProducao_2026-09-03.powerfx`, `claude/App_OnStart_patch_FichaTecnica.powerfx` |

⚠ A v2.8 + patches é reconstrução. **O arquivo que vale é o do Studio**: peça o export antes de gerar uma versão nova e consolide num `App_Formulas_v3.0.powerfx` único.

> **Atualização (30/09/2026):** o consolidado `App_Formulas_v3.0.2.powerfx` (30/09) já existe e está nesta pasta. Ele
> substitui a tabela acima (v2.8 + patches). Mesmo assim, o export do Studio continua sendo a fonte real.

## ⚠ 03/12/2026: `Telas/` = espelho exato do pacote a publicar

Em 03/12/2026 todos os `.txt` de `Telas/` foram regravados a partir de `GMS/GMS_2026-12-03_publicado27-11_mais_Montagem_Catenaria.msapp`. Esse pacote é o publicado de 27/11 sem o kill switch (OnStart sem gate, `Flow_Composto` fora), mais o botão AUW na Montagem, o Voltar pela origem no Painel da Montagem e a Catenária com a MEL-282.

Com isso:
- `Formulas.txt` voltou para a **v3.0.19**, a publicada.
- Ainda em 03/12, o Tempos por tipo (MEL-132) entrou no pacote `GMS_2026-12-03_publicado27-11_mais_Montagem_Catenaria_Tempos.msapp`, que substitui o anterior. Com isso `Formulas.txt` ficou **v3.0.22** (a v3.0.19 mais `fx_TipoTempo` e `fx_TempoMinPc`), e `scr_Montagem_HoraHora.txt` e `scr_selecaosetor_Montagem.txt` passaram a ler o tempo pelo tipo da célula. A fonte `Tempos_Montagem` o William adiciona no Studio.
- `OnError.txt` ficou vazio, como no publicado.
- As sobras do kill switch (`tmr_Composto_*` e o gate no `OnVisible`) saíram das 24 telas.

As versões entregues e não publicadas (Formulas v3.0.20 com a MEL-280, Montagem v0.5.2 com `fx_Num` e o aviso "sem conexão", Finalização v0.4.4, Cobertura v0.3.3, Vulcanização v0.3.5 etc.) estão em `Telas/_aguarda_publicar/`, com um LEIA-ME. Elas entram como patch sobre o `.txt` vigente, nunca coladas inteiras.

Em caso de conflito, **esta nota vale mais que a tabela abaixo**: ela é de antes da sincronização e mostra versões que não estão publicadas. A versão vigente de cada tela é o rótulo `lbl_Versao*` dentro do `.txt`.

Regra daqui em diante: todo `.msapp` montado regrava, no mesmo commit, o `.txt` de cada tela que mudou.

## Telas: versão vigente no projeto

| Tela / módulo | Nome da tela | YAML no projeto | Patches por cima | Fora do projeto (subir) |
|---|---|---|---|---|
| Menu (Seleção de setor) | `scr_selecaosetor_1` | v0.7.1 | — | — |
| Seleção de Gestão | `scr_SelecaoGestao_1` | **v0.5.0** (04/12, `Telas/`, aguarda publish) — faixa Kanban de Mandril no rodapé (MEL-283, `_patch_KanbanMandril_2026-12-04.md`); antes v0.4.0 (27/10) — cards Painel da Célula, Consulta de OP, Conferência SAP (narrowed) e Painel da Montagem; patch `_patch_SelecaoGestao_v0.3.0_PainelMontagem.md` | — | — |
| Conferência GMS × SAP × Packing | `scr_ConferenciaSAP` | **v0.1.1** (05/10, `Telas/`) | — | — |
| Painel da Célula (TV) | `scr_PainelCelula_1` | **v0.16.0** (08/12, `Telas/`, aguarda publish: domingo conta no sábado, colar `_patch_PainelCelula_v0.16.0_domingo.md`; base v0.15.1 publicada no pacote de 03/12) — filtro de dia e turno (v0.13.0) e produção por turno na ficha com modo processo (v0.14.0: `_patch_PainelCelula_v0.13.0_filtro.md`, `_patch_PainelCelula_v0.14.0_ficha.md`); base v0.12.0 — v0.11.1 (Concurrent sem Set da mesma variável, posto 2 sem Skip) + metragem por turno em Tubo, Cobertura, Bandagem, Vulcanização e Debandagem (`_patch_PainelCelula_v0.12.0_producao.md`); base v0.11.0 (22/10) — janela pela grade oficial, PARADA/PAUSA, andon em páginas, falha e idade do dado; **colar por blocos** na ordem de `Telas/_patch_PainelCelula_v0.11.0.md` (layout ajustado à mão: nunca reimport) | `_patch_PainelCelula_v0.11.0.md` | Colar Formulas v3.0.13 antes; v1.0 (`scr_PainelCelula_2`) só desenhada: `Mockups/painel_celula_v1_layout.html` + `Auditoria/27_PainelCelula_v1_desenho.md` |
| Extrusora de Mandril | `scr_ExtrusoraMandril_1` | **v0.2.2** (04/12, `Telas/`, aguarda publish) — carretel de ferro da lista_carreteis, bitolas por PN, botão Kanban (MEL-283) | `Telas/_patch_KanbanMandril_2026-12-04.md` | — |
| Kanban de Mandril | `scr_KanbanMandril_1` | **v0.1.0** (04/12, `Telas/`, tela nova, aguarda publish) — 15 vagas do `fx_KanbanMandril`, só leitura (MEL-283) | `Telas/_patch_KanbanMandril_2026-12-04.md` | prévia `Mockups/kanban_mandril_layout.html` |
| Solda de Mandril | `scr_mandril_1` | **v0.6.0** (04/12, `Telas/`, aguarda publish) — mandril novo pelo PN, devolve carretel de ferro, descarte com a MEL-260 junto (MEL-283) | `Telas/_patch_KanbanMandril_2026-12-04.md` (substitui o `_patch_Mandril_Cancelada_2026-11-05.md`); `_patch_Solda_Cabine_2026-11-05.md` segue como estava (a seção 3 dele, `btn_EnviarMand_2`, já é igual ao publicado) | — |
| Tubo | `scr_tubo_1` | v0.4.0 | COLAR v0.4.1 + PATCH v0.4.1a | — |
| Trançagem | `scr_Trancagem_4` | **v0.4.0** (13/11, `Telas/`) — fase de cimento na TH05 (Terminar trança → aplicar cimento; TM04 envia para cimento na TH05; fila SÓ CIMENTO; MEL-272); **aguarda publish**, colar por blocos de `Telas/_patch_Cimento_Trancagem_2026-11-13.md` depois de criar as 3 colunas e colar Formulas v3.0.18 | `_patch_Cimento_Trancagem_2026-11-13.md` | — |
| Hora-Hora Trançagem | `scr_HoraHora_Trancagem_2` | **v0.7.3** (13/11: máquina ativa segue Cimento_Maquina, MEL-272; seção 4b do `_patch_Cimento_Trancagem_2026-11-13.md`) · base **v0.7.0** (26/10, `Telas/`) — trava de 2 h após o fim da janela, Real só com mangueira, Motivo Não Declarado também no Salvar (MEL-248); **aguarda publish**, colar por blocos (layout ajustado à mão: nunca reimport); colar Formulas v3.0.14 antes | — | — |
| AM-DM-02 Controle de Trançagem | `scr_AMDM02_Trancagem_1` | **v0.5.1** (21/10, `Telas/`) — foto do pickômetro em tela cheia com zoom, pan e caneta só na tela; folha por trança (seletor 1ª/2ª no cabeçalho, chave Data|Máquina|Trança), coleta na hora real com prazo +2 h, dia produtivo 05:20–05:20, carta X̄-R pela hora; listas em `Engenharia/Trancagem/AMDM02_schema.md` (MEL-114) | — | Criar a coluna Tranca (número, indexada) na AMDM02_Folha; HoraColeta já feita; colar Formulas v3.0.12 (§17 nova) e a tela no Studio |
| Hora-Hora Cobertura | `scr_HoraHora_Cobertura_1` (manual) e `scr_HoraHora_CoberturaGMS_1` (derivada) | v0.1.0 | — | — |
| Cobertura | `scr_Cobertura_2` | v0.3.0 | COLAR v0.4.0 Delineamento | — |
| Bandagem | `scr_Bandagem_2` | v0.3.0 | — | — |
| Vulcanização | `scr_Vulcanizacao_2` / `_1` | — | — | v0.2.0 (17/08). Trava de 5 carretéis (set/26) |
| Debandagem | `scr_Debandagem_2` | — | — | **v0.4.0** (28/08) |
| Extração/Teste | `scr_ExtracaoTeste_2` | v0.3.0 | — | **v0.4.0** COLAR (28/08) + cabines L1/L2 |
| Finalização | `scr_Finalizacao_1` | v0.4.4 (19/11, aguardando publish: pallets + Lances_Excluidos) | **v0.5.0** (08/12, `Telas/`) botão Imprimir Exportação · `_patch_Packlist_Exportacao_2026-12-08.md` (MEL-284) | Colar junto com TelaImpressao e Consulta OP; atualizar a fonte Packing_Pallets (coluna Exportacao) |
| Bobinadeira | `scr_Bobinadeira_2` | v0.3.0 | — | — |
| Refugo Bobinadeira | `scr_RefugoBobinadeira_1` | v0.3.0 | — | — |
| Consulta OP | `scr_ConsultaOP_2` | v0.3.0 | reimpressão lê Exportacao · `_patch_Packlist_Exportacao_2026-12-08.md` (MEL-284) | — |
| Volume Diário | `scr_VolumeDiario_2` | v1.0.0 | PATCH v1.0.1 SaidaDaCelula | — |
| Ficha Técnica | `scr_FichaTecnica_1` | v1.2.1 | COLAR Menu_FichaTecnica | — |
| Montagem Hora-Hora | `scr_Montagem_HoraHora` | **v0.5.2** (02/12, `Telas/`, aguarda publish) · 08/12 (`Telas/`, aguarda publish): várias células por computador, MEL-285 (`_patch_Montagem_MultiCelula.md`) — tempo por tipo da célula: abrir OT usa `fx_TempoMinPc`, o resto lê 60/MetaHora gravada na OT · base v0.5.1 | COLAR v0.5.0 ColunasCarimbadas + _colar_Montagem_DescontoParada.md (MEL-277) + `_patch_Tempos_por_Tipo.md` | Colar Formulas v3.0.21 e os blocos de `_patch_Tempos_por_Tipo.md` só depois da carga do fluxo GMS_Tempos_Sync v1.1.0 |
| Painel da Montagem (TV) | `scr_PainelMontagem_1` | **v0.2.0** (27/10, `Telas/`) — v0.1.0 (22/10) AO VIVO + histórico, galeria 4×3, + diagnóstico no rodapé (v0.1.1) + ficha de consulta ao tocar no card (`_patch_PainelMontagem_v0.2.0_ficha.md`); mockup `Mockups/painel_montagem_layout.html` | — | Colar Formulas v3.0.13, a tela e o botão "Painel de TV" no menu; confirmar nomes internos das listas da Montagem |
| Menu da Montagem | `scr_selecaosetor_Montagem` | + botão `btn_PainelTVSelM` (22/10, X=680) · 08/12 (`Telas/`, aguarda publish): galeria só com `colCelulasPermitidas` e Voltar escondido para restrito, MEL-285 · 02/12 (`Telas/`, aguarda publish): tempo por `fx_TempoMinPc(_f.PN, _c.Celula)` | `_patch_Tempos_por_Tipo.md` | Colar junto com Formulas v3.0.21 |
| Bloqueio (kill switch Composto) | — | **DESCARTADO em 27/11/2026** — só o gate do `App.OnStart` tinha sido publicado de fato (achado ao abrir o export de 27/11; `OnError`/Gate+Timer das 23 telas nunca foram colados). Removido do `OnStart.txt` e do export entregue ao sucessor. | — | William apagar `Flow_Composto` e a lista SharePoint `Composto` no ambiente (órfãos, inofensivos, fora do zip) |

Pergunta aberta desde 03/09: **quais telas `_1` legadas ainda estão publicadas?** A resposta fecha a coluna "Nome da tela".

## Kill switch "Composto" — DESCARTADO em 27/11/2026

Plano era `Plano_KillSwitch.md` (corte 06/01/2027 13:59 Brasília, aprovado pelo revisor). William vai deixar o GMS
(outra pessoa assume) e pediu para tirar o kill switch e tudo que bloqueia do export antes de entregar.

**Achado ao abrir o export de 27/11/2026** (`GMS_20261127165555.zip`, do app publicado de fato): só o gate do
`App.OnStart` (`IfError(With({resComposto: Flow_Composto.Run()}, ...))`) estava realmente publicado. O
`OnError.txt` silencioso, a tela `scr_Composto` e o Gate+Timer das 23 telas do plano original **nunca foram
colados no Studio** — ficaram só em `Telas/` como "aguarda publish" (ver histórico abaixo) e esta linha do
índice estava desatualizada.

**Removido:**
- `Telas/OnStart.txt` — voltou à versão sem `Flow_Composto`/`varCompostoPermitida`/`varCompostoMensagem`.
- No export entregue ao sucessor (`App.pa.yaml` + `Controls/1.json` dentro do `.msapp`): mesmo gate removido,
  mais comentários `//` tirados do código (pedido do William) em `Formulas`, `OnStart`, `OnSelect`/`HtmlText`
  de `Menu_1`, `scrHoraHora_Mandril` e `scrHoraHora_Tubo`.
- `Flow_Composto` e a lista SharePoint `Composto` **não foram tocados no pacote** (grafo de dependência do
  manifesto é arriscado editar à mão) — ficam órfãos, sem nada chamando-os, portanto inofensivos. Pendência:
  William apagar os dois no ambiente (Power Automate + SharePoint) antes de sair.
- Live/produção na Danfoss: **não foi tocado** — só o arquivo exportado que foi entregue. Se o app publicado
  no tenant ainda tiver o gate, ele continua bloqueando até alguém remover isso no Studio também.

## Conceito, gestão e apresentação

| Grupo | Arquivos |
|---|---|
| Conceitos | `GMS_Conceito_KanbanMandril`, `GMS_Conceito_KanbanTrancadeiras`, `GMS_Fluxo_AlertaKanbanTubo`, `PADRAO_relogio_de_tela`, `SHAREPOINT_FifoBobinadeira_v0.4.0` |
| Auditorias e validações | `GMS_Auditoria_BI_2026-08-31`, `GMS_Auditoria_BI_2026-09-01_ParadasMontagem`, `GMS_Conferencia_Velocidades_2026-09-03`, `GMS_Validacao_HoraHora_v0.5.4_2026-09-08` |
| Reunião | `GMS_Pauta_Reuniao`, `GMS_Reuniao_2026-08-31_Montagem_Produtividade`, `GMS_Briefing_Diario` (última execução: 01/09), `GMS_Estado_Celula.html` |
| Painel (resumo) | `GMS_Resumo_Painel_Celula_2026-09-22a24` |
| Mapas | `claude_GMS_Mapa_Navegacao_v3.html` / `.html.html` (03–04/09), `GMS_Mapa_Navegacao_v2.html` (17/08, histórico) |
| Apresentação | `PROMPT_Apresentacao_GMS_EUA.md`, `GMS_Kaizen_Award_EN_v4.pptx` |

## Limpeza de 25/09/2026 (o que saiu e por quê)

- **22 YAMLs de versões superadas**: Painel v0.1.0–v0.8.0, HoraHora Trançagem v0.5.0–0.5.2, Tubo v0.3.0–0.3.2, Mandril v0.5.0/0.5.3, Trançagem v0.4.0, Seleção v0.6.0/v0.7.0, Montagem v0.3.0/v0.4.0.
- **App.Formulas antigos**: v2.0, v2.4, v2.5, v2.6 e 11 patches anteriores à v2.8, que já contém tudo.
- **Resto do pacote `.msapp` de 03/07**: manifest, identity, logo e o json do app (×2).
- **Nenhum COLAR, diário, conceito ou auditoria foi apagado.** As lições desses arquivos continuam no projeto e em `GMS_Licoes.md`.
- Espaço de arquivos do projeto: **1,957 MB → ~1,13 MB**.

## Roteiro de manutenção (28/10/2026)
`Analises/Higienizacao_HoraHora/COMO_ARRUMAR_HORAHORA.md` — passo a passo para corrigir/criar/apagar linhas da lista Hora-Hora e mexer no modelo (GMS) e no relatório. Ler antes de qualquer pedido sobre apontamento, tempo parado, motivo ou dia produtivo.
