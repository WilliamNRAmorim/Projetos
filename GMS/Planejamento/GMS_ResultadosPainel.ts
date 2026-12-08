/**
 * GMS_ResultadosPainel  v1.0.0  (08/12/2026)  C29 Fase 1 - agregado fechado do Painel Montagem
 * Office Script - NAO mexe no workbook. Recebe 3 strings JSON e devolve UMA string JSON. Quem grava e o fluxo (lista Resultados_Painel).
 *   producaoJson: OTs de Producao_Montagem (Celula, QtdOT, MetaHora, InicioEm, FimEm, Status, Data, Turno, QtdProduzida, DuracaoRealMin)
 *   paradasJson : Paradas_Montagem (Celula, Motivo, TempoParadoMin, Data, Turno)
 *   celulasJson : array de strings com as celulas validas (fx_CelulasMontagem)
 * Reproduz as fx_ do app: fx_TurnoNum, fx_MetaMontagemMin (RoundDown(Round(QtdOT*60/MetaHora,2),0)), fx_ParadaRealMontagem e
 *   fx_MotivoTempoExcedido. Agrupa por celula|dataProd|turnoNum. Nao grava Eficiencia (o app deriva de SomaMeta/SomaReal).
 * Retorno: { ok:true, total, linhas:[{Title,Celula,DataProd,Turno,Fechadas,Pecas,SomaMeta,SomaReal,Acima,AcimaMin,SemMetaF,
 *   ParadaRealMin,ExcedidoMin}] }  ou  { ok:false, erro } se algum JSON nao fizer parse.
 * ES5 (sem for-of em Map/Set).
 */
interface OT {
  Celula?: string | null; QtdOT?: number | string | null; MetaHora?: number | string | null;
  Status?: string | null; Data?: string | null; Turno?: string | null;
  QtdProduzida?: number | string | null; DuracaoRealMin?: number | string | null;
}
interface Parada {
  Celula?: string | null; Motivo?: string | null; TempoParadoMin?: number | string | null;
  Data?: string | null; Turno?: string | null;
}
interface Linha {
  Title: string; Celula: string; DataProd: string; Turno: number;
  Fechadas: number; Pecas: number; SomaMeta: number; SomaReal: number; Acima: number; AcimaMin: number; SemMetaF: number;
  ParadaRealMin: number; ExcedidoMin: number;
}
interface Mapa { [chave: string]: Linha; }

const MOTIVO_TE: string = "TE - Tempo Excedido";

function norm(v: string | null | undefined): string {
  return (v === undefined || v === null ? "" : String(v)).trim().toUpperCase();
}
function num(v: number | string | null | undefined): number {
  if (v === undefined || v === null || v === "") { return 0; }
  const n = Number(v);
  return isNaN(n) ? 0 : n;
}
// fx_TurnoNum: 1o caractere do texto do turno (" 2º Turno" -> 2); fora de 1..3 vira 0.
function turnoNum(v: string | null | undefined): number {
  const n = Number((v === undefined || v === null ? "" : String(v)).trim().charAt(0));
  return (n === 1 || n === 2 || n === 3) ? n : 0;
}
// fx_MetaMontagemMin: sem QtdOT ou sem MetaHora (<=0) = 0; senao RoundDown(Round(QtdOT*60/MetaHora,2),0).
function metaMin(qtd: number, metaHora: number): number {
  if (qtd <= 0 || metaHora <= 0) { return 0; }
  return Math.floor(Math.round((qtd * 60 / metaHora) * 100) / 100);
}
// Data ja e dia produtivo: so os 10 primeiros caracteres (yyyy-mm-dd), sem reaplicar a virada de 05:20.
function dia(v: string | null | undefined): string {
  return (v === undefined || v === null ? "" : String(v)).trim().substring(0, 10);
}
function lista<T>(json: string): T[] {
  const t = (json === undefined || json === null) ? "" : String(json).trim();
  if (t === "" || t === "null") { return []; }
  const p = JSON.parse(t);
  if (!Array.isArray(p)) { throw new Error("JSON nao e um array"); }
  return p as T[];
}
function grupo(mapa: Mapa, cel: string, data: string, turno: number): Linha {
  const titulo = "MON|" + cel + "|" + data + "|" + turno;
  if (!mapa[titulo]) {
    mapa[titulo] = {
      Title: titulo, Celula: cel, DataProd: data, Turno: turno,
      Fechadas: 0, Pecas: 0, SomaMeta: 0, SomaReal: 0, Acima: 0, AcimaMin: 0, SemMetaF: 0, ParadaRealMin: 0, ExcedidoMin: 0
    };
  }
  return mapa[titulo];
}

function main(workbook: ExcelScript.Workbook, producaoJson: string, paradasJson: string, celulasJson: string): string {
  let ots: OT[]; let paradas: Parada[]; let celulasBrutas: string[];
  try {
    ots = lista<OT>(producaoJson);
    paradas = lista<Parada>(paradasJson);
    celulasBrutas = lista<string>(celulasJson);
  } catch (e) {
    return JSON.stringify({ ok: false, erro: "Falha ao ler JSON: " + (e instanceof Error ? e.message : String(e)) });
  }

  const validas: { [c: string]: boolean } = {};
  for (let i = 0; i < celulasBrutas.length; i++) { validas[norm(celulasBrutas[i])] = true; }

  const mapa: Mapa = {};

  for (let i = 0; i < ots.length; i++) {
    const o = ots[i];
    if (!o || o.Status !== "Finalizado") { continue; }
    const cel = norm(o.Celula);
    const tn = turnoNum(o.Turno);
    if (tn === 0 || !validas[cel]) { continue; }
    const g = grupo(mapa, cel, dia(o.Data), tn);
    const meta = metaMin(num(o.QtdOT), num(o.MetaHora));
    g.Fechadas += 1;
    g.Pecas += num(o.QtdProduzida);
    if (meta > 0) {
      const real = num(o.DuracaoRealMin);
      g.SomaMeta += meta;
      g.SomaReal += real;
      if (real > meta) { g.Acima += 1; g.AcimaMin += real - meta; }
    } else {
      g.SemMetaF += 1;
    }
  }

  for (let i = 0; i < paradas.length; i++) {
    const p = paradas[i];
    if (!p) { continue; }
    const cel = norm(p.Celula);
    const tn = turnoNum(p.Turno);
    if (tn === 0 || !validas[cel]) { continue; }
    const motivo = (p.Motivo === undefined || p.Motivo === null) ? "" : String(p.Motivo);
    if (motivo.trim() === "") { continue; } // app: !IsBlank(Trim(motivo)) -> motivo so com espacos nao e parada
    const tempo = num(p.TempoParadoMin);
    if (motivo === MOTIVO_TE) {
      grupo(mapa, cel, dia(p.Data), tn).ExcedidoMin += tempo;
    } else if (motivo.length < 2 || motivo.trim().substring(0, 2).toUpperCase() !== "RF") {
      grupo(mapa, cel, dia(p.Data), tn).ParadaRealMin += tempo;
    }
  }

  const linhas: Linha[] = [];
  const chaves = Object.keys(mapa).sort();
  for (let i = 0; i < chaves.length; i++) { linhas.push(mapa[chaves[i]]); }
  return JSON.stringify({ ok: true, total: linhas.length, linhas: linhas });
}
