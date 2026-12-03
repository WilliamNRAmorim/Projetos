# Relatorio_ProdHose_2026-12-03.xlsx: saldo de 03/12 11:35 x pallets do GMS x MB51 (salvo 03/12 cedo; 03/12 completado pelos lances do GMS).
# Contas por material: saldo de hoje = saldo de 02/12 + entrou (lances/MB51) - saiu (pallets inteiros) + refugo novo (somas exatas a 0,1 m, salvo onde diz ambiguo).
import openpyxl
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.table import Table, TableStyleInfo

AQUI = Path(__file__).resolve().parent
EXP = AQUI.parent / "Analises" / "ProdHose_Teste" / "EXPORT_20261203_153514.xlsx"
SAIDA = AQUI / "Relatorio_ProdHose_2026-12-03.xlsx"

PRESO = [  # OP, material, pallets, metros, impresso, horas ate 11:35 de 03/12, como sei
    ("30975703, 06, 07, 08, 10 e 09", "EC215-06LRL", "669-702", 3948.0, "30/11 15:51 a 01/12 07:56", "52 a 67 h", "Nada saiu. Saldo 5.849,4 = 3.976,6 de ontem + 709,6 + 663,2 + 519,0 de hoje − 19,0 (aba 5)"),
    ("30993736, 30993738, 30993737 e 30993734", "EC215-12LRL", "635-654", 1576.4, "28/11 17:34 a 29/11 22:52", "85 a 114 h", "Saldo 1.602,0 igual há 3 fotos"),
    ("31003720 a 31004427 (10 OPs)", "GH493-10", "659-722", 1062.4, "30/11 09:45 a 02/12 07:46", "28 a 74 h", "Saíram 409,9 m (não fecha com pallet inteiro). Os 1.062,4 que ficaram são todos de mais de 1 dia útil. Achar no físico quais"),
    ("30900112", "HC101-6", "598", 665.5, "26/11 16:31", "163 h", "Saldo 669,2 igual. Provável"),
    ("30798703", "HC139-7", "633", 646.4, "28/11 12:47", "119 h", "Saldo 652,4 igual"),
    ("30933873", "FC735-06", "655", 631.5, "30/11 00:36", "83 h", "Saldo 658,8 igual"),
    ("31015429", "EC215-08LRL", "711-716", 513.4, "01/12 20:25 a 22:00", "38 h", "Novo preso: a transferência de hoje 08:30 levou o resto e deixou este"),
    ("30915507", "2556-6", "657", 507.1, "30/11 04:02", "80 h", "Saiu o 820,4 de ontem; este ficou (saldo 518,9 = 2,7 + 507,1 + 9,1 de refugo)"),
    ("Antigos de 30/11 e 01/12", "GH781-8", "656-694", 376.8, "30/11 03:03 a 01/12 03:08", "56 a 80 h", "Saíram 3.778,9 m; ficaram 830,6 de produção. Mesmo se os 453,8 de ontem estiverem aí, pelo menos 376,8 são antigos. Não fecha com pallet inteiro: achar no físico"),
]
TRANS = [
    ("30975711", "EC215-06LRL", "724-728", 709.6, "02/12 14:15 a 16:26", "Pallet 724 (nº1) repete os outros. Transferir hoje"),
    ("31032132 e 30975712", "EC215-06LRL", "753-759", 1182.2, "03/12 08:15 a 10:53", "30975712 ainda produzindo; 519,0 no saldo"),
    ("31015430, 31032139, 31015428, 31032137", "EC215-08LRL", "729-752", 2040.6, "02/12 16:33 a 03/12 07:55", "Saldo 3.600,8 = 1.024,6 antigos + 513,4 presos + 2.040,6 + 22,2 de refugo. Pallet 1 de cada OP repete os outros"),
    ("31031760", "GH493-6", "760", 653.7, "03/12 11:31", "Produção de hoje"),
    ("30974821 (provável)", "GH781-8", "733", 453.8, "02/12 17:21", "Pode ser parte dos 830,6 que ficaram (aba 1)"),
]
REP = [  # novos desde 02/12: pallet 1 com a OP inteira e os outros por cima
    ("30975711", "EC215-06LRL", 709.6, 1348.0, "724 (nº1) e 725-728"),
    ("31015430", "EC215-08LRL", 520.3, 1060.6, "729 (nº1) e 730-735"),
    ("31032139", "EC215-08LRL", 487.6, 912.2, "736 (nº1) e 737, 740-742"),
    ("31015428", "EC215-08LRL", 510.0, 947.5, "743 (nº1) e 744-747"),
    ("31032137", "EC215-08LRL", 522.5, 911.6, "748 (nº1) e 749-752"),
    ("31032132", "EC215-06LRL", 663.2, 1128.8, "753 (nº1) e 754-756"),
    ("30975712", "EC215-06LRL", 713.6, 1146.5, "757 (nº1) e 758, 759, 761"),
]
SAP = [
    ("30974840", "GH781-12", 79.5, "Confirmado hoje: o pallet saiu e ficaram 92,3 = 79,5 (SAP sem lance no GMS) + 12,8 de refugo", "Apontar o lance no GMS ou estornar no SAP"),
    ("31004426", "GH493-10", 112.0, "SAP 427,1; GMS 315,1", "Apontar no GMS ou estornar no SAP"),
    ("30842509 / 30933873", "FC735-06", 205.0, "OP trocada (item 432 da conferência)", "Estornar e relançar"),
    ("30975703 / 30975706", "EC215-06LRL", 22.8, "OP trocada (itens 434 e 435)", "Estornar e relançar"),
    ("30914999 / 30899877", "GH781-4", 189.9, "OP trocada e 6,9 m a mais no SAP (item 433)", "Conferir lance a lance"),
    ("—", "EC215-06LRL", 19.0, "Saldo 19,0 m abaixo da conta (estorno ou baixa sem lance no GMS)", "Conferir no MB51 de amanhã"),
]
EXPL = {
    "EC215-06LRL": ("3.948,0 presos (aba 1) + 28,6 de refugo + 709,6 de ontem + 1.182,2 de hoje (aba 2) − 19,0", "PRESO + trânsito"),
    "EC215-08LRL": ("1.024,6 antigos + 513,4 presos (aba 1) + 2.040,6 em trânsito (aba 2) + 22,2 de refugo", "Antigo + PRESO + trânsito"),
    "GH493-10": ("34,5 antigos + 1.062,4 de pallets de 30/11 a 02/12 (aba 1)", "PRESO"), "EC215-12LRL": ("Produção de 28 e 29/11 + 25,6 de refugo (aba 1)", "PRESO"),
    "GH781-8": ("120,7 antigos e refugo + 830,6 de produção (aba 1 e 2)", "PRESO / trânsito"),
    "HC101-6": ("Pallet 598 de 26/11 (aba 1)", "PRESO (provável)"), "FC735-06": ("Pallet 655 de 30/11 + 27,3 de refugo (aba 1)", "PRESO"),
    "HC139-7": ("Pallet 633 de 28/11 + 6,0 de refugo (aba 1)", "PRESO"), "2556-6": ("2,7 antigos + pallet 657 de 30/11 (aba 1) + 9,1 de refugo", "PRESO"),
    "GH493-6": ("Pallet 760 de hoje (aba 2)", "Trânsito"), "EC215-10L": ("Entrou entre 02/12 14:34 e hoje com entrada SAP de 19/10: não é produção. Veio de outro lugar (aba 7)", "VERIFICAR"),
    "FC735-12": ("277,9 antigos + 14,2 + 15,4 de refugo (saiu o 1.178,4 de 01/12)", "Antigo + refugo"),
    "2556-8": ("147,4 antigos + 2,1 + 8,5 de refugo (saiu o 481,8 de 01/12)", "Antigo + refugo"),
    "GH781-12": ("79,5 do SAP sem lance no GMS (aba 5) + 12,8 de refugo", "Acerto SAP + refugo"),
    "GH781-6": ("13,6 antigos + 5,0 de refugo (saiu o 696,3)", "Antigo + refugo"), "GH681-12": ("17,0 de refugo antigo + 5,7 de hoje (saiu o 397,4)", "Refugo"),
    "GH781-4": ("207,4 antigos + 40,3 de refugo + 6,9 a mais no SAP", "Antigo + refugo"), "GH493-16": ("106,8 antigos + 47,3 de refugo", "Antigo + refugo"),
    "GH493-8": ("110,9 antigos + 30,5 + 6,4 de refugo (o 498,1 de ontem entrou e saiu)", "Antigo + refugo"), "GH493-12": ("Antigo", "Antigo"), "EC215-12L": ("Refugo de 27/11", "Refugo"), "EC115-12L": ("Refugo de 27/11", "Refugo"),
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
ws = nova(wb, "1 Preso", "1 · Produção boa parada há mais de 1 dia útil", "Saldo de 03/12 11:35. A Logística transferiu às 08:30 a produção de 01 e 02/12, mas deixou os pallets antigos. Quem: Logística; Cabine confirma o packlist.", "E2000F")
r = tabela(ws, "Preso", ["OP", "Material", "Pallets (registro)", "Metros", "Impresso", "No depósito", "Como sei"], PRESO, [26, 13, 14, 10, 22, 11, 80], num=(3,), total=(3,))
ws.cell(r + 2, 1, "GH493-10 e GH781-8: o total é exato, mas várias combinações de pallets fecham. As OPs de EC215-06LRL, EC215-08LRL e EC215-12LRL têm o pallet 1 com a OP inteira (aba 4).").font = Font(size=10, color="6B6B69")
ws = nova(wb, "2 Em trânsito", "2 · Produção de ontem e hoje ainda no depósito", "Dentro de 1 dia útil. Se estiver no saldo amanhã, vai para a aba 1.", "1F5FA8")
tabela(ws, "Transito", ["OP", "Material", "Pallets (registro)", "Metros", "Impressos", "Leitura"], TRANS, [34, 13, 16, 10, 24, 80], num=(3,), total=(3,))
ws = nova(wb, "3 Refugo novo", "3 · Refugo novo de hoje (provável) ainda no saldo", "O MB51 salvo hoje cedo ainda não tem. São as sobras de cada material depois que o pallet inteiro saiu. Quem: Qualidade / SAP.", "C27400")
RF = [("EC215-08LRL", 22.2), ("FC735-12", 15.4), ("GH781-12", 12.75), ("2556-8", 8.5), ("2556-6", 8.0), ("GH493-8", 6.4), ("GH681-12", 5.7), ("GH781-6", 5.0)]
r = tabela(ws, "RefugoNovo", ["Material", "Refugo novo (m)"], RF, [16, 18], num=(1,), total=(1,), estilo="TableStyleMedium3")
ws.cell(r + 2, 1, "O refugo de 26/11 a 01/12 continua na aba 3 do relatório de 02/12. Confirmar estes no MB51 de amanhã (usuários U452021/U445131).").font = Font(size=10, color="6B6B69")
ws = nova(wb, "4 Packlist repetido", "4 · Packlist repetido em 02 e 03/12", "Mesmo defeito em todas as OPs de EC215: pallet 1 com a OP inteira e os outros por cima. A tela v0.4.4 ainda não foi colada. Quem: Cabine e Logística.", "E2000F")
tabela(ws, "Repetido", ["OP", "Material", "Metros da OP", "Soma dos registros", "Registros"], REP, [11, 13, 11, 13, 40], num=(2, 3), total=(2, 3))
ws = nova(wb, "5 Corrigir no SAP", "5 · Lançamento errado no SAP", "Quem: SAP / PCP e Cabine.", "6B4FA0")
tabela(ws, "Corrigir", ["OP", "Material", "Metros", "O que está errado", "Ação"], SAP, [22, 13, 9, 80, 40], num=(2,), estilo="TableStyleMedium4")
ws = nova(wb, "6 Saldo por material", "6 · Cada metro da PROD-GR-HOSE e o seu dono", "Saldo de 03/12 11:35 (export). Livre = produção e refugo; o resto é bloqueado, inspeção ou documento.", "2E7D32")
lin = []
for (m, g), (q, d) in sorted(sal.items(), key=lambda x: -x[1][0]):
    if q < 0.5: continue
    e, s = EXPL.get(m, ("Antigo: sem movimento; ver a aba 4 do relatório de 26/11", "Antigo")) if g == "Livre" else (f"{g} desde {d:%d/%m/%Y}", g)
    lin.append((m, g, round(q, 2), f"{d:%d/%m/%Y}", e, s))
tabela(ws, "Saldo", ["Material", "Tipo", "Metros", "Última entrada", "Explicação", "Situação"], lin, [16, 12, 11, 14, 80, 22], num=(2,), total=(2,), estilo="TableStyleMedium7")
ws = nova(wb, "7 Entrada estranha", "7 · Entrou no depósito sem ser produção", "A regra é não entrar mais nada. Quem: Logística explica de onde veio.", "E2000F")
tabela(ws, "Estranha", ["Material", "Metros", "Entrada SAP", "Leitura"], [("EC215-10L", 236.1, "19/10/2026 16:33", "Não estava em 02/12 14:34. Entrou com data de entrada antiga: foi devolvido ou movido para a PROD-GR-HOSE. Não tem lance no GMS desde então")], [14, 10, 18, 90], num=(1,))
wb.save(SAIDA); print(SAIDA.name, round(sum(x[2] for x in lin), 1), "m;", "preso", round(sum(x[3] for x in PRESO), 1), "trânsito", round(sum(x[3] for x in TRANS), 1))
