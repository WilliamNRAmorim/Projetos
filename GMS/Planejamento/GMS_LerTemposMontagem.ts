/**
 * GMS_LerTemposMontagem  v1.1.0  (02/12/2026)
 * Office Script - le as 3 tabelas de tempo do "PN prod time.xlsx" (somente leitura) e devolve em JSON so o que
 * mudou em relacao a lista Tempos_Montagem, para o fluxo GMS_Tempos_Sync gravar. Nada e escrito na planilha.
 *   Tempos_montagem (aba "Tempos Montagem": Material, "Tempo (min) / pc")      -> Tipo MONTAGEM
 *   Tempos_corte    (aba "Tempos Corte":    Material, "min / pc")               -> Tipo CORTE
 *   Tempos_bundle   (aba "Tempos bundle":   Material, "Labour (min/bundl)")     -> Tipo BUNDLE (minutos por bundle)
 * Procura cada tabela pelo nome; se nao achar, pela primeira tabela da aba. Tabela ou aba ausente: erro claro (nao pula calado).
 *   existentesJson = itens atuais da lista: [{"id":123,"m":"71401756","t":1.5172,"k":"MONTAGEM"}, ...]
 *                    k (Tipo) pode vir vazio/null nos itens antigos: conta como MONTAGEM e entra em "alterados" para gravar o Tipo.
 *   saida          = {"total","porTipo":{"MONTAGEM":n,"CORTE":n,"BUNDLE":n},"novos":[{m,t,k}],"alterados":[{id,m,t,k}],"duplicados","invalidos"}
 * Chave = Tipo|Material (o mesmo PN pode ter tempo de montagem, corte e bundle). Material que sumiu da planilha NAO e apagado da lista
 * (historico). Material repetido na mesma tabela: vale a ultima linha. Tempo vazio, texto ou <= 0 e ignorado (conta em "invalidos").
 * Compara o tempo com tolerancia de 1e-9. ES5 (sem for-of em Map/Set).
 */
interface Existente { id: number; m: string; t: number; k?: string | null; }
interface Item { m: string; t: number; k: string; }

function chave(v: string | number | boolean): string {
  return String(v === undefined || v === null ? "" : v).trim().toUpperCase();
}

function achaTabela(workbook: ExcelScript.Workbook, nomeTabela: string, nomeAba: string): ExcelScript.Table {
  let tabela = workbook.getTable(nomeTabela);
  if (!tabela) {
    const aba = workbook.getWorksheet(nomeAba);
    if (!aba) { throw new Error("Tabela " + nomeTabela + " e aba '" + nomeAba + "' nao encontradas"); }
    tabela = aba.getTables()[0];
    if (!tabela) { throw new Error("A aba '" + nomeAba + "' nao tem tabela"); }
  }
  return tabela;
}

function main(workbook: ExcelScript.Workbook, existentesJson: string): string {
  const fontes: { tipo: string; tabela: ExcelScript.Table }[] = [
    { tipo: "MONTAGEM", tabela: achaTabela(workbook, "Tempos_montagem", "Tempos Montagem") },
    { tipo: "CORTE", tabela: achaTabela(workbook, "Tempos_corte", "Tempos Corte") },
    { tipo: "BUNDLE", tabela: achaTabela(workbook, "Tempos_bundle", "Tempos bundle") }
  ];

  const ultimo: { [k: string]: Item } = {};
  const porTipo: { [k: string]: number } = { MONTAGEM: 0, CORTE: 0, BUNDLE: 0 };
  let duplicados = 0;
  let invalidos = 0;
  for (let f = 0; f < fontes.length; f++) {
    const tipo = fontes[f].tipo;
    const v = fontes[f].tabela.getRangeBetweenHeaderAndTotal().getValues();
    for (let r = 0; r < v.length; r++) {
      const mat = chave(v[r][0]);
      if (mat === "") { continue; }
      const t = typeof v[r][1] === "number" ? (v[r][1] as number) : NaN;
      if (!(t > 0)) { invalidos++; continue; }
      const k = tipo + "|" + mat;
      if (ultimo[k] !== undefined) { duplicados++; }
      ultimo[k] = { m: String(v[r][0]).trim(), t: t, k: tipo };
    }
  }

  const atuais: { [k: string]: Existente } = {};
  let lista: Existente[] = [];
  try { lista = JSON.parse(existentesJson || "[]") as Existente[]; } catch (e) { lista = []; }
  for (let i = 0; i < lista.length; i++) {
    const tipoAtual = chave(lista[i].k === undefined || lista[i].k === null ? "" : (lista[i].k as string));
    atuais[(tipoAtual === "" ? "MONTAGEM" : tipoAtual) + "|" + chave(lista[i].m)] = lista[i];
  }

  const novos: Item[] = [];
  const alterados: { id: number; m: string; t: number; k: string }[] = [];
  let total = 0;
  for (const k in ultimo) {
    if (!Object.prototype.hasOwnProperty.call(ultimo, k)) { continue; }
    total++;
    const it = ultimo[k];
    porTipo[it.k]++;
    const a = atuais[k];
    if (!a) { novos.push(it); }
    else {
      const semTipo = chave(a.k === undefined || a.k === null ? "" : (a.k as string)) === "";
      if (semTipo || Math.abs(Number(a.t) - it.t) > 1e-9) { alterados.push({ id: a.id, m: it.m, t: it.t, k: it.k }); }
    }
  }
  return JSON.stringify({ total: total, porTipo: porTipo, novos: novos, alterados: alterados, duplicados: duplicados, invalidos: invalidos });
}
