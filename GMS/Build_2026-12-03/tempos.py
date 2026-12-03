"""MEL-132 Tempos por tipo aplicado no pacote out/app (JSON dos controles + Src .pa.yaml).
Cada troca tem contagem esperada; qualquer diferença aborta antes de gravar."""
import json, os, re, sys
S = sys.argv[1]; A = f"{S}/out/app"

MH = "If(Coalesce(ThisItem.MetaHora, 0) > 0, 60 / ThisItem.MetaHora, fx_TempoMinPc(ThisItem.PN, varCelulaMontagem))"
TROCAS = {
 "scr_Montagem_HoraHora": [
  ("{_t: LookUp(Tempos, Material = Upper(Trim(txt_prod_pn_m_1.Text))).TempoMinPc}",
   "{_t: fx_TempoMinPc(txt_prod_pn_m_1.Text, varCelulaMontagem)}", 1),
  ("{_t: LookUp(Tempos, Material = Upper(Trim(ThisItem.PN))).TempoMinPc}", "{_t: " + MH + "}", 3),
  ("If(Coalesce(_t, 0) <= 0, -1, ThisItem.QtdOT * _t)", "If(Coalesce(_t, 0) <= 0, -1, Round(ThisItem.QtdOT * _t, 6))", 2),
  ("RoundDown(ThisItem.QtdOT * _t, 0)", "RoundDown(Round(ThisItem.QtdOT * _t, 6), 0)", 3),
  ("_t: Coalesce(LookUp(Tempos, Material = Upper(Trim(ThisItem.PN))).TempoMinPc, 0)", "_t: Coalesce(" + MH + ", 0)", 1),
  ("{_t: LookUp(Tempos, Material = Upper(Trim(varPNAtivo.PN))).TempoMinPc}",
   "{_t: If(Coalesce(varPNAtivo.MetaHora, 0) > 0, 60 / varPNAtivo.MetaHora, fx_TempoMinPc(varPNAtivo.PN, varCelulaMontagem))}", 1),
  ("RoundDown(varPNAtivo.QtdOT * _t, 0)", "RoundDown(Round(varPNAtivo.QtdOT * _t, 6), 0)", 1),
 ],
 "scr_selecaosetor_Montagem": [
  ("Coalesce(LookUp(Tempos, Material = Upper(Trim(_f.PN))).TempoMinPc, 0)",
   "Coalesce(If(Coalesce(_f.MetaHora, 0) > 0, 60 / _f.MetaHora, fx_TempoMinPc(_f.PN, _c.Celula)), 0)", 1),
  ("RoundDown(_f.QtdOT * _t, 0)", "RoundDown(Round(_f.QtdOT * _t, 6), 0)", 1),
  (re.compile(r"(\r?\n)([ \t]*)InicioEm:(\s*)_r\.InicioEm(?=\s*\r?\n\s*\})"),
   lambda m: f"{m.group(1)}{m.group(2)}InicioEm:{m.group(3)}_r.InicioEm,{m.group(1)}{m.group(2)}MetaHora:{m.group(3)}_r.MetaHora", 1),
 ],
}
BLOCO = ("// Tempo padrão por PN e célula (min/peça; na célula BUNDLE, min/bundle). Fonte: lista Tempos_Montagem,\r\n"
 "// mantida pelo fluxo GMS_Tempos_Sync a partir das abas Tempos Montagem, Tempos Corte e Tempos bundle do\r\n"
 "// PN prod time.xlsx. CORTE-* lê o tempo de corte, BUNDLE o de bundle, o resto o de montagem. Sem tempo: Blank().\r\n"
 "// [v3.0.22] Lê fonte (exceção ao item 4 do cabeçalho, como fx_VelocidadeTeorica); fora de propriedade de pintura (lição 4.4).\r\n"
 "fx_TipoTempo(celula: Text): Text =\r\n"
 "    If(StartsWith(Upper(celula), \"CORTE\"), \"CORTE\", Upper(celula) = \"BUNDLE\", \"BUNDLE\", \"MONTAGEM\");\r\n"
 "fx_TempoMinPc(pn: Text, celula: Text): Number =\r\n"
 "    With({_m: Upper(Trim(pn)), _k: fx_TipoTempo(celula)},\r\n"
 "        LookUp(Tempos_Montagem, Material = _m && Tipo = _k).TempoMinPc);\r\n\r\n")
ANCORA = "// Motivo que NÃO é parada"
CAB_V = "App.Formulas · v3.0.19 · 2026-11-13"
CAB_N = "App.Formulas · v3.0.22 · 2026-12-03"
NOTA = ("//  [v3.0.22] = v3.0.19 publicada + fx_TipoTempo e fx_TempoMinPc (MEL-132, tempos por tipo da célula).\r\n"
        "//  A v3.0.20 (MEL-280) e a v3.0.21 entregues não estão aqui: ver Telas/_aguarda_publicar/.\r\n")
TROCAS["App"] = [
  (ANCORA, BLOCO + ANCORA, 1),
  (CAB_V + "\r\n", CAB_N + "\r\n" + NOTA, 1),
]

def aplicar(txt, lista, onde, contagem):
    for i, (old, new, n) in enumerate(lista):
        if isinstance(old, str):
            c = txt.count(old); txt = txt.replace(old, new)
        else:
            txt, c = old.subn(new, txt)
        contagem[(onde, i)] = contagem.get((onde, i), 0) + c
    return txt

def esc_yaml(s):  # formato do App.pa.yaml (string entre aspas, \r\n escapado)
    return s.replace("\\", "\\\\").replace('"', '\\"').replace("\r\n", "\\r\\n")

# 1) JSON dos controles
mapa = {}
for f in os.listdir(f"{A}/Controls"):
    d = json.load(open(f"{A}/Controls/{f}", encoding="utf-8-sig"))
    mapa[d["TopParent"]["Name"]] = (f, d)
cj, cy = {}, {}
saida_json = {}
for scr, lista in TROCAS.items():
    f, d = mapa[scr]
    def anda(c):
        for r in c.get("Rules", []):
            r["InvariantScript"] = aplicar(r["InvariantScript"], lista, scr, cj)
        for k in c.get("Children", []): anda(k)
    anda(d["TopParent"]); saida_json[f] = d
# 2) Src .pa.yaml
saida_yaml = {}
for scr, lista in TROCAS.items():
    p = f"{A}/Src/{scr}.pa.yaml"; t = open(p, encoding="utf-8-sig", newline="").read()
    if scr == "App":
        lista = [(esc_yaml(o), esc_yaml(n), k) for o, n, k in lista]
    else:
        lista = [(o, n, k) if isinstance(o, str) else (re.compile(o.pattern.replace(r"(\r?\n)", r"(\r?\n)")), n, k) for o, n, k in lista]
    saida_yaml[p] = aplicar(t, lista, scr, cy)
erro = False
for scr, lista in TROCAS.items():
    for i, (_, _, n) in enumerate(lista):
        a, b = cj.get((scr, i), 0), cy.get((scr, i), 0)
        ok = a == n and b == n
        erro |= not ok
        print(f"{'OK ' if ok else 'ERRO'} {scr} troca {i+1}: json {a} yaml {b} (esperado {n})")
if erro: sys.exit("abortado, nada gravado")
for f, d in saida_json.items():
    json.dump(d, open(f"{A}/Controls/{f}", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
for p, t in saida_yaml.items():
    open(p, "w", encoding="utf-8", newline="").write(t)
print("gravado")
