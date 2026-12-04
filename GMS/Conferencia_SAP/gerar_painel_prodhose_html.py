# Painel HTML da PROD-GR-HOSE (um arquivo, sem internet). Dados de 04/12/2026 10:09 (relatorio do dia).
from pathlib import Path
from html import escape as e

SAIDA = Path(__file__).resolve().parent / "Painel_ProdHose_2026-12-04.html"
FOTOS = [("18/11", 8579.2), ("19/11", 10540.9), ("23/11", 5015.7), ("24/11", 5311.9), ("25/11", 5320.8), ("26/11", 8892.8), ("01/12", 18122.3), ("02/12", 22987.2), ("03/12", 19846.8), ("04/12", 23768.8)]
PRESO = [("EC215-06LRL", "30975703 a 30975711 e 31032132", 5320.8, "30/11 15:51 a 03/12 09:24", "exato"),
         ("EC215-08LRL", "31015429 a 31032137 (5 OPs)", 2553.8, "01/12 22:00 a 03/12 07:55", "exato"),
         ("EC215-12LRL", "30993734/36/37/38", 1576.4, "28 e 29/11", "exato"),
         ("GH493-10", "9 OPs (31003720 a 31004431)", 1031.6, "30/11 a 02/12 07:46", "total exato, OP ambígua"),
         ("HC101-6", "30900112", 665.5, "26/11 16:31", "provável"),
         ("FC735-06", "30933873", 631.5, "30/11 00:36", "exato"),
         ("GH781-8", "antigos de 30/11 e 01/12", 309.8, "30/11 a 01/12", "não fecha com pallet")]
TRANS = [("EC215-06LRL", 2702.7, "03/12 12:36 a 04/12 06:56 (4 OPs)"), ("EC215-08LRL", 1887.8, "03/12 16:41 a hoje (4 OPs)"), ("GH493-8", 574.5, "03/12 17:28 a 20:33 (ambíguo)"),
         ("GH681-12", 397.7, "03/12 22:06"), ("FC735-08", 175.0, "hoje")]
SAP = [("31032285 / 31064096", "EC215-06LRL", "NOVO: 324,4 m lançados na OP errada"), ("30975712", "EC215-06LRL", "NOVO: lance de 39,9 m no GMS e não no SAP"),
       ("31014798", "GH493-8", "NOVO: SAP 20,0 m acima do GMS"), ("30974840", "GH781-12", "SAP 79,5 m acima do GMS"), ("31004426", "GH493-10", "SAP 112,0 m acima do GMS"),
       ("30842509 / 30933873", "FC735-06", "205,0 m na OP trocada"), ("30975703 / 30975706", "EC215-06LRL", "22,8 m na OP trocada"),
       ("30914999 / 30899877", "GH781-4", "OP trocada e 6,9 m a mais no SAP")]
f = lambda v: f"{v:,.1f}".replace(",", "X").replace(".", ",").replace("X", ".")
preso, trans = sum(x[2] for x in PRESO), sum(x[1] for x in TRANS)
mx = max(v for _, v in FOTOS)

css = """
:root{--fundo:#F5F7FA;--card:#FFFFFF;--texto:#0F172A;--suave:#64748B;--borda:#E2E8F0;--marca:#E2231A;--erro:#C0392B;--alerta:#C27400;--ok:#2E7D32;--barra:#2C6FBF;--barra2:#E2231A}
@media (prefers-color-scheme:dark){:root{--fundo:#0F172A;--card:#1E293B;--texto:#F1F5F9;--suave:#94A3B8;--borda:#334155;--barra:#60A5FA}}
*{box-sizing:border-box}body{margin:0;background:var(--fundo);color:var(--texto);font:14px/1.45 "Segoe UI",Arial,sans-serif}
.w{max-width:1100px;margin:0 auto;padding:16px}h1{margin:0;font-size:22px}h2{font-size:16px;margin:26px 0 8px}
.top{border-left:6px solid var(--marca);padding:10px 14px;background:var(--card);border-radius:6px}.sub{color:var(--suave);font-size:12px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:12px}
.k{background:var(--card);border:1px solid var(--borda);border-radius:6px;padding:10px 12px}.k b{display:block;font-size:22px}.k span{color:var(--suave);font-size:12px}
.erro b{color:var(--erro)}.alerta b{color:var(--alerta)}
.aviso{background:var(--card);border:1px solid var(--erro);border-radius:6px;padding:10px 12px;margin-top:12px}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--borda);border-radius:6px;overflow:hidden}
th,td{padding:7px 10px;border-bottom:1px solid var(--borda);text-align:left;vertical-align:top}th{font-size:12px;color:var(--suave);font-weight:600}
td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.wrap{overflow-x:auto}
.bar{display:flex;align-items:center;gap:8px}.bar i{display:block;height:12px;border-radius:2px;background:var(--barra)}.bar i.r{background:var(--barra2)}
.tag{font-size:11px;padding:1px 6px;border-radius:9px;border:1px solid var(--borda);color:var(--suave)}
"""
h = [f"<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>PROD-GR-HOSE 04/12</title><style>{css}</style></head><body><div class='w'>"]
h.append("<div class='top'><h1>PROD-GR-HOSE · 04/12/2026</h1><div class='sub'>Saldo exportado às 10:09 · MB51 de 04/12 cedo · pallets do GMS. Somas exatas por material, salvo onde diz provável ou ambíguo.</div></div>")
h.append("<div class='kpis'>" + "".join(f"<div class='k {c}'><span>{t}</span><b>{v}</b></div>" for t, v, c in [
    ("Saldo total (m)", f(FOTOS[-1][1]), ""), ("Desde ontem (m)", "+" + f(FOTOS[-1][1] - FOTOS[-2][1]), "alerta"),
    ("Produção boa presa > 1 dia útil (m)", f(preso), "erro"), ("Em trânsito ou ambíguo (m)", f(trans), "alerta"), ("Lançamentos para corrigir no SAP", str(len(SAP)), "")]) + "</div>")
h.append("<div class='aviso'><b>Nada de EC215 sai desde 01/12.</b> Hoje saíram 2556-6, HC139-7, um pallet de GH781-8 e o GH493-6 (2.814 m), mas os 7.875 m de EC215-06LRL e EC215-08LRL de 30/11 a 03/12 continuam lá. "
         "<b>Entrou mais coisa que não é produção:</b> 529,0 m de EC215-08L (livre) e 443,8 m de EC215-10L em inspeção, além dos 236,1 de ontem.</div>")
h.append("<h2>Saldo por foto</h2><div class='wrap'><table><tr><th>Foto</th><th>Saldo (m)</th><th style='width:60%'></th></tr>" + "".join(
    f"<tr><td>{d}</td><td class='n'>{f(v)}</td><td><div class='bar'><i style='width:{100 * v / mx:.1f}%'></i></div></td></tr>" for d, v in FOTOS) + "</table></div>")
h.append(f"<h2>Produção boa presa há mais de 1 dia útil · {f(preso)} m</h2><div class='wrap'><table><tr><th>Material</th><th>OP</th><th>Metros</th><th>No depósito desde</th><th>Conta</th><th style='width:24%'></th></tr>" + "".join(
    f"<tr><td><b>{e(m)}</b></td><td>{e(o)}</td><td class='n'>{f(v)}</td><td>{e(d)}</td><td><span class='tag'>{c}</span></td><td><div class='bar'><i class='r' style='width:{100 * v / PRESO[0][2]:.1f}%'></i></div></td></tr>" for m, o, v, d, c in PRESO) + "</table></div>")
h.append(f"<h2>Em trânsito · {f(trans)} m</h2><div class='wrap'><table><tr><th>Material</th><th>Metros</th><th>Impresso</th></tr>" + "".join(
    f"<tr><td>{e(m)}</td><td class='n'>{f(v)}</td><td>{e(d)}</td></tr>" for m, v, d in TRANS) + "</table></div>")
h.append("<h2>Corrigir no SAP</h2><div class='wrap'><table><tr><th>OP</th><th>Material</th><th>O que está errado</th></tr>" + "".join(
    f"<tr><td>{e(o)}</td><td>{e(m)}</td><td>{e(t)}</td></tr>" for o, m, t in SAP) + "</table></div>")
h.append("<h2>Também</h2><ul><li>Packlist repetido em mais 7 OPs de 03 e 04/12. A tela da Finalização v0.4.4 corrige e ainda não foi colada.</li>"
         "<li>O refugo provável de ontem bateu com o MB51. Refugo no saldo de 03 e 04/12: 234 m.</li>"
         "<li>Conferência v1.3.2 pronta, falta publicar.</li>"
         "<li>Detalhe completo: Relatorio_ProdHose_2026-12-04.xlsx e ProdHose_Controle.xlsx.</li></ul>")
h.append("<p class='sub'>Gerado pelo Claude a partir do export da PROD-GR-HOSE, do mb51.xlsx e das listas do GMS. Sem conferência física.</p></div></body></html>")
SAIDA.write_text("".join(h), encoding="utf-8")
print(SAIDA.name, f(preso), f(trans))
