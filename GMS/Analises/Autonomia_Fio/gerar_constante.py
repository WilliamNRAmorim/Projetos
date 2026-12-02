"""Gera a tabela fx_ConstanteArame (MEL-280, F1) a partir da aba "DADOS 2 " da planilha
"Calculo Bobina de Arame". Uso: python -X utf8 -I gerar_constante.py
Saidas (nesta pasta): constante_arame.csv, pendencias.md, fx_ConstanteArame.txt (trecho Power Fx).
Regra: constante = maior entre CONSTANTE 1DECK e 2DECK validas (numero > 1). Mesma chave em varias
linhas: maior constante e menor metragem padrao (lado seguro)."""
import csv
import re
from datetime import date
from pathlib import Path

import openpyxl

XLSX = Path(r"C:\Users\U445131\Downloads\Calculo Bobina de Arâme .xlsx")
ABA = "DADOS 2 "
AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[2]
SUFIXOS = ("RB2", "TH", "TM", "TO", "OMA", "MAYER")


def mang_canon(m):
    """Mesma regra de fx_MangCanon (Telas/Formulas.txt): sem espaco, caixa alta,
    LRL -> L, e todo '-0' vira '-'."""
    u = str(m).strip().replace(" ", "").upper()
    if u.endswith("LRL"):
        u = u[:-2]
    return u.replace("-0", "-")


def limpa_nome(nome):
    """Tira prefixo 1D/2D e sufixo de maquina da planilha, antes de fx_MangCanon."""
    t = re.sub(r"\s+", " ", str(nome).strip().upper())
    t = re.sub(r"^[12]D\s+", "", t)
    partes = t.split(" ")
    while len(partes) > 1 and partes[-1] in SUFIXOS:
        partes.pop()
    return "".join(partes)


def valida(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and v > 1


_REAIS = None


def reais_uniao():
    """Chaves canonicas das mangueiras reais (FIFO 06/11 + ficha_producao)."""
    global _REAIS
    if _REAIS is None:
        _REAIS = set()
        for p in (RAIZ / "Dados_Brutos" / "FifoBobinadeira_2026-11-06.csv",
                  RAIZ / "GMS" / "Sharepoint Data GMS" / "ficha_producao.csv"):
            try:
                with open(p, encoding="utf-8-sig") as f:
                    _REAIS |= {mang_canon(x["Mangueira"]) for x in csv.DictReader(f) if x.get("Mangueira")}
            except OSError:
                pass
    return _REAIS


def main():
    ws = openpyxl.load_workbook(XLSX, data_only=True)[ABA]
    grupos, descartes = {}, []
    for r in range(3, 39):
        nome, tipo, met, c1, c2 = (ws.cell(r, c).value for c in (1, 2, 6, 13, 14))
        if nome is None:
            continue
        tipo = str(tipo).strip().upper() if tipo is not None else ""
        up = str(nome).strip().upper()
        if up == "TESTE":
            descartes.append((r, nome, "linha TESTE")); continue
        if up.startswith("FORNECEDOR"):
            descartes.append((r, nome, "fornecedor (W001/W002), nao e mangueira")); continue
        cs = [x for x in (c1, c2) if valida(x)]
        if not cs:
            descartes.append((r, nome, f"constante invalida (1DECK={c1!r}, 2DECK={c2!r})")); continue
        if not (isinstance(met, (int, float)) and met > 0):
            descartes.append((r, nome, "metragem padrao vazia")); continue
        chave = mang_canon(limpa_nome(nome))
        # A planilha escreve as EC sem o "L" do nome real (FIFO e ficha: EC118-6L). Usa o nome real.
        if chave.startswith("EC") and chave + "L" in reais_uniao():
            chave += "L"
        grupos.setdefault(chave, []).append(
            dict(linha=r, original=str(nome).strip(), tipo=tipo, const=max(cs), met=met))

    linhas, fusoes = [], []
    for chave in sorted(grupos):
        g = grupos[chave]
        const = max(x["const"] for x in g)
        met = min(x["met"] for x in g)
        ref = max(g, key=lambda x: x["const"])
        linhas.append(dict(Chave=chave, Mangueira_original=ref["original"], Tipo=ref["tipo"],
                           Constante=round(const, 4), MetragemPadrao=int(met) if met == int(met) else met))
        if len(g) > 1:
            fusoes.append((chave, g, const, met))

    with open(AQUI / "constante_arame.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(linhas[0]))
        w.writeheader(); w.writerows(linhas)

    # confere com mangueiras reais (FIFO e ficha)
    reais = {}
    fifo = RAIZ / "Dados_Brutos" / "FifoBobinadeira_2026-11-06.csv"
    ficha = RAIZ / "GMS" / "Sharepoint Data GMS" / "ficha_producao.csv"
    for nome, p, col in (("FIFO", fifo, "Mangueira"), ("ficha", ficha, "Mangueira")):
        try:
            with open(p, encoding="utf-8-sig") as f:
                reais[nome] = {mang_canon(x[col]) for x in csv.DictReader(f) if x.get(col)}
        except OSError:
            reais[nome] = set()
    uniao = reais["FIFO"] | reais["ficha"]
    chaves = {x["Chave"] for x in linhas}
    sem = sorted(chaves - uniao)
    sem_const = sorted(reais["FIFO"] - chaves)

    ptfx = lambda x: ("%g" % x).replace(",", ".")
    fx = ",\n".join(
        f'    {{Chave: "{x["Chave"]}", Constante: {x["Constante"]:.4f}, MetragemPadrao: {ptfx(x["MetragemPadrao"])}}}'
        for x in linhas)
    trecho = "fx_ConstanteArame = Table(\n" + fx + "\n);\n"
    (AQUI / "fx_ConstanteArame.txt").write_text(trecho, encoding="utf-8")

    md = [f"# Pendencias da tabela fx_ConstanteArame (gerado em {date.today():%d/%m/%Y})", "",
          f"Chaves na tabela: {len(linhas)}", "", "## Linhas descartadas"]
    md += [f"- linha {r}: {n.strip()} - {m}" for r, n, m in descartes]
    md += ["", "## Fusoes (maior constante, menor metragem padrao)"]
    for chave, g, c, m in fusoes:
        md.append(f"- {chave}: " + "; ".join(f'L{x["linha"]} {x["original"]} c={x["const"]:.4f} m={x["met"]}' for x in g)
                  + f" -> c={c:.4f}, m={m}")
    md += ["", "## Chaves da tabela que nao casam com mangueira real (FIFO 06/11 + ficha_producao)"]
    md += [f"- {c}" for c in sem] or ["- nenhuma"]
    md += ["", "## Mangueiras da FIFO sem constante na tabela (autonomia de fio fica 'sem dado')"]
    md += [f"- {c}" for c in sem_const] or ["- nenhuma"]
    (AQUI / "pendencias.md").write_text("\n".join(md) + "\n", encoding="utf-8")

    print(f"{len(linhas)} chaves; {len(descartes)} descartes; {len(fusoes)} fusoes")
    print("nao casam:", sem)
    print("FIFO sem constante:", sem_const)
    print(f"FIFO {len(reais['FIFO'])} chaves, ficha {len(reais['ficha'])}")


if __name__ == "__main__":
    main()
