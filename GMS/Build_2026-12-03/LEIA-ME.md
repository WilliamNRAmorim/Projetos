# Build de 03/12/2026: publicado de 27/11 + Montagem, Catenária de 02/12 e Tempos por tipo

Arquivo: `GMS/GMS_2026-12-03_publicado27-11_mais_Montagem_Catenaria_Tempos.msapp`. Ele substitui o `..._Catenaria.msapp` do mesmo dia, que continua no histórico do git (commit d395176c).

## Por que existe
A build salva no Studio em 02/12 às 13:53 (`Downloads/Guaratinguetá Manufacturing System.msapp`) tinha como base o app de mais ou menos 27/10. Em relação ao publicado de 27/11 (`GMS_20261127165555.zip`), ela perdia:

- Refugo Bobinadeira v0.4.3 (peso em kg, "0,800" virava 800 kg)
- Trançagem v0.4.0 (cimento da TH05)
- Formulas v3.0.19
- a lista de LRL e "-2" no OnStart
- a MEL-260 da Solda e do Histórico de Mandril
- o cancelamento do Tubo
- o Painel da Célula v0.14.3

## O que tem dentro
- **Base:** o publicado de 27/11, tela por tela.
- **App.OnStart:** sem o gate do kill switch (`Flow_Composto`), com o miolo igual a `Telas/OnStart.txt`. A fonte `Flow_Composto` saiu do pacote em 03/12, a pedido do William. Saíram a entrada em `DataSources.json` e a referência de conexão.
- **Montagem Hora-Hora:** a do publicado (que já tem a MEL-277 revisada), mais o botão `btn_PainelTVSelM_1`, visível só na AUW.
- **Painel da Montagem:** o do publicado, mais o `btn_VoltarMon.OnSelect`, que volta pela origem (`ctxVeioAUW`).
- **Catenária:** igual a `Telas/scr_Catenaria_1.txt`: o dropdown de máquina da build mais a MEL-282 inteira.
- **Tempos por tipo (MEL-132):** entrou depois da carga do `GMS_Tempos_Sync` v1.1.0, conferida em 03/12 com 8.618 itens. Formulas v3.0.22 = v3.0.19 + `fx_TipoTempo` e `fx_TempoMinPc`. São 7 propriedades na Montagem Hora-Hora e 1 no Menu da Montagem, as mesmas trocas do commit 1dce1bf2, aplicadas por `tempos.py` com contagem conferida. As 4 cópias antigas em `AutoRuleBindingString` também foram trocadas.
- **Não está dentro:** a fonte `Tempos_Montagem`, porque o pacote não carrega o esquema de lista do SharePoint. A fonte estática `Tempos` continua no pacote, só que nenhuma fórmula usa mais.

## Como foi feito
- `montar.py` monta o pacote a partir das duas fontes extraídas.
- `conferir.py` procura referência a controle ou `fx_` inexistente e confere o JSON contra o `.pa.yaml`.
- `empacotar.py` zipa com os mesmos nomes de entrada do original.
- `log.txt` lista cada propriedade alterada.

Os 4 avisos de `OnSelect` de galeria no Painel da Montagem aparecem igual no publicado e na build: é limite do verificador.

## No Studio (o William)
1. Importar o `.msapp` (Abrir > Procurar arquivos) sem salvar por cima do app antes de conferir.
2. Dados > Adicionar dados > SharePoint > site Operations Guaratingueta > lista `Tempos_Montagem`. Até esse passo, o App.Formulas acusa erro em `fx_TempoMinPc`, e é esperado.
3. Rodar o App Checker: o esperado é nenhum erro novo nas telas Montagem Hora-Hora, Menu da Montagem, Painel da Montagem e Catenária, nem triângulo de delegação em `fx_TempoMinPc`.
4. Testar os tempos pela seção "Teste" de `Telas/_patch_Tempos_por_Tipo.md`: 71401756 na FF1 dá 1,5172 min/peça, o mesmo PN na CORTE-FF dá 1,0005, e AXE13076-BRA2 na BUNDLE dá 18 min/bundle.
5. Testar a Catenária como manda a seção "Ordem", passo 4, de `Telas/_patch_Catenaria_digitacao_2026-12-02.md`.
6. Testar o botão do Painel na AUW e o Voltar.
7. Salvar e publicar.
8. Depois de publicado e testado, remover a fonte estática `Tempos` (Dados).
