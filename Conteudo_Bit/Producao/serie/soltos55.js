// Cenários e som do Short solto 55 (Maria Caninana e Cobra Norato, Pará). Só ACRESCENTA ao Motor. Cenários cn_..._55 = céu lima e creme sobre rio barrento caramelo, noite verde-esmeralda,
// Norato amarelo-ouro, Caninana framboesa e o vermelho da marca nos títulos. Desenho próprio. Sem luta, ferimento ou morte na tela. Sem piscada.
(() => {
  const { CENARIOS } = Motor, W = Motor.W, { rect, circ, glow, vinheta, lerp, clamp, out } = Motor.H_, RED = Motor.H_.P.accent;
  const TAU = Math.PI * 2, TINTA = '#08160F', CREME = '#FFF8E0', PELE = '#B97A4E', OURO = '#FFC81E', BARRIGA = '#FFF0A8', FRAMB = '#D6216F', ROSA = '#FF9AC4', MADEIRA = '#8A3F16';
  const elipse = (g, x, y, rx, ry, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU); g.fill(); g.globalAlpha = 1; };
  const poli = (g, c, pts, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.globalAlpha = 1; };
  const linha = (g, c, lw, pts, a = 1) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.globalAlpha = 1; };
  const forma = (g, c, pts, lw = 12, cb = TINTA) => { poli(g, c, pts); linha(g, cb, lw, [...pts, pts[0]]); };
  const oval = (g, x, y, rx, ry, c, b = 11) => { elipse(g, x, y, rx + b, ry + b, TINTA); elipse(g, x, y, rx, ry, c); };
  const texto = (g, s, x, y, tam, c, a = 1, borda = TINTA, max = 840) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${tam}px Geist`; const m = g.measureText(s).width; if (m > max) { tam = Math.floor(tam * max / m); g.font = `900 ${tam}px Geist`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (borda) { g.strokeStyle = borda; g.lineWidth = tam * 0.2; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); g.restore(); };
  const fim = g => vinheta(g, 0.12);
  const C = (n, fn) => { fn.claro = true; CENARIOS['cn_' + n + '_55'] = fn; };
  const zoom = (g, k, cx, cy, fn) => { g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); fn(); g.restore(); };
  const em = (g, x, y, s, fn, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); fn(); g.restore(); };
  const titulo = (g, a, b, t, d = 0.3, y = 290) => { texto(g, a, 540, y, 150, CREME); texto(g, b, 540, y + 175, 175, RED, clamp((t - d) * 6), CREME); };
  const degrade = (g, cores, y0, y1) => { const q = g.createLinearGradient(0, y0, 0, y1); cores.forEach((c, i) => q.addColorStop(i / (cores.length - 1), c)); rect(g, -300, -700, W + 600, 2800, q); };

  // ───── rio: hora = 'dia' | 'tarde' | 'noite'; mata na outra margem e ondas
  const PAL = { dia: { ceu: ['#8FD11E', '#C9F04A', '#FFF3B0'], mata: ['#1F7A3A', '#0F5A2C'], agua: ['#D98A3D', '#A65A22', '#7A3C16'], onda: '#FFE0A8', astro: '#FFFBE0' },
    tarde: { ceu: ['#E4571E', '#FF9A2B', '#FFE27A'], mata: ['#2C6B2E', '#17481F'], agua: ['#C96A2C', '#8E3F1A', '#5E2812'], onda: '#FFD08A', astro: '#FFF3B0' },
    noite: { ceu: ['#02251C', '#07513C', '#17996A'], mata: ['#04382A', '#022319'], agua: ['#0A5A45', '#06382E', '#03211D'], onda: '#6FF0B8', astro: '#F4FFB8' } };
  const rio = (g, t, hora = 'dia', hz = 960, o = {}) => { const p = PAL[hora]; degrade(g, p.ceu, 0, hz); if (o.astro !== false) { const ax = o.ax || 900, ay = o.ay || 640; glow(g, ax, ay, 260, p.astro, 0.55); circ(g, ax, ay, 64, p.astro); }
    if (hora === 'noite') for (let i = 0; i < 46; i++) circ(g, (i * 263) % 1300 - 100, (i * 157) % 620 + 30, 3 + i % 3, CREME);
    for (const [c, base, r, passo] of [[p.mata[0], hz - 100, 95, 125], [p.mata[1], hz - 35, 70, 105]]) { for (let x = -250, i = 0; x < W + 300; x += passo, i++) circ(g, x, base - (i * 37) % 60, r, c); rect(g, -300, base, W + 600, hz - base, c); }
    const q = g.createLinearGradient(0, hz, 0, 1920); p.agua.forEach((c, i) => q.addColorStop(i / 2, c)); rect(g, -300, hz, W + 600, 1600, q); rect(g, -300, hz - 8, W + 600, 16, TINTA);
    for (let j = 0; j < 11; j++) { const y = hz + 50 + j * 88; for (let i = 0; i < 5; i++) { const x = ((i * 330 + j * 140 + t * (22 + j * 4)) % 1600) - 260; linha(g, p.onda, 6 + j * 0.6, [[x, y], [x + 45 + j * 5, y - 10], [x + 90 + j * 10, y]], 0.45); } } };
  const aro = (g, x, y, r, c = CREME, a = 0.8) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = 11; g.beginPath(); g.ellipse(x, y, Math.max(1, r), Math.max(1, r * 0.25), 0, 0, TAU); g.stroke(); g.globalAlpha = 1; };
  const aneis = (g, t, x, y, r = 120) => { for (let i = 0; i < 3; i++) { const u = (t * 0.55 + i / 3) % 1; aro(g, x, y, r * (0.6 + u * 1.4), CREME, 0.75 * (1 - u)); } };

  // ───── cobra: cabeça em (0,0) olhando de frente; pescoço desce até y = comp
  const cobra = (g, t, x, y, s, qual, o = {}) => em(g, x, y, s, () => { const c = qual === 'norato' ? OURO : FRAMB, b = qual === 'norato' ? BARRIGA : ROSA, comp = o.comp == null ? 330 : o.comp, onda = k => Math.sin(k * 4.2 + t * 2.4) * 48 * k;
    const pts = []; for (let i = 0; i <= 14; i++) { const k = i / 14; pts.push([onda(k), 40 + comp * k]); }
    if (comp > 0) { linha(g, TINTA, 150, pts); linha(g, c, 124, pts); linha(g, b, 54, pts); for (let i = 2; i < 14; i += 2) { const [px, py] = pts[i]; linha(g, TINTA, 8, [[px - 26, py - 6], [px, py + 6], [px + 26, py - 6]], 0.5); } }
    if (o.boca) { oval(g, 0, 62, 92, 80, '#5A0A24', 12); for (const k of [-1, 1]) poli(g, CREME, [[k * 62, 22], [k * 40, 28], [k * 47, 68]]); }
    forma(g, c, [[-70, -112], [70, -112], [132, -45], [122, 25], [62, o.boca ? 30 : 78], [-62, o.boca ? 30 : 78], [-122, 25], [-132, -45]], 13);
    for (const k of [-1, 1]) { const ex = k * 58; oval(g, ex, -34, 34, 30, qual === 'norato' ? CREME : '#F2FF3A', 9); elipse(g, ex, -34, 8, 25, TINTA); linha(g, TINTA, 13, qual === 'norato' || o.manso ? [[k * 24, -84], [k * 92, -80]] : [[k * 20, -66], [k * 96, -96]]); circ(g, k * 18, o.boca ? -2 : 22, 6, TINTA); }
    for (let i = -1; i <= 1; i++) circ(g, i * 36, -92 + Math.abs(i) * 8, 8, b);
    if (!o.boca) { if (o.riso) { g.fillStyle = TINTA; g.beginPath(); g.arc(0, 36, 52, 0, Math.PI); g.fill(); rect(g, -36, 38, 72, 15, CREME); } else linha(g, TINTA, 10, [[-45, 48], [0, 56], [45, 48]]);
      if (o.lingua !== false) { const l = o.riso ? 175 : 140 + Math.sin(t * 7) * 14; linha(g, RED, 14, [[0, 84], [0, l]]); linha(g, RED, 11, [[-24, l + 28], [0, l], [24, l + 28]]); } } }, o.rot || 0);
  // corcovas do corpo saindo da água
  const corcova = (g, x, y, s, qual) => { if (s <= 0) return; em(g, x, y, s, () => { for (const [c, l] of [[TINTA, 100], [qual === 'norato' ? OURO : FRAMB, 74]]) { g.strokeStyle = c; g.lineWidth = l; g.lineCap = 'butt'; g.beginPath(); g.arc(0, 0, 95, Math.PI, TAU); g.stroke(); } aro(g, 0, 5, 165, CREME, 0.7); }); };

  // ───── canoa: (0,0) = meio da borda; virada = casco para cima
  const canoa = (g, x, y, s, rot = 0, virada = false) => em(g, x, y, s, () => { if (virada) g.scale(1, -1); forma(g, MADEIRA, [[-380, -28], [380, -28], [270, 90], [150, 118], [-150, 118], [-270, 90]], 14); linha(g, '#C96A2C', 24, [[-345, -6], [345, -6]]); linha(g, TINTA, 9, [[-285, 55], [285, 55]]); }, rot);
  const remo = (g, x, y, s, rot) => em(g, x, y, s, () => { linha(g, TINTA, 40, [[0, -190], [0, 120]]); linha(g, '#C98A3D', 20, [[0, -190], [0, 120]]); oval(g, 0, 165, 44, 78, '#C98A3D', 11); }, rot);
  const lampiao = (g, x, y, s) => em(g, x, y, s, () => { glow(g, 0, 0, 190, '#FFD76A', 0.75); forma(g, '#FFF1A8', [[-36, -45], [36, -45], [46, 45], [-46, 45]], 11); linha(g, TINTA, 22, [[-48, -52], [48, -52]]); linha(g, TINTA, 22, [[-52, 54], [52, 54]]); elipse(g, 0, 8, 12, 24, '#FF8A1E'); });

  // ───── gente: quem = 'mae' | 'norato' | 'soldado' | 'tio' | 'comp' | 'p1' | 'p2' | 'p3'. cara = 'bem' | 'sorri' | 'susto' | 'serio' | 'triste'
  const bloco = (g, x, y, w, h, c) => { rect(g, x - 8, y - 8, w + 16, h + 16, TINTA); rect(g, x, y, w, h, c); };
  const gente = (g, x, y, s, quem, o = {}) => em(g, x, y, s, () => { const m = o.cara || 'bem', olhar = o.olhar || 0, pele = quem === 'comp' ? '#8A5232' : quem === 'norato' ? '#C98B62' : PELE;
    const cor = { mae: '#E8462F', norato: OURO, soldado: '#2457C5', tio: '#F2F0E0', comp: '#7B3FB5', p1: '#E8418A', p2: '#2457C5', p3: '#F2A01E' }[quem];
    if (quem === 'mae') forma(g, '#1C0F14', [[-135, -20], [-100, -122], [0, -148], [100, -122], [135, -20], [155, 200], [75, 160], [-75, 160], [-155, 200]], 10);
    forma(g, cor, [[-90, 85], [90, 85], [145, 345], [-145, 345]], 13);
    if (quem === 'soldado') { linha(g, OURO, 20, [[-75, 105], [95, 300]]); for (const py of [170, 225, 280]) circ(g, -35, py, 13, OURO); for (const k of [-1, 1]) bloco(g, k * 100 - 35, 90, 70, 30, OURO); }
    if (quem === 'norato') { linha(g, TINTA, 9, [[-55, 92], [0, 150], [55, 92]]); for (const py of [200, 265]) linha(g, '#C98A12', 14, [[-85, py], [-40, py - 28], [0, py], [40, py - 28], [85, py]]); }
    if (quem === 'tio' || quem === 'comp') linha(g, TINTA, 9, [[0, 100], [0, 340]]);
    circ(g, 0, 0, 122, TINTA); circ(g, 0, 0, 110, pele);
    if (quem === 'mae') forma(g, '#1C0F14', [[-110, -12], [-82, -92], [0, -116], [82, -92], [110, -12], [40, -72], [-60, -52]], 8);
    else if (quem === 'soldado') { forma(g, '#1B3F94', [[-105, -62], [-80, -185], [80, -185], [105, -62]], 12); linha(g, TINTA, 34, [[-135, -62], [135, -62]]); circ(g, 0, -125, 25, OURO); }
    else if (quem === 'tio' || quem === 'comp') { const c = quem === 'tio' ? '#E8B84A' : '#E8462F'; forma(g, c, [[-92, -68], [-62, -168], [62, -168], [92, -68]], 12); linha(g, TINTA, 40, [[-172, -66], [172, -66]]); linha(g, c, 18, [[-170, -66], [170, -66]]); if (quem === 'tio') linha(g, '#8A8F86', 16, [[-48, 36], [0, 26], [48, 36]]); }
    else forma(g, quem === 'norato' ? '#2A1A08' : '#241018', [[-112, -5], [-96, -80], [-35, -122], [40, -122], [98, -80], [112, -5], [55, -62], [-10, -45], [-65, -68]], 8);
    const gr = m === 'susto';
    for (const k of [-1, 1]) { const ex = k * 44;
      if (gr) { const r = o.olhao || 30; circ(g, ex, -2, r + 8, TINTA); circ(g, ex, -2, r, CREME); circ(g, ex + olhar * 8, -2, 9, TINTA); } else circ(g, ex + olhar * 12, 2, 14, TINTA);
      linha(g, TINTA, 11, gr ? [[k * 18, -50], [k * 70, -44]] : m === 'serio' ? [[k * 18, -34], [k * 68, -34]] : m === 'triste' ? [[k * 18, -48], [k * 66, -30]] : [[k * 18, -36], [k * 64, -40]]); }
    if (quem === 'mae') for (const k of [-1, 1]) circ(g, k * 112, 42, 15, OURO);
    if (m === 'sorri') { g.fillStyle = TINTA; g.beginPath(); g.arc(0, 40, 56, 0, Math.PI); g.fill(); rect(g, -42, 43, 84, 20, CREME); }
    else if (gr) oval(g, 0, 68, 24, 27, '#2A0814', 8);
    else if (m === 'serio') linha(g, TINTA, 12, [[-34, 70], [34, 70]]);
    else if (m === 'triste') linha(g, TINTA, 11, [[-34, 78], [0, 62], [34, 78]]);
    else linha(g, TINTA, 10, [[-30, 60], [0, 76], [30, 60]]); });
  const braco = (g, pts, cor, s = 1, pele = PELE) => { linha(g, TINTA, 76 * s, pts); linha(g, cor, 52 * s, pts); const [x, y] = pts[pts.length - 1]; circ(g, x, y, 40 * s, TINTA); circ(g, x, y, 29 * s, pele); };
  const cuia = (g, x, y, s, rot = 0) => em(g, x, y, s, () => { g.fillStyle = '#6B3A12'; g.strokeStyle = TINTA; g.lineWidth = 15; g.beginPath(); g.arc(0, 0, 130, 0, Math.PI); g.closePath(); g.fill(); g.stroke(); oval(g, 0, 0, 125, 32, '#FFFFFF', 10); linha(g, OURO, 12, [[-95, 58], [-45, 75], [0, 58], [45, 75], [95, 58]]); }, rot);
  const jorro = (g, pts, a) => { if (a <= 0) return; linha(g, TINTA, 44, pts, clamp(a)); linha(g, '#FFFFFF', 26, pts, clamp(a)); };
  // dupla na canoa: os corpos ficam atrás do casco
  const pesca = (g, t, o = {}) => { const bal = Math.sin(t * 1.7) * 7, y = (o.y || 1190) + bal, x = o.x || 540; gente(g, x - 185, y - 225, 0.78, 'comp', { cara: o.cc || 'serio', olhar: o.co == null ? 1 : o.co }); gente(g, x + 175, y - 225, 0.82, 'tio', { cara: o.tc || 'bem', olhar: o.to == null ? 1 : o.to }); canoa(g, x, y, 1); lampiao(g, x - 315, y - 85, 0.7); aro(g, x, y + 125, 430, CREME, 0.45); };
  const olhos = (g, x, y, s, a = 1) => { if (a <= 0) return; em(g, x, y, s, () => { for (const k of [-1, 1]) { g.save(); glow(g, k * 85, 0, 130, '#F2FF3A', 0.65 * a); g.restore(); g.globalAlpha = a; g.fillStyle = TINTA; g.beginPath(); g.ellipse(k * 85, 0, 65, 50, 0, 0, TAU); g.fill(); g.fillStyle = '#F2FF3A'; g.beginPath(); g.ellipse(k * 85, 0, 55, 40, 0, 0, TAU); g.fill(); g.fillStyle = TINTA; g.beginPath(); g.ellipse(k * 85, 0, 12, 34, 0, 0, TAU); g.fill(); g.globalAlpha = 1; } }); };
  const notas = (g, t, x, y) => { for (let i = 0; i < 3; i++) { const u = (t * 0.5 + i / 3) % 1; g.globalAlpha = 1 - u; g.strokeStyle = ROSA; g.lineWidth = 16; g.beginPath(); g.arc(x, y, 80 + u * 210, -0.65, 0.65); g.stroke(); g.globalAlpha = 1; } };

  // ───── cenários (no gancho o texto fica abaixo da cartela de abertura)
  C('gancho', (g, t) => { zoom(g, lerp(1, 1.04, clamp(t / 2.5)), 540, 1100, () => { rio(g, t, 'noite', 1000, { astro: false }); aneis(g, t, 790, 1270, 170); cobra(g, t, 790, 1100, 0.98, 'maria', { comp: 160 }); gente(g, 270, 1060, 0.72, 'tio', { cara: 'susto', olhar: 1 }); canoa(g, 280, 1220, 0.58); }); texto(g, 'IRMÃO?', 540, 590, 165, CREME); texto(g, 'NÃO', 540, 748, 170, RED, 1, CREME); texto(g, 'RESPONDA', 540, 905, 165, RED, 1, CREME); fim(g); });
  C('para', (g, t) => { rio(g, t, 'tarde', 1050, { ax: 880 }); zoom(g, lerp(1, 1.06, clamp(t / 1.5)), 540, 1000, () => gente(g, 540, 850, 1.35, 'mae', { cara: 'bem' })); titulo(g, 'NO', 'PARÁ', t, 0.25); fim(g); });
  C('gemeos', (g, t) => { rio(g, t, 'tarde', 1050, { astro: false }); gente(g, 540, 780, 1.15, 'mae', { cara: 'sorri' }); const u = out(clamp(t / 0.7)); cobra(g, t, lerp(40, 220, u), 1070, 0.75, 'norato', { comp: 250, rot: 0.16 }); cobra(g, t + 1.4, lerp(1040, 860, u), 1070, 0.75, 'maria', { comp: 250, rot: -0.16 }); titulo(g, 'GÊMEOS', 'ENCANTADOS', t, 0.35); fim(g); });
  C('nomes', (g, t) => { rio(g, t, 'dia', 960, { astro: false }); cobra(g, t, 290, 880, 1.0, 'norato', { comp: 270 }); cobra(g, t + 1.2, 790, 880, 1.0, 'maria', { comp: 270 }); texto(g, 'NORATO', 290, 660, 92, OURO, 1, TINTA, 400); texto(g, 'CANINANA', 790, 660, 92, ROSA, clamp((t - 0.7) * 5), TINTA, 400); titulo(g, 'OS', 'DOIS', t, 0.2); fim(g); });
  C('salvava', (g, t) => { rio(g, t, 'dia', 920); g.save(); g.translate(0, -60); const u = out(clamp(t / 1.5)), x = lerp(360, 600, u); corcova(g, x - 300, 1250, 0.9, 'norato'); gente(g, x - 75, 930, 0.72, 'p2', { cara: 'sorri', olhar: 1 }); cobra(g, t, x + 190, 1060, 1.1, 'norato', { comp: 150 }); linha(g, TINTA, 104, [[x - 230, 1195], [x - 60, 1180], [x + 180, 1215]]); linha(g, OURO, 76, [[x - 230, 1195], [x - 60, 1180], [x + 180, 1215]]); aneis(g, t, x, 1260, 260); g.restore(); titulo(g, 'ELE', 'SALVAVA', t, 0.3); fim(g); });
  C('virava', (g, t) => { rio(g, t, 'tarde', 920, { ax: 150 }); const u = out(clamp((t - 0.1) / 0.8)); canoa(g, 340, lerp(1190, 1140, u), 0.72, lerp(0, -0.22, u), u > 0.5); aneis(g, t, 340, 1230, 220); remo(g, lerp(330, 130, u), lerp(1100, 960, u), 0.75, -1 + u * 0.4); cobra(g, t, 760, 880, 1.15, 'maria', { comp: 330, riso: true }); texto(g, 'HA HA', 820, 670, 90, CREME, clamp((t - 0.8) * 5), TINTA, 300); titulo(g, 'ELA VIRAVA', 'AS CANOAS', t, 0.35); fim(g); });
  C('aguentou', (g, t) => { rio(g, t, 'tarde', 960); zoom(g, lerp(1, 1.14, out(clamp(t / 1.5))), 540, 900, () => cobra(g, t, 540, 870, 1.45, 'norato', { comp: 320, lingua: false })); titulo(g, 'UM', 'DIA', t, 0.25); fim(g); });
  C('maldades', (g, t) => { rio(g, t, 'tarde', 960, { ax: 540, ay: 760 + t * 40 }); corcova(g, 220, 1100, 0.8, 'norato'); olhos(g, 690, 1170 + t * 20, 0.85, 1 - clamp((t - 0.6) / 1.2)); aneis(g, t, 690, 1220, 190); titulo(g, 'FIM DAS', 'MALDADES', t, 0.35); fim(g); });
  C('pediu', (g, t) => { rio(g, t, 'dia', 960, { astro: false }); cobra(g, t, 320, 890, 1.15, 'norato', { comp: 350, manso: true }); gente(g, 840, 1010, 0.82, 'p3', { cara: 'serio', olhar: -1 }); texto(g, '?', 630, 720, 220, CREME, clamp((t - 0.4) * 4), TINTA, 200); titulo(g, 'ELE', 'PEDIU', t, 0.25); fim(g); });
  C('leite', (g, t) => { rio(g, t, 'dia', 960, { astro: false }); zoom(g, lerp(1, 1.06, clamp(t / 2)), 540, 960, () => { cobra(g, t, 650, 780, 1.35, 'norato', { comp: 400, boca: true, manso: true }); const u = out(clamp(t / 0.8)), cx = lerp(80, 270, u); cuia(g, cx, 1085, 0.95, 0.2); jorro(g, [[cx + 110, 1085], [cx + 220, 930], [645, 865]], (t - 0.8) * 3); }); titulo(g, 'LEITE', 'NA BOCA', t, 0.35); fim(g); });
  C('coragem', (g, t) => { rio(g, t, 'tarde', 960, { astro: false }); const u = out(clamp(t / 1.2)); [['p1', 550, 0.7], ['p2', 735, 0.8], ['p3', 880, 0.66]].forEach(([q, x, s], i) => gente(g, x + u * 55, 950 + (i === 1 ? 80 : 0) + Math.sin(t * 16 + i) * 6, s, q, { cara: 'susto', olhar: -1 })); cobra(g, t, 220, 870, 0.95, 'norato', { comp: 350, boca: true }); titulo(g, 'QUASE', 'NINGUÉM', t, 0.3); fim(g); });
  C('soldado', (g, t) => { rio(g, t, 'dia', 960, { astro: false }); cobra(g, t, 270, 860, 1.1, 'norato', { comp: 380, boca: true, manso: true }); const u = out(clamp(t / 0.8)), x = lerp(1150, 815, u); gente(g, x, 880, 1.05, 'soldado', { cara: 'serio', olhar: -1 }); braco(g, [[x - 100, 1030], [x - 210, 1150], [x - 290, 1040]], '#2457C5', 1.1); cuia(g, x - 330, 985, 0.62, -0.55); jorro(g, [[x - 400, 1000], [350, 880], [285, 925]], (t - 0.9) * 3); titulo(g, 'SÓ UM', 'SOLDADO', t, 0.35); fim(g); });
  C('homem', (g, t) => { rio(g, t, 'dia', 960, { astro: false }); const u = out(clamp(t / 0.8)); glow(g, 540, 940, 620, CREME, 0.9); zoom(g, lerp(0.85, 1, u), 540, 950, () => gente(g, 540, 830, 1.5, 'norato', { cara: 'sorri' })); [[150, 700], [930, 760], [180, 1130], [900, 1140]].forEach(([x, y], i) => { const r = (52 + Math.sin(t * 6 + i * 2) * 10) * clamp((t - i * 0.15) * 5); forma(g, OURO, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28], [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], 8); }); titulo(g, 'VIROU', 'HOMEM', t, 0.35); fim(g); });
  C('tio', (g, t) => { rio(g, t, 'noite', 920); zoom(g, lerp(1, 1.05, clamp(t / 2)), 540, 1050, () => { pesca(g, t, { x: 500, y: 1150, tc: 'bem' }); linha(g, TINTA, 22, [[760, 1110], [940, 790]]); linha(g, OURO, 10, [[760, 1110], [940, 790]]); linha(g, CREME, 5, [[940, 790], [955, 1330]]); }); titulo(g, 'MEU TIO', 'PESCAVA', t, 0.3); fim(g); });
  C('voz', (g, t) => { rio(g, t, 'noite', 920, { ax: 160 }); pesca(g, t, { x: 420, y: 1150, cc: 'serio', tc: 'susto', co: 1 }); aneis(g, t, 920, 1190, 90); notas(g, t, 890, 1120); notas(g, t + 0.17, 890, 1120); titulo(g, 'UMA VOZ', 'NA ÁGUA', t, 0.35); fim(g); });
  C('irmao', (g, t) => { rio(g, t, 'noite', 960, { astro: false }); aneis(g, t, 540, 1200, 260); olhos(g, 540, 1100 + Math.sin(t * 3) * 8, 1.35, clamp(t * 3)); texto(g, 'IRMÃO,', 540, 560, 190, ROSA); texto(g, 'É VOCÊ?', 540, 760, 190, ROSA, clamp((t - 0.5) * 5)); texto(g, 'UMA MOÇA:', 540, 330, 110, CREME); fim(g); });
  C('triste', (g, t) => { rio(g, t, 'noite', 920, { astro: false }); zoom(g, lerp(1, 1.14, out(clamp(t / 1.3))), 540, 960, () => { gente(g, 500, 900, 1.55, 'tio', { cara: 'triste', olhar: 1 }); elipse(g, 575, 940 + (t % 1) * 130, 20, 28, '#8FE8FF'); }); notas(g, t, 770, 900); titulo(g, 'TÃO', 'TRISTE', t, 0.25); fim(g); });
  C('quase', (g, t) => { rio(g, t, 'noite', 920, { astro: false }); zoom(g, lerp(1.05, 1.16, clamp(t / 1.4)), 540, 950, () => gente(g, 500, 900, 1.6, 'tio', { cara: 'susto', olhar: 1, olhao: 22 })); texto(g, 'S...', 850, 1190, 130, CREME, clamp((t - 0.4) * 4), TINTA, 250); titulo(g, 'QUASE', 'RESPONDEU', t, 0.35); fim(g); });
  C('tapou', (g, t) => { rio(g, t, 'noite', 920, { astro: false }); const u = out(clamp(t / 0.35)); gente(g, 255, 850, 1.0, 'comp', { cara: 'serio', olhar: 1 }); gente(g, 700, 890, 1.35, 'tio', { cara: 'susto', olhar: -1 }); braco(g, [[290, 1110], [460, 1200], [lerp(500, 690, u), lerp(1200, 985, u)]], '#7B3FB5', 1.35, '#8A5232'); if (u > 0.9) { oval(g, 705, 985, 105, 62, '#8A5232', 12); for (const k of [-30, 8, 44]) linha(g, TINTA, 8, [[705 + k, 937], [713 + k, 1020]]); } titulo(g, 'TAPOU', 'A BOCA', t, 0.3); fim(g); });
  C('olhos', (g, t) => { rio(g, t, 'noite', 900, { astro: false }); const u = out(clamp((t - 0.15) / 1)); pesca(g, t, { x: 420, y: 1150, tc: 'susto', cc: 'susto' }); aneis(g, t, 860, 1130, 130); linha(g, TINTA, 40, [[860, 1130], [860, lerp(1130, 800, u)]]); olhos(g, 860, lerp(1150, 780, u), 0.95, clamp(u * 2)); titulo(g, 'DOIS', 'OLHOS', t, 0.3); fim(g); });
  C('afundaram', (g, t) => { rio(g, t, 'noite', 900, { astro: false }); const u = clamp((t - 0.8) / 0.9); pesca(g, t, { x: 420, y: 1150, tc: 'susto', cc: 'serio' }); olhos(g, 860, lerp(780, 1190, u), 0.95, 1 - clamp((u - 0.55) * 2.4)); aneis(g, t * 1.5, 860, 1180, 150); titulo(g, 'E', 'AFUNDARAM', t, 0.8); fim(g); });
  C('morreu', (g, t) => { rio(g, t, 'noite', 920); zoom(g, lerp(1.08, 1, out(clamp(t / 1.2))), 540, 1050, () => pesca(g, t * 0.4, { y: 1150, tc: 'serio', cc: 'serio', to: 0, co: 0 })); titulo(g, 'DIZEM QUE', 'ELA MORREU', t, 0.35); fim(g); });
  C('rio', (g, t) => { rio(g, t * 1.6, 'noite', 900, { astro: false }); const u = out(clamp((t - 0.35) / 1.2)); aneis(g, t, 540, 1220, 300); corcova(g, 180, 1180, 0.8 * u, 'maria'); corcova(g, 905, 1110, 0.65 * u, 'maria'); cobra(g, t, 540, lerp(1300, 870, u), 1.35, 'maria', { comp: lerp(0, 270, u) }); titulo(g, 'AVISEM', 'O RIO', t, 0.6); fim(g); });
  // arte da capa (sem texto): a Caninana gigante ao lado da canoa
  C('capaarte', g => { rio(g, 0.4, 'noite', 1010, { astro: false }); aneis(g, 0.3, 720, 1480, 220); cobra(g, 0.2, 720, 1140, 1.35, 'maria', { comp: 210 }); gente(g, 225, 1235, 0.76, 'tio', { cara: 'susto', olhar: 1 }); canoa(g, 260, 1425, 0.6); lampiao(g, 100, 1370, 0.6); });

  // ───── som: água, bolhas, chiado de cobra, madeira da canoa e leite, sintetizados aqui
  const ant = window.SfxExtra;
  window.SfxExtra = function (defs, h) {
    ant && ant(defs, h); const { G, F, O, N, C: L, dec, bus } = h, vol = p => p.vol == null ? 1 : p.vol;
    const env = (q, t, a, d, pico) => { q.gain.setValueAtTime(0.0001, t); q.gain.exponentialRampToValueAtTime(pico, t + a); q.gain.exponentialRampToValueAtTime(0.0001, t + d); };
    const chiado = (t, saida, f, d, a, f2 = f * 0.6, tipo = 'bandpass', qq = 1.1) => { const z = N(t, t + d + 0.05), bp = F(tipo, f, qq), q = G(0); bp.frequency.setValueAtTime(f, t); bp.frequency.linearRampToValueAtTime(f2, t + d); env(q, t, d * 0.35, d, a); L(z, bp, q, saida); };
    const bolha = (t, saida, f, a) => { const o = O('sine', f, t, t + 0.2), q = G(0); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.2, t + 0.11); env(q, t, 0.012, 0.14, a); L(o, q, saida); };
    defs.cnAgua_55 = function (t, p) { const saida = G(vol(p)), dur = p.dur || 2; for (let i = 0; i * 0.55 < dur; i++) chiado(t + i * 0.55, saida, 380 + (i * 173) % 300, 0.7, 0.6, 240, 'lowpass'); bus(saida, true); return { t, fim: t + dur + 0.8 }; };
    defs.cnSplash_55 = function (t, p) { const saida = G(vol(p)); chiado(t, saida, 2600, 0.5, 1, 450); for (let i = 0; i < 5; i++) bolha(t + 0.15 + i * 0.09, saida, 320 + (i * 197) % 420, 0.35); bus(saida, true); return { t, fim: t + 1 }; };
    defs.cnBolhas_55 = function (t, p) { const saida = G(vol(p)), n = p.n || 6; for (let i = 0; i < n; i++) bolha(t + i * 0.14 + (i % 3) * 0.03, saida, 230 + (i * 149) % 380, 0.6); bus(saida, true); return { t, fim: t + n * 0.18 + 0.4 }; };
    defs.cnSibilo_55 = function (t, p) { const saida = G(vol(p)), d = p.dur || 0.9; chiado(t, saida, 5200, d, 1, 6800, 'highpass', 0.7); bus(saida, true); return { t, fim: t + d + 0.3 }; };
    defs.cnMadeira_55 = function (t, p) { const saida = G(vol(p)); [[0, 150], [0.19, 118]].forEach(([i, f]) => { const o = O('triangle', f, t + i, t + i + 0.3), q = G(0); dec(q.gain, t + i, 0.004, 0.8, 0.06); L(o, q, saida); chiado(t + i, saida, 800, 0.07, 0.4); }); bus(saida, true); return { t, fim: t + 0.8 }; };
    defs.cnLeite_55 = function (t, p) { const saida = G(vol(p)); chiado(t, saida, 700, 0.9, 0.5, 1700); for (let i = 0; i < 7; i++) bolha(t + 0.05 + i * 0.11, saida, 520 + i * 70, 0.3); bus(saida, true); return { t, fim: t + 1.2 }; };
  };
})();
