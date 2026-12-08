# Domingo conta como sábado na fHoraCheia (norma de 08/12/2026) — APLICADO no modelo vivo (GMS) em 08/12/2026 com o "Libero" do William

> **08/12/2026, aplicado pelo chefe no TMDL view do serviço**, por edição do script da própria tabela (não colagem inteira): o script vivo tinha exatamente a base esperada (partição com 2.835 caracteres). Diferença cosmética: no vivo ficou `[Data] -1` (sem espaço) e sem a linha `///` da `Data Produção`. Refresh 12h15. Conferência: 0 linhas em domingo; sábado 05/12 = 8.901 m (6.120 sábado + 2.690 domingo + 91 da fatia 05:00–05:20 de segunda, que saiu da segunda: 9.667 → 9.576); Linhas 38.282, Minutos 2.041.219, Meta Cheia e OEE2 Planejada 210.319,56 iguais aos de antes; Real +382 e Parado +112 vieram do refresh de dados (o dia 08/12 em andamento tem 2.889 m); nenhuma coluna ou medida em erro.

Plano aprovado em `GMS/Analises/Domingo_Sabado/PLANO.md` (item 2). O app, a lista Hora-Hora e a `fHoraHora` não mudam.

## O que muda
| Objeto | Mudança |
|---|---|
| `fHoraCheia[Data BI]` | Domingo vira sábado. Regra: se a `Data` da janela (dia do app, 05:20 a 05:20) é domingo → sábado; senão o dia da hora cheia (05:00 a 05:00) e, se ele cair em domingo, sábado. A janela 05:00–05:20 da noite de domingo (manhã de segunda) vai para o sábado (antes ia para a segunda). |
| `fHoraCheia[Data Produção]` | Coluna nova, oculta: o dia real da hora cheia (o `Data BI` de antes). |
| Refeição (45 min por turno sem Almoço lançado) | Passa a olhar `Data Produção`: o turno de domingo continua com o próprio desconto. Resultado idêntico ao de antes. |
| `OEE2 Planejada` | Agrupa por `Data Produção` em vez de `Data BI`: a pausa de 45 min continua uma por turno real (sábado e domingo cada um com a sua). |
| `OEE2 TCU` | Se o período termina num sábado, conta mais 1 dia (o domingo que veio junto); sem isso, um sábado sozinho dividiria 2 dias de produção por 1. |

Todas as medidas `HH*`, `PA*`, `VG*` e `OEE2` que filtram por `dCalendario` passam a obedecer sem mudar: some o domingo, e o sábado soma a meta, o real e o parado do domingo (inclusive a meta de 21h35, `1295/1440`).

## Antes de colar
1. No TMDL view, botão direito na `fHoraCheia` → script. Compare com o bloco abaixo **sem** as mudanças acima: tem de ter `Meta Cheia`, `Parado OEE` e a `Meta` com `{ "Manutenção Preventiva", "Reunião", "Amostra" }`. Se houver outra diferença, pare: o vivo mudou depois de 18/11 e o script tem de ser refeito sobre ele.
2. Rode a consulta 2a (totais) **antes** e anote.
3. Digite sem indentação à esquerda (seção 7 do `COMO_ARRUMAR_HORAHORA.md`); `Escape` fecha o autocompletar.
4. Depois de aplicar: refresh do modelo (a tabela calculada só tem valor depois dele).

## 1) Script TMDL (cole inteiro)
```
createOrReplace

	table fHoraCheia

		/// Hora-Hora do BI por hora cheia: 1 linha por Célula x Data BI x hora cheia x janela de origem (fHoraHora). Dia produtivo 05:00 a 05:00; domingo (até 05:20 de segunda) conta no sábado (norma 08/12/2026).
		column 'Célula'
			dataType: string
			summarizeBy: none
			sourceColumn: [Célula]

		column Mangueira
			dataType: string
			summarizeBy: none
			sourceColumn: [Mangueira]

		column 'Data BI'
			dataType: dateTime
			formatString: dd/mm/yyyy
			summarizeBy: none
			sourceColumn: [Data BI]

		/// Dia real da hora cheia (05:00 a 05:00), sem dobrar o domingo. Usado pela refeição e pela pausa do OEE2.
		column 'Data Produção'
			dataType: dateTime
			isHidden
			formatString: dd/mm/yyyy
			summarizeBy: none
			sourceColumn: [Data Produção]

		column 'Turno BI'
			dataType: string
			summarizeBy: none
			sourceColumn: [Turno BI]

		column Hora
			dataType: string
			summarizeBy: none
			sortByColumn: HoraOrdem
			sourceColumn: [Hora]

		column HoraOrdem
			dataType: int64
			isHidden
			formatString: 0
			summarizeBy: none
			sourceColumn: [HoraOrdem]

		column Minutos
			dataType: double
			formatString: #,0.0
			summarizeBy: none
			sourceColumn: [Minutos]

		column Meta
			dataType: double
			formatString: #,0.0
			summarizeBy: none
			sourceColumn: [Meta]

		column 'Meta Cheia'
			dataType: double
			formatString: #,0.0
			summarizeBy: none
			sourceColumn: [Meta Cheia]

		column Real
			dataType: double
			formatString: #,0.0
			summarizeBy: none
			sourceColumn: [Real]

		column Parado
			dataType: double
			formatString: #,0.0
			summarizeBy: none
			sourceColumn: [Parado]

		column 'Parado OEE'
			dataType: double
			formatString: #,0.0
			summarizeBy: none
			sourceColumn: [Parado OEE]

		column Motivo
			dataType: string
			summarizeBy: none
			sourceColumn: [Motivo]

		column 'Motivo Padrão'
			dataType: string
			summarizeBy: none
			sourceColumn: [Motivo Padrão]

		column 'Motivo 2'
			dataType: string
			summarizeBy: none
			sourceColumn: [Motivo 2]

		column 'Motivo 2 Padrão'
			dataType: string
			summarizeBy: none
			sourceColumn: [Motivo 2 Padrão]

		column 'ID Origem'
			dataType: int64
			formatString: 0
			summarizeBy: none
			sourceColumn: [ID Origem]

		column Fração
			dataType: double
			formatString: 0.000
			summarizeBy: none
			sourceColumn: [Fração]

		partition fHoraCheia = calculated
			mode: import
			source =
				VAR Linhas =
				SELECTCOLUMNS (
				fHoraHora,
				"ID Origem", fHoraHora[ID],
				"Célula", fHoraHora[Célula],
				"Mangueira", fHoraHora[Mangueira],
				"Data", fHoraHora[Data],
				"Hora", fHoraHora[Hora],
				"Min", fHoraHora[Minutos],
				"MetaHora", fHoraHora[Meta Hora],
				"Real0", fHoraHora[Real. Hora],
				"Par0", fHoraHora[Tempo Parado (min)],
				"Motivo", fHoraHora[Motivo],
				"Motivo Padrão", fHoraHora[Motivo Padrão],
				"Motivo 2", fHoraHora[Motivo 2],
				"Motivo 2 Padrão", fHoraHora[Motivo 2 Padrão]
				)
				VAR Ini =
				ADDCOLUMNS (
				FILTER ( Linhas, LEN ( [Hora] ) = 13 ),
				"I0", IFERROR ( VALUE ( LEFT ( [Hora], 2 ) ) * 60 + VALUE ( MID ( [Hora], 4, 2 ) ), -1 ),
				"F0", IFERROR ( VALUE ( MID ( [Hora], 9, 2 ) ) * 60 + VALUE ( MID ( [Hora], 12, 2 ) ), -1 )
				)
				VAR Jan1 =
				ADDCOLUMNS (
				FILTER ( Ini, [I0] >= 0 && [F0] >= 0 ),
				"Sini", IF ( [Hora] = "13:47 - 15:00", 837, IF ( [I0] < 320, [I0] + 1440, [I0] ) ) - 300
				)
				VAR Jan2 =
				ADDCOLUMNS (
				Jan1,
				"Efim", IF ( [F0] - 300 <= [Sini], [F0] - 300 + 1440, [F0] - 300 )
				)
				VAR Fatias =
				GENERATE (
				FILTER ( Jan2, [Efim] - [Sini] > 0 && [Efim] - [Sini] <= 120 ),
				GENERATESERIES ( INT ( [Sini] / 60 ), INT ( ( [Efim] - 1 ) / 60 ) )
				)
				VAR Calc =
				ADDCOLUMNS (
				Fatias,
				"Fr", DIVIDE ( MIN ( [Efim], ( [Value] + 1 ) * 60 ) - MAX ( [Sini], [Value] * 60 ), [Efim] - [Sini] ),
				"Mn", IF ( COALESCE ( [Min], 0 ) > 0, [Min], [Efim] - [Sini] )
				)
				VAR Calc2 =
				ADDCOLUMNS (
				Calc,
				"DataProd", [Data] + INT ( [Value] / 24 ),
				"DataBI", VAR __p = [Data] + INT ( [Value] / 24 ) RETURN IF ( WEEKDAY ( [Data], 2 ) = 7, [Data] - 1, IF ( WEEKDAY ( __p, 2 ) = 7, __p - 1, __p ) ),
				"HO", MOD ( [Value], 24 ),
				"TurnoBI", IF ( MOD ( [Value], 24 ) < 9, "1º Turno", IF ( MOD ( [Value], 24 ) < 17, "2º Turno", "3º Turno" ) )
				)
				VAR ComAlmoco =
				DISTINCT ( SELECTCOLUMNS ( FILTER ( Calc2, [Motivo Padrão] = "Almoço" ), "C", [Célula], "D", [DataProd], "T", [TurnoBI] ) )
				VAR Calc3 =
				ADDCOLUMNS (
				Calc2,
				"Refeicao", [Motivo Padrão] = "Almoço" || ( [HO] = SWITCH ( [TurnoBI], "1º Turno", 6, "2º Turno", 14, 21 ) && NOT ( ( [Célula], [DataProd], [TurnoBI] ) IN ComAlmoco ) )
				)
				RETURN
				SELECTCOLUMNS (
				Calc3,
				"Célula", [Célula],
				"Mangueira", [Mangueira],
				"Data BI", [DataBI],
				"Data Produção", [DataProd],
				"Turno BI", [TurnoBI],
				"Hora", FORMAT ( MOD ( 5 + MOD ( [Value], 24 ), 24 ), "00" ) & ":00 - " & FORMAT ( MOD ( 6 + MOD ( [Value], 24 ), 24 ), "00" ) & ":00",
				"HoraOrdem", MOD ( [Value], 24 ),
				"Minutos", [Mn] * [Fr],
				"Meta", COALESCE ( [MetaHora], 0 ) * IF ( [Mn] > 0, MAX ( 0, [Mn] - IF ( [Refeicao], 45, 0 ) - IF ( [Motivo Padrão] IN { "Manutenção Preventiva", "Reunião", "Amostra" }, COALESCE ( [Par0], 0 ), 0 ) ) / [Mn], 1 ) * [Fr],
				"Meta Cheia", COALESCE ( [MetaHora], 0 ) * [Fr],
				"Real", COALESCE ( [Real0], 0 ) * [Fr],
				"Parado", MIN ( COALESCE ( [Par0], 0 ) * [Fr], [Mn] * [Fr] ),
				"Parado OEE", IF ( COALESCE ( [Real0], 0 ) > 0, MIN ( COALESCE ( [Par0], 0 ) * [Fr], [Mn] * [Fr] ), [Mn] * [Fr] ),
				"Motivo", [Motivo],
				"Motivo Padrão", [Motivo Padrão],
				"Motivo 2", [Motivo 2],
				"Motivo 2 Padrão", [Motivo 2 Padrão],
				"ID Origem", [ID Origem],
				"Fração", [Fr]
				)

	relationship fHoraCheia_DataBI
		fromColumn: fHoraCheia.'Data BI'
		toColumn: dCalendario.Date

	relationship dTurno_fHoraCheia
		fromColumn: fHoraCheia.'Turno BI'
		toColumn: dTurno.Turno


	ref table Medidas

		measure 'OEE2 Planejada' =
				VAR Sem =
				CALCULATETABLE (
				VALUES ( dMotivoParada[Motivo] ),
				REMOVEFILTERS ( dMotivoParada ),
				dMotivoParada[Família] IN { "Azul", "Cinza" },
				dMotivoParada[Motivo] <> "Almoço"
				)
				VAR Am =
				CALCULATETABLE ( VALUES ( dMotivoParada[Motivo] ), REMOVEFILTERS ( dMotivoParada ), dMotivoParada[Família] = "Amarela" )
				VAR Turnos =
				ADDCOLUMNS (
				SUMMARIZE ( fHoraCheia, fHoraCheia[Célula], fHoraCheia[Data Produção], fHoraCheia[Turno BI] ),
				"@min", CALCULATE ( SUM ( fHoraCheia[Minutos] ) ),
				"@real", CALCULATE ( SUM ( fHoraCheia[Real] ) ),
				"@tot", CALCULATE ( SUM ( fHoraCheia[Parado OEE] ) ),
				"@pl", CALCULATE ( SUM ( fHoraCheia[Parado OEE] ), KEEPFILTERS ( TREATAS ( Sem, fHoraCheia[Motivo Padrão] ) ) ),
				"@am", CALCULATE ( SUM ( fHoraCheia[Parado OEE] ), KEEPFILTERS ( TREATAS ( Am, fHoraCheia[Motivo Padrão] ) ) ),
				"@ref", CALCULATE ( SUM ( fHoraCheia[Parado OEE] ), KEEPFILTERS ( fHoraCheia[Motivo Padrão] = "Almoço" ) )
				)
				RETURN
				SUMX ( Turnos, [@pl] + IF ( [@real] > 0 && [@min] >= 240, MIN ( 45, [@tot] - [@pl] - [@am] ), [@ref] ) )
			formatString: #,0
			displayFolder: OEE2

		measure 'OEE2 TCU' =
				VAR Lista = { "TH01", "TH02", "TH03", "TH04", "TH05", "TH06", "TH07", "TO04", "TM01", "TM04", "Spiral" }
				VAR CelSel = CALCULATETABLE ( VALUES ( fHoraCheia[Célula] ), REMOVEFILTERS ( dCalendario ), REMOVEFILTERS ( dTurno ) )
				VAR NMaq = COUNTROWS ( FILTER ( Lista, [Value] IN CelSel ) )
				VAR D0 = CALCULATE ( MIN ( fHoraCheia[Data BI] ), REMOVEFILTERS ( fHoraCheia[Célula] ), REMOVEFILTERS ( dTurno ) )
				VAR D1 = CALCULATE ( MAX ( fHoraCheia[Data BI] ), REMOVEFILTERS ( fHoraCheia[Célula] ), REMOVEFILTERS ( dTurno ) )
				VAR Dias = INT ( D1 - D0 ) + 1 + IF ( WEEKDAY ( D1, 2 ) = 6, 1, 0 )
				VAR MinTurnos = SUMX ( VALUES ( dTurno[Turno] ), SWITCH ( dTurno[Turno], "1º Turno", 540, "2º Turno", 480, 420 ) )
				VAR Den = MinTurnos * Dias * NMaq
				VAR Num = IF ( SUM ( fHoraCheia[Real] ) > 0, [OEE2 Valorizado] * [OEE2 Qualidade], 0 )
				RETURN
				IF ( Den > 0 && COUNTROWS ( fHoraCheia ) > 0, DIVIDE ( Num, Den ) )
			formatString: 0.0%
			displayFolder: OEE2
```

## 2) Conferência (DAX query view, depois do refresh)
```
// 2a) totais: rodar ANTES e DEPOIS. Real, Meta, Meta Cheia, Parado, Minutos e Linhas têm de ser iguais
EVALUATE
ROW (
    "Real", SUM ( fHoraCheia[Real] ),
    "Meta", SUM ( fHoraCheia[Meta] ),
    "Meta Cheia", SUM ( fHoraCheia[Meta Cheia] ),
    "Parado", SUM ( fHoraCheia[Parado] ),
    "Minutos", SUM ( fHoraCheia[Minutos] ),
    "Linhas", COUNTROWS ( fHoraCheia ),
    "OEE2 Planejada", [OEE2 Planejada]
)

// 2b) nenhum domingo no Data BI (deve dar 0)
EVALUATE ROW ( "Domingos", COUNTROWS ( FILTER ( fHoraCheia, WEEKDAY ( fHoraCheia[Data BI], 2 ) = 7 ) ) )

// 2c) fim de semana 05–07/12/2026: de onde vem cada Data BI (sábado 05/12 deve juntar Data Produção 05/12, 06/12 e a fatia 05:00 de 07/12)
EVALUATE
CALCULATETABLE (
    SUMMARIZECOLUMNS (
        fHoraCheia[Data BI],
        fHoraCheia[Data Produção],
        "Min", SUM ( fHoraCheia[Minutos] ),
        "Meta", SUM ( fHoraCheia[Meta] ),
        "Real", SUM ( fHoraCheia[Real] )
    ),
    fHoraCheia[Data Produção] >= DATE ( 2026, 12, 4 ),
    fHoraCheia[Data Produção] <= DATE ( 2026, 12, 8 )
)
ORDER BY fHoraCheia[Data BI], fHoraCheia[Data Produção]

// 2d) objetos com problema (deve voltar vazio)
EVALUATE FILTER ( INFO.COLUMNS (), [State] <> 1 )
EVALUATE FILTER ( INFO.MEASURES (), [State] <> 1 )
```
A `Meta` não muda no total porque a refeição continua pelo dia real; se a 2a mudar em Meta ou OEE2 Planejada, algo saiu errado: volte.

## 3) Volta
Cole de novo o script acima trocando: `"DataBI", VAR __p = ... ),` por `"DataBI", [Data] + INT ( [Value] / 24 ),`; `[DataProd]` por `[DataBI]` no `ComAlmoco` e no `Refeicao`; tire a coluna `Data Produção` (definição e linha do `SELECTCOLUMNS`); na `OEE2 Planejada` volte `fHoraCheia[Data Produção]` para `fHoraCheia[Data BI]`; na `OEE2 TCU` tire `+ IF ( WEEKDAY ( D1, 2 ) = 6, 1, 0 )`. Refresh.
