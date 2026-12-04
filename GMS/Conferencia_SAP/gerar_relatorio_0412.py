# Relatorio_ProdHose_2026-12-04.xlsx: saldo de 04/12 10:09 x pallets do GMS x MB51 (salvo 04/12 cedo).
# Contas por material: saldo de hoje = saldo de 02/12 + entrou (lances/MB51) - saiu (pallets inteiros) + refugo novo (somas exatas a 0,1 m, salvo onde diz ambiguo).
import openpyxl
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.table import Table, TableStyleInfo

AQUI = Path(__file__).resolve().parent
EXP = AQUI.parent / "Analises" / "ProdHose_Teste" / "EXPORT_20261204_140956.xlsx"
SAIDA = AQUI / "Relatorio_ProdHose_2026-12-04.xlsx"

PRESO = [  # OP, material, pallets, metros, impresso, horas ate 10:09 de 04/12, como sei
    ("30975703 a 30975710, 30975711 e 31032132", "EC215-06LRL", "669-702, 724-728, 753-756", 5320.8, "30/11 15:51 a 03/12 09:24", "25 a 90 h", "Nada de EC215-06LRL saiu desde 01/12. Saldo 8.103,8 fecha exato com o MB51 (produção + 51,7 de refugo)"),
    ("31015429, 31015430, 31032139, 31015428, 31032137", "EC215-08LRL", "711-752", 2553.8, "01/12 22:00 a 03/12 07:55", "26 a 60 h", "Nada de EC215-08LRL saiu desde 01/12"),
    ("30993736, 30993738, 30993737 e 30993734", "EC215-12LRL", "635-654", 1576.4, "28/11 17:34 a 29/11 22:52", "107 a 137 h", "Saldo 1.602,0 igual há 4 fotos"),
    ("31003720 a 31004427 (9 OPs)", "GH493-10", "659-722", 1031.6, "30/11 09:45 a 02/12 07:46", "50 a 96 h", "Saldo 1.096,9 = 34,5 antigos + 30,8 de refugo de 03/12 + 1.031,6. Ontem saiu 440,7 (provável 31004427). Achar no físico quais ficaram"),
    ("30900112", "HC101-6", "598", 665.5, "26/11 16:31", "186 h", "Saldo 669,2 igual. Provável"),
    ("30933873", "FC735-06", "655", 631.5, "30/11 00:36", "106 h", "Saldo 658,8 igual"),
    ("Antigos de 30/11 e 01/12", "GH781-8", "658-694", 309.8, "30/11 a 01/12", "79 a 103 h", "Saiu o pallet 656 (510,3). Sobram 309,8 m de produção que não fecham com nenhum pallet inteiro: achar no físico"),
]
TRANS = [
    ("30975712, 31032131, 31032134, 31032285", "EC215-06LRL", "757-789", 2702.7, "03/12 12:36 a 04/12 06:56", "Valor do SAP. Pallet 1 de cada OP repete os outros (aba 4)"),
    ("31032281, 31032138, 31032287, 31032288", "EC215-08LRL", "767-797", 1887.8, "03/12 16:41 a hoje", "31032288 ainda produzindo"),
    ("31014798 e 31014797", "GH493-8", "769, 776, 779", 574.5, "03/12 17:28 a 20:33", "Entraram 991,1 (SAP) e saíram 416,6: não fecha com pallet inteiro. O 779 repete parte do 776"),
    ("31032128", "GH681-12", "785", 397.7, "03/12 22:06", "Transferir hoje"),
    ("30974833", "FC735-08", "—", 175.0, "hoje", "Produção de hoje (149,5 no GMS até 09:51)"),
]
REP = [
    ("31032131", "EC215-06LRL", 664.5, 1195.1, "762 (nº1) e 763-766"),
    ("31032281", "EC215-08LRL", 519.4, 849.4, "767 (nº1) e 768, 770, 771"),
    ("31032138", "EC215-08LRL", 514.8, 843.2, "772 (nº1) e 773-775"),
    ("31014797", "GH493-8", 461.6, 729.9, "776 (nº1) e 779"),
    ("31032134", "EC215-06LRL", 669.8, 1269.8, "777 (nº1) e 778, 780-782"),
    ("31032285", "EC215-06LRL", 694.0, 1295.3, "783 (nº1) e 784, 786-789"),
    ("31032287", "EC215-08LRL", 513.1, 937.9, "790 (nº1) e 791-794"),
]
SAP = [
    ("31032285 / 31064096", "EC215-06LRL", 324.4, "NOVO: 6 lances da 31032285 lançados na OP 31064096, que não tem nada no GMS (e 101,7 no SAP × 101,0 no GMS)", "Estornar na 31064096 e lançar na 31032285"),
    ("30975712", "EC215-06LRL", 39.9, "NOVO: o primeiro lance (39,9) está no GMS e não está no SAP (GMS 713,6 × SAP 673,7)", "Lançar no SAP ou apagar no GMS"),
    ("31014798", "GH493-8", 20.0, "NOVO: SAP 529,5 × GMS 509,5; o SAP tem um lance de 20,0 que o GMS não tem", "Apontar no GMS ou estornar no SAP"),
    ("30974840", "GH781-12", 79.5, "SAP 400,6 × GMS 321,1; sobrou no saldo", "Apontar o lance no GMS ou estornar no SAP"),
    ("31004426", "GH493-10", 112.0, "SAP 427,1 × GMS 315,1", "Apontar no GMS ou estornar no SAP"),
    ("30842509 / 30933873", "FC735-06", 205.0, "OP trocada (item 432 da conferência)", "Estornar e relançar"),
    ("30975703 / 30975706", "EC215-06LRL", 22.8, "OP trocada (itens 434 e 435)", "Estornar e relançar"),
    ("30914999 / 30899877", "GH781-4", 189.9, "OP trocada e 6,9 m a mais no SAP (item 433)", "Conferir lance a lance"),
]
ESTRANHA = [
    ("EC215-08L", 529.0, "Livre, entrada 09/10/2026", "Subiu 529,0 entre ontem 11:35 e hoje 10:09 sem produção (o GMS não produz EC215-08L desde então e o MB51 não tem entrada). Veio de outro lugar"),
    ("EC215-10L", 443.8, "Inspeção (QI), entrada 02/06/2026", "Apareceu hoje em estoque de inspeção, com entrada de junho. Veio de outro lugar"),
    ("EC215-10L", 236.1, "Livre, entrada 19/10/2026", "Entrou ontem; continua lá"),
]
EXPL = {
    "EC215-06LRL": ("3.948,0 + 709,6 + 663,2 presos (aba 1) + 2.702,7 em trânsito (aba 2) + 80,3 de refugo", "PRESO + trânsito"),
    "EC215-08LRL": ("1.024,6 antigos + 2.553,8 presos (aba 1) + 1.887,8 em trânsito (aba 2) + 35,2 de refugo", "Antigo + PRESO + trânsito"),
    "GH493-10": ("34,5 antigos + 30,8 de refugo + 1.031,6 presos (aba 1)", "PRESO"), "EC215-12LRL": ("Produção de 28 e 29/11 + 25,6 de refugo (aba 1)", "PRESO"),
    "GH781-8": ("74,5 antigos + 56,7 de refugo + 309,8 de produção sem pallet que feche (aba 1)", "PRESO (ambíguo)"),
    "HC101-6": ("Pallet 598 de 26/11 (aba 1)", "PRESO (provável)"), "FC735-06": ("Pallet 655 de 30/11 + 27,3 de refugo (aba 1)", "PRESO"),
    "HC139-7": ("Refugo (o pallet 633 saiu hoje)", "Refugo"), "2556-6": ("2,7 antigos + 9,1 de refugo (o pallet 657 saiu hoje)", "Antigo + refugo"),
    "GH493-6": ("Refugo de 03/12 (o pallet 760 saiu hoje)", "Refugo"),
    "GH493-8": ("110,9 antigos + 66,3 de refugo + 574,5 de 31014797/98 (aba 2)", "Trânsito"),
    "GH681-12": ("24,7 de refugo + pallet 785 (aba 2)", "Trânsito"), "FC735-08": ("222,8 antigos + 175,0 de hoje (aba 2)", "Antigo + trânsito"),
    "EC215-08L": ("98,4 antigos + 529,0 que entraram hoje sem produção (aba 7)", "VERIFICAR"),
    "EC215-10L": ("Entrou sem produção: 236,1 livre e 443,8 em inspeção (aba 7)", "VERIFICAR"),
    "FC735-12": ("277,9 antigos + 29,6 de refugo", "Antigo + refugo"),
    "2556-8": ("147,4 antigos + 10,6 de refugo", "Antigo + refugo"),
    "GH781-12": ("79,5 do SAP sem lance no GMS (aba 5) + 12,8 de refugo", "Acerto SAP + refugo"),
    "GH781-6": ("13,6 antigos + 4,9 de refugo", "Antigo + refugo"),
    "GH781-4": ("207,4 antigos + 43,1 de refugo + 6,9 a mais no SAP", "Antigo + refugo"), "GH493-16": ("26,8 antigos (saíram 80,0 hoje) + 47,3 de refugo", "Antigo + refugo"),
    "GH493-12": ("Antigo", "Antigo"), "EC215-12L": ("Refugo de 27/11", "Refugo"), "EC115-12L": ("Refugo de 27/11", "Refugo"),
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
ws = nova(wb, "1 Preso", "1 · Produção boa parada há mais de 1 dia útil", "Saldo de 04/12 10:09. Hoje saíram 2556-6, HC139-7, um pallet de GH781-8 e o GH493-6, mas NADA de EC215 desde 01/12. Quem: Logística; Cabine confirma o packlist.", "E2000F")
r = tabela(ws, "Preso", ["OP", "Material", "Pallets (registro)", "Metros", "Impresso", "No depósito", "Como sei"], PRESO, [26, 13, 14, 10, 22, 11, 80], num=(3,), total=(3,))
ws.cell(r + 2, 1, "GH493-10 e GH781-8: o total é exato, mas não dá para saber pelo saldo quais pallets ficaram. As OPs de EC215 têm o pallet 1 com a OP inteira (aba 4): transferir só os pallets 2, 3, 4… ou só o 1.").font = Font(size=10, color="6B6B69")
ws = nova(wb, "2 Em trânsito", "2 · Produção de ontem e hoje ainda no depósito", "Dentro de 1 dia útil. Se estiver no saldo amanhã, vai para a aba 1.", "1F5FA8")
tabela(ws, "Transito", ["OP", "Material", "Pallets (registro)", "Metros", "Impressos", "Leitura"], TRANS, [34, 13, 16, 10, 24, 80], num=(3,), total=(3,))
ws = nova(wb, "3 Refugo novo", "3 · Refugo de 03 e 04/12 no saldo (MB51)", "Lido do MB51 (usuários U452021/U445131). Os valores que ontem eram prováveis bateram todos. Quem: Qualidade / SAP.", "C27400")
RF = [("EC215-06LRL", 51.65), ("EC215-08LRL", 35.2), ("GH493-8", 35.8), ("GH493-10", 30.8), ("FC735-12", 15.4), ("GH781-12", 12.75), ("GH781-8", 10.5), ("GH493-6", 10.1), ("2556-8", 8.5), ("2556-6", 8.0), ("GH681-12", 7.7), ("GH781-6", 4.9), ("GH781-4", 2.8)]
r = tabela(ws, "RefugoNovo", ["Material", "Refugo novo (m)"], RF, [16, 18], num=(1,), total=(1,), estilo="TableStyleMedium3")
ws.cell(r + 2, 1, "O refugo de 26/11 a 01/12 continua na aba 3 do relatório de 02/12.").font = Font(size=10, color="6B6B69")
ws = nova(wb, "4 Packlist repetido", "4 · Packlist repetido em 03 e 04/12", "Mais 7 OPs (EC215 e GH493-8): pallet 1 com a OP inteira e os outros por cima. A tela v0.4.4 ainda não foi colada. Quem: Cabine e Logística.", "E2000F")
tabela(ws, "Repetido", ["OP", "Material", "Metros da OP", "Soma dos registros", "Registros"], REP, [11, 13, 11, 13, 40], num=(2, 3), total=(2, 3))
ws = nova(wb, "5 Corrigir no SAP", "5 · Lançamento errado no SAP", "Quem: SAP / PCP e Cabine.", "6B4FA0")
tabela(ws, "Corrigir", ["OP", "Material", "Metros", "O que está errado", "Ação"], SAP, [22, 13, 9, 80, 40], num=(2,), estilo="TableStyleMedium4")
ws = nova(wb, "6 Saldo por material", "6 · Cada metro da PROD-GR-HOSE e o seu dono", "Saldo de 04/12 10:09 (export). Livre = produção e refugo; o resto é bloqueado, inspeção ou documento.", "2E7D32")
lin = []
for (m, g), (q, d) in sorted(sal.items(), key=lambda x: -x[1][0]):
    if q < 0.5: continue
    e, s = EXPL.get(m, ("Antigo: sem movimento; ver a aba 4 do relatório de 26/11", "Antigo")) if g == "Livre" else (f"{g} desde {d:%d/%m/%Y}", g)
    lin.append((m, g, round(q, 2), f"{d:%d/%m/%Y}", e, s))
tabela(ws, "Saldo", ["Material", "Tipo", "Metros", "Última entrada", "Explicação", "Situação"], lin, [16, 12, 11, 14, 80, 22], num=(2,), total=(2,), estilo="TableStyleMedium7")
ws = nova(wb, "7 Entrada estranha", "7 · Entrou no depósito sem ser produção", "A regra é não entrar mais nada. Quem: Logística explica de onde veio.", "E2000F")
tabela(ws, "Estranha", ["Material", "Metros", "Estoque", "Leitura"], ESTRANHA, [14, 10, 26, 90], num=(1,))
wb.save(SAIDA); print(SAIDA.name, round(sum(x[2] for x in lin), 1), "m;", "preso", round(sum(x[3] for x in PRESO), 1), "trânsito", round(sum(x[3] for x in TRANS), 1))
