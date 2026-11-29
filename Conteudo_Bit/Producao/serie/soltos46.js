// Cenários e som do Short solto 46 (Luz da árvore). Só ACRESCENTA ao Motor. Cenários lz_..._46 = noite verde-oliva e chocolate, pinheiro esmeralda, âmbar da lâmpada, pijama azul-céu, camisa laranja e o vermelho da marca nos títulos.
// Desenho próprio: árvore, lâmpada com as duas figuras, pai, filho, tomada, banco, cama, casa e o vulto que desce. Sem piscada: toda luz acende ou apaga em rampa lenta.
(() => {
  const { CENARIOS } = Motor, W = Motor.W, { rect, circ, glow, vinheta, lerp, clamp, out } = Motor.H_, RED = Motor.H_.P.accent;
  const TAU = Math.PI * 2, TINTA = '#14100A', CREME = '#FFF6E8', PELE = '#B97852', CABELO = '#24140C', AMBAR = '#FFC21F', CEU = '#3FB8F0';
  const elipse = (g, x, y, rx, ry, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU); g.fill(); g.globalAlpha = 1; };
  const poli = (g, c, pts, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.globalAlpha = 1; };
  const linha = (g, c, lw, pts, a = 1) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.globalAlpha = 1; };
  const forma = (g, c, pts, lw = 12, cb = TINTA) => { poli(g, c, pts); linha(g, cb, lw, [...pts, pts[0]]); };
  const bloco = (g, x, y, w, h, c, borda = 10, cb = TINTA) => { rect(g, x - borda, y - borda, w + borda * 2, h + borda * 2, cb); rect(g, x, y, w, h, c); };
  // palavra grande: encolhe sozinha para caber em `max` (margem lateral mesmo com o zoom da câmera)
  const texto = (g, s, x, y, tam, c, a = 1, borda = TINTA, max = 840) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${tam}px Geist`; const m = g.measureText(s).width; if (m > max) { tam = Math.floor(tam * max / m); g.font = `900 ${tam}px Geist`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (borda) { g.strokeStyle = borda; g.lineWidth = tam * 0.2; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); g.restore(); };
  const fim = g => vinheta(g, 0.12);
  const C = (n, fn) => { fn.claro = true; CENARIOS['lz_' + n + '_46'] = fn; };
  const zoom = (g, k, cx, cy, fn) => { g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); fn(); g.restore(); };
  const em = (g, x, y, s, fn, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); fn(); g.restore(); };
  const todo = (g, c, a = 1) => rect(g, -300, -700, W + 600, 3320, c, a);
  const titulo = (g, a, b, t, d = 0.3, y = 290) => { texto(g, a, 540, y, 150, CREME); texto(g, b, 540, y + 175, 175, RED, clamp((t - d) * 6), CREME); };


  // ───── lugares
  const sala = (g, t, chao = 1560) => { const q = g.createLinearGradient(0, -200, 0, chao); q.addColorStop(0, '#1E2606'); q.addColorStop(0.6, '#4A5612'); q.addColorStop(1, '#6E761C'); rect(g, -300, -700, W + 600, chao + 700, q); for (let i = 0; i < 9; i++) rect(g, -300 + i * 210, -700, 74, chao + 700, '#C9D65A', 0.06); rect(g, -300, chao, W + 600, 1400, '#6B3512'); rect(g, -300, chao - 8, W + 600, 16, TINTA); for (let i = 1; i < 7; i++) rect(g, -300, chao + i * i * 14 + i * 50, W + 600, 8, '#4A2108'); };
  // lâmpada pequena: (x,y) = centro do vidro. o = {luz 0..1, preso, outro, giro}
  const lampada = (g, x, y, s, t, o = {}) => em(g, x, y, s, () => { const L = o.luz == null ? 1 : o.luz; if (L > 0) { glow(g, 0, -10, 330, AMBAR, 0.75 * L); glow(g, 0, -10, 170, '#FFF1B0', 0.8 * L); }
    const vidro = () => { g.beginPath(); g.moveTo(0, -150); g.bezierCurveTo(35, -105, 90, -70, 90, 5); g.bezierCurveTo(90, 62, 50, 88, 0, 88); g.bezierCurveTo(-50, 88, -90, 62, -90, 5); g.bezierCurveTo(-90, -70, -35, -105, 0, -150); g.closePath(); };
    vidro(); g.fillStyle = '#5A5230'; g.fill(); if (L > 0) { g.globalAlpha = L; g.fillStyle = '#FFD23A'; g.fill(); g.globalAlpha = 1; elipse(g, 0, 8, 56, 62, '#FFF0A8', L); }
    g.save(); vidro(); g.clip();
    // o outro: vulto grande e escuro; ela: figura miúda que o segura
    if (o.outro > 0) { const a = o.outro; elipse(g, 10, -26, 44, 44, TINTA, 0.88 * a); poli(g, TINTA, [[-52, 90], [-32, 8], [54, 8], [72, 90]], 0.88 * a); for (const k of [-1, 1]) circ(g, 10 + k * 16, -34, 8, CREME, a); }
    if (o.preso > 0) { const a = o.preso, bx = o.outro ? -34 : 0, by = o.outro ? 32 : 10, m = o.outro ? 0.78 : 1; em(g, bx, by + Math.sin(t * 2.5) * 3, m, () => { const c = o.outro ? '#C2185B' : '#6A2A00'; circ(g, 0, -28, 23, c, a); poli(g, c, [[-24, 62], [-14, -6], [14, -6], [24, 62]], a); const maos = o.outro ? [[46, -22], [58, 14]] : [[-52, -34], [52, -34]]; maos.forEach(p => { linha(g, c, 11, [[0, 2], p], a); circ(g, p[0], p[1], 10, c, a); }); for (const k of [-1, 1]) circ(g, k * 9, -30, 4, CREME, a); }); }
    g.restore();
    vidro(); g.strokeStyle = TINTA; g.lineWidth = 14; g.stroke(); linha(g, CREME, 10, [[-60, 20], [-56, -22], [-34, -58]], 0.75);
    bloco(g, -52, 90, 104, 78, '#1FA37A', 11); const r = (o.giro || 0) % 1; for (let i = 0; i < 4; i++) linha(g, '#0B5A44', 10, [[-48, 100 + i * 17 + r * 17], [48, 91 + i * 17 + r * 17]]); });
  const BULBOS = [[-95, 300], [95, 270], [-40, 430], [170, 480], [-200, 520], [60, 600], [-130, 680], [250, 700], [-300, 790], [20, 800], [180, 860], [-190, 900], [330, 930], [-350, 1010], [90, 1000], [-60, 1070]];
  const CORES = ['#FF5C8A', '#37D6FF', '#B983FF', '#FF9A3C', '#7CFF8A'];
  // árvore: (x,y) = ponta; luz = quanto as outras lâmpadas brilham (0..1); sem piscar
  const arvore = (g, x, y, s, t, o = {}) => em(g, x, y, s, () => { const L = o.luz || 0; bloco(g, -55, 1150, 110, 190, '#4A2108', 12);
    for (let i = 4; i >= 0; i--) { const a = i * 200, b = a + 360, w = 175 + i * 78; const pts = [[0, a], [w * 0.55, a + (b - a) * 0.58], [w * 0.4, a + (b - a) * 0.6], [w, b]]; for (let j = 5; j >= -5; j--) pts.push([w * j / 6, b + (j % 2 ? -38 : 8)]); pts.push([-w, b], [-w * 0.4, a + (b - a) * 0.6], [-w * 0.55, a + (b - a) * 0.58]); forma(g, i % 2 ? '#0C6A52' : '#118264', pts, 13); }
    linha(g, '#05241C', 9, [[-30, 190], [120, 330], [-150, 540], [230, 700], [-320, 870], [300, 1000]]);
    BULBOS.forEach(([bx, by], i) => { const c = CORES[i % 5]; if (L > 0) glow(g, bx, by, 85, c, 0.7 * L); elipse(g, bx, by, 23, 31, TINTA); elipse(g, bx, by, 16, 24, '#33564A'); if (L > 0) { elipse(g, bx, by, 16, 24, c, L); circ(g, bx - 5, by - 8, 5, CREME, L); } rect(g, bx - 10, by - 42, 20, 16, '#05241C'); }); });
  // gente: (x,y) = pés; cabeça em -515. o = {filho, olha, susto, grito, maos, semPe, dorme}
  const pessoa = (g, x, y, s, t, o = {}) => em(g, x, y, s, () => { const f = o.filho, cor = f ? CEU : '#E8611F'; if (!o.semPe) { elipse(g, 0, 4, 110, 15, TINTA, 0.3); for (const k of [-1, 1]) { const q = [[k * 38, -270], [k * 44, -150], [k * 48, -16]]; linha(g, TINTA, 62, q); linha(g, f ? CEU : '#2D3A8C', 40, q); elipse(g, k * 60, -10, 42, 19, TINTA); } }
    forma(g, cor, [[-84, -255], [-94, -410], [-40, -445], [40, -445], [94, -410], [84, -255]], 11); if (f) for (let i = 0; i < 4; i++) rect(g, -66 + i * 40, -405, 13, 140, CREME, 0.8);
    em(g, 0, -515, f ? 1.12 : 1, () => { circ(g, 0, 0, 90, TINTA); circ(g, 0, 0, 80, PELE);
      forma(g, CABELO, f ? [[-88, 0], [-94, -55], [-60, -70], [-62, -105], [-20, -88], [5, -122], [28, -90], [70, -100], [66, -66], [94, -48], [86, 0], [50, -46], [0, -36], [-50, -46]] : [[-86, -5], [-90, -60], [-45, -100], [45, -100], [90, -60], [86, -5], [58, -52], [-20, -52], [-60, -30]], 8);
      for (const k of [-1, 1]) { const ox = (o.olha || 0) * 9; if (o.dorme) linha(g, TINTA, 8, [[k * 45, -2], [k * 14, -2]]); else if (o.susto) { elipse(g, k * 30, -2, 20, 24, CREME); circ(g, k * 30 + ox * 0.5, 0, 9, TINTA); } else circ(g, k * 28 + ox, -2, 11, TINTA); }
      if (!f) forma(g, CABELO, [[-42, 34], [0, 22], [42, 34], [18, 40], [0, 34], [-18, 40]], 6);
      if (o.grito) { elipse(g, 0, 48, 30, 26 + Math.sin(t * 9) * 3, '#4A0E18'); rect(g, -16, 28, 32, 8, CREME); } else if (o.susto) elipse(g, 0, 52, 14, 15, '#4A0E18'); else linha(g, TINTA, 8, [[-18, 54], [0, 58], [18, 54]]); });
    const maos = o.maos || [[-125, -250], [125, -250]];
    maos.forEach((m, i) => { const k = i ? 1 : -1, p = [[k * 70, -405], [(k * 70 + m[0]) / 2 + k * 36, (-405 + m[1]) / 2 + 22], m]; linha(g, TINTA, 52, p); linha(g, cor, 30, p); circ(g, m[0], m[1], 27, TINTA); circ(g, m[0], m[1], 20, PELE); }); });
  // mão grande vinda de baixo: (x,y) = onde os dedos fecham
  const mao = (g, x, y, s, rot = 0) => em(g, x, y, s, () => { linha(g, TINTA, 190, [[250, 560], [95, 210]]); linha(g, '#E8611F', 162, [[250, 560], [95, 210]]); elipse(g, 62, 120, 112, 100, TINTA); elipse(g, 62, 120, 99, 87, PELE); for (const q of [[[100, 80], [45, 0], [-25, 0]], [[-5, 175], [-65, 125], [-72, 65]]]) { linha(g, TINTA, 82, q); linha(g, PELE, 56, q); } }, rot);
  const ondas = (g, t, x, y, r0, c, lw, n = 3, vel = 0.7) => { for (let i = 0; i < n; i++) { const u = (t * vel + i / n) % 1; g.globalAlpha = 0.95 * (1 - u) * clamp(u * 5); g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; for (const k of [0, Math.PI]) { g.beginPath(); g.arc(x, y, r0 + u * 220, k - 0.55, k + 0.35); g.stroke(); } g.globalAlpha = 1; } };
  const quarto = g => { rect(g, -300, -700, W + 600, 2700, '#1F4F63'); for (let i = 0; i < 40; i++) circ(g, (i * 293) % 1200 - 60, 560 + (i * 157) % 760, 7, '#7FD0D8', 0.35); bloco(g, 700, 640, 270, 300, '#0B1A33', 22, '#F2B45A'); circ(g, 835, 750, 52, '#FFF2C9'); rect(g, -300, 1520, W + 600, 900, '#4A2108'); };
  const cama = (g, t, o) => { bloco(g, 90, 860, 70, 540, '#B4602C', 12); bloco(g, 190, 1010, 340, 130, CREME, 10); pessoa(g, 360, 1500, 1.05, t, Object.assign({ filho: 1, semPe: 1, maos: [[-110, -300], [110, -300]] }, o)); bloco(g, 150, 1180, 790, 230, '#FF9A3C', 12); for (let i = 0; i < 6; i++) rect(g, 200 + i * 125, 1180, 40, 230, '#FFC533'); };

  // enquadramento do gancho, repetido no fim do vídeo
  const abertura = (g, t) => { sala(g, t); arvore(g, 540, 905, 1, t); lampada(g, 540, 1095, 0.95, t, { luz: 0.93 + 0.07 * Math.sin(t * 2), preso: 0.8 }); };

  // ───── cenários (no gancho o texto fica abaixo da cartela de abertura)
  C('gancho', (g, t) => { zoom(g, lerp(1, 1.05, clamp(t / 2)), 540, 1100, () => abertura(g, t)); texto(g, 'UMA LUZ FICOU?', 540, 548, 115, CREME); texto(g, 'NÃO', 540, 680, 150, RED, 1, CREME); texto(g, 'DESENROSQUE', 540, 820, 160, RED, 1, CREME); fim(g); });
  const tomadaPlaca = g => { bloco(g, 650, 800, 300, 360, '#F2E6CE', 14); circ(g, 800, 980, 105, TINTA); circ(g, 800, 980, 92, '#D9C8A8'); for (const k of [-1, 1]) circ(g, 800, 980 + k * 38, 17, TINTA); };
  C('tomada', (g, t) => { sala(g, t); tomadaPlaca(g); const u = out(clamp((t - 0.25) / 0.6)), x = lerp(725, 450, u); const fio = [[x - 80, 990], [x - 230, 1040], [x - 300, 1180], [x - 520, 1230]]; linha(g, TINTA, 50, fio); linha(g, '#1FA37A', 28, fio); for (const k of [-1, 1]) bloco(g, x + 50, 980 + k * 38 - 11, 70, 22, '#C8CCD4', 8); bloco(g, x - 95, 905, 150, 150, '#2A3142', 12); mao(g, x - 25, 985, 0.95, -0.15); titulo(g, 'TIREI DA', 'TOMADA', t, 0.35); fim(g); });
  C('morreram', (g, t) => { sala(g, t); arvore(g, 540, 660, 0.82, t, { luz: 1 - clamp((t - 0.25) / 0.9) }); lampada(g, 540, 735, 0.42, t); titulo(g, 'TODAS', 'APAGARAM', t, 0.3); fim(g); });
  C('menos', (g, t) => { sala(g, t); zoom(g, lerp(1, 1.22, out(clamp(t / 1.6))), 540, 740, () => { arvore(g, 540, 660, 0.82, t); lampada(g, 540, 735, 0.42, t); }); titulo(g, 'MENOS', 'UMA', t, 0.15); fim(g); });
  C('pequena', (g, t) => { sala(g, t); zoom(g, lerp(1, 1.08, clamp(t / 2.5)), 540, 980, () => { arvore(g, 540, 600, 2.1, t); lampada(g, 540, 980, 1.7, t); for (const [i, x] of [[0, 300], [1, 390], [3, 690], [4, 780]]) { const q = []; for (let j = 0; j < 6; j++) q.push([x + Math.sin(j * 1.5 + t * 3 + i) * 20, 800 - j * 24]); linha(g, CREME, 10, q, 0.6); } }); titulo(g, 'AMARELA', 'E QUENTE', t, 0.7); fim(g); });
  C('filho', (g, t) => { sala(g, t, 1330); arvore(g, 700, 620, 0.62, t); lampada(g, 700, 690, 0.55, t, { preso: 0.8 }); ondas(g, t, 700, 690, 90, CREME, 12); pessoa(g, 270, 1340, 1.05, t, { filho: 1, olha: 1, maos: [[-120, -250], [165, -420]] }); titulo(g, 'ELA FALA', 'COM ELE', t, 0.5); fim(g); });
  C('presa', (g, t) => { sala(g, t, 1330); glow(g, 880, 720, 600, AMBAR, 0.45); zoom(g, lerp(1, 1.07, clamp(t / 3)), 430, 1000, () => pessoa(g, 420, 1870, 1.75, t, { filho: 1, semPe: 1, olha: 1 })); lampada(g, 890, 770, 0.65, t, { preso: 1 }); if (t < 1.5) titulo(g, 'ELA ESTÁ', 'PRESA', t, 0.3); else titulo(g, 'E QUER', 'DESCER', t, 1.5); fim(g); });
  C('cama', (g, t) => { quarto(g); cama(g, t, { olha: 1, dorme: t > 1.0 }); titulo(g, 'PARA A', 'CAMA', t, 0.3); fim(g); });
  const banco = g => { for (const k of [-1, 1]) { const p = [[300 + k * 90, 1245], [300 + k * 140, 1440]]; linha(g, TINTA, 56, p); linha(g, '#B4602C', 32, p); } bloco(g, 160, 1215, 280, 52, '#D9822F', 12); };
  C('banco', (g, t) => { sala(g, t, 1440); arvore(g, 730, 650, 0.65, t); lampada(g, 730, 720, 0.45, t); banco(g); const u = out(clamp(t / 0.8)); pessoa(g, lerp(190, 300, u), lerp(1440, 1210, u), 0.85, t, { olha: 1, maos: [[-125, -260], [160, lerp(-260, -450, u)]] }); titulo(g, 'SUBI NO', 'BANCO', t, 0.2); fim(g); });
  C('ouvido', (g, t) => { sala(g, t, 1700); arvore(g, 790, 620, 1.4, t); const u = out(clamp(t / 0.7)); pessoa(g, lerp(230, 500, u), 1950, 1.8, t, { semPe: 1, olha: 1, maos: [[-125, -250], [100, -220]] }); lampada(g, 760, 1020, 1.05, t, { preso: 0.8 }); ondas(g, t, 760, 1020, 130, CREME, 7); titulo(g, 'ENCOSTEI', 'O OUVIDO', t, 0.2); fim(g); });
  C('fininha', (g, t) => { sala(g, t, 1700); zoom(g, lerp(1, 1.1, clamp(t / 3.5)), 540, 990, () => { arvore(g, 540, 580, 2.2, t); ondas(g, t, 540, 990, 220, CREME, 7, 4, 0.5); lampada(g, 540, 990, 1.9, t, { preso: 1 }); }); if (t < 1.6) titulo(g, 'UMA VOZ', 'FININHA', t, 0.3); else titulo(g, 'O NOME DO', 'MEU FILHO', t, 1.6); fim(g); });
  const seta = (g, x, y, r, a0, a1) => { g.lineCap = 'round'; for (const [c, w] of [[TINTA, 42], [CREME, 22]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, r, r * 0.32, 0, a0, a1); g.stroke(); } const px = x + Math.cos(a1) * r, py = y + Math.sin(a1) * r * 0.32, d = Math.atan2(Math.cos(a1) * 0.32, -Math.sin(a1)); em(g, px, py, 1, () => forma(g, CREME, [[55, 0], [-18, -38], [-18, 38]], 10), d); };
  const rosca = (g, t, giro) => { sala(g, t, 1700); arvore(g, 540, 620, 2.0, t); const a = Math.sin(giro * TAU) * 0.13; lampada(g, 540, 900, 1.45, t, { giro, preso: 1 }); mao(g, 575, 1075, 1.15, a); seta(g, 540, 1110, 290, lerp(0.2, 1.4, giro % 1), lerp(1.7, 2.9, giro % 1)); };
  C('girei', (g, t) => { rosca(g, t, out(clamp(t / 1.1)) * 0.6); titulo(g, 'EU', 'GIREI', t, 0.15); fim(g); });
  C('voltas', (g, t) => { const d = t > 0.95; rosca(g, t, clamp(t / 0.95) + (d ? clamp((t - 0.95) / 0.8) : 0)); if (!d) titulo(g, 'UMA', 'VOLTA', t, 0.1); else titulo(g, 'DUAS', 'VOLTAS', t, 0.95); fim(g); });
  C('grossa', (g, t) => { const u = clamp(t / 2.4); sala(g, t, 1700); zoom(g, lerp(1, 1.12, u), 540, 990, () => { arvore(g, 540, 580, 2.2, t); ondas(g, t, 540, 990, 230, RED, 24 + u * 20, 3, 0.5); lampada(g, 540, 990, 1.9, t, { preso: 1, outro: u * 0.65 }); }); titulo(g, 'MAIS ALTA', 'MAIS GROSSA', t, 0.9); fim(g); });
  C('terceira', (g, t) => { quarto(g); const ac = t > 0.9; cama(g, t, ac ? { susto: 1, grito: t > 1.7, maos: [[-170, -430], [170, -430]] } : { dorme: 1 }); if (t < 1.6) titulo(g, 'TERCEIRA', 'VOLTA', t, 0.15); else titulo(g, 'MEU FILHO', 'GRITOU', t, 1.6); fim(g); });
  C('pai', (g, t) => { quarto(g); const tr = Math.sin(t * 26) * 5 * clamp(1 - t); pessoa(g, 540 + tr, 1900, 1.8, t, { filho: 1, semPe: 1, susto: 1, grito: 1, maos: [[-190, -330], [190, -330]] }); titulo(g, 'PAI,', 'NÃO!', t, 0.1); fim(g); });
  C('outro', (g, t) => { const u = out(clamp(t / 1.2)); sala(g, t, 1700); zoom(g, lerp(1, 1.08, clamp(t / 3)), 540, 990, () => { arvore(g, 540, 560, 2.2, t); lampada(g, 540, 990, 2.25, t, { preso: 1, outro: u }); }); titulo(g, 'ELA PRENDE', 'O OUTRO', t, 0.8); fim(g); });
  C('saiu', (g, t) => { sala(g, t, 1700); const u = out(clamp(t / 0.7)), L = 1 - clamp((t - 1.5) / 0.8); arvore(g, 330, 720, 1.35, t); bloco(g, 280, 920, 100, 80, '#1FA37A', 11); elipse(g, 330, 918, 40, 14, TINTA); const x = lerp(340, 660, u), y = lerp(790, 880, u); lampada(g, x, y, 1.15, t, { luz: L }); mao(g, x + 25, y + 140, 1.05); if (t < 1.5) titulo(g, 'SAIU NA', 'MÃO', t, 0.2); else titulo(g, 'E', 'APAGOU', t, 1.5); fim(g); });
  C('casa', (g, t) => { const q = g.createLinearGradient(0, 0, 0, 1500); q.addColorStop(0, '#060B04'); q.addColorStop(1, '#3A4A16'); rect(g, -300, -700, W + 600, 2700, q); for (let i = 0; i < 30; i++) circ(g, (i * 397) % 1080, 40 + (i * 211) % 620, 3 + i % 3, CREME, 0.5); circ(g, 890, 660, 56, '#E8F2D0'); rect(g, -300, 1400, W + 600, 900, '#14200A'); forma(g, '#7A3A20', [[110, 870], [540, 610], [970, 870]], 14); bloco(g, 180, 870, 720, 530, '#B9772F', 14);
    [[240, 930], [660, 930], [240, 1150], [660, 1150]].forEach(([x, y], i) => { const L = 1 - clamp((t - 0.4 - i * 0.55) / 0.6); if (L > 0) glow(g, x + 90, y + 75, 190, AMBAR, 0.5 * L); bloco(g, x, y, 180, 150, '#101806', 12); rect(g, x, y, 180, 150, '#FFD23A', L); rect(g, x + 84, y, 12, 150, TINTA); rect(g, x, y + 69, 180, 12, TINTA); }); bloco(g, 470, 1140, 140, 260, '#3A1B0A', 12); titulo(g, 'A CASA', 'APAGOU', t, 1.2); fim(g); });
  // o vulto desce devagar pelo meio da árvore: silhueta com contorno de luar e olhos âmbar
  C('desceu', (g, t) => { const q = g.createLinearGradient(0, 0, 0, 1600); q.addColorStop(0, '#040802'); q.addColorStop(1, '#2A3A10'); rect(g, -300, -700, W + 600, 2700, q); bloco(g, 780, 640, 220, 280, '#2D4A63', 16, '#10180A'); circ(g, 890, 740, 48, '#E8F2D0'); glow(g, 890, 740, 300, '#B8D890', 0.3); arvore(g, 500, 600, 0.95, t); rect(g, -300, -700, W + 600, 2700, '#020601', 0.4);
    const u = clamp(t / 3.4), y = lerp(780, 920, u), x = 500 + Math.sin(u * 7) * 45; glow(g, x, y - 30, 260, '#D8F07A', 0.4);
    // gente escura descendo: um braço segura o galho de cima, o outro procura o de baixo
    const passo = Math.sin(u * 13) * 35, membros = [[[x - 60, y + 15], [x - 150, y - 50], [x - 130, y - 175 + passo]], [[x + 60, y + 15], [x + 160, y + 70], [x + 175, y + 175 - passo]], [[x - 32, y + 170], [x - 85, y + 260 - passo], [x - 62, y + 350 - passo]], [[x + 32, y + 170], [x + 70, y + 270 + passo], [x + 52, y + 365 + passo]]];
    for (const [lw, c] of [[66, '#C6E06A'], [46, TINTA]]) membros.forEach(p => { linha(g, c, lw, p); circ(g, p[2][0], p[2][1], lw * 0.62, c); });
    for (const [e, c] of [[10, '#C6E06A'], [0, TINTA]]) { poli(g, c, [[x - 85 - e, y - 5 - e], [x + 85 + e, y - 5 - e], [x + 52 + e, y + 200 + e], [x - 52 - e, y + 200 + e]]); circ(g, x, y - 72, 74 + e, c); }
    for (const k of [-1, 1]) { glow(g, x + k * 30, y - 65, 55, AMBAR, 0.9); elipse(g, x + k * 30, y - 65, 18, 13, '#FFF2A8'); } titulo(g, 'ALGUÉM', 'DESCEU', t, 1.1); fim(g); });
  // arte da capa (sem texto): lâmpada enorme com as duas figuras e a mão que desenrosca; fundo contínuo até o topo
  C('capaarte', g => { sala(g, 0.5, 1720); arvore(g, 540, 720, 1.55, 0.5); lampada(g, 540, 1120, 2.2, 0.5, { preso: 1, outro: 1 }); mao(g, 600, 1385, 1.3); });

  // ───── som: plugue, vozinha, voz grossa, rosca de vidro, estalo e galhos, sintetizados aqui
  const ant = window.SfxExtra;
  window.SfxExtra = function (defs, h) {
    ant && ant(defs, h); const { G, F, O, N, C: L, dec, bus } = h, vol = p => p.vol == null ? 1 : p.vol;
    const env = (q, t, a, d, pico) => { q.gain.setValueAtTime(0.0001, t); q.gain.exponentialRampToValueAtTime(pico, t + a); q.gain.exponentialRampToValueAtTime(0.0001, t + d); };
    const clique = (t, saida, f, a) => { const z = N(t, t + 0.12), bp = F('bandpass', f, 2), q = G(0); dec(q.gain, t, 0.002, a, 0.02); L(z, bp, q, saida); };
    defs.lzPlugue_46 = function (t, p) { const saida = G(vol(p)); clique(t, saida, 2200, 1.2); clique(t + 0.09, saida, 900, 0.9); const o = O('sine', 160, t, t + 0.6), q = G(0); o.frequency.exponentialRampToValueAtTime(45, t + 0.45); dec(q.gain, t + 0.05, 0.01, 0.5, 0.14); L(o, q, saida); bus(saida, false); return { t, fim: t + 0.8 }; };
    // sílabas sem palavras: fio de voz agudo ou voz grossa
    const silabas = (t, p, base, filtro, onda) => { const saida = G(vol(p)), dur = p.dur || 1.5; let s = t, i = 0; while (s < t + dur) { const f = base * [1, 1.19, 0.89, 1.12][i % 4], o = O(onda, f, s, s + 0.26), m = O('sine', 7, s, s + 0.26), mg = G(f * 0.025), bp = F('bandpass', filtro * [1, 1.5, 0.8][i % 3], 2.2), q = G(0); m.connect(mg); mg.connect(o.frequency); o.frequency.linearRampToValueAtTime(f * 0.93, s + 0.24); env(q, s, 0.05, 0.25, 1); L(o, bp, q, saida); s += i % 3 === 2 ? 0.42 : 0.27; i++; } bus(saida, true); return { t, fim: t + dur + 0.4 }; };
    defs.lzVozinha_46 = function (t, p) { return silabas(t, p, 880, 1900, 'triangle'); };
    defs.lzGrossa_46 = function (t, p) { return silabas(t, p, 105, 420, 'sawtooth'); };
    defs.lzRosca_46 = function (t, p) { const saida = G(vol(p)); const o = O('sawtooth', 620, t, t + 0.5), bp = F('bandpass', 1900, 7), q = G(0); o.frequency.linearRampToValueAtTime(940, t + 0.4); env(q, t, 0.08, 0.45, 0.8); L(o, bp, q, saida); for (let i = 0; i < 6; i++) clique(t + i * 0.07, saida, 3200, 0.5); bus(saida, true); return { t, fim: t + 0.7 }; };
    defs.lzEstalo_46 = function (t, p) { const saida = G(vol(p)); clique(t, saida, 1600, 1.4); const o = O('sine', 2100, t, t + 0.5), q = G(0); o.frequency.exponentialRampToValueAtTime(300, t + 0.35); dec(q.gain, t, 0.003, 0.3, 0.1); L(o, q, saida); bus(saida, true); return { t, fim: t + 0.6 }; };
    defs.lzGalhos_46 = function (t, p) { const saida = G(vol(p)), dur = p.dur || 3; for (let s = t, i = 0; s < t + dur; s += 0.45, i++) { const z = N(s, s + 0.4), bp = F('bandpass', Math.max(700, 2600 - i * 230), 0.9), q = G(0); env(q, s, 0.07, 0.34, 0.8); L(z, bp, q, saida); clique(s + 0.16, saida, 520, 0.8); } bus(saida, false); return { t, fim: t + dur + 0.4 }; };
  };
})();
