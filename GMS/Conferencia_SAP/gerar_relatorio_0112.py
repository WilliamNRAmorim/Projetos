# Relatorio_ProdHose_2026-12-01.xlsx: saldo de 01/12 08:13 x pallets do GMS x MB51 (salvo 01/12 08:39, layout novo).
# Contas feitas por material: saldo de hoje = base de 26/11 + pallets ainda no deposito + refugo nao baixado (somas exatas a 0,1 m).
import openpyxl
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.table import Table, TableStyleInfo

AQUI = Path(__file__).resolve().parent
EXP = AQUI.parent / "Analises" / "ProdHose_Teste" / "EXPORT_20261201_121345.xlsx"
SAIDA = AQUI / "Relatorio_ProdHose_2026-12-01.xlsx"

PRESO = [  # OP, material, pallets (registro), metros, impresso, horas no deposito ate 08:13 de 01/12, como sei
    ("30993736, 30993738, 30993737 e 30993734", "EC215-12LRL", "635-654 (16 registros)", 1576.4, "28/11 17:34 a 29/11 22:52", "34 a 63 h",
     "Saldo 1.602,0 = 1.576,4 de produção (MB51 28 e 29/11) + 25,6 de refugo. Nada saiu"),
    ("30900112", "HC101-6", "598", 665.5, "26/11 16:31", "112 h",
     "Saldo 669,2: cabe o pallet inteiro; a entrada no EWM é de 27/11 08:17. Provável (a base antiga caiu 17,2 m)"),
    ("30798703", "HC139-7", "633", 646.4, "28/11 12:47", "67 h", "Saldo 652,4 = 646,4 + 6,0 de refugo, exato. O outro pallet (30871570, 645,0) saiu"),
    ("30933873", "FC735-06", "655", 631.5, "30/11 00:36", "32 h", "Saldo 658,8 = 631,5 + 27,3 de refugo, exato. Os pallets de 28/11 saíram"),
    ("30915507", "2556-6", "657", 507.1, "30/11 04:02", "28 h", "Saldo 510,9 = 2,7 antigos + 507,1 + 1,1 de refugo, exato"),
    ("30974775 e 31004439", "GH781-8", "656 e 658", 1038.8, "30/11 03:03 e 04:22", "28 a 29 h",
     "Saldo 3.734,6 − 74,5 antigos − 2.586,8 de hoje = 1.073,3: estes dois pallets (1.038,8) + cerca de 34,5 de refugo. Provável"),
]
TRANS = [
    ("30975703, 06, 07, 08, 10 e 09", "EC215-06LRL", "669-702 (28 registros)", 3948.0, "30/11 15:51 a 01/12 07:56", "Saldo = produção lançada no SAP (3.948,0), exato. Transferir hoje"),
    ("31003720, 31004421, 31003719, 31004423 e 31003718", "GH493-10", "659-668, 698-699", 2063.3, "30/11 09:45 a 01/12 05:08",
     "Saldo − 34,5 antigos = 2.063,3. Saiu 115,0 (31004423 p2) ou 167,6 (31003720 p3 + refugo): ambíguo. Transferir hoje"),
    ("31004440, 31004502, 30974778, 31004501 e 31004503", "GH781-8", "672, 676, 680, 685-686, 694", 2586.8, "30/11 17:06 a 01/12 03:08", "Transferir hoje"),
]
REP = [  # OP, material, metros da OP, soma dos registros, registros
    ("30975710", "EC215-06LRL", 619.6, 1239.2, "692 (nº1, OP inteira) = 693 + 695 + 696 + 697"),
    ("30975709", "EC215-06LRL", 542.7, 838.0, "700 (nº1, OP inteira) contém 701 e 702"),
    ("30993736", "EC215-12LRL", 394.9, 689.8, "635 (nº1, OP inteira) contém 636, 639 e 640"),
    ("30993737", "EC215-12LRL", 400.9, 702.3, "646 (nº1, OP inteira) contém 648, 649 e 650"),
    ("31003719", "GH493-10", 451.2, 902.4, "664 (nº1) = 665 + 666"),
    ("31003720", "GH493-10", 434.6, 869.2, "659 (nº1) = 660 + 661"),
    ("30933871", "GH781-8", 510.6, 1021.2, "637 (nº1) = 638 + 641"),
    ("30933872", "GH781-8", 519.0, 750.3, "620 (nº1) contém 622"),
    ("30885514", "GH493-16", 217.2, 434.4, "589 (nº1) = 590 + 591 (já saiu: o saldo de GH493-16 é só refugo)"),
]
SAP = [
    ("30842509 / 30933873", "FC735-06", 205.0, "SAP 769,7 e 836,5; GMS 974,7 e 631,5. 205,0 m lançados na OP trocada", "Estornar e relançar 205,0 m entre as duas OPs"),
    ("30975703 / 30975706", "EC215-06LRL", 22.8, "SAP 647,3 e 585,3; GMS 624,5 e 608,1. 22,8 m na OP trocada", "Estornar e relançar 22,8 m"),
    ("30914999 / 30899877", "GH781-4", 189.9, "SAP 999,2 e 992,9; GMS 1.182,2 e 803,0. No total, o SAP tem 6,9 m a mais, e esses 6,9 m estão no saldo", "Conferir lance a lance; estornar os 6,9 m se não existirem"),
    ("—", "—", None, "A conferência diária não atualiza a lista desde 26/11: o mb51.xlsx não foi salvo de 27 a 29/11, o de 30/11 tem 0,8 MB e o de hoje não tem a coluna Quantity", "Pôr a coluna Quantity de volta no layout da MB51, ou ajustar o script para usar Qty in unit of entry"),
]
EXPL = {  # material: (explicacao, situacao)
    "EC215-06LRL": ("Produção de 30/11 e 01/12 (aba 2)", "Em trânsito"), "GH781-8": ("74,5 antigos + 2 pallets de 30/11 (aba 1) + 5 de hoje (aba 2) + ~34,5 de refugo", "Preso + em trânsito"),
    "GH493-10": ("34,5 antigos + produção de 30/11 e 01/12 (aba 2)", "Em trânsito"), "EC215-12LRL": ("Produção de 28 e 29/11 + 25,6 de refugo (aba 1)", "PRESO"),
    "HC101-6": ("Pallet 598 de 26/11 (aba 1)", "PRESO (provável)"), "FC735-06": ("Pallet 655 de 30/11 + 27,3 de refugo (aba 1)", "PRESO"),
    "HC139-7": ("Pallet 633 de 28/11 + 6,0 de refugo (aba 1)", "PRESO"), "2556-6": ("Pallet 657 de 30/11 + 1,1 de refugo (aba 1)", "PRESO"),
    "GH781-4": ("207,4 antigos + 40,3 de refugo + 6,9 a mais no SAP (aba 5)", "Antigo + refugo"), "GH493-16": ("106,8 antigos + 47,3 de refugo", "Antigo + refugo"),
    "GH493-8": ("110,9 antigos + 30,5 de refugo", "Antigo + refugo"), "GH493-12": ("Antigo; caiu 169,5 m desde 26/11", "Antigo"),
    "EC215-12L": ("Refugo de 27/11", "Refugo"), "EC115-12L": ("Refugo de 27/11", "Refugo"), "FC735-10": ("68,3 antigos + 11,2 de refugo de 30/11", "Antigo + refugo"),
    "FC735-12": ("277,9 antigos + 14,2 de refugo", "Antigo + refugo"), "HC101-8": ("198,0 antigos + 10,0 de refugo", "Antigo + refugo"),
    "GH681-6": ("181,9 antigos + 4,5 de refugo", "Antigo + refugo"), "GH781-10": ("156,9 de refugo antigo + 3,0 novo", "Refugo"),
    "2556-8": ("147,4 antigos + 2,1 de refugo", "Antigo + refugo"),
}


def nova(wb, nome, tit, sub, cor):
    ws = wb.create_sheet(nome); ws.sheet_properties.tabColor = cor; ws.sheet_view.showGridLines = False
    ws["A1"], ws["A2"] = tit, sub
    ws["A1"].font, ws["A2"].font = Font(bold=True, size=16, color=cor), Font(size=10, color="6B6B69")
    ws.row_dimensions[1].height = 26; ws.freeze_panes = "A5"
    return ws


def tabela(ws, nome, cab, lin, larg, num=(), total=None, estilo="TableStyleMedium2"):
    for j, c in enumerate(cab, 1):
        ws.cell(4, j, c).alignment = Alignment(wrap_text=True, vertical="center"); ws.column_dimensions[L(j)].width = larg[j - 1]
    ws.row_dimensions[4].height = 32
    for i, l in enumerate(lin, 5):
        for j, v in enumerate(l, 1):
            c = ws.cell(i, j, v); c.alignment = Alignment(wrap_text=True, vertical="top")
            if j - 1 in num: c.number_format = "#,##0.0"
    fim = 4 + len(lin)
    t = Table(displayName=nome, ref=f"A4:{L(len(cab))}{fim}"); t.tableStyleInfo = TableStyleInfo(name=estilo, showRowStripes=True); ws.add_table(t)
    if total is not None:
        ws.cell(fim + 1, 1, "Total").font = Font(bold=True)
        for k in total:
            c = ws.cell(fim + 1, k + 1, f"=SUBTOTAL(109,{nome}[{cab[k]}])"); c.font = Font(bold=True); c.number_format = "#,##0.0"
    return fim + 1


it = list(openpyxl.load_workbook(EXP, data_only=True).worksheets[0].iter_rows(values_only=True)); ix = {}
for i, n in enumerate(it[0]): ix.setdefault(n, i)
sal = {}
for r in it[1:]:
    m = r[ix["Product"]]
    if not m: continue
    st = str(r[ix["Description of Stock Type"]]); g = "Documento" if r[ix["Document Category"]] else "Bloqueado" if "Blocked" in st else "Inspeção" if "QI" in st else "Livre"
    x = sal.setdefault((m, g), [0.0, r[ix["Goods Receipt Date"]]]); x[0] += float(r[ix["Quantity"]])

wb = Workbook(); wb.remove(wb.active)
ws = nova(wb, "1 Preso", "1 · Produção boa parada há mais de 1 dia útil", "Saldo de 01/12 08:13. Quem: Logística transfere hoje; Cabine confirma o packlist.", "E2000F")
r = tabela(ws, "Preso", ["OP", "Material", "Pallets (registro)", "Metros", "Impresso", "No depósito", "Como sei"], PRESO, [26, 13, 20, 10, 20, 11, 70], num=(3,), total=(3,))
ws.cell(r + 2, 1, "As OPs de EC215-12LRL e EC215-06LRL têm vários pallets pequenos e o pallet 1 com a OP inteira (aba 4): transferir só os pallets 2, 3, 4… ou só o 1.").font = Font(size=10, color="6B6B69")
ws = nova(wb, "2 Em trânsito", "2 · Produção de ontem e hoje ainda no depósito", "Dentro de 1 dia útil. Se estiver no saldo amanhã, vai para a aba 1.", "1F5FA8")
tabela(ws, "Transito", ["OP", "Material", "Pallets (registro)", "Metros", "Impressos", "Leitura"], TRANS, [34, 13, 24, 10, 24, 70], num=(3,), total=(3,))
ws = nova(wb, "3 Refugo novo", "3 · Refugo lançado desde 26/11 e ainda no saldo", "Cobrança à parte. Quem: Qualidade / SAP.", "C27400")
RF = [("GH493-16", 47.28), ("GH781-4", 40.3), ("GH781-8", 34.5), ("GH493-8", 30.5), ("FC735-06", 27.3), ("EC215-12LRL", 25.6), ("EC215-12L", 17.8), ("FC735-12", 14.19),
      ("FC735-10", 11.2), ("HC101-8", 10.0), ("HC139-7", 6.0), ("GH681-6", 4.5), ("GH781-10", 3.0), ("EC115-12L", 2.9), ("2556-8", 2.1), ("2556-6", 1.1)]
r = tabela(ws, "RefugoNovo", ["Material", "Refugo no saldo (m)"], RF, [16, 18], num=(1,), total=(1,), estilo="TableStyleMedium3")
ws.cell(r + 2, 1, "GH781-8 é aproximado (cerca de 34,5). Os documentos SAP estão no MB51 de 01/12, usuários U452021/U445131, 26/11 a 01/12. O refugo antigo segue na aba 2 do relatório de 26/11.").font = Font(size=10, color="6B6B69")
ws = nova(wb, "4 Packlist repetido", "4 · Packlist repetido depois de 26/11", "Mesmo defeito da caçada de 26/11; a tela v0.4.4 ainda não foi colada. Quem: Cabine e Logística.", "E2000F")
tabela(ws, "Repetido", ["OP", "Material", "Metros da OP", "Soma dos registros", "Registros"], REP, [11, 13, 11, 13, 60], num=(2, 3), total=(2, 3))
ws = nova(wb, "5 Corrigir no SAP", "5 · Lançamento trocado no SAP e conferência parada", "Quem: SAP / PCP e supervisor da MB51.", "6B4FA0")
tabela(ws, "Corrigir", ["OP", "Material", "Metros", "O que está errado", "Ação"], SAP, [22, 13, 9, 70, 52], num=(2,), estilo="TableStyleMedium4")
ws = nova(wb, "6 Saldo por material", "6 · Cada metro da PROD-GR-HOSE e o seu dono", "Saldo de 01/12 08:13 (export). Livre = produção e refugo; o resto é bloqueado, inspeção ou documento.", "2E7D32")
lin = []
for (m, g), (q, d) in sorted(sal.items(), key=lambda x: -x[1][0]):
    if q < 0.5: continue
    e, s = EXPL.get(m, ("Antigo: sem movimento desde 26/11; ver a aba 4 do relatório de 26/11", "Antigo")) if g == "Livre" else (f"{g} desde {d:%d/%m/%Y}", g)
    lin.append((m, g, round(q, 2), f"{d:%d/%m/%Y}", e, s))
tabela(ws, "Saldo", ["Material", "Tipo", "Metros", "Última entrada", "Explicação", "Situação"], lin, [16, 12, 11, 14, 72, 18], num=(2,), total=(2,), estilo="TableStyleMedium7")
wb.save(SAIDA); print(SAIDA.name, round(sum(x[2] for x in lin), 1), "m;", "preso", round(sum(x[3] for x in PRESO), 1), "trânsito", round(sum(x[3] for x in TRANS), 1))
