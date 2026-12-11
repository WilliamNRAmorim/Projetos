/**
 * GMS_ResultadosPainelCelula  v1.0.0  (10/12/2026)  C29 Fase 1 - agregado fechado do Painel Celula (metros por dia x turno x etapa)
 * Office Script - NAO mexe no workbook. Recebe 3 strings JSON e devolve UMA string JSON. Quem grava e o fluxo (lista Resultados_PainelCelula).
 *   eventosJson : itens de Eventos_Producao (EtapaTxt, TipoTxt, turno, metros, data_ref). EtapaTxt/TipoTxt = Text(etapa.Value)/Text(tipo.Value).
 *   inspecaoJson: itens de RegistrosInspecao (CreatedLocal, TurnoTeste, metros ou Quantidade).
 *                 ATENCAO: o fluxo TEM QUE mandar CreatedLocal JA CONVERTIDO de UTC para 'E. South America Standard Time'
 *                 (ISO local, ex. 2026-12-09T22:15:00). Sem a conversao o dia produtivo erra ~3 h (UTC adiantado). O script nao converte fuso.
 *   horahoraJson: itens de Hora-Hora (Celula, Data, Turno, Hora, "Real. Hora" ou Real, ID).
 * Etapas e regras (reproduzem btn_AgregaPnl/btn_HistPnl da scr_PainelCelula_1, modo historico):
 *   Vulcanizacao: TipoTxt = "Inicio" (soma metros). Mandril/Tubo/Cobertura/Bandagem/Debandagem: TipoTxt = "Fim" ou "Parcial".
 *     dia = 10 primeiros caracteres de data_ref; turno = Text(turno) exato "1"/"2"/"3" (fora disso descarta).
 *   Extracao: dia PRODUTIVO de CreatedLocal = data local, menos 1 dia se Hour*60+Minute < 320 (05:20, fx_DataRefEm). turno = TurnoTeste exato "1"/"2"/"3".
 *   Trancagem: so celulas de fx_CelulasTrancagem; por janela Celula|Data|Turno|Hora fica a linha de MAIOR ID e vale o Real dela
 *     (HISTORICO colHHHistPnl, sem filtro "apontada"); soma por (Data 10 chars, turno = 1o caractere do trim, fx_TurnoNum).
 * O script calcula por DIA REAL. Sabado/domingo (regra domingo=sabado) NAO e tratado aqui: quem exclui o sabado e o app.
 * Sem soma = sem linha (nunca grava 0/Blank). Metros arredondados a 3 casas so para tirar ruido de ponto flutuante (a tela soma sem arredondar).
 * Retorno: { ok:true, total, linhas:[{Title:"CEL|dia|turno|etapa",DataProd,Turno,Etapa,Metros}] }  ou  { ok:false, erro } se algum JSON nao fizer parse.
 * ES5 (sem for-of em Map/Set).
 */
interface Evento {
  EtapaTxt?: string | null; TipoTxt?: string | null; turno?: string | number | null;
  metros?: number | string | null; data_ref?: string | null;
}
interface Inspecao {
  CreatedLocal?: string | null; TurnoTeste?: string | number | null;
  metros?: number | string | null; Quantidade?: number | string | null;
}
interface HoraHora {
  Celula?: string | null; Data?: string | null; Turno?: string | number | null; Hora?: string | number | null;
  ID?: number | string | null;
  Real?: number | string | null;
}
interface Linha { Title: string; DataProd: string; Turno: number; Etapa: string; Metros: number; }
interface Mapa { [chave: string]: Linha; }

const ETAPAS_EVENTO: string[] = ["Mandril", "Tubo", "Cobertura", "Bandagem", "Vulcanização", "Debandagem"];
const CELULAS_TRANCAGEM: string[] = ["TH01", "TH02", "TH03", "TH04", "TH05", "TH06", "TH07", "TO04", "TM01", "TM04", "SPIRAL"];

function txt(v: unknown): string {
  return (v === undefined || v === null) ? "" : String(v);
}
function norm(v: unknown): string {
  return txt(v).trim().toUpperCase();
}
function num(v: unknown): number {
  if (v === undefined || v === null || v === "") { return 0; }
  const n = Number(v);
  return isNaN(n) ? 0 : n;
}
// Turno gravado, comparado exato: so "1","2","3" valem (Text(turno) do app).
function turnoExato(v: unknown): number {
  const t = txt(v);
  return (t === "1" || t === "2" || t === "3") ? Number(t) : 0;
}
// fx_TurnoNum: 1o caractere do trim (" 2o Turno" -> 2); fora de 1..3 vira 0.
function turnoNum(v: unknown): number {
  const n = Number(txt(v).trim().charAt(0));
  return (n === 1 || n === 2 || n === 3) ? n : 0;
}
function dia10(v: unknown): string {
  return txt(v).trim().substring(0, 10);
}
// Valor de um campo que pode vir com mais de um nome (ex.: "Real. Hora", "Real_x002e_Hora", "Real").
function campo(o: any, nomes: string[]): any {
  for (let i = 0; i < nomes.length; i++) {
    const v = o[nomes[i]];
    if (v !== undefined && v !== null) { return v; }
  }
  return null;
}
// yyyy-mm-dd menos 1 dia (aritmetica em UTC para nao sofrer com fuso/horario de verao).
function diaAnterior(d: string): string {
  const y = Number(d.substring(0, 4)); const m = Number(d.substring(5, 7)); const dd = Number(d.substring(8, 10));
  const t = new Date(Date.UTC(y, m - 1, dd - 1));
  const mm = t.getUTCMonth() + 1; const da = t.getUTCDate();
  return t.getUTCFullYear() + "-" + (mm < 10 ? "0" : "") + mm + "-" + (da < 10 ? "0" : "") + da;
}
// fx_DataRefEm: data local do instante; antes de 05:20 (minuto-do-dia < 320) ainda e o dia anterior.
function diaProdutivo(createdLocal: unknown): string {
  const s = txt(createdLocal).trim();
  const d = s.substring(0, 10);
  if (d.length < 10) { return ""; }
  const h = Number(s.substring(11, 13)); const mi = Number(s.substring(14, 16));
  if (isNaN(h) || isNaN(mi)) { return d; }
  return (h * 60 + mi < 320) ? diaAnterior(d) : d;
}
function lista<T>(json: string): T[] {
  const t = (json === undefined || json === null) ? "" : String(json).trim();
  if (t === "" || t === "null") { return []; }
  const p = JSON.parse(t);
  if (!Array.isArray(p)) { throw new Error("JSON nao e um array"); }
  return p as T[];
}
function somar(mapa: Mapa, data: string, turno: number, etapa: string, metros: number): void {
  if (data === "" || turno === 0) { return; }
  const titulo = "CEL|" + data + "|" + turno + "|" + etapa;
  if (!mapa[titulo]) { mapa[titulo] = { Title: titulo, DataProd: data, Turno: turno, Etapa: etapa, Metros: 0 }; }
  mapa[titulo].Metros += metros;
}
function ehEtapaEvento(e: string): boolean {
  for (let i = 0; i < ETAPAS_EVENTO.length; i++) { if (ETAPAS_EVENTO[i] === e) { return true; } }
  return false;
}
function ehCelulaTrancagem(c: string): boolean {
  for (let i = 0; i < CELULAS_TRANCAGEM.length; i++) { if (CELULAS_TRANCAGEM[i] === c) { return true; } }
  return false;
}

function main(workbook: ExcelScript.Workbook, eventosJson: string, inspecaoJson: string, horahoraJson: string): string {
  let eventos: Evento[]; let inspecoes: Inspecao[]; let horahora: HoraHora[];
  try {
    eventos = lista<Evento>(eventosJson);
    inspecoes = lista<Inspecao>(inspecaoJson);
    horahora = lista<HoraHora>(horahoraJson);
  } catch (e) {
    return JSON.stringify({ ok: false, erro: "Falha ao ler JSON: " + (e instanceof Error ? e.message : String(e)) });
  }

  const mapa: Mapa = {};

  // Eventos_Producao: Vulcanizacao = Inicio; as demais = Fim ou Parcial.
  for (let i = 0; i < eventos.length; i++) {
    const ev = eventos[i];
    if (!ev) { continue; }
    const etapa = txt(ev.EtapaTxt).trim();
    if (!ehEtapaEvento(etapa)) { continue; }
    const tipo = txt(ev.TipoTxt).trim();
    const vale = (etapa === "Vulcanização") ? (tipo === "Início") : (tipo === "Fim" || tipo === "Parcial");
    if (!vale) { continue; }
    somar(mapa, dia10(ev.data_ref), turnoExato(ev.turno), etapa, num(ev.metros));
  }

  // RegistrosInspecao -> Extracao (dia produtivo do CreatedLocal em horario de Brasilia).
  for (let i = 0; i < inspecoes.length; i++) {
    const ins = inspecoes[i];
    if (!ins) { continue; }
    const m = (ins.metros !== undefined && ins.metros !== null) ? ins.metros : ins.Quantidade;
    somar(diaProdutivo(ins.CreatedLocal), turnoExato(ins.TurnoTeste), "Extração", num(m));
  }

  // Hora-Hora -> Trancagem: por janela Celula|Data|Turno|Hora fica a linha de maior ID (sem filtro "apontada").
  const janela: { [k: string]: { id: number; real: number; data: string; turno: number } } = {};
  for (let i = 0; i < horahora.length; i++) {
    const h: any = horahora[i];
    if (!h) { continue; }
    const cel = norm(campo(h, ["Celula", "Célula"]));
    if (!ehCelulaTrancagem(cel)) { continue; }
    const data = dia10(h.Data);
    const chave = data + "|" + cel + "|" + txt(h.Turno) + "|" + txt(h.Hora);
    const id = num(h.ID);
    const real = num(campo(h, ["Real. Hora", "Real_x002e_Hora", "RealHora", "Real"]));
    if (!janela[chave] || id > janela[chave].id) {
      janela[chave] = { id: id, real: real, data: data, turno: turnoNum(h.Turno) };
    }
  }
  const chavesJ = Object.keys(janela);
  for (let i = 0; i < chavesJ.length; i++) {
    const j = janela[chavesJ[i]];
    somar(mapa, j.data, j.turno, "Trançagem", j.real);
  }

  const linhas: Linha[] = [];
  const chaves = Object.keys(mapa).sort();
  for (let i = 0; i < chaves.length; i++) {
    const l = mapa[chaves[i]];
    l.Metros = Math.round(l.Metros * 1000) / 1000;
    if (l.Metros !== 0) { linhas.push(l); }
  }
  return JSON.stringify({ ok: true, total: linhas.length, linhas: linhas });
}
