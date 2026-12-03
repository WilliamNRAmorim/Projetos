"""Monta o GMS: base = export publicado de 27/11, sem o gate do kill switch,
+ Montagem (MEL-277 + botao AUW), Painel da Montagem (Voltar pela origem),
+ Catenaria (dropdown da build + MEL-282 do Telas/).
Uso: python montar.py <scratchpad> <pasta Telas>"""
import json, sys, os, re, shutil, glob, copy, collections, yaml

S, TELAS = sys.argv[1], sys.argv[2]
PUB, BLD, OUT = f"{S}/pub27/app", f"{S}/build", f"{S}/out/app"
yaml.SafeLoader.add_constructor("tag:yaml.org,2002:value", lambda l, n: l.construct_scalar(n))
log = []

if os.path.exists(f"{S}/out"):
    shutil.rmtree(f"{S}/out")
shutil.copytree(PUB, OUT)

def jload(p): return json.load(open(p, encoding="utf-8-sig"))
def jsave(p, d):
    with open(p, "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, separators=(",", ":"))

def walk(c, fn, parent=None):
    fn(c, parent)
    for x in c.get("Children", []):
        walk(x, fn, c)

def index(top):
    d = {}
    walk(top, lambda c, p: d.__setitem__(c["Name"], (c, p)))
    return d

# ---------- ids e ordem de publicacao livres no app inteiro ----------
ids, pois = set(), []
cat_by_prop = {}
for f in glob.glob(f"{OUT}/Controls/*.json"):
    def g(c, p):
        ids.add(int(c["ControlUniqueId"])); pois.append(int(c.get("PublishOrderIndex", 0)))
        for r in c.get("Rules", []):
            cat_by_prop.setdefault(r["Property"], r["Category"])
    walk(jload(f)["TopParent"], g)
nxt_id = [max(ids) + 1]
nxt_poi = [max(pois) + 1]
def novo_id():
    v = nxt_id[0]; nxt_id[0] += 1; return str(v)
def novo_poi():
    v = nxt_poi[0]; nxt_poi[0] += 1; return v

def state_names(c):
    return {s if isinstance(s, str) else s.get("InvariantPropertyName") for s in c.get("ControlPropertyState", [])}

def set_rule(c, prop, script, category=None, motivo=""):
    for r in c["Rules"]:
        if r["Property"] == prop:
            if norm(r["InvariantScript"]) == norm(script):
                return False
            r["InvariantScript"] = script
            log.append(f"{c['Name']}.{prop} trocado {motivo}")
            return True
    cat = category or cat_by_prop.get(prop) or ("Behavior" if prop.startswith("On") else "Design")
    c["Rules"].append({"Property": prop, "Category": cat, "InvariantScript": script, "RuleProviderType": "Unknown"})
    if prop not in state_names(c):
        c["ControlPropertyState"].append(prop)
    log.append(f"{c['Name']}.{prop} criado {motivo}")
    return True

def norm(s):
    return "\n".join(l.strip() for l in str(s).splitlines() if l.strip())

def yscript(v):
    s = str(v).replace("\r\n", "\n")
    assert s.startswith("="), s[:40]
    return s[1:]

def copy_rules(dst, src, props, motivo):
    for p in props:
        r = next(r for r in src["Rules"] if r["Property"] == p)
        set_rule(dst, p, r["InvariantScript"], r["Category"], motivo)

# ---------- 1. App: OnStart sem o gate ----------
app_p = f"{OUT}/Controls/1.json"
app = jload(app_p)
on = next(r for r in app["TopParent"]["Rules"] if r["Property"] == "OnStart")
m = re.search(r"If\(varCompostoPermitida,\s*(.*)\)\s*$", on["InvariantScript"], re.S)
miolo = m.group(1).rstrip()
# tira um nivel de indentacao (4 espacos) do miolo
miolo = "\n".join(l[4:] if l.startswith("    ") else l for l in miolo.split("\n"))
on["InvariantScript"] = miolo
log.append("App.OnStart: gate Flow_Composto removido, miolo mantido")
# o AutoRuleBindingString do estado (se houver) acompanha
for st in app["TopParent"]["ControlPropertyState"]:
    if isinstance(st, dict) and st.get("InvariantPropertyName") == "OnStart":
        st["AutoRuleBindingString"] = miolo
jsave(app_p, app)

# ---------- 2. Montagem Hora-Hora ----------
mp = f"{OUT}/Controls/1678.json"
mon = jload(mp); mb = jload(f"{BLD}/Controls/1675.json")
im, ib = index(mon["TopParent"]), index(mb["TopParent"])
# o publicado ja tem a MEL-277 revisada (desconto so do proprio lancamento);
# a build tem a versao anterior (colDescM). Da build so entra o botao da AUW.
MON = {}
for n, props in MON.items():
    copy_rules(im[n][0], ib[n][0], props, "(build: MEL-277)")
# botao do Painel so na AUW: mesmo lugar na lista de filhos que na build
btn = copy.deepcopy(ib["btn_PainelTVSelM_1"][0])
btn["ControlUniqueId"] = novo_id(); btn["PublishOrderIndex"] = novo_poi()
filhos_b = [x["Name"] for x in mb["TopParent"]["Children"]]
ant = filhos_b[filhos_b.index("btn_PainelTVSelM_1") - 1]
filhos = mon["TopParent"]["Children"]
pos_ant = next(i for i, x in enumerate(filhos) if x["Name"] == ant)
filhos.insert(pos_ant + 1, btn)
log.append(f"btn_PainelTVSelM_1 inserido depois de {ant} (id {btn['ControlUniqueId']})")
jsave(mp, mon)

# ---------- 3. Painel da Montagem ----------
pp = f"{OUT}/Controls/7.json"
pm = jload(pp); pb = jload(f"{BLD}/Controls/7.json")
copy_rules(index(pm["TopParent"])["btn_VoltarMon"][0], index(pb["TopParent"])["btn_VoltarMon"][0], ["OnSelect"], "(build: ctxVeioAUW)")
jsave(pp, pm)

# ---------- 4. Catenaria: build + MEL-282 ----------
cp = f"{OUT}/Controls/1221.json"
cat = jload(f"{BLD}/Controls/1221.json")
# ids da build da Catenaria nao podem bater com outras telas do publicado
outros = set()
for f in glob.glob(f"{OUT}/Controls/*.json"):
    if f.endswith("1221.json"): continue
    walk(jload(f)["TopParent"], lambda c, p: outros.add(c["ControlUniqueId"]))
def reid(c, p):
    if c["ControlUniqueId"] in outros:
        old = c["ControlUniqueId"]; c["ControlUniqueId"] = novo_id()
        log.append(f"Catenaria {c['Name']}: id {old} colidia, virou {c['ControlUniqueId']}")
walk(cat["TopParent"], reid)
ic = index(cat["TopParent"])

alvo = yaml.safe_load(open(f"{TELAS}/scr_Catenaria_1.txt", encoding="utf-8-sig"))["Screens"]["scr_Catenaria_1"]
ya = {"scr_Catenaria_1": alvo}
def yflat(ch):
    for it in ch or []:
        for n, c in it.items():
            ya[n] = c; yflat(c.get("Children"))
yflat(alvo.get("Children"))

# A: tira DataCardValue_enumber_cat e poe cmb_operador_cat (clone do combobox do mesmo form)
card = ic["ENumber_DataCard_cat"][0]
velho = next(x for x in card["Children"] if x["Name"] == "DataCardValue_enumber_cat")
pos = card["Children"].index(velho)
card["Children"].remove(velho)
log.append("DataCardValue_enumber_cat removido do ENumber_DataCard_cat")
modelo = ic["cmb_mangueira_cat"][0]
novo = copy.deepcopy(modelo)
novo["Name"] = "cmb_operador_cat"; novo["Parent"] = "ENumber_DataCard_cat"
novo["ControlUniqueId"] = novo_id(); novo["PublishOrderIndex"] = novo_poi()
novo["Children"] = []
# propriedades que o YAML do modelo declara e o novo nao: voltam ao padrao (valor de outro combobox que nao declara)
ymod = ya["cmb_mangueira_cat"]["Properties"]
ynovo = ya["cmb_operador_cat"]["Properties"]
padrao = {}
yall = {}
for f in glob.glob(f"{OUT}/Src/*.pa.yaml"):
    d = yaml.safe_load(open(f, encoding="utf-8-sig"))
    if not d or "Screens" not in d: continue
    for sn, s in d["Screens"].items():
        def yf(ch):
            for it in ch or []:
                for n, c in it.items():
                    yall[n] = c; yf(c.get("Children"))
        yf(s.get("Children"))
for f in glob.glob(f"{OUT}/Controls/*.json"):
    def g(c, p):
        if c["Template"]["Name"] != "combobox" or c["Name"] not in yall: return
        decl = (yall[c["Name"]].get("Properties") or {})
        for r in c["Rules"]:
            if r["Property"] not in decl:
                padrao.setdefault(r["Property"], r["InvariantScript"])
    walk(jload(f)["TopParent"], g)
for r in list(novo["Rules"]):
    p = r["Property"]
    if p in ynovo: continue
    if p in ymod:
        if p in padrao:
            r["InvariantScript"] = padrao[p]
        else:
            novo["Rules"].remove(r)
            log.append(f"cmb_operador_cat.{p}: sem padrao conhecido, regra tirada")
for p, v in ynovo.items():
    set_rule(novo, p, yscript(v), motivo="(MEL-282 secao A)")
card["Children"].insert(pos, novo)
log.append(f"cmb_operador_cat criado (clone de cmb_mangueira_cat, id {novo['ControlUniqueId']})")
ic = index(cat["TopParent"])

# B: so o que o Telas/ (MEL-282) mudou em relacao ao yaml da build
yb = {}
def ybflat(ch):
    for it in ch or []:
        for n, c in it.items():
            yb[n] = c.get("Properties") or {}; ybflat(c.get("Children"))
_bs = yaml.safe_load(open(f"{BLD}/Src/scr_Catenaria_1.pa.yaml", encoding="utf-8-sig"))["Screens"]["scr_Catenaria_1"]
yb["scr_Catenaria_1"] = _bs.get("Properties") or {}
ybflat(_bs.get("Children"))
for n, yc in ya.items():
    if n not in ic:
        raise SystemExit(f"controle do Telas/ sem par no pacote: {n}")
    if n == "cmb_operador_cat":
        continue
    c = ic[n][0]
    props = yc.get("Properties") or {}
    for p in set(props) | set(yb.get(n, {})):
        if norm(props.get(p, "")) == norm(yb.get(n, {}).get(p, "")):
            continue
        if p not in props:
            raise SystemExit(f"{n}.{p}: o Telas/ tirou a propriedade, tratar a mao")
        alvo_c = c
        if p == "TemplateFill" and c["Template"]["Name"] == "gallery":
            alvo_c = next(x for x in c["Children"] if x["Template"]["Name"] == "galleryTemplate")
        set_rule(alvo_c, p, yscript(props[p]), motivo="(MEL-282)")
# MaxLength dos cartoes: explicito, para o Studio nao depender do padrao do template
# (com o padrao, os cartoes de DisplayName trocado acusavam DataSourceInfo com Unknown)
for n, (c, _) in ic.items():
    if c["Template"]["Name"] != "typedDataCard" or "MaxLength" not in (ya.get(n, {}).get("Properties") or {}):
        continue
    campo = next(r["InvariantScript"] for r in c["Rules"] if r["Property"] == "DataField")
    set_rule(c, "MaxLength", f"DataSourceInfo(Controle_Catenaria, DataSourceInfo.MaxLength, {campo})",
             category="Data", motivo="(MaxLength explicito)")
for n in ic:
    if n not in ya and ic[n][0]["Template"]["Name"] != "galleryTemplate":
        raise SystemExit(f"controle no pacote que o Telas/ nao tem: {n}")
jsave(cp, cat)

# ---------- 5. Src (.pa.yaml) acompanhando o JSON ----------
def bloco_controle(txt, nome):
    """linhas [ini,fim) do bloco '- nome:' no yaml."""
    ls = txt.split("\n")
    i = next(k for k, l in enumerate(ls) if re.match(rf"^\s*- {re.escape(nome)}:\s*$", l))
    ind = len(ls[i]) - len(ls[i].lstrip())
    j = i + 1
    while j < len(ls) and (not ls[j].strip() or len(ls[j]) - len(ls[j].lstrip()) > ind):
        j += 1
    return ls, i, j

# Montagem: yaml do publicado com o bloco do botao da AUW (da build) depois do lbl_hora_m_1
tb = open(f"{BLD}/Src/scr_Montagem_HoraHora.pa.yaml", encoding="utf-8-sig").read()
tp = open(f"{PUB}/Src/scr_Montagem_HoraHora.pa.yaml", encoding="utf-8-sig").read()
lb, i1, j1 = bloco_controle(tb, "btn_PainelTVSelM_1")
lp, i2, j2 = bloco_controle(tp, ant)
open(f"{OUT}/Src/scr_Montagem_HoraHora.pa.yaml", "w", encoding="utf-8").write("\n".join(lp[:j2] + lb[i1:j1] + lp[j2:]))
# Painel da Montagem: yaml do publicado com o OnSelect do Voltar da build
tb = open(f"{BLD}/Src/scr_PainelMontagem_1.pa.yaml", encoding="utf-8-sig").read()
tp = open(f"{PUB}/Src/scr_PainelMontagem_1.pa.yaml", encoding="utf-8-sig").read()
lb, i1, j1 = bloco_controle(tb, "btn_VoltarMon")
lp, i2, j2 = bloco_controle(tp, "btn_VoltarMon")
open(f"{OUT}/Src/scr_PainelMontagem_1.pa.yaml", "w", encoding="utf-8").write("\n".join(lp[:i2] + lb[i1:j1] + lp[j2:]))
# Catenaria: cabecalho do publicado + Telas/
cab = "".join(l for l in open(f"{PUB}/Src/scr_Catenaria_1.pa.yaml", encoding="utf-8-sig") if l.startswith("#"))
linhas_cat, campo = [], None
for l in open(f"{TELAS}/scr_Catenaria_1.txt", encoding="utf-8-sig").read().split("\n"):
    mdf = re.match(r'^\s*DataField: =(".*")\s*$', l)
    if mdf:
        campo = mdf.group(1)
    if "MaxLength:" in l and "DATACARD_DATASOURCE_NAME" in l:
        l = l[: l.index("MaxLength:")] + f"MaxLength: =DataSourceInfo(Controle_Catenaria, DataSourceInfo.MaxLength, {campo})"
    linhas_cat.append(l)
open(f"{OUT}/Src/scr_Catenaria_1.pa.yaml", "w", encoding="utf-8").write(cab + "\n" + "\n".join(linhas_cat))
# App: OnStart sem gate
ta = open(f"{PUB}/Src/App.pa.yaml", encoding="utf-8-sig").read()
la = ta.split("\n")
i = next(k for k, l in enumerate(la) if l.strip().startswith("OnStart:"))
ind = len(la[i]) - len(la[i].lstrip())
j = i + 1
while j < len(la) and (not la[j].strip() or len(la[j]) - len(la[j].lstrip()) > ind):
    j += 1
corpo = [" " * (ind + 2) + ("=" if k == 0 else "") + l for k, l in enumerate(miolo.split("\n"))]
la[i:j] = [" " * ind + "OnStart: |-"] + corpo
open(f"{OUT}/Src/App.pa.yaml", "w", encoding="utf-8").write("\n".join(la))

# ---------- 6. ControlCount ----------
pr_p = f"{OUT}/Properties.json"
pr = jload(pr_p)
cnt = collections.Counter()
for f in glob.glob(f"{OUT}/Controls/*.json"):
    walk(jload(f)["TopParent"], lambda c, p: cnt.update([c["Template"]["Name"]]) if c["Name"] != "App" else None)
antes = pr["ControlCount"]
mud = {k: (antes.get(k), cnt.get(k)) for k in set(antes) | set(cnt) if antes.get(k) != cnt.get(k)}
log.append(f"ControlCount mudou: {mud}")
MEXI = {"label", "text", "typedDataCard", "dropdown", "combobox", "button"}
pr["ControlCount"] = {k: (cnt[k] if k in MEXI else v) for k, v in antes.items()}
jsave(pr_p, pr)

open(f"{S}/out/log.txt", "w", encoding="utf-8").write("\n".join(log))
print("\n".join(log))

# ---------- 7. Tira o Flow_Composto do pacote (pedido do William em 03/12) ----------
# Molde: a build de 02/12, que e o mesmo app sem essa fonte.
FLOW = "Flow_Composto"
dsp = f"{OUT}/References/DataSources.json"
ds = jload(dsp)
antes = len(ds["DataSources"])
ds["DataSources"] = [e for e in ds["DataSources"] if e["Name"] != FLOW]
assert len(ds["DataSources"]) == antes - 1
jsave(dsp, ds)
pr = jload(pr_p)
lcr = json.loads(pr["LocalConnectionReferences"])
tirar = [k for k, v in lcr.items() if v.get("dataSources") == [FLOW]]
assert len(tirar) == 1, tirar
for k in tirar:
    del lcr[k]
for v in lcr.values():
    if tirar[0] in v.get("dependents", []):
        v["dependents"] = [d for d in v["dependents"] if d != tirar[0]]
pr["LocalConnectionReferences"] = json.dumps(lcr, ensure_ascii=False, separators=(",", ":"))
jsave(pr_p, pr)
log.append(f"Flow_Composto removido: DataSources.json, conexao {tirar[0]} e dependents")
open(f"{S}/out/log.txt", "w", encoding="utf-8").write("\n".join(log))
print(log[-1])
