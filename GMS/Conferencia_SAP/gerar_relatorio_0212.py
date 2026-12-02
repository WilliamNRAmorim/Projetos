# Relatorio_ProdHose_2026-12-02.xlsx: saldo de 02/12 10:34 x pallets do GMS x MB51 (salvo 02/12 09:02, com Quantity de volta).
# Contas feitas por material: saldo de hoje = base de 26/11 + pallets ainda no deposito + refugo nao baixado (somas exatas a 0,1 m).
import openpyxl
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.table import Table, TableStyleInfo

AQUI = Path(__file__).resolve().parent
EXP = AQUI.parent / "Analises" / "ProdHose_Teste" / "EXPORT_20261202_143402.xlsx"
SAIDA = AQUI / "Relatorio_ProdHose_2026-12-02.xlsx"

PRESO = [  # OP, material, pallets, metros, impresso, horas ate 10:34 de 02/12, como sei
    ("30975703, 06, 07, 08, 10 e 09", "EC215-06LRL", "669-702 (28 registros)", 3948.0, "30/11 15:51 a 01/12 07:56", "27 a 43 h", "Saldo 3.976,6 = 3.948,0 de produção + 28,6 de refugo. Nada saiu desde ontem"),
    ("30974775, 31004439, 31004440, 31004502, 30974778, 31004501 e 31004503", "GH781-8", "656-694 (8 registros)", 3625.6, "30/11 03:03 a 01/12 03:08", "31 a 55 h", "Saldo 4.276,4 = 74,5 antigos + 3.625,6 + 530,1 de ontem à noite + 46,2 de refugo, exato. Nada saiu desde ontem"),
    ("30993736, 30993738, 30993737 e 30993734", "EC215-12LRL", "635-654 (16 registros)", 1576.4, "28/11 17:34 a 29/11 22:52", "84 a 113 h", "Saldo 1.602,0 igual a ontem: produção + 25,6 de refugo"),
    ("30900112", "HC101-6", "598", 665.5, "26/11 16:31", "138 h", "Saldo 669,2 igual a ontem. Provável"),
    ("30798703", "HC139-7", "633", 646.4, "28/11 12:47", "94 h", "Saldo 652,4 igual a ontem (646,4 + 6,0 de refugo)"),
    ("30933873", "FC735-06", "655", 631.5, "30/11 00:36", "58 h", "Saldo 658,8 igual a ontem (631,5 + 27,3 de refugo)"),
    ("30915507", "2556-6", "657", 507.1, "30/11 04:02", "54 h", "Saldo 1.331,3 = 2,7 + 507,1 + 1,1 de refugo + 820,4 de ontem (aba 2)"),
]
TRANS = [
    ("31015429, 30900465, 31014799, 30899872, 31015062, 30797451", "EC215-08LRL, 2556-6, FC735-12, 2556-8", "707-716", 2994.0, "01/12 15:54 a 22:00", "EC215-08LRL 513,4; 2556-6 820,4; FC735-12 1.178,4; 2556-8 481,8. Saldo exato. Transferir hoje"),
    ("30829582 e 30974840", "GH781-12", "705 e 720", 797.7, "01/12 12:08 e 02/12 03:55", "Saldo = SAP (397,1 + 400,6). O GMS da 30974840 tem 79,5 m a menos que o SAP (aba 5)"),
    ("31015069", "GH781-6", "719", 696.3, "02/12 01:20", "Saldo 709,9 = 13,7 + 696,2 (SAP)"),
    ("30974780", "GH781-8", "718", 530.1, "01/12 23:46", "Transferir hoje"),
    ("30885517", "GH681-12", "723", 397.4, "02/12 09:30", "Transferir hoje"),
    ("31003720 a 31004427 (10 OPs)", "GH493-10", "659-722", 1472.3, "30/11 09:45 a 02/12 07:46", "Saldo − 34,5 antigos = 1.472,3. AMBÍGUO: várias combinações de pallets fecham. Parte é de 30/11 (presa). Achar no físico"),
]
REP = [  # novos desde 01/12
    ("31015429", "EC215-08LRL", 513.4, 925.5, "711 (nº1, OP inteira) contém 713, 714, 715 e 716"),
    ("31015062", "FC735-12", 464.0, 653.3, "709 (nº1, OP inteira) contém 710"),
    ("30975709", "EC215-06LRL", 542.7, 838.0, "700 (nº1) contém 701 e 702 (já em 01/12)"),
    ("30975710", "EC215-06LRL", 619.6, 1239.2, "692 (nº1) = 693 + 695 + 696 + 697 (já em 01/12)"),
]
SAP = [
    ("30974840", "GH781-12", 79.5, "SAP 400,6; GMS 321,1. O SAP tem 79,5 m que o GMS não apontou", "Apontar o lance no GMS ou estornar no SAP"),
    ("31004426", "GH493-10", 112.0, "SAP 427,1; GMS 315,1. O SAP tem 112,0 m que o GMS não apontou", "Apontar no GMS ou estornar no SAP"),
    ("30842509 / 30933873", "FC735-06", 205.0, "OP trocada (já na lista da conferência, itens 432)", "Estornar e relançar"),
    ("30975703 / 30975706", "EC215-06LRL", 22.8, "OP trocada (itens 434 e 435)", "Estornar e relançar"),
    ("30914999 / 30899877", "GH781-4", 189.9, "OP trocada e 6,9 m a mais no SAP (item 433)", "Conferir lance a lance"),
]
EXPL = {
    "EC215-06LRL": ("Produção de 30/11 e 01/12 + 28,6 de refugo (aba 1)", "PRESO"), "GH781-8": ("74,5 antigos + 3.625,6 presos (aba 1) + 530,1 de ontem (aba 2) + 46,2 de refugo", "PRESO + trânsito"),
    "GH493-10": ("34,5 antigos + 1.472,3 de pallets de 30/11 a 02/12 (ambíguo)", "Trânsito / preso"), "EC215-12LRL": ("Produção de 28 e 29/11 + 25,6 de refugo (aba 1)", "PRESO"),
    "HC101-6": ("Pallet 598 de 26/11 (aba 1)", "PRESO (provável)"), "FC735-06": ("Pallet 655 de 30/11 + 27,3 de refugo (aba 1)", "PRESO"),
    "HC139-7": ("Pallet 633 de 28/11 + 6,0 de refugo (aba 1)", "PRESO"), "2556-6": ("Pallet 657 de 30/11 (aba 1) + 820,4 de ontem (aba 2) + 1,1 de refugo", "PRESO + trânsito"),
    "EC215-08LRL": ("1.024,6 antigos (desde 03/08) + 513,4 de ontem (aba 2)", "Antigo + trânsito"), "FC735-12": ("277,9 antigos + 14,2 de refugo + 1.178,4 de ontem (aba 2)", "Antigo + trânsito"),
    "2556-8": ("147,4 antigos + 2,1 de refugo + 481,8 de ontem (aba 2)", "Antigo + trânsito"), "GH781-12": ("Pallets de 01/12 e 02/12 (aba 2)", "Trânsito"),
    "GH781-6": ("13,7 antigos + pallet de hoje (aba 2)", "Trânsito"), "GH681-12": ("16,9 de refugo antigo + pallet de hoje (aba 2)", "Trânsito"),
    "GH781-4": ("207,4 antigos + 40,3 de refugo + 6,9 a mais no SAP", "Antigo + refugo"), "GH493-16": ("106,8 antigos + 47,3 de refugo", "Antigo + refugo"),
    "GH493-8": ("110,9 antigos + 30,5 de refugo", "Antigo + refugo"), "GH493-12": ("Antigo", "Antigo"), "EC215-12L": ("Refugo de 27/11", "Refugo"), "EC115-12L": ("Refugo de 27/11", "Refugo"),
    "FC735-10": ("68,3 antigos + 11,2 de refugo", "Antigo + refugo"), "HC101-8": ("198,0 antigos + 10,0 de refugo", "Antigo + refugo"), "GH681-6": ("181,9 antigos + 4,5 de refugo", "Antigo + refugo"),
    "GH781-10": ("Refugo", "Refugo"),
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
ws = nova(wb, "1 Preso", "1 · Produção boa parada há mais de 1 dia útil", "Saldo de 02/12 10:34. Desde ontem só saiu parte do GH493-10. Quem: Logística transfere hoje; Cabine confirma o packlist.", "E2000F")
r = tabela(ws, "Preso", ["OP", "Material", "Pallets (registro)", "Metros", "Impresso", "No depósito", "Como sei"], PRESO, [26, 13, 20, 10, 20, 11, 70], num=(3,), total=(3,))
ws.cell(r + 2, 1, "As OPs de EC215-12LRL e EC215-06LRL têm vários pallets pequenos e o pallet 1 com a OP inteira (aba 4): transferir só os pallets 2, 3, 4… ou só o 1.").font = Font(size=10, color="6B6B69")
ws = nova(wb, "2 Em trânsito", "2 · Produção de ontem e hoje ainda no depósito", "Dentro de 1 dia útil. Se estiver no saldo amanhã, vai para a aba 1.", "1F5FA8")
tabela(ws, "Transito", ["OP", "Material", "Pallets (registro)", "Metros", "Impressos", "Leitura"], TRANS, [34, 13, 24, 10, 24, 70], num=(3,), total=(3,))
ws = nova(wb, "3 Refugo novo", "3 · Refugo lançado desde 26/11 e ainda no saldo", "Cobrança à parte. Quem: Qualidade / SAP.", "C27400")
RF = [("GH493-16", 47.28), ("GH781-8", 46.19), ("GH781-4", 40.3), ("GH493-8", 30.5), ("EC215-06LRL", 28.64), ("FC735-06", 27.3), ("EC215-12LRL", 25.6), ("EC215-12L", 17.8),
      ("FC735-12", 14.19), ("FC735-10", 11.2), ("HC101-8", 10.0), ("HC139-7", 6.0), ("GH681-6", 4.5), ("GH781-10", 3.0), ("EC115-12L", 2.9), ("2556-8", 2.1), ("2556-6", 1.1)]
r = tabela(ws, "RefugoNovo", ["Material", "Refugo no saldo (m)"], RF, [16, 18], num=(1,), total=(1,), estilo="TableStyleMedium3")
ws.cell(r + 2, 1, "Os documentos SAP estão no MB51 de 02/12, usuários U452021/U445131, 26/11 a 01/12. O refugo antigo segue na aba 2 do relatório de 26/11.").font = Font(size=10, color="6B6B69")
ws = nova(wb, "4 Packlist repetido", "4 · Packlist repetido depois de 26/11", "Mesmo defeito; a tela v0.4.4 ainda não foi colada. Quem: Cabine e Logística.", "E2000F")
tabela(ws, "Repetido", ["OP", "Material", "Metros da OP", "Soma dos registros", "Registros"], REP, [11, 13, 11, 13, 60], num=(2, 3), total=(2, 3))
ws = nova(wb, "5 Corrigir no SAP", "5 · Lançamento trocado no SAP e conferência parada", "Quem: SAP / PCP e supervisor da MB51.", "6B4FA0")
tabela(ws, "Corrigir", ["OP", "Material", "Metros", "O que está errado", "Ação"], SAP, [22, 13, 9, 70, 52], num=(2,), estilo="TableStyleMedium4")
ws = nova(wb, "6 Saldo por material", "6 · Cada metro da PROD-GR-HOSE e o seu dono", "Saldo de 02/12 10:34 (export). Livre = produção e refugo; o resto é bloqueado, inspeção ou documento.", "2E7D32")
lin = []
for (m, g), (q, d) in sorted(sal.items(), key=lambda x: -x[1][0]):
    if q < 0.5: continue
    e, s = EXPL.get(m, ("Antigo: sem movimento; ver a aba 4 do relatório de 26/11", "Antigo")) if g == "Livre" else (f"{g} desde {d:%d/%m/%Y}", g)
    lin.append((m, g, round(q, 2), f"{d:%d/%m/%Y}", e, s))
tabela(ws, "Saldo", ["Material", "Tipo", "Metros", "Última entrada", "Explicação", "Situação"], lin, [16, 12, 11, 14, 72, 18], num=(2,), total=(2,), estilo="TableStyleMedium7")
wb.save(SAIDA); print(SAIDA.name, round(sum(x[2] for x in lin), 1), "m;", "preso", round(sum(x[3] for x in PRESO), 1), "trânsito", round(sum(x[3] for x in TRANS), 1))
