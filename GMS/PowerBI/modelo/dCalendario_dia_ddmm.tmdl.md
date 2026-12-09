# Coluna `dCalendario[Dia dd/mm/aa]` para o eixo do Volume diário — APLICADO no modelo vivo em 09/12/2026 pelo chefe (TMDL view, refresh 9:05; 1.095 rótulos = 1.095 datas, 01/01/25 = 2025-01-01)

Só BI. O gráfico `g_processo` da página Fluxo · Volume diário (`pg_fluxo_3`) usa `dCalendario[Date]` como eixo categórico. A coluna não tem formato, e o eixo mistura formatos (ex.: `05/01/2026` ao lado de `01/06/2026` e `1/12/2026`, que são 06/01 e 12/01 no formato americano). A coluna nova dá um texto fixo `dd/mm/aa`, ordenado pela data.

**Por que com o ano (aa):** só `dd/mm` repetiria o mesmo texto em anos diferentes (04/12/2025 e 04/12/2026). Isso juntaria as duas barras numa só, e a ordenação por `Date` falha quando um texto tem mais de uma data.

A medida `Volume · Processo escolhido (m)` lê `VALUES ( dCalendario[Date] )`. Filtrar pela coluna nova filtra as mesmas linhas da `dCalendario`, então os números não mudam.

## Ordem
1. Cole o bloco abaixo no TMDL view do modelo vivo, **Apply**. Mesmas regras de digitação do `plano_mangueira.tmdl.md`: sem indentação extra e `Escape` depois de cada linha.
2. Atualize a `dCalendario` (é calculada).
3. Reabra o `GMS_Painel.pbip` só depois do passo 1. Antes disso o gráfico do Volume diário dá erro, porque já usa a coluna nova. Depois publique.

```
createOrReplace

	ref table dCalendario

		/// Data em texto dd/mm/aa para eixo categórico (Volume diário), ordenada pela Date. 09/12/2026.
		column 'Dia dd/mm/aa' = FORMAT ( dCalendario[Date], "dd/mm/yy" )
			dataType: string
			summarizeBy: none
			sortByColumn: Date
```

## Verificação
- `EVALUATE TOPN ( 3, SELECTCOLUMNS ( dCalendario, "Date", dCalendario[Date], "Rótulo", dCalendario[Dia dd/mm/aa] ), [Date], ASC )`: espera `01/01/25`, `02/01/25`, `03/01/25` (a tabela começa em 2025).
- `EVALUATE ROW ( "Distintos", DISTINCTCOUNT ( dCalendario[Dia dd/mm/aa] ), "Datas", COUNTROWS ( dCalendario ) )`: os dois números iguais.
- `EVALUATE FILTER ( INFO.COLUMNS (), [ExplicitName] = "Dia dd/mm/aa" && [State] <> 1 )`: 0 linhas.
- No relatório: eixo do Volume diário todo em dd/mm/aa, em ordem de data. O cartão Total do período não muda.
