# N>=2: python mix_coletanea.py <pasta .f32> N  (lê coletanea_N.json; passo a passo no topo de longo_coletanea.html)
# Coletânea piloto: monta a linha do tempo (coletanea_linha.json), capitulos.txt e a mixagem final (stems/serie/coletanea/mix.wav).
# Uso: python mix_coletanea.py <pasta com os .f32 estéreo 48 kHz: sNN (áudio dos MP4) e n00..n10 (voz nova, de gen_voz_coletanea.py)>
# Medir: python mix_coletanea.py --medir <arquivo.f32> [coletanea_linha.json]
# 16:9 (contos em tela cheia, 05/12/2026): acrescente --wide no fim. Grava coletanea_linha[_N]_wide.json (url = Short vertical, para as capas; urlw = Semanal/soltos-wide/<arq>_wide.mp4),
# mix.wav no mesmo lugar e capitulos.txt em Semanal/coletanea-N-wide (piloto: coletanea-piloto-wide). Sem --wide nada muda.
import sys, os, glob, json, wave, numpy as np
SR = 48000; here = os.path.dirname(os.path.abspath(__file__)); root = os.path.normpath(os.path.join(here, "..", ".."))
def load(p): return np.fromfile(p, np.float32).reshape(-1, 2).astype(np.float64)
def kweight(x):
    n = len(x) + 4096; N = 1 << int(np.ceil(np.log2(n))); z = np.exp(-2j * np.pi * np.fft.rfftfreq(N))
    H = ((1.53512485958697 - 2.69169618940638 * z + 1.19839281085285 * z**2) / (1 - 1.69065929318241 * z + 0.73248077421585 * z**2)) * ((1 - 2 * z + z**2) / (1 - 1.99004745483398 * z + 0.99007225036621 * z**2))
    return np.stack([np.fft.irfft(np.fft.rfft(x[:, c], N) * H, N)[:len(x)] for c in (0, 1)], 1)
def lufs(x):
    y = kweight(x); b, h = int(.4 * SR), int(.1 * SR)
    cs = np.concatenate([[0], np.cumsum((y**2).sum(1))]); i = np.arange(0, len(y) - b + 1, h); e = (cs[i + b] - cs[i]) / b
    e = e[-0.691 + 10 * np.log10(e + 1e-12) > -70]; rel = -0.691 + 10 * np.log10(e.mean()) - 10
    return -0.691 + 10 * np.log10(e[-0.691 + 10 * np.log10(e) > rel].mean())
def truepeak(x):
    p = 0; B = 1 << 16
    for a in range(0, len(x), B - 512):
        s = x[a:a + B]
        for c in (0, 1):
            u = np.fft.irfft(np.fft.rfft(s[:, c], B), B * 4) * 4
            p = max(p, np.abs(u[1024:max(1028, (len(s) - 256) * 4)]).max())
    return 20 * np.log10(p)
def limiter(x, ceil=10 ** (-2.0 / 20)):
    k = 48; n = int(np.ceil(len(x) / k)); a = np.abs(x).max(1); a = np.pad(a, (0, n * k - len(a))).reshape(n, k).max(1)
    g = np.minimum(1, ceil / (a + 1e-12)); L = 5; gp = np.pad(g, L, constant_values=1)
    m = np.lib.stride_tricks.sliding_window_view(gp, 2 * L + 1).min(1); r = 1.0; out = np.empty(n)
    for i, v in enumerate(m):
        r = min(v, r + (1 - r) * 0.012); out[i] = r
    out = np.convolve(np.pad(out, 3, mode="edge"), np.ones(7) / 7, "valid")
    gs = np.interp(np.arange(len(x)), np.arange(n) * k + k / 2, out)
    return np.clip(x * gs[:, None], -ceil, ceil)
if sys.argv[1] == "--medir":
    x = load(sys.argv[2]); print(f"dur {len(x)/SR:.2f} s | {lufs(x):.2f} LUFS | pico amostra {20*np.log10(np.abs(x).max()):.2f} dBFS | true peak {truepeak(x):.2f} dBTP")
    if len(sys.argv) > 3:
        for p in json.load(open(sys.argv[3], encoding="utf-8"))["partes"]:
            s = x[int(p["t0"] * SR):int((p["t0"] + p["dur"]) * SR)]; j = int(p["t0"] * SR)
            salto = np.abs(np.diff(x[max(0, j - 240):j + 240], axis=0)).max()
            linha = f'{p["tipo"]} {p.get("i", p.get("n"))} t0={p["t0"]:.2f} {lufs(s):.1f} LUFS salto_emenda={salto:.4f}'
            if p["tipo"] == "cartao":  # alinhamento: correlaciona a voz nova com o áudio final
                v = load(os.path.join(os.path.dirname(sys.argv[2]), f'n{p["n"]:02d}.f32')).mean(1)
                nz = np.where(np.abs(v) > .008)[0]; v = v[max(0, nz[0] - 480):nz[-1]]
                w = x[j:j + len(s)].mean(1); N = 1 << int(np.ceil(np.log2(len(w) + len(v))))
                c = np.fft.irfft(np.fft.rfft(w, N) * np.conj(np.fft.rfft(v, N)), N)[:max(1, len(w) - len(v) + 1)]
                linha += f' voz em {int(np.argmax(c))/SR:.2f}s (previsto {p["voz"]:.2f}) folga_fim={len(s)/SR - int(np.argmax(c))/SR - len(v)/SR:.2f}s'
            print(linha)
    sys.exit()
WIDE = '--wide' in sys.argv
if WIDE: sys.argv.remove('--wide')
tmp = sys.argv[1]
# (nº, nome, região, regra, bloco, fim útil em s, instante do quadro de capa)
# fim útil: antes do quadro de fecho em laço do Short e depois da última fala (o 03 não tem laço: corta a sobra parada)
CONTOS = [(19, "Cabra Cabriola", "Pernambuco", "Só abra ao ouvir a cantiga", "CASA", 54.74, 55.6),
          (11, "Papa-figo", "Recife (PE)", "Não aceite o confeito", "CASA", 46.35, 47.3),
          (27, "Quibungo", "Bahia", "Não responda ao Quibungo", "CASA", 55.00, 56.3),
          (1, "Matinta Perera", "Pará", "Ouviu o assobio? Prometa fumo", "MATA", 56.85, 58.2),
          (17, "Saci", "Brasil", "Não abra a garrafa", "MATA", 53.30, 54.4),
          (5, "Comadre Fulozinha", "Pernambuco e Paraíba", "Deixe fumo e peça licença", "MATA", 52.80, 54.4),
          (3, "Boto cor-de-rosa", "Amazônia", "Nunca tire o chapéu dele", "ÁGUA", 54.55, 54.5),
          (7, "Cabeça de Cuia", "Piauí, rio Parnaíba", "Ouviu a cuia? Não abra", "ÁGUA", 52.25, 53.3),
          (9, "Caboclo d’Água", "Rio São Francisco", "Leve carranca e fumo", "ÁGUA", 54.00, 55.3),
          (21, "Boiúna", "Amazônia", "Barco iluminado à noite? Desvie", "ÁGUA", 54.97, 56.3)]
NUM = sys.argv[2] if len(sys.argv) > 2 else "1"; PIL = NUM == "1"; AMB = {"CASA": "casa", "MATA": "mata", "ÁGUA": "agua", "RUA": "rua", "SÍTIO": "mata"}
if not PIL:
    K = json.load(open(os.path.join(here, f"coletanea_{NUM}.json"), encoding="utf-8")); CONTOS = [tuple(c[:7]) for c in K["contos"]]; AMB.update(K.get("ambiente", {}))
NC = len(CONTOS)
rng = np.random.default_rng(7)
def noise(n, lo, hi):
    f = np.fft.rfftfreq(n, 1 / SR); s = np.fft.rfft(rng.standard_normal(n)) * (1 / (1 + (lo / (f + 1)) ** 4)) * (1 / (1 + (f / hi) ** 4))
    y = np.fft.irfft(s, n); return y / (y.std() + 1e-9)
def fades(x, fi, fo):
    n = len(x); t = np.arange(n) / SR; e = np.clip(t / fi, 0, 1) * np.clip((n - 1 - np.arange(n)) / SR / fo, 0, 1); return x * e[:, None]
def ambiente(n, bloco):
    t = np.arange(n) / SR
    d = np.sin(2*np.pi*55*t) * .6 + np.sin(2*np.pi*82.4*t + np.sin(t*.7)) * .35 + np.sin(2*np.pi*110.6*t) * .15
    L, R = d.copy(), d.copy()
    if AMB[bloco] == "casa":  # relógio
        for k in np.arange(.5, n / SR - .2, 1.0):
            a = int(k * SR); m = int(.03 * SR); tt = np.arange(m) / SR; c = np.sin(2*np.pi*1900*tt) * np.exp(-tt*220) * np.clip(tt/.001, 0, 1) * .5; L[a:a+m] += c; R[a:a+m] += c
    elif AMB[bloco] == "rua":  # vento baixo e zumbido de poste
        w = noise(n, 120, 520) * (.2 + .12*np.sin(t*.8)); z = (np.sin(2*np.pi*120*t) + .4*np.sin(2*np.pi*240*t)) * .07
        L += w + z; R += np.roll(w, 1700) + z
    elif AMB[bloco] == "mata":  # vento e grilos
        w = noise(n, 250, 900) * (.18 + .1*np.sin(t*1.3)); gr = np.sin(2*np.pi*4300*t) * np.clip(np.sin(2*np.pi*28*t)*4, 0, 1) * np.clip(np.sin(2*np.pi*1.7*t)*4 - 1, 0, 1) * .045
        L += w + gr; R += np.roll(w, 900) + np.roll(gr, 7000)
    elif AMB[bloco] == "campo":  # vento aberto em rajadas
        w = noise(n, 90, 650) * (.22 + .14*np.sin(t*.55) * np.sin(t*.21 + 1)); L += w; R += np.roll(w, 3100)
    elif AMB[bloco] == "sinos":  # vento frio e sinos distantes
        w = noise(n, 100, 480) * (.18 + .1*np.sin(t*.6)); L += w; R += np.roll(w, 2000)
        for j, k in enumerate(np.arange(.4, n / SR - 1.3, 1.6)):
            a = int(k * SR); tt = np.arange(int(1.2 * SR)) / SR; f = (880, 698.5, 784)[j % 3]
            c = (np.sin(2*np.pi*f*tt) + .4*np.sin(2*np.pi*2.76*f*tt) * np.exp(-tt*3)) * np.exp(-tt*3.5) * np.clip(tt/.004, 0, 1) * np.clip((1.2-tt)/.05, 0, 1) * .16; L[a:a+len(tt)] += c; R[a:a+len(tt)] += c * .7
    elif AMB[bloco] == "pedra":  # gruta: vento grave e gotas com eco
        w = noise(n, 70, 320) * (.2 + .08*np.sin(t*.5)); L += w; R += np.roll(w, 2700)
        for j, k in enumerate(np.arange(.6, n / SR - 1.0, 1.35)):
            a = int(k * SR); tt = np.arange(int(.12 * SR)) / SR; c = np.sin(2*np.pi*((1300, 1050, 1500)[j % 3] + 2500*tt)*tt) * np.exp(-tt*45) * np.clip(tt/.002, 0, 1) * np.clip((.12-tt)/.02, 0, 1) * .3
            for atraso, g_ in ((0, 1), (.19, .4), (.38, .16)): b_ = a + int(atraso * SR); L[b_:b_+len(c)] += c * g_; R[b_:b_+len(c)] += c * g_ * .7
    elif AMB[bloco] == "estrada":  # vento de acostamento e um carro passando ao longe
        w = noise(n, 90, 500) * .16; f = (t % 4.5) / 4.5; car = noise(n, 60, 900) * np.exp(-(((t % 4.5) - 2.2) / .6) ** 2) * .35; L += w + car * (1 - f); R += np.roll(w, 2100) + car * f
    elif AMB[bloco] == "copias":  # zumbido de tela e bipes que se repetem com atraso
        w = noise(n, 200, 600) * .07; z = (np.sin(2*np.pi*120*t) + .3*np.sin(2*np.pi*360*t)) * .08; L += w + z; R += np.roll(w, 1500) + z
        for k in np.arange(.6, n / SR - .7, 1.7):
            a = int(k * SR); tt = np.arange(int(.09 * SR)) / SR; c = np.sin(2*np.pi*740*tt) * np.clip(tt/.003, 0, 1) * np.clip((.09-tt)/.03, 0, 1) * .2; b_ = a + int(.28 * SR); L[a:a+len(c)] += c; R[b_:b_+len(c)] += c
    elif AMB[bloco] == "virada":  # mar e fogos distantes
        w = noise(n, 120, 650) * (.18 + .12*np.sin(2*np.pi*.22*t)); L += w; R += np.roll(w, 2600)
        for j, k in enumerate(np.arange(.8, n / SR - .8, 1.25)):
            a = int(k * SR); m = int(.6 * SR); tt = np.arange(m) / SR; c = (np.sin(2*np.pi*(90 - 40*tt)*tt) * np.exp(-tt*9) + .35*noise(m, 800, 3500) * np.exp(-tt*7) * (np.sin(2*np.pi*23*tt) > .6)) * np.clip(tt/.004, 0, 1) * np.clip((.6-tt)/.05, 0, 1) * .35; L[a:a+m] += c * (1 if j % 2 else .5); R[a:a+m] += c * (.5 if j % 2 else 1)
    else:  # água
        w = noise(n, 150, 700) * (.2 + .17*np.sin(2*np.pi*.45*t)); L += w; R += np.roll(w, 2400)
    return np.stack([L, R], 1)
def parte_nova(i, lead, tail, bloco):
    v = load(os.path.join(tmp, f"n{i:02d}.f32")); nz = np.where(np.abs(v).max(1) > .008)[0]; v = v[max(0, nz[0] - 480):nz[-1] + 4800]
    util = (nz[-1] - max(0, nz[0] - 480)) / SR
    v = fades(v, .01, .05); v = v * 10 ** ((-14.3 - lufs(v)) / 20)
    n = int(round((lead + util + tail) * 30)) * (SR // 30)
    am = ambiente(n, bloco); am = am * 10 ** ((-31 - lufs(am)) / 20); am = fades(am, .35, .5 if i < NC else 2.0)
    def hit(at, amp, f0):  # batida na porta (abertura) ou golpe grave (ligações)
        m = int(.4 * SR); tt = np.arange(m) / SR
        h = (np.sin(2*np.pi*(f0 - 30*tt)*tt) * np.exp(-tt*12) + .2*noise(m, 100, 600)*np.exp(-tt*45)) * amp * np.clip(tt/.003, 0, 1) * np.clip((.4-tt)/.05, 0, 1)
        a = int(at * SR); am[a:a+m] += h[:max(0, n-a)][:, None]
    if i == 0:
        for at in (.1, .42, .74): hit(at, .28, 110)
    else: hit(.03, .16, 70)
    a = int(lead * SR); m = min(len(v), n - a); am[a:a+m] += v[:m]
    return am
partes, audio, t = [], [], 0.0
def add(x, **p):
    global t
    d = len(x) / SR; partes.append(dict(p, t0=round(t, 4), dur=round(d, 4))); audio.append(x); t += d
extra = {}
if not PIL:  # abertura: as trocas de tela caem no fim das pausas entre as frases
    v = load(os.path.join(tmp, "n00.f32")); nz = np.where(np.abs(v).max(1) > .008)[0]; j = np.where(np.diff(nz) > .25 * SR)[0]; ini = max(0, nz[0] - 480)
    fr = [round(float(1.1 + (nz[k + 1] - ini) / SR - .1), 3) for k in j]; print("frases da abertura em", fr); extra = dict(fase2=fr[0], virada=fr[-1])
add(parte_nova(0, 1.1, .4, CONTOS[0][4]), tipo="cartao", n=0, prox=0, voz=1.1, **extra)
for i, (num, nome, reg, regra, bloco, fim, capa) in enumerate(CONTOS):
    if i: add(parte_nova(i, .3, .35, bloco), tipo="cartao", n=i, prox=i, voz=.3)
    s = load(os.path.join(tmp, f"s{num:02d}.f32")); n = int(fim * 30) * (SR // 30); s = fades(s[:n], .015, .25)
    add(s * 10 ** ((-14 - lufs(s)) / 20), tipo="conto", i=i)
add(parte_nova(NC, .4, 3.8, CONTOS[-1][4]), tipo="cartao", n=NC, prox=None, voz=.4)
mix = limiter(np.concatenate(audio))
mix = limiter(mix * 10 ** ((-14 - lufs(mix)) / 20))
g = lambda p: "/" + os.path.relpath(glob.glob(os.path.join(root, "Semanal", "soltos-semana-*", f"{p:02d}_*.mp4"))[0], root).replace(os.sep, "/")
gw = lambda p: "/Semanal/soltos-wide/" + os.path.basename(g(p))[:-4] + "_wide.mp4"
if WIDE:
    for c in CONTOS: assert os.path.exists(os.path.join(root, gw(c[0])[1:])), "falta " + gw(c[0])
W_ = "_wide" if WIDE else ""
json.dump(dict(dur=round(t, 4), partes=partes, contos=[dict(num=c[0], nome=c[1], regiao=c[2], regra=c[3], bloco=c[4], fim=c[5], capa=c[6], url=g(c[0]), **(dict(urlw=gw(c[0])) if WIDE else {})) for c in CONTOS]),
          open(os.path.join(here, f"coletanea_linha{W_}.json" if PIL else f"coletanea_linha_{NUM}{W_}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
with wave.open(os.path.join(here, "..", "stems", "serie", "coletanea" if PIL else f"coletanea-{NUM}", "mix.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype("<i2").tobytes())
mm = lambda s: f"{int(s)//60}:{int(s)%60:02d}"
caps = ["0:00 Abertura"] + [f'{mm(p["t0"])} {p["i"]+1}. {CONTOS[p["i"]][1]} ({CONTOS[p["i"]][4]})' for p in partes if p["tipo"] == "conto"] + [f'{mm(partes[-1]["t0"])} Encerramento']
d = os.path.join(root, "Semanal", ("coletanea-piloto" if PIL else f"coletanea-{NUM}") + ("-wide" if WIDE else "")); os.makedirs(d, exist_ok=True); open(os.path.join(d, "capitulos.txt"), "w", encoding="utf-8").write("\n".join(caps) + "\n")
print("dur", mm(t), round(t, 2), "LUFS", round(lufs(mix), 2), "pico", round(20*np.log10(np.abs(mix).max()), 2)); print("\n".join(caps))
