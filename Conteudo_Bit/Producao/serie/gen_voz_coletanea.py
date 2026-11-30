# Voz nova da coletânea (mesmo narrador dos curtos). Lê o roteiro aprovado e grava stems/serie/coletanea/n00..n10.mp3 (00 = abertura, 10 = encerramento).
# Uso: python gen_voz_coletanea.py [N]  (sem N = piloto; N>=2 lê coletanea-N-roteiro.md e grava stems/serie/coletanea-N)
import asyncio, os, re, sys, json, edge_tts
N = sys.argv[1] if len(sys.argv) > 1 else "1"
base = os.path.dirname(os.path.abspath(__file__))
md = open(os.path.join(base, "..", "..", "..", "contos-de-terror-semana", ("coletanea-piloto-roteiro.md" if N == "1" else f"coletanea-{N}-roteiro.md")), encoding="utf-8").read()
sec = lambda n: md.split("## " + n, 1)[1].split("\n## ", 1)[0]
abre = sec("Abertura").split("\n", 1)[1].strip()
fecha = sec("Encerramento").split("\n", 1)[1].strip()
lig = [l.split("|")[2].strip() for l in sec("Ligações").splitlines() if re.match(r"\| \d\d", l)]
assert len(lig) == 9
out = os.path.join(base, "..", "stems", "serie", "coletanea" if N == "1" else f"coletanea-{N}"); os.makedirs(out, exist_ok=True)
async def main():
    for i, t in enumerate([abre] + lig + [fecha]):
        await edge_tts.Communicate(t, "pt-BR-AntonioNeural", rate="+9%", pitch="-3Hz").save(os.path.join(out, f"n{i:02d}.mp3")); print(i, t)
asyncio.run(main())
