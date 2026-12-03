import json,sys,glob,re,yaml
yaml.SafeLoader.add_constructor("tag:yaml.org,2002:value", lambda l,n: l.construct_scalar(n))
O=sys.argv[1]
def walk(c,fn):
    fn(c); [walk(x,fn) for x in c.get("Children",[])]
nomes=set(); scripts={}
for f in glob.glob(f"{O}/Controls/*.json"):
    t=json.load(open(f,encoding="utf-8-sig"))["TopParent"]
    def g(c):
        nomes.add(c["Name"])
        for r in c.get("Rules",[]): scripts[(t["Name"],c["Name"],r["Property"])]=r["InvariantScript"]
    walk(t,g)
form=scripts[("App","App","Formulas")]
fx_def=set(re.findall(r"^\s*(fx_\w+)\s*(?:\(|=)",form,re.M))
ds=set(x["Name"] for x in json.load(open(f"{O}/References/DataSources.json",encoding="utf-8-sig"))["DataSources"])
PAD=re.compile(r"\b((?:lbl|btn|cmb|gal|ico|txt|inp|DataCardValue|DataCardKey|ErrorMessage|frm|tgl|spr|rct|tmr|img|dte|bcr|html|scr)_?\w+)\b")
alvo=["App","scr_Montagem_HoraHora","scr_PainelMontagem_1","scr_Catenaria_1"]
ok=True
for (scr,c,p),s in scripts.items():
    if scr not in alvo: continue
    s2=re.sub(r'"[^"]*"',"",s); s2=re.sub(r"//.*","",s2)
    for fx in set(re.findall(r"\bfx_\w+",s2)):
        if fx not in fx_def: print("FX FALTA",scr,c,p,fx); ok=False
    for ref in set(PAD.findall(s2)):
        if ref not in nomes and ref not in ds and not ref.startswith("scr_") or (ref.startswith("scr_") and ref not in nomes):
            print("REF FALTA",scr,c,p,ref); ok=False
for bad in ["DataCardValue_maquina_cat","DataCardValue_enumber_cat","gal_FilaBob","varCompostoPermitida","Flow_Composto"]:
    hits=[k for k,s in scripts.items() if k[0] in alvo and bad in s]
    if hits: print("AINDA CITA",bad,hits); ok=False
# JSON x Src yaml
def yflat(f):
    d=yaml.safe_load(open(f,encoding="utf-8-sig")); o={}
    for sn,s in d["Screens"].items():
        o[sn]=s.get("Properties") or {}
        def w(ch):
            for it in ch or []:
                for n,c in it.items(): o[n]=c.get("Properties") or {}; w(c.get("Children"))
        w(s.get("Children"))
    return o
N=lambda v:"\n".join(l.strip() for l in str(v).splitlines() if l.strip())
for scr in alvo[1:]:
    y=yflat(f"{O}/Src/{scr}.pa.yaml"); js={(c,p):s for (sc,c,p),s in scripts.items() if sc==scr}
    jn={c for (c,p) in js}
    for c,props in y.items():
        if c not in jn: print("YAML sem JSON",scr,c); ok=False; continue
        for p,v in props.items():
            if p in("MaxLength","Items.Value","TemplateFill"): continue
            if (c,p) not in js: print("prop yaml sem regra",scr,c,p); ok=False
            elif N(js[(c,p)])!=N(str(v)[1:]): print("DIFERE",scr,c,p); ok=False
    print(scr,"yaml x json conferido")
on=scripts[("App","App","OnStart")]; y=yaml.safe_load(open(f"{O}/Src/App.pa.yaml",encoding="utf-8-sig"))["App"]["Properties"]["OnStart"]
print("App OnStart yaml==json:",N(on)==N(y[1:]), "| comeca:",on[:60].replace("\n"," "))
print("OK GERAL" if ok else "TEM PROBLEMA")
