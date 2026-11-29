// Cenários e som do Short solto 53 (Arranca-Línguas). Só ACRESCENTA ao Motor. Cenários al_..._53 = céu amarelo-solar e tangerina, pasto verde-grama, gado branco, rio turquesa, noite azul-prússia, camisa azul-elétrico do primo e o vermelho da marca nos títulos.
// Desenho próprio: pasto, rio, cerca, gado de boca fechada, vaqueiros, bicho em silhueta. Sem língua, ferida ou sangue. Sem piscada.
(() => {
  const { CENARIOS } = Motor, W = Motor.W, { rect, circ, glow, vinheta, lerp, clamp, out } = Motor.H_, RED = Motor.H_.P.accent;
  const TAU = Math.PI * 2, TINTA = '#0B1626', CREME = '#FFF8E8', PELE = '#B97A50', BOI = '#F4F1EA', BOI2 = '#C9C3BC', AZUL = '#1F6BFF', VOZ = '#6FE3FF', SOL = '#FFD21F', COURO = '#8A4B22', PELO = '#101B3A';
  const elipse = (g, x, y, rx, ry, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU); g.fill(); g.globalAlpha = 1; };
  const poli = (g, c, pts, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.globalAlpha = 1; };
  const linha = (g, c, lw, pts, a = 1) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.globalAlpha = 1; };
  const forma = (g, c, pts, lw = 12, cb = TINTA) => { poli(g, c, pts); linha(g, cb, lw, [...pts, pts[0]]); };
  const oval = (g, x, y, rx, ry, c, b = 11) => { elipse(g, x, y, rx + b, ry + b, TINTA); elipse(g, x, y, rx, ry, c); };
  const bloco = (g, x, y, w, h, c, borda = 10, cb = TINTA) => { rect(g, x - borda, y - borda, w + borda * 2, h + borda * 2, cb); rect(g, x, y, w, h, c); };
  // palavra grande: encolhe sozinha para caber em `max` (margem lateral mesmo com o zoom da câmera)
  const texto = (g, s, x, y, tam, c, a = 1, borda = TINTA, max = 840) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${tam}px Geist`; const m = g.measureText(s).width; if (m > max) { tam = Math.floor(tam * max / m); g.font = `900 ${tam}px Geist`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (borda) { g.strokeStyle = borda; g.lineWidth = tam * 0.2; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); g.restore(); };
  const fim = g => vinheta(g, 0.12);
  const C = (n, fn) => { fn.claro = true; CENARIOS['al_' + n + '_53'] = fn; };
  const zoom = (g, k, cx, cy, fn) => { g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); fn(); g.restore(); };
  const em = (g, x, y, s, fn, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); fn(); g.restore(); };
  const titulo = (g, a, b, t, d = 0.3, y = 290) => { texto(g, a, 540, y, 150, CREME); texto(g, b, 540, y + 175, 175, RED, clamp((t - d) * 6), CREME); };
  const degrade = (g, cores, y0, y1) => { const q = g.createLinearGradient(0, y0, 0, y1); cores.forEach((c, i) => q.addColorStop(i / (cores.length - 1), c)); rect(g, -300, -700, W + 600, 2800, q); };

  // ───── paisagem: hora = 'manha' | 'noite' | 'aurora'
  const CEU = { manha: ['#F2701D', '#FF9F1C', '#FFD21F', '#FFEC8A'], noite: ['#031233', '#07285C', '#0F4C86', '#2C7FA8'], aurora: ['#5B3FA8', '#D9568A', '#FF9447', '#FFD66B'] };
  const CHAO = { manha: ['#2FA33A', '#1B7A33', '#125C2C'], noite: ['#0E4A52', '#0A343F', '#062430'], aurora: ['#3E8F3C', '#276B35', '#174C2C'] };
  const ceu = (g, t, hora, hz = 940) => { degrade(g, CEU[hora], 0, hz);
    if (hora === 'noite') { for (let i = 0; i < 34; i++) circ(g, (i * 331) % 1180 - 50, 40 + (i * 197) % (hz - 220), 3 + (i % 3) + Math.sin(t * 3 + i), CREME); }
    else { glow(g, 855, hz - 150, 300, CREME, 0.55); circ(g, 855, hz - 150, 92, '#FFF3B0'); } };
  const morros = (g, hora, hz) => { const c = hora === 'noite' ? '#0B3A5C' : hora === 'aurora' ? '#7A3F73' : '#C4561E'; const pts = [[-300, hz + 20]]; for (let x = -300; x <= 1400; x += 170) pts.push([x, hz - 70 - Math.abs(Math.sin(x * 0.011)) * 90]); pts.push([1400, hz + 20]); poli(g, c, pts); };
  const chao = (g, t, hora, hz = 940) => { const [a, b, c] = CHAO[hora]; const q = g.createLinearGradient(0, hz, 0, 1920); q.addColorStop(0, a); q.addColorStop(0.5, b); q.addColorStop(1, c); rect(g, -300, hz, W + 600, 1700, q); rect(g, -300, hz - 7, W + 600, 14, TINTA);
    for (let i = 0; i < 60; i++) { const x = (i * 263) % 1300 - 100, y = hz + 45 + (i * 149) % 900, h = 18 + (y - hz) * 0.035, w = Math.sin(t * 2 + i) * 5, cor = i % 2 ? a : '#06251C'; linha(g, cor, 8, [[x - h * 0.5, y - h * 0.7], [x, y], [x + w, y - h]], 0.85); linha(g, cor, 8, [[x, y], [x + h * 0.6, y - h * 0.6]], 0.85); } };
  const cerca = (g, y, hora = 'manha') => { const c = hora === 'noite' ? '#3B2C34' : '#8A4B22'; for (const dy of [-85, -40]) linha(g, TINTA, 9, [[-300, y + dy], [1400, y + dy]]); for (let x = -240; x < 1400; x += 230) bloco(g, x, y - 115, 30, 125, c, 7); };
  const pasto = (g, t, hora = 'manha', hz = 940, o = {}) => { ceu(g, t, hora, hz); morros(g, hora, hz); chao(g, t, hora, hz); if (o.cerca !== false) cerca(g, hz + 45, hora); };

  // ───── gado: (x,y) = ponto do chão no meio do corpo. Sempre de boca fechada.
  const cabecaBoi = (g, x, y, s, o = {}) => em(g, x, y, s, () => {
    for (const k of [-1, 1]) { forma(g, '#EAD7A8', [[k * 42, -82], [k * 92, -150], [k * 118, -166], [k * 105, -118], [k * 70, -62]], 9); forma(g, BOI2, [[k * 78, -45], [k * 185, -35 + (o.caida ? 25 : 0)], [k * 168, 15 + (o.caida ? 25 : 0)], [k * 82, 5]], 10); }
    forma(g, BOI, [[-82, -80], [0, -100], [82, -80], [94, 5], [62, 112], [-62, 112], [-94, 5]], 13);
    for (const k of [-1, 1]) { const ex = k * 50, ey = -22; if (o.fechado) linha(g, TINTA, 11, [[ex - 22, ey], [ex, ey + 10], [ex + 22, ey]]); else { circ(g, ex, ey, 20, TINTA); circ(g, ex - 6 + (o.olhar || 0) * 6, ey - 6, 6, CREME); } linha(g, TINTA, 8, [[ex - 24, ey - 32], [ex + 24, ey - 30]]); }
    oval(g, 0, 100, 84, 52, '#8F7F86', 11); for (const k of [-1, 1]) elipse(g, k * 36, 84, 12, 16, TINTA); linha(g, TINTA, 9, [[-40, 122], [0, 126], [40, 122]]); });
  const vaca = (g, x, y, s, t, o = {}) => em(g, x, y, s, () => { g.scale(o.dir || 1, 1); const d = o.deitada, by = d ? -95 : -215;
    elipse(g, 0, 6, 250, 28, '#04140C', 0.35);
    if (!d) for (const lx of [-150, -85, 55, 120]) { bloco(g, lx, -160, 36, 150, lx === -85 || lx === 55 ? BOI2 : BOI, 10); bloco(g, lx, -22, 36, 24, '#5A4048', 8); }
    linha(g, TINTA, 26, [[-195, by - 40], [-235, by + 20], [-225, d ? -20 : by + 110]]); linha(g, BOI2, 10, [[-195, by - 40], [-235, by + 20], [-225, d ? -20 : by + 110]]); circ(g, -225, d ? -20 : by + 112, 22, TINTA);
    oval(g, 95, by - 85, 78, 62, BOI, 12); oval(g, -5, by, 208, 108, BOI, 13); elipse(g, 95, by - 62, 66, 48, BOI);
    if (d) for (const [lx, w] of [[-150, 130], [60, 150]]) { oval(g, lx + w / 2, -22, w / 2, 27, BOI2, 10); oval(g, lx + w + 4, -18, 24, 19, '#5A4048', 8); }
    forma(g, BOI, [[120, by - 70], [215, by - 130], [255, by - 20], [185, by + 55]], 11); poli(g, BOI, [[110, by - 55], [200, by - 100], [225, by - 10], [150, by + 40]]);
    cabecaBoi(g, 248, d ? by - 70 : by - 85, 0.74, { fechado: d || o.fechado, caida: d }); });

  // ───── gente: (x,y) = centro do rosto. cara = 'bem' | 'bravo' | 'grito' | 'susto' | 'shh' | 'fechado'
  const ROUPA = { primo: AZUL, pai: '#8C3FC4', vaq: '#F2A51E', vaq2: '#E8462F', eu: '#17B39A' };
  const gente = (g, x, y, s, quem, o = {}) => em(g, x, y, s, () => { const m = o.cara || 'bem', olhar = o.olhar || 0, cor = ROUPA[quem];
    if (o.pernas) for (const k of [-1, 1]) { const dx = Math.sin(o.passo || 0) * 45 * k; linha(g, TINTA, 84, [[k * 55, 320], [k * 70 + dx, 520]]); linha(g, '#3A3F66', 60, [[k * 55, 320], [k * 70 + dx, 520]]); bloco(g, k * 70 + dx - 45, 510, 90, 38, COURO, 9); }
    if (o.corpo !== false) { forma(g, cor, [[-90, 85], [90, 85], [140, 340], [-140, 340]], 13); linha(g, TINTA, 9, [[0, 110], [0, 330]]); }
    circ(g, 0, 0, 122, TINTA); circ(g, 0, 0, 110, PELE);
    if (quem === 'eu' || quem === 'primo') forma(g, '#231018', [[-112, -5], [-96, -80], [-35, -118], [40, -118], [98, -80], [112, -5], [55, -62], [-10, -45], [-65, -68]], 8);
    const gr = m === 'susto';
    for (const k of [-1, 1]) { const ex = k * 44; if (gr) { const r = o.olhao || 32; circ(g, ex, -2, r + 8, TINTA); circ(g, ex, -2, r, CREME); circ(g, ex + olhar * 8, -2, 9, TINTA); } else circ(g, ex + olhar * 12, 2, 14, TINTA);
      linha(g, TINTA, 11, m === 'bravo' || m === 'grito' ? [[k * 16, -22], [k * 70, -48]] : gr ? [[k * 18, -58], [k * 70, -50]] : [[k * 18, -34], [k * 64, -36]]); }
    if (m === 'grito') { oval(g, 0, 66, 38, 36, '#2A0814', 9); rect(g, -26, 34, 52, 13, CREME); }
    else if (m === 'bravo') { g.fillStyle = TINTA; g.beginPath(); g.arc(0, 52, 44, 0, Math.PI); g.fill(); rect(g, -30, 55, 60, 14, CREME); }
    else if (m === 'susto' || m === 'fechado') linha(g, TINTA, 12, [[-34, 72], [34, 72]]);
    else linha(g, TINTA, 10, [[-30, 62], [0, 74], [30, 62]]);
    if (quem === 'pai') linha(g, '#231018', 26, [[-45, 44], [0, 36], [45, 44]]);
    if (quem !== 'eu' && quem !== 'primo') { const c = quem === 'pai' ? COURO : quem === 'vaq' ? '#6B3A1C' : '#B57A33'; forma(g, c, [[-92, -70], [-72, -170], [-20, -190], [20, -178], [72, -170], [92, -70]], 11); oval(g, 0, -72, 190, 26, c, 10); rect(g, -88, -112, 176, 20, SOL); }
    if (m === 'shh') { linha(g, TINTA, 66, [[0, 150], [0, 45]]); linha(g, PELE, 46, [[0, 150], [0, 45]]); oval(g, 12, 170, 62, 52, PELE, 10); linha(g, TINTA, 76, [[40, 210], [130, 300]]); linha(g, cor, 54, [[40, 210], [130, 300]]); } });
  const braco = (g, pts, cor, s = 1) => { linha(g, TINTA, 76 * s, pts); linha(g, cor, 52 * s, pts); const [x, y] = pts[pts.length - 1]; circ(g, x, y, 40 * s, TINTA); circ(g, x, y, 29 * s, PELE); };

  // ───── o bicho: silhueta enorme, braços até o chão, só os olhos acesos. (x,y) = chão no meio
  const bicho = (g, x, y, s, t, o = {}) => em(g, x, y, s, () => { const b = Math.sin(t * 3) * 6, rim = o.rim || '#5FD0E8';
    const corpo = [[-150, 0], [-175, -150], [-130, -230], [-185, -215], [-215, -110], [-225, -25], [-300, 0], [-345, -40], [-330, -170], [-300, -330], [-320, -355], [-255, -390], [-265, -430], [-190, -460], [-140, -490 + b], [-105, -495 + b], [-115, -560 + b], [-75, -545 + b], [-60, -610 + b], [-20, -575 + b], [10, -625 + b], [35, -575 + b], [80, -600 + b], [85, -540 + b], [115, -550 + b], [105, -495 + b], [140, -490 + b], [190, -460], [265, -430], [255, -390], [320, -355], [300, -330], [330, -170], [345, -40], [300, 0], [225, -25], [215, -110], [185, -215], [130, -230], [175, -150], [150, 0], [60, 0], [35, -150], [-35, -150], [-60, 0]];
    forma(g, PELO, corpo, 16, rim); for (let i = 0; i < 9; i++) { const px = -150 + (i * 73) % 300, py = -420 + (i * 97) % 230; linha(g, '#2A3F70', 10, [[px - 22, py], [px, py + 24], [px + 20, py - 4]]); }
    for (const k of [-1, 1]) { const ex = k * 42, ey = -500 + b; glow(g, ex, ey, 70, SOL, 0.7); poli(g, SOL, [[ex - 28, ey - 6 - k * 8], [ex + 28, ey - 6 + k * 8], [ex, ey + 18]]); }
    for (const k of [-1, 1]) for (let i = 0; i < 3; i++) linha(g, rim, 9, [[k * (260 + i * 32), -12], [k * (270 + i * 36), 14]]); });
  const ondas = (g, x, y, dir, t, c, a = 1, n = 3) => { for (let i = 0; i < n; i++) { const r = 70 + i * 75 + ((t * 120) % 75), al = a * clamp(1 - (r - 70) / (n * 75 + 40)); g.save(); g.globalAlpha = al; g.lineCap = 'round'; for (const [cor, lw] of [[TINTA, 30], [c, 16]]) { g.strokeStyle = cor; g.lineWidth = lw; g.beginPath(); g.arc(x, y, r, dir > 0 ? -0.65 : Math.PI - 0.65, dir > 0 ? 0.65 : Math.PI + 0.65); g.stroke(); } g.restore(); } };
  const lampiao = (g, x, y, s, rot = 0) => em(g, x, y, s, () => { glow(g, 0, 20, 220, SOL, 0.5); g.strokeStyle = TINTA; g.lineWidth = 14; g.beginPath(); g.arc(0, -40, 38, Math.PI, TAU); g.stroke(); bloco(g, -40, -38, 80, 18, RED, 8); bloco(g, -32, -20, 64, 80, '#FFE680', 9); bloco(g, -44, 60, 88, 22, RED, 8); }, rot);
  const rebanho = (g, t) => { vaca(g, 215, 1100, 0.62, t); vaca(g, 860, 1075, 0.56, t, { dir: -1 }); vaca(g, 545, 1265, 0.86, t); };
  const noite = (g, t, hz = 960) => { pasto(g, t, 'noite', hz); glow(g, 900, 690, 220, CREME, 0.35); circ(g, 900, 690, 62, '#FFF1A8'); };

  // ───── cenários (no gancho o texto fica abaixo da cartela de abertura)
  C('gancho', (g, t) => { zoom(g, lerp(1, 1.04, clamp(t / 2.5)), 540, 1100, () => { pasto(g, t, 'manha', 990); bicho(g, 905, 1030, 0.34, t, { rim: TINTA }); cabecaBoi(g, 500, 1140, 1.12, { olhar: 0.5 }); }); texto(g, 'GADO MUDO?', 540, 565, 124, CREME); texto(g, 'NÃO', 540, 695, 135, RED, 1, CREME); texto(g, 'GRITE', 540, 842, 175, RED, 1, CREME); fim(g); });
  C('vale', (g, t) => { zoom(g, lerp(1.08, 1, out(clamp(t / 1.4))), 540, 1100, () => { ceu(g, t, 'manha', 900); morros(g, 'manha', 900); chao(g, t, 'manha', 900);
    forma(g, '#14B8C4', [[560, 905], [640, 905], [520, 1010], [760, 1120], [520, 1330], [820, 1920], [140, 1920], [260, 1360], [530, 1150], [330, 1020]], 12); for (let i = 0; i < 8; i++) { const y = 1000 + i * 105, x = [450, 610, 650, 520, 420, 420, 440, 480][i] + Math.sin(t * 2 + i) * 26; linha(g, CREME, 10, [[x - 55, y], [x + 55, y]], 0.8); }
    for (const [x, y, s] of [[150, 1010, 1], [930, 1030, 0.85], [895, 1290, 1.2]]) { bloco(g, x - 16 * s, y - 150 * s, 32 * s, 150 * s, '#6B3A1C', 8); oval(g, x, y - 200 * s, 105 * s, 70 * s, '#0F6B30', 12); oval(g, x - 55 * s, y - 165 * s, 65 * s, 45 * s, '#17843A', 9); } }); titulo(g, 'VALE DO', 'ARAGUAIA', t, 0.3); fim(g); });
  C('vaqueiros', (g, t) => { zoom(g, lerp(1, 1.06, clamp(t / 2.6)), 540, 1050, () => { pasto(g, t, 'aurora', 960); gente(g, 270, 930, 1.0, 'vaq', { olhar: 1, cara: 'fechado' }); gente(g, 810, 945, 1.0, 'vaq2', { olhar: -1, cara: 'bravo' }); glow(g, 540, 1240, 280, SOL, 0.6); for (let i = 0; i < 3; i++) { const h = 150 - Math.abs(i - 1) * 50 + Math.sin(t * 9 + i * 2) * 18; forma(g, i === 1 ? SOL : '#FF8A1E', [[470 + i * 70 - 48, 1260], [470 + i * 70, 1260 - h], [470 + i * 70 + 48, 1260]], 9); } linha(g, COURO, 34, [[420, 1270], [660, 1290]]); linha(g, COURO, 34, [[420, 1290], [660, 1262]]); }); titulo(g, 'O ARRANCA-', 'LÍNGUAS', t, 0.5); fim(g); });
  C('gorila', (g, t) => { noite(g, t, 1100); const u = out(clamp((t - 0.15) / 0.8)); bicho(g, 690, 1250, lerp(0.7, 1.02, u), t);
    em(g, 205, 1240, 0.66, () => { oval(g, 0, -190, 150, 130, '#7D8CA8', 14); for (const k of [-1, 1]) { linha(g, TINTA, 105, [[k * 105, -240], [k * 165, -35]]); linha(g, '#7D8CA8', 76, [[k * 105, -240], [k * 165, -35]]); oval(g, k * 55, -35, 48, 35, '#7D8CA8', 12); } oval(g, 0, -345, 82, 90, '#7D8CA8', 13); oval(g, 0, -325, 55, 52, '#B7C2D6', 7); for (const k of [-1, 1]) circ(g, k * 22, -345, 9, TINTA); linha(g, TINTA, 9, [[-24, -298], [24, -298]]); }); texto(g, 'GORILA', 205, 880, 62, CREME, clamp((t - 0.7) * 4), TINTA, 300); titulo(g, 'MAIOR QUE', 'UM GORILA', t, 0.35); fim(g); });
  C('anda', (g, t) => { noite(g, t, 940); const x = lerp(250, 660, clamp(t / 2.4)); vaca(g, 920, 1010, 0.34, t, { dir: -1 }); vaca(g, 150, 1000, 0.3, t); bicho(g, x, 1280 - Math.abs(Math.sin(t * 5)) * 28, 0.82, t); titulo(g, 'ANDA', 'DE NOITE', t, 0.3); fim(g); });
  C('carne', (g, t) => { noite(g, t, 920); bicho(g, 320, 1130, 0.76, t); vaca(g, 720, 1285, 0.8, t, { dir: -1 }); titulo(g, 'A CARNE', 'ELE NÃO COME', t, 0.35); fim(g); });
  C('coisa', (g, t) => { noite(g, t, 1000); zoom(g, lerp(1, 1.16, out(clamp(t / 1.5))), 540, 900, () => bicho(g, 540, 1500, 1.3, t)); titulo(g, 'LEVA SÓ', 'UMA COISA', t, 0.3); fim(g); });
  C('nome', (g, t) => { noite(g, t, 1000); zoom(g, lerp(1.1, 1, out(clamp(t / 0.8))), 540, 1010, () => { glow(g, 540, 1010, 430, VOZ, 0.3); cabecaBoi(g, 540, 1010, 1.8); }); for (const k of [-1, 1]) texto(g, '?', 540 + k * 400, 790, 190, SOL, clamp((t - 0.45) * 4)); titulo(g, 'O NOME', 'JÁ DIZ', t, 0.35); fim(g); });
  C('mugiu', (g, t) => { pasto(g, t, 'manha', 930); zoom(g, lerp(1, 1.04, clamp(t / 2.6)), 540, 1100, () => rebanho(g, t)); const a = clamp((t - 0.9) * 5); texto(g, 'MUUU', 540, 700, 130, CREME, a); if (a > 0) { linha(g, TINTA, 40, [[340, 750], [740, 650]], a); linha(g, RED, 22, [[340, 750], [740, 650]], a); } titulo(g, 'NENHUM', 'MUGIDO', t, 0.4); fim(g); });
  C('caidas', (g, t) => { pasto(g, t, 'manha', 900); zoom(g, lerp(1.08, 1, out(clamp(t / 1.2))), 540, 1100, () => { vaca(g, 390, 960, 0.78, t, { deitada: true }); vaca(g, 660, 1210, 0.98, t, { deitada: true, dir: -1 }); }); titulo(g, 'DUAS', 'CAÍDAS', t, 0.3); fim(g); });
  C('pai', (g, t) => { pasto(g, t, 'manha', 930); zoom(g, lerp(1, 1.06, clamp(t / 3)), 540, 1050, () => { gente(g, 195, 1090, 0.7, 'eu', { cara: 'susto', olhar: 1, olhao: 24 }); gente(g, 885, 1090, 0.7, 'primo', { olhar: -1 }); gente(g, 540, 940, 1.3, 'pai', { cara: 'shh' }); }); texto(g, 'psiu', 875, 790, 82, CREME, clamp((t - 0.6) * 3), TINTA, 240); titulo(g, 'FALEM', 'BAIXO', t, 0.45); fim(g); });
  C('valente', (g, t) => { pasto(g, t, 'aurora', 960); const u = out(clamp(t / 0.7)); glow(g, 540, 960, 500, SOL, 0.4); gente(g, 540, 930, lerp(1.1, 1.3, u), 'primo', { cara: 'bravo' }); for (const k of [-1, 1]) braco(g, [[540 + k * 140, 1100], [540 + k * 320, 1190], [540 + k * 185, 1290]], AZUL, 1.3); titulo(g, 'O PRIMO', 'VALENTE', t, 0.35); fim(g); });
  C('foi', (g, t) => { noite(g, t, 920); const u = clamp(t / 2.4), x = lerp(280, 600, u); gente(g, x, 870 - Math.abs(Math.sin(t * 7)) * 14, 0.8, 'primo', { pernas: true, passo: t * 7, cara: 'bravo', olhar: 1 }); braco(g, [[x + 80, 970], [x + 210, 1060]], AZUL, 0.8); lampiao(g, x + 215, 1135, 0.95, Math.sin(t * 7) * 0.15); titulo(g, 'FOI PARA', 'O PASTO', t, 0.45); fim(g); });
  const grita = (g, t, o) => { noite(g, t, 990); const tr = Math.sin(t * 40) * 5 * (o.k || 1); gente(g, o.x + tr, 1020, o.s, 'primo', { cara: 'grito', olhar: 1 }); ondas(g, o.x + 90 * o.s, 1085, 1, t, VOZ, 1, o.n); };
  C('desaforo', (g, t) => { grita(g, t, { x: 310, s: 1.2, n: 4 }); ['#', '@', '!', '*'].forEach((c, i) => texto(g, c, 720 + (i % 2) * 190, 720 + i * 140 + Math.sin(t * 9 + i) * 12, 150, i % 2 ? SOL : CREME, clamp((t - 0.15 - i * 0.18) * 6), TINTA, 200)); titulo(g, 'GRITAR', 'DESAFORO', t, 0.3); fim(g); });
  C('uma', (g, t) => { grita(g, t, { x: 340, s: 1.25, n: 3 }); texto(g, '1', 840, 860, lerp(480, 330, out(clamp(t / 0.35))), SOL); titulo(g, 'GRITOU', 'UMA VEZ', t, 0.2); fim(g); });
  C('duas', (g, t) => { zoom(g, lerp(1.03, 1.1, clamp(t / 1.4)), 420, 1050, () => grita(g, t, { x: 360, s: 1.3, n: 4, k: 1.6 })); texto(g, '2', 840, 860, lerp(480, 330, out(clamp(t / 0.35))), SOL); titulo(g, 'GRITOU', 'DUAS', t, 0.2); fim(g); });
  C('terceira', (g, t) => { noite(g, t, 960); gente(g, 215, 1070, 0.85, 'primo', { cara: 'susto', olhar: 1, olhao: 28 }); if (t > 0.6) { bicho(g, 830, 1270, 0.72, t); ondas(g, 740, 910, -1, t, VOZ, out(clamp((t - 0.7) / 0.7)), 4); } texto(g, '3', 640, 780, 260, SOL, clamp(1 - (t - 0.7) * 3)); titulo(g, 'ALGO', 'RESPONDEU', t, 0.7); fim(g); });
  C('imitando', (g, t) => { noite(g, t, 960); zoom(g, lerp(1, 1.08, clamp(t / 2)), 640, 950, () => { bicho(g, 760, 1350, 1.0, t); ondas(g, 620, 900, -1, t, VOZ, 1, 4); }); em(g, 200, 800, 0.6, () => { circ(g, 0, 0, 190, TINTA); circ(g, 0, 0, 178, CREME); circ(g, 0, 0, 160, AZUL); gente(g, 0, 10, 0.95, 'primo', { cara: 'grito', corpo: false }); }); titulo(g, 'IMITANDO', 'A VOZ DELE', t, 0.35); fim(g); });
  C('silencio', (g, t) => { noite(g, t, 940); zoom(g, lerp(1.1, 1, clamp(t / 1.6)), 540, 1100, () => { elipse(g, 540, 1255, 230, 40, SOL, 0.35); lampiao(g, 540, 1180, 1.3, 1.45); }); titulo(g, 'DEPOIS,', 'SILÊNCIO', t, 0.2); fim(g); });
  C('voltou', (g, t) => { pasto(g, t, 'aurora', 940); const u = out(clamp(t / 2.2)), s = lerp(0.45, 0.78, u); gente(g, 540, lerp(900, 850, u), s, 'primo', { pernas: true, passo: t * 5, cara: 'susto', olhao: 30 }); titulo(g, 'VOLTOU AO', 'AMANHECER', t, 0.35); fim(g); });
  C('arranhao', (g, t) => { pasto(g, t, 'aurora', 960); for (const k of [-1, 1]) braco(g, [[540 + k * 90, 890], [540 + k * 195, 1100]], AZUL); gente(g, 540, 780, 1, 'primo', { pernas: true, cara: 'susto' }); [[200, 800], [880, 850], [190, 1130], [890, 1150]].forEach(([x, y], i) => { const a = clamp((t - 0.2 - i * 0.18) * 6); if (a > 0) { circ(g, x, y, 68 * a, TINTA); circ(g, x, y, 55 * a, CREME); linha(g, '#128A42', 20, [[x - 28, y], [x - 6, y + 22], [x + 30, y - 24]], a); } }); titulo(g, 'SEM UM', 'ARRANHÃO', t, 0.25); fim(g); });
  C('olhos', (g, t) => { pasto(g, t, 'aurora', 1100); const u = out(clamp(t / 1.2)); zoom(g, lerp(1, 1.1, u), 540, 970, () => gente(g, 540, 980, 2.4, 'primo', { cara: 'susto', olhao: lerp(24, 36, u) })); titulo(g, 'OLHOS', 'ARREGALADOS', t, 0.4); fim(g); });
  const quarto = (g, esc) => { degrade(g, esc ? ['#071433', '#123067', '#1E4C8C'] : ['#E8701F', '#FF9A2E', '#FFC45A'], 0, 1500); for (let x = -260; x < W + 300; x += 150) rect(g, x, -700, 14, 2200, 'rgba(255,248,232,0.09)'); rect(g, -300, 1420, W + 600, 800, esc ? '#0A1830' : '#7A3C1A'); rect(g, -300, 1408, W + 600, 24, TINTA); };
  C('boca', (g, t) => { quarto(g, false); bloco(g, 750, 660, 240, 290, '#FFE680', 16); linha(g, TINTA, 14, [[870, 660], [870, 950]]); linha(g, TINTA, 14, [[750, 805], [990, 805]]); zoom(g, lerp(1, 1.1, clamp(t / 2.4)), 430, 1000, () => gente(g, 430, 990, 1.5, 'primo', { cara: 'fechado' })); titulo(g, 'NÃO ABRE', 'A BOCA', t, 0.4); fim(g); });
  C('madrugada', (g, t) => { quarto(g, true); g.save(); g.beginPath(); g.rect(450, 650, 540, 630); g.clip(); zoom(g, 0.62, 720, 1130, () => { pasto(g, t, 'noite', 940); bicho(g, 800, 1190, 0.65, t); }); g.restore(); g.strokeStyle = TINTA; g.lineWidth = 44; g.strokeRect(450, 650, 540, 630); g.strokeStyle = CREME; g.lineWidth = 20; g.strokeRect(450, 650, 540, 630); ondas(g, 720, 900, -1, t, VOZ, 1, 3); gente(g, 215, 1130, 0.9, 'primo', { cara: 'fechado', olhar: 1 }); titulo(g, 'DE', 'MADRUGADA', t, 0.25); fim(g); });
  C('dele', (g, t) => { noite(g, t, 950); const u = out(clamp(t / 1.2)); zoom(g, lerp(1.15, 1, u), 540, 1050, () => { vaca(g, 190, 1010, 0.34, t); bicho(g, 660, 1300, 0.9, t); ondas(g, 520, 850, -1, t, VOZ, 1, 4); }); titulo(g, 'COM A', 'VOZ DELE', t, 0.3); fim(g); });
  // arte da capa (sem texto): o bicho atrás de uma vaca quieta, no pasto à noite
  C('capaarte', g => { degrade(g, ['#031233', '#0A2E63', '#16639A', '#4FB4C8'], 0, 1340); for (let i = 0; i < 40; i++) circ(g, (i * 331) % 1180 - 50, 40 + (i * 197) % 1000, 3 + (i % 3), CREME);
    glow(g, 600, 1080, 520, SOL, 0.45); chao(g, 0.4, 'noite', 1300); cerca(g, 1345, 'noite'); bicho(g, 640, 1430, 0.98, 0.4, { rim: VOZ }); cabecaBoi(g, 320, 1380, 1.1, { olhar: 0.8 }); });

  // ───── som: cincerro, grilos, grito (e a imitação), passos no capim, vento e psiu, sintetizados aqui
  const ant = window.SfxExtra;
  window.SfxExtra = function (defs, h) {
    ant && ant(defs, h); const { G, F, O, N, C: L, dec, bus } = h, vol = p => p.vol == null ? 1 : p.vol;
    const env = (q, t, a, d, pico) => { q.gain.setValueAtTime(0.0001, t); q.gain.exponentialRampToValueAtTime(pico, t + a); q.gain.exponentialRampToValueAtTime(0.0001, t + d); };
    const chiado = (t, saida, f, d, a, f2 = f * 0.6) => { const z = N(t, t + d + 0.05), bp = F('bandpass', f, 1.1), q = G(0); bp.frequency.setValueAtTime(f, t); bp.frequency.linearRampToValueAtTime(f2, t + d); env(q, t, d * 0.4, d, a); L(z, bp, q, saida); };
    const toque = (t, saida, f, a, d, tipo = 'sine') => { const o = O(tipo, f, t, t + d * 5), q = G(0); dec(q.gain, t, 0.003, a, d); L(o, q, saida); };
    defs.alCincerro_53 = function (t, p) { const saida = G(vol(p)), n = p.n || 3; for (let i = 0; i < n; i++) { const s = t + i * 0.34 + (i % 2) * 0.07; toque(s, saida, 540, 0.45, 0.14, 'triangle'); toque(s, saida, 812, 0.3, 0.1); toque(s, saida, 1370, 0.12, 0.05); } bus(saida, true); return { t, fim: t + n * 0.4 + 0.8 }; };
    defs.alGrilos_53 = function (t, p) { const saida = G(vol(p)), dur = p.dur || 2; for (let s = 0; s < dur; s += 0.42) for (let i = 0; i < 4; i++) toque(t + s + i * 0.045, saida, 4300, 0.35, 0.008); bus(saida, true); return { t, fim: t + dur + 0.5 }; };
    // grito sem palavra, em duas sílabas; p.grave faz a imitação (mais baixa e arrastada)
    defs.alGrito_53 = function (t, p) { const saida = G(vol(p)), k = p.grave ? 0.72 : 1, lento = p.grave ? 1.35 : 1; [[0, 0.16, 250, 330], [0.2, 0.34, 330, 215]].forEach(([ini, d, f0, f1]) => { const s = t + ini * lento, dd = d * lento, o = O('sawtooth', f0 * k, s, s + dd + 0.1), q = G(0); o.frequency.setValueAtTime(f0 * k, s); o.frequency.linearRampToValueAtTime(f1 * k, s + dd); env(q, s, 0.03, dd, 0.5); for (const [ff, bw] of [[700 * k, 5], [1150 * k, 7]]) { const bp = F('bandpass', ff, bw); L(o, bp, q); } L(q, saida); }); bus(saida, true); return { t, fim: t + 0.9 * lento + 0.4 }; };
    defs.alPassos_53 = function (t, p) { const saida = G(vol(p)), n = p.n || 4, passo = p.passo || 0.45; for (let i = 0; i < n; i++) { const s = t + i * passo; chiado(s, saida, p.pesado ? 180 : 1300, 0.13, 0.8); toque(s, saida, p.pesado ? 52 : 90, p.pesado ? 0.9 : 0.4, p.pesado ? 0.09 : 0.04); } bus(saida, true); return { t, fim: t + n * passo + 0.6 }; };
    defs.alVento_53 = function (t, p) { const saida = G(vol(p)), dur = p.dur || 2; chiado(t, saida, 380, dur, 1, 700); bus(saida, true); return { t, fim: t + dur + 0.5 }; };
    defs.alPsiu_53 = function (t, p) { const saida = G(vol(p)); chiado(t, saida, 4800, 0.6, 1, 4200); bus(saida, false); return { t, fim: t + 1 }; };
  };
})();
