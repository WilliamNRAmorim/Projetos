"""Inclui no delineamento (DM_DATABASE) as mangueiras LRL como cópia da L.

Regra do William (02/12/2026): LRL = L. Para cada LRL do combo do app (Telas/OnStart.txt)
que falta numa planilha DM_, copia a linha da L (LRL-2 copia a L-2; se a L-2 não existir,
copia a L), troca o PARTNUMBER e dá ID novo na sequência. __PowerAppsId__ fica em branco
(o conector do Power Apps preenche).

Edita o XML da planilha direto (sem openpyxl) para manter rótulo de sensibilidade,
customXml do SharePoint e formatação. Uso:
    python -I incluir_lrl.py <pasta_origem> <pasta_saida>
"""
import os
import re
import sys
import zipfile
from xml.sax.saxutils import escape

AQUI = os.path.dirname(os.path.abspath(__file__))
ONSTART = os.path.join(AQUI, '..', 'Telas', 'OnStart.txt')
ARQUIVOS = ['DM_TUBE_EXTRUSION.xlsx', 'DM_COVER _EXTRUSION_REV.xlsx', 'DM_EXTRUSAO_COBERTURA.xlsx',
            'DM_BANDAGEM.xlsx', 'DM_LAYLINE.xlsx', 'DM_LIST_BOBINAGEM.xlsx', 'DM_TESTE_INSP.xlsx',
            'DM_EXTRA_TESTE_INSP.xlsx', 'DM_INTRODUCTION.xlsx']
COLS_PN = ('PARTNUMBER', 'Part_Number')
COLS_ID = ('ID', 'Identificador', 'DM_LAYLINE', 'Identity')
COL_PAID = '__PowerAppsId__'


def col_letras(ref):
    return re.match(r'[A-Z]+', ref).group(0)


def ler_shared(xml):
    sis = re.findall(r'<si>(.*?)</si>', xml, re.S)
    return [''.join(re.findall(r'<t[^>]*>(.*?)</t>', s, re.S)) for s in sis]


def valor(cel, shared):
    v = re.search(r'<v>(.*?)</v>', cel, re.S)
    if 't="s"' in cel and v:
        return shared[int(v.group(1))]
    if 't="inlineStr"' in cel:
        return ''.join(re.findall(r'<t[^>]*>(.*?)</t>', cel, re.S))
    return v.group(1) if v else None


def celulas(row):
    return re.findall(r'<c [^>]*?(?:/>|>.*?</c>)', row, re.S)


def processar(origem, saida, lrls):
    z = zipfile.ZipFile(origem)
    partes = {n: z.read(n) for n in z.namelist()}
    infos = {i.filename: i for i in z.infolist()}
    sheet = partes['xl/worksheets/sheet1.xml'].decode('utf-8')
    sst_xml = partes['xl/sharedStrings.xml'].decode('utf-8')
    shared = ler_shared(sst_xml)
    tab_nome = [n for n in partes if n.startswith('xl/tables/')][0]
    tabela = partes[tab_nome].decode('utf-8')

    linhas = re.findall(r'<row [^>]*?(?:/>|>.*?</row>)', sheet, re.S)
    cab = {col_letras(re.search(r'r="([A-Z]+\d+)"', c).group(1)): valor(c, shared) for c in celulas(linhas[0])}
    nome_col = {v: k for k, v in cab.items()}
    col_pn = next(nome_col[c] for c in COLS_PN if c in nome_col)
    cols_id = [nome_col[c] for c in COLS_ID if c in nome_col]
    col_paid = nome_col.get(COL_PAID)

    por_pn = {}
    ids = {c: [] for c in cols_id}
    ultima = 1
    for ln in linhas[1:]:
        ultima = max(ultima, int(re.search(r'<row [^>]*?r="(\d+)"', ln).group(1)))
        vals = {col_letras(re.search(r'r="([A-Z]+\d+)"', c).group(1)): valor(c, shared) for c in celulas(ln)}
        pn = (vals.get(col_pn) or '').strip()
        if pn:
            por_pn.setdefault(pn, []).append(ln)  # todas as linhas da mangueira, na ordem
        for c in cols_id:
            try:
                ids[c].append(int(float(vals.get(c))))
            except (TypeError, ValueError):
                pass
    prox = {c: (max(v) + 1 if v else None) for c, v in ids.items()}
    # ID e Identificador da Cover andam juntos (mesmo número)
    if 'Identificador' in nome_col and 'ID' in nome_col:
        prox[nome_col['Identificador']] = None

    novos_sst, novas_linhas, feito = [], [], []

    def idx_str(txt):
        novos_sst.append(txt)
        return len(shared) + len(novos_sst) - 1

    for lrl in lrls:
        if lrl in por_pn:
            continue
        base = lrl.replace('LRL', 'L')
        if base not in por_pn and base.endswith('-2'):
            base = base[:-2]
        if base not in por_pn:
            feito.append((lrl, None, 0))
            continue
        for modelo in por_pn[base]:
            ultima += 1
            n_antigo = re.search(r'<row [^>]*?r="(\d+)"', modelo).group(1)
            ln = re.sub(r'(<row [^>]*?r=")\d+(")', r'\g<1>%d\2' % ultima, modelo, count=1)
            ln = re.sub(r'(r="[A-Z]+)%s(")' % n_antigo, r'\g<1>%d\2' % ultima, ln)
            novos = {}
            for c in cols_id:
                if prox[c] is not None:
                    novos[c] = prox[c]
                    prox[c] += 1
            if 'Identificador' in nome_col and 'ID' in nome_col:
                novos[nome_col['Identificador']] = novos.get(nome_col['ID'])

            def troca(cel_m):
                cel = cel_m.group(0)
                col = col_letras(re.search(r'r="([A-Z]+)\d+"', cel).group(1))
                abre = re.match(r'<c [^>]*?(?=/?>)', cel).group(0)
                texto = 't="s"' in abre or 't="inlineStr"' in abre
                abre = re.sub(r'\s+t="[^"]*"', '', abre)
                if col == col_pn:
                    return '%s t="s"><v>%d</v></c>' % (abre, idx_str(lrl))
                if col in novos and novos[col] is not None:
                    if texto:
                        return '%s t="s"><v>%d</v></c>' % (abre, idx_str(str(novos[col])))
                    return '%s><v>%d</v></c>' % (abre, novos[col])
                if col == col_paid:
                    return abre + '/>'
                return cel
            ln = re.sub(r'<c [^>]*?(?:/>|>.*?</c>)', troca, ln, flags=re.S)
            novas_linhas.append(ln)
        feito.append((lrl, base, len(por_pn[base])))

    if not novas_linhas:
        return feito, None
    sheet = sheet.replace('</sheetData>', ''.join(novas_linhas) + '</sheetData>', 1)
    sheet = re.sub(r'(<dimension ref="[A-Z]+\d+:[A-Z]+)\d+(")', r'\g<1>%d\2' % ultima, sheet)
    tabela = re.sub(r'(ref="[A-Z]+\d+:[A-Z]+)\d+(")', r'\g<1>%d\2' % ultima, tabela)
    si = ''.join('<si><t xml:space="preserve">%s</t></si>' % escape(s) for s in novos_sst)
    sst_xml = sst_xml.replace('</sst>', si + '</sst>', 1)
    total = len(shared) + len(novos_sst)
    sst_xml = re.sub(r'uniqueCount="\d+"', 'uniqueCount="%d"' % total, sst_xml, count=1)
    m = re.search(r'\scount="(\d+)"', sst_xml)
    if m:
        sst_xml = sst_xml.replace(m.group(0), ' count="%d"' % (int(m.group(1)) + len(novos_sst)), 1)

    partes['xl/worksheets/sheet1.xml'] = sheet.encode('utf-8')
    partes['xl/sharedStrings.xml'] = sst_xml.encode('utf-8')
    partes[tab_nome] = tabela.encode('utf-8')
    with zipfile.ZipFile(saida, 'w', zipfile.ZIP_DEFLATED) as zo:
        for n in z.namelist():
            zo.writestr(infos[n], partes[n], compress_type=zipfile.ZIP_DEFLATED)
    return feito, ultima


def main():
    origem, destino = sys.argv[1], sys.argv[2]
    os.makedirs(destino, exist_ok=True)
    src = open(ONSTART, encoding='utf-8').read()
    lrls = sorted(set(re.findall(r'"([A-Z0-9]+-\d+LRL(?:-\d)?)"', src)))
    for arq in ARQUIVOS:
        feito, ultima = processar(os.path.join(origem, arq), os.path.join(destino, arq), lrls)
        add = [f'{a}<-{b} ({n} linha(s))' for a, b, n in feito if b]
        sem = [a for a, b, n in feito if not b]
        print(f'{arq}: +{len(add)} LRL, +{sum(n for _, _, n in feito)} linhas (até a linha {ultima})'
              + (f' | sem L: {sem}' if sem else ''))
        for a in add:
            print('   ', a)


if __name__ == '__main__':
    main()
