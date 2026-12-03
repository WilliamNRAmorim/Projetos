# GMS_Tempos_Sync: PN prod time.xlsx → lista Tempos_Montagem (28/10/2026)

Por quê: a fonte `Tempos` do app (Material, TempoMinPc; 3.995 linhas) estava **embutida no .msapp**, igual à aba **Tempos Montagem**
(tabela `Tempos_montagem`) do `PN prod time.xlsx`. Qualquer atualização do Luis exigia reimportar e republicar. Agora o fluxo copia o Excel para a lista.

## Feito em 28/10/2026
- Lista `Tempos_Montagem` criada no site (vazia, 0 itens): `Title` com nome de exibição **Material** (indexado) e `TempoMinPc` (número).
  Com esses nomes as fórmulas do app (`LookUp(Tempos, Material = ...).TempoMinPc`) não mudam.
- Script `GMS_LerTemposMontagem.ts` (nesta pasta). Falta gravar no OneDrive: pasta sincronizada `Documents\Office Scripts`
  como `GMS_LerTemposMontagem_v100` (a REST dá 403, igual ao GMS_LerPlanoOPs).

## Estado em 28/10/2026 (montado, DESLIGADO)
- Script gravado no OneDrive do William como `GMS_LerTemposMontagem_v100` (pasta Documents/Office Scripts); o Power Automate o reconhece e lê o parâmetro `existentesJson`.
- Fluxo `GMS_Tempos_Sync` (id 7450b3dc-b4be-4726-a6c8-38674acacaba) criado e salvo, **Status Off**. Gatilho SharePoint "arquivo criado ou modificado (somente propriedades)" na pasta `/Apps/Relatórios` da biblioteca Documents, com condição `FilenameWithExtension = 'PN prod time.xlsx'` e concorrência 1; Get items (Top 5000) → Select (id, m, t) → Run script (Excel Online, `PN prod time.xlsx`) → Apply to each `novos` (Create item) → Apply to each 1 `alterados` (Update item). As duas expressões leem `json(body('Run_script')?['result'])`.
- Falta: teste da primeira execução (carga inicial de ~3.995 itens), conferir o nome real da saída do Run script (`result`), aviso de falha por e-mail (passo 8) e o "potential problem" do Flow checker. Não ligado: só com o "sim" do William.

## Fluxo GMS_Tempos_Sync (roteiro original)
1. **Gatilho**: SharePoint, *Quando um arquivo é criado ou modificado (somente propriedades)* ou *(propriedades e conteúdo)* —
   biblioteca Documents, pasta `/Apps/Relatórios`. Condição: `Nome do arquivo com extensão` = `PN prod time.xlsx`.
   Para não rodar em cascata, em *Configurações* do gatilho: concorrência 1 e, se a edição disparar várias vezes, adicione *Delay* de 2 min.
2. **Get items** (Tempos_Montagem): *Top Count* 5000, paginação ligada com limite 5000. Selecionar colunas: `ID,Title,TempoMinPc`.
3. **Select** (de `value`): `id` = `item()?['ID']`, `m` = `item()?['Title']`, `t` = `item()?['TempoMinPc']`.
4. **Run script** (Excel Online (Business)): Local `OneDrive`/ `Documents`, arquivo `PN prod time.xlsx` (caminho da biblioteca, não cópia),
   script `GMS_LerTemposMontagem_v100`, `existentesJson` = `string(body('Select'))`.
5. **Parse JSON** da saída (`result`): esquema `{total, novos[{m,t}], alterados[{id,m,t}], duplicados, invalidos}`.
6. **Apply to each** em `novos` (concorrência 20): *Create item* em `Tempos_Montagem` — `Title` = `m`, `TempoMinPc` = `t`.
7. **Apply to each** em `alterados` (concorrência 20): *Update item* — `Id` = `id`, `Title` = `m`, `TempoMinPc` = `t`.
8. **Aviso de falha**: ramo *configurar execução após* (has failed / has timed out) no último passo → *Enviar e-mail (V2)* para
   william.amorim@danfoss.com, assunto `GMS_Tempos_Sync falhou`, com o link da execução.
9. Opcional: e-mail curto com `novos`, `alterados`, `duplicados`, `invalidos` quando `invalidos` ou `duplicados` forem > 0.

## Carga inicial e conferência
- Primeira execução: `novos` ≈ 3.995 (lista vazia). Pode passar de 10 min; rode uma vez à mão.
- Conferir: `ItemCount` da lista = 3.995 e valores iguais à aba. Segunda execução imediata deve dar `novos` = 0 e `alterados` = 0.
- Limite do conector: arquivo de 6,5 MB com uma aba de 61 MB descompactada (Routing). Se o *Run script* reclamar de tamanho,
  pedir ao Luis um arquivo só com a aba Tempos Montagem.

## Depois (no Studio, William publica)
- Adicionar a fonte `Tempos_Montagem` e trocar `Tempos` (estática) por ela; as fórmulas não mudam (Material / TempoMinPc).
  `LookUp` por `Material =` em lista SharePoint é delegável; a coluna está indexada. Respeitar a lição 4.4 (sem LookUp em propriedade de pintura).
- Quando estiver validado, remover a fonte estática `Tempos` do app.

## v1.1.0 (02/12/2026): tempos por tipo
Por quê: o app usava a mesma fonte de montagem para todas as células, inclusive CORTE-* e BUNDLE. O `PN prod time.xlsx` tem 3 tabelas (`Tempos_montagem`, `Tempos_corte` com "min / pc" e `Tempos_bundle` com "Labour (min/bundl)" = minutos por bundle). Agora a lista guarda o tipo e o app lê o tempo certo por célula.
- Lista `Tempos_Montagem` ganha a coluna `Tipo`: texto de uma linha, indexada, sem valor padrão. Valores: `MONTAGEM`, `CORTE`, `BUNDLE`.
- Script `GMS_LerTemposMontagem.ts` v1.1.0: lê as 3 tabelas (por nome, com fallback pela aba; tabela de corte ou bundle ausente dá erro). Chave = Tipo + Material. Saída com `porTipo` e `k` em `novos` e `alterados`. Gravado no OneDrive em 03/12 como `GMS_LerTemposMontagem_v110.osts` (driveItem 015E3M6Z6FTGCMGPF63NGYVP3PYK5ZREYS).
- No fluxo `GMS_Tempos_Sync`:
  1. **Leitura da lista em lotes** (a lista passa de 5.000 e a licença limita a paginação do Get items a 5.000: salvar com 20.000 deu `InvalidPaginationPolicy` em 03/12; a paginação estava desligada antes). Sem ler tudo, o script recriaria os itens de fora a cada execução (revisor 02/12). Montado e salvo em 03/12:
     - `Initialize variable` `ultimoId` (Integer, 0) e `Initialize variable 1` `existentes` (Array, `[]`), logo depois do gatilho.
     - `Do until` `@less(length(body('Get_items')?['value']), 5000)` (limite 60 voltas, PT1H), com dentro, em ordem:
       `Get items` (Tempos_Montagem, `$filter` `ID gt @{variables('ultimoId')}`, `$orderby` `ID asc`, `$top` 5000, paginação desligada) →
       `Select` (`id` = `item()?['ID']`, `m` = `item()?['Title']`, `t` = `item()?['TempoMinPc']`, `k` = `item()?['Tipo']`) →
       `Compose` `union(variables('existentes'), body('Select'))` → `Set variable` `existentes` = `outputs('Compose')` →
       `Set variable 1` `ultimoId` = `if(empty(body('Get_items')?['value']), 0, last(body('Get_items')?['value'])?['ID'])` (não pode citar a própria variável; lote vazio encerra o laço de qualquer jeito).
     - A trava planejada (Condition + Terminate) saiu: o laço não corta itens.
  2. **Run script**: script `GMS_LerTemposMontagem_v110`, `existentesJson` = `string(variables('existentes'))`.
  3. **Parse JSON** (se usado): esquema `{total, porTipo{MONTAGEM,CORTE,BUNDLE}, novos[{m,t,k}], alterados[{id,m,t,k}], duplicados, invalidos}`.
  4. **Create item** (novos): `Title` = `m`, `TempoMinPc` = `t`, `Tipo` = `items('Apply_to_each')?['k']`.
  5. **Update item** (alterados): `Id` = `id`, `Title` = `m`, `TempoMinPc` = `t`, `Tipo` = `item()?['k']`.
- Carga esperada na 1ª execução: ~4.604 novos de CORTE + 19 de BUNDLE + 3.995 alterados (os de montagem existentes, só para preencher o Tipo). Depois, a 2ª execução imediata deve dar `novos` = 0 e `alterados` = 0.
- Itens antigos de material que já saiu da aba de montagem ficam com `Tipo` vazio (o script só mexe no que está na planilha); o app nunca os lê. Conferir que os sem Tipo são só esses.
- Conferir: `ItemCount` ≈ 8.618 (3.995 + 4.604 + 19) e `porTipo` da saída batendo com a lista. O `LookUp` do app exige `Tipo`: só trocar o app depois da carga conferida (`Telas/_patch_Tempos_por_Tipo.md`).
