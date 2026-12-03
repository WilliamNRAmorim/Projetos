# Build de 03/12/2026: publicado de 27/11 + Montagem e Catenária de 02/12

Arquivo: `GMS/GMS_2026-12-03_publicado27-11_mais_Montagem_Catenaria.msapp`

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
- **Não está dentro:** o Tempos por tipo (MEL-132, Formulas v3.0.21). Entra depois da carga do `GMS_Tempos_Sync`.

## Como foi feito
- `montar.py` monta o pacote a partir das duas fontes extraídas.
- `conferir.py` procura referência a controle ou `fx_` inexistente e confere o JSON contra o `.pa.yaml`.
- `empacotar.py` zipa com os mesmos nomes de entrada do original.
- `log.txt` lista cada propriedade alterada.

Os 4 avisos de `OnSelect` de galeria no Painel da Montagem aparecem igual no publicado e na build: é limite do verificador.

## No Studio (o William)
1. Importar o `.msapp` (Abrir > Procurar arquivos) sem salvar por cima do app antes de conferir.
2. Rodar o App Checker: o esperado é nenhum erro novo nas telas Montagem Hora-Hora, Painel da Montagem e Catenária.
3. Testar a Catenária como manda a seção "Ordem", passo 4, de `Telas/_patch_Catenaria_digitacao_2026-12-02.md`.
4. Testar o botão do Painel na AUW e o Voltar.
5. Salvar e publicar.
