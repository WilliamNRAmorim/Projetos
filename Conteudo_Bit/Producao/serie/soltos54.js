// Cenários e som do Short solto 54 (Troca de presente). Só ACRESCENTA ao Motor. Cenários tr_..._54 = loja turquesa-piscina, piso xadrez creme, balcão uva, suéter mandarina, casaco cinza, casa azul-cobalto com porta amarela e o vermelho da marca nos títulos.
// Desenho próprio: loja, fila, provador, chave, foto, porta, gente. Sem marca de loja. Sem piscada.
(() => {
  const { CENARIOS } = Motor, W = Motor.W, { rect, circ, glow, vinheta, lerp, clamp, out } = Motor.H_, RED = Motor.H_.P.accent;
  const TAU = Math.PI * 2, TINTA = '#101426', CREME = '#FFF8E8', PELE = '#C98B62', UVA = '#5B2A86', MAND = '#FF8A1E', CINZA = '#8D93A6', OURO = '#FFD21F', COBALTO = '#1B3FA8';
  const elipse = (g, x, y, rx, ry, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU); g.fill(); g.globalAlpha = 1; };
  const poli = (g, c, pts, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.globalAlpha = 1; };
  const linha = (g, c, lw, pts, a = 1) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.globalAlpha = 1; };
  const forma = (g, c, pts, lw = 12, cb = TINTA) => { poli(g, c, pts); linha(g, cb, lw, [...pts, pts[0]]); };
  const oval = (g, x, y, rx, ry, c, b = 11) => { elipse(g, x, y, rx + b, ry + b, TINTA); elipse(g, x, y, rx, ry, c); };
  const bloco = (g, x, y, w, h, c, borda = 10, cb = TINTA) => { rect(g, x - borda, y - borda, w + borda * 2, h + borda * 2, cb); rect(g, x, y, w, h, c); };
  // palavra grande: encolhe sozinha para caber em `max` (margem lateral mesmo com o zoom da câmera)
  const texto = (g, s, x, y, tam, c, a = 1, borda = TINTA, max = 840) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${tam}px Geist`; const m = g.measureText(s).width; if (m > max) { tam = Math.floor(tam * max / m); g.font = `900 ${tam}px Geist`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (borda) { g.strokeStyle = borda; g.lineWidth = tam * 0.2; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); g.restore(); };
  const fim = g => vinheta(g, 0.12);
  const C = (n, fn) => { fn.claro = true; CENARIOS['tr_' + n + '_54'] = fn; };
  const zoom = (g, k, cx, cy, fn) => { g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); fn(); g.restore(); };
  const em = (g, x, y, s, fn, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); fn(); g.restore(); };
  const titulo = (g, a, b, t, d = 0.3, y = 290) => { texto(g, a, 540, y, 150, CREME); texto(g, b, 540, y + 175, 175, RED, clamp((t - d) * 6), CREME); };
  const degrade = (g, cores, y0, y1) => { const q = g.createLinearGradient(0, y0, 0, y1); cores.forEach((c, i) => q.addColorStop(i / (cores.length - 1), c)); rect(g, -300, -700, W + 600, 2800, q); };

  // ───── loja: parede turquesa, araras ao fundo, piso xadrez
  const loja = (g, t, hz = 1250, o = {}) => { degrade(g, ['#17A9B4', '#35CFC4', '#8FEBD9'], 0, hz); for (let x = -260; x < W + 300; x += 180) rect(g, x, -700, 18, hz + 700, 'rgba(255,248,232,0.12)');
    if (o.araras !== false) for (const y of [hz - 520, hz - 230]) { linha(g, TINTA, 16, [[-300, y], [1400, y]]); for (let i = 0; i < 11; i++) { const x = -150 + i * 135, c = [UVA, '#F2D13A', COBALTO, '#2FA36B', '#E85C8A'][(i + (y > hz - 300 ? 2 : 0)) % 5]; linha(g, TINTA, 7, [[x, y], [x, y + 25]]); forma(g, c, [[x - 25, y + 25], [x + 25, y + 25], [x + 58, y + 65], [x + 40, y + 190], [x - 40, y + 190], [x - 58, y + 65]], 8); } }
    rect(g, -300, hz, W + 600, 1500, '#F3E3C3'); for (let j = 0; j < 8; j++) for (let i = -3; i < 12; i++) if ((i + j) % 2 === 0) rect(g, i * 150, hz + j * 110, 150, 110, '#D9AE7C'); rect(g, -300, hz - 12, W + 600, 24, TINTA); };
  const balcao = (g, y = 1200) => { bloco(g, -200, y, 1480, 55, '#F3E3C3', 12); bloco(g, -150, y + 67, 1380, 700, UVA, 12); for (let x = -80; x < 1200; x += 250) bloco(g, x, y + 130, 170, 400, '#7440A8', 8); };

  // ───── suéter apertado: manga curta, barriga de fora, zigue-zague creme. (0,0) = centro do rosto
  const tronco = (g, tipo, cor) => {
    if (tipo === 'sueter') { forma(g, PELE, [[-105, 255], [105, 255], [122, 345], [-122, 345]], 11); circ(g, 0, 312, 8, TINTA); for (const k of [-1, 1]) { linha(g, TINTA, 70, [[k * 85, 130], [k * 168, 235]]); linha(g, PELE, 46, [[k * 120, 175], [k * 180, 290]]); linha(g, MAND, 54, [[k * 85, 130], [k * 140, 198]]); }
      forma(g, MAND, [[-88, 85], [88, 85], [122, 262], [0, 245], [-122, 262]], 13); linha(g, CREME, 17, [[-98, 170], [-65, 138], [-33, 170], [0, 138], [33, 170], [65, 138], [98, 170]]); linha(g, CREME, 11, [[-103, 215], [103, 215]]); }
    else { forma(g, cor, [[-90, 85], [90, 85], [145, 345], [-145, 345]], 13);
      if (tipo === 'casaco') { forma(g, '#B9BECD', [[-80, 85], [0, 215], [-18, 105]], 8); forma(g, '#B9BECD', [[80, 85], [0, 215], [18, 105]], 8); linha(g, TINTA, 9, [[0, 215], [0, 342]]); for (const y of [245, 295]) circ(g, 30, y, 13, TINTA); for (const k of [-1, 1]) linha(g, TINTA, 10, [[k * 45, 285], [k * 105, 270]]); }
      else if (tipo === 'uniforme') { bloco(g, 30, 150, 72, 38, CREME, 7); linha(g, TINTA, 9, [[-60, 90], [0, 160], [60, 90]]); } } };
  // ───── gente: quem = 'eu' | 'atend' | 'mulher' | 'homem' | 'f1' | 'f2'. cara = 'bem' | 'sorri' | 'susto' | 'serio' | 'estranha'
  const gente = (g, x, y, s, quem, o = {}) => em(g, x, y, s, () => { const m = o.cara || 'bem', olhar = o.olhar || 0, pele = quem === 'homem' ? '#E3AE84' : PELE;
    const roupa = o.roupa || { eu: 'sueter', atend: 'uniforme', homem: 'sueter' }[quem] || 'x', cor = { eu: CINZA, atend: '#E8418A', mulher: '#2FA36B', homem: MAND, f1: COBALTO, f2: '#F2C12E' }[quem];
    if (quem === 'mulher') forma(g, '#2A1420', [[-135, -20], [-100, -120], [0, -145], [100, -120], [135, -20], [150, 175], [75, 150], [-75, 150], [-150, 175]], 10);
    if (quem === 'atend') oval(g, 0, -140, 62, 52, '#7A2E1C', 10);
    if (o.corpo !== false) tronco(g, roupa, roupa === 'casaco' ? CINZA : cor);
    circ(g, 0, 0, 122, TINTA); circ(g, 0, 0, 110, pele);
    if (quem === 'eu') forma(g, '#231018', [[-112, -5], [-96, -80], [-35, -118], [40, -118], [98, -80], [112, -5], [55, -62], [-10, -45], [-65, -68]], 8);
    if (quem === 'homem') forma(g, '#B8481E', [[-112, -10], [-100, -85], [-50, -122], [30, -135], [95, -95], [112, -10], [80, -70], [-30, -88]], 8);
    if (quem === 'mulher') forma(g, '#2A1420', [[-110, -12], [-82, -92], [0, -116], [82, -92], [110, -12], [40, -70], [-60, -52]], 8);
    if (quem === 'atend') forma(g, '#7A2E1C', [[-112, -10], [-90, -88], [0, -118], [90, -88], [112, -10], [60, -68], [-60, -68]], 8);
    if (quem === 'f1') { forma(g, '#E8462F', [[-115, -45], [-80, -130], [0, -150], [80, -130], [115, -45]], 10); circ(g, 0, -165, 28, CREME); }
    if (quem === 'f2') forma(g, '#4A2A14', [[-112, -5], [-90, -105], [0, -130], [90, -105], [112, -5], [0, -75]], 8);
    const gr = m === 'susto';
    for (const k of [-1, 1]) { const ex = k * 44;
      if (o.fechado) linha(g, TINTA, 11, [[ex - 22, 4], [ex, -8], [ex + 22, 4]]);
      else if (gr) { const r = o.olhao || 32; circ(g, ex, -2, r + 8, TINTA); circ(g, ex, -2, r, CREME); circ(g, ex + olhar * 8, -2, 9, TINTA); } else circ(g, ex + olhar * 12, 2, 14, TINTA);
      linha(g, TINTA, 11, gr ? [[k * 18, -58], [k * 70, -50]] : m === 'serio' ? [[k * 18, -34], [k * 68, -34]] : m === 'estranha' ? [[k * 18, k > 0 ? -62 : -26], [k * 68, k > 0 ? -52 : -40]] : [[k * 18, -36], [k * 64, -40]]); }
    if (quem === 'atend' || quem === 'mulher') for (const k of [-1, 1]) circ(g, k * 112, 40, 14, OURO);
    if (m === 'sorri') { g.fillStyle = TINTA; g.beginPath(); g.arc(0, 40, 60, 0, Math.PI); g.fill(); rect(g, -45, 43, 90, 22, CREME); }
    else if (gr) oval(g, 0, 68, 25, 28, '#2A0814', 8);
    else if (m === 'serio') linha(g, TINTA, 12, [[-34, 68], [34, 68]]);
    else if (m === 'estranha') linha(g, TINTA, 11, [[-34, 76], [0, 66], [32, 56]]);
    else linha(g, TINTA, 10, [[-30, 58], [0, 74], [30, 58]]); });
  const braco = (g, pts, cor, s = 1) => { linha(g, TINTA, 76 * s, pts); linha(g, cor, 52 * s, pts); const [x, y] = pts[pts.length - 1]; circ(g, x, y, 40 * s, TINTA); circ(g, x, y, 29 * s, PELE); };

  // ───── objetos
  const sacola = (g, x, y, s, c = '#F2467A', rot = 0) => em(g, x, y, s, () => { g.strokeStyle = TINTA; g.lineWidth = 22; g.beginPath(); g.arc(0, -105, 68, Math.PI, TAU); g.stroke(); forma(g, c, [[-130, -105], [130, -105], [155, 160], [-155, 160]], 13); forma(g, MAND, [[-70, -105], [-30, -160], [10, -120], [55, -165], [75, -105]], 9); circ(g, 0, 30, 42, CREME); }, rot);
  const nota = (g, x, y, s, rot = -0.12) => em(g, x, y, s, () => { forma(g, CREME, [[-100, -145], [100, -145], [100, 145], [66, 120], [33, 145], [0, 120], [-33, 145], [-66, 120], [-100, 145]], 12); for (let i = 0; i < 5; i++) linha(g, '#7B8098', 12, [[-65, -95 + i * 40], [i % 2 ? 40 : 68, -95 + i * 40]]); for (const k of [-1, 1]) { linha(g, TINTA, 54, [[-130 * k, -150], [130 * k, 150]]); linha(g, RED, 32, [[-130 * k, -150], [130 * k, 150]]); } }, rot);
  const chave = (g, x, y, s, rot = 0) => em(g, x, y, s, () => { for (const [c, l] of [[TINTA, 58], [OURO, 32]]) { g.strokeStyle = c; g.lineWidth = l; g.beginPath(); g.arc(-90, 0, 62, 0, TAU); g.stroke(); linha(g, c, l, [[-28, 0], [160, 0]]); linha(g, c, l, [[105, 0], [105, 58]]); linha(g, c, l, [[155, 0], [155, 75]]); } }, rot);
  const foto = (g, x, y, s, rot = 0) => em(g, x, y, s, () => { bloco(g, -200, -240, 400, 490, CREME, 13); g.save(); g.beginPath(); g.rect(-170, -210, 340, 360); g.clip(); rect(g, -170, -210, 340, 360, '#F2C12E'); circ(g, 0, -55, 175, '#FFE680'); gente(g, 0, -45, 0.82, 'eu', { cara: 'sorri', roupa: 'casaco' }); g.restore(); g.strokeStyle = TINTA; g.lineWidth = 9; g.strokeRect(-170, -210, 340, 360); linha(g, COBALTO, 10, [[-90, 195], [-45, 180], [0, 205], [45, 182], [95, 198]]); }, rot);
  const selo = (g, x, y, s, a, b) => em(g, x, y, s, () => { oval(g, 0, 0, 120, 120, CREME, 12); texto(g, a, 0, -45, 46, TINTA, 1, null, 200); texto(g, b, 0, 35, 105, RED, 1, null, 200); });

  // ───── casa: fachada cobalto, porta amarela; u = abertura (0..1)
  const casa = (g, t, u, dentro) => { const hz = 1330; degrade(g, ['#0B1E5C', COBALTO, '#2E6BD0'], 0, hz); for (let y = 80; y < hz; y += 105) linha(g, '#FFF8E8', 9, [[-300, y], [1400, y]], 0.1);
    rect(g, -300, hz, W + 600, 1500, '#122352'); rect(g, -300, hz - 10, W + 600, 20, TINTA);
    const x = 250, y = 640, w = 580, h = hz - y; bloco(g, x - 30, y - 30, w + 60, h + 30, CREME, 12); bloco(g, x, y, w, h, '#FFC24A', 8);
    if (u > 0) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); glow(g, 540, 780, 420, CREME, 0.6); dentro && dentro(); g.restore(); }
    const lw = w * (1 - u * 0.88); bloco(g, x, y, lw, h, '#F2B51E', 9); if (u < 0.3) { for (const [py, ph] of [[y + 60, 230], [y + 360, 250]]) bloco(g, x + 70, py, lw - 140, ph, '#FFCB3D', 8); oval(g, x + lw - 75, y + 325, 30, 30, '#D9DEEA', 9); rect(g, x + lw - 82, y + 313, 14, 32, TINTA); }
    for (const k of [135, 945]) { glow(g, k, 720, 150, OURO, 0.55); bloco(g, k - 28, 690, 56, 76, '#FFF1A8', 9); } };
  const eu = (g, x, y, s, o = {}) => gente(g, x, y, s, 'eu', Object.assign({ cara: 'susto', olhar: 1, olhao: 27, roupa: 'casaco' }, o));

  // ───── cenários (no gancho o texto fica abaixo da cartela de abertura)
  C('gancho', (g, t) => { zoom(g, lerp(1, 1.04, clamp(t / 2.5)), 540, 1100, () => { loja(g, t, 1330, { araras: false }); gente(g, 285, 1180, 0.82, 'atend', { cara: 'sorri', olhar: 1 }); balcao(g, 1340); sacola(g, 590, 1225, 0.68); nota(g, 880, 1170, 0.72); }); texto(g, 'SEM NOTA?', 540, 590, 130, CREME); texto(g, 'NÃO LEVE', 540, 733, 148, RED, 1, CREME); texto(g, 'OUTRO', 540, 885, 162, RED, 1, CREME); fim(g); });
  C('sueter', (g, t) => { loja(g, t); zoom(g, lerp(1.1, 1, out(clamp(t / 0.8))), 540, 1000, () => gente(g, 540, 830 + Math.sin(t * 4) * 5, 1.45, 'eu', { cara: 'serio' })); for (const k of [-1, 1]) for (let i = 0; i < 2; i++) linha(g, TINTA, 18, [[540 + k * (330 + i * 20), 1010 + i * 110], [540 + k * (420 + i * 20), 990 + i * 130]]); titulo(g, 'SUÉTER', 'APERTADO', t, 0.3); fim(g); });
  C('fila', (g, t) => { loja(g, t, 1200); const anda = Math.sin(t * 3) * 8; [[940, 'f2', 0.55, 925], [800, 'f1', 0.65, 955], [630, 'mulher', 0.76, 990], [425, 'f2', 0.9, 1030]].forEach(([x, q, s, y], i) => gente(g, x, y + (i % 2 ? anda : -anda), s, q, { cara: 'serio', olhar: -1 })); gente(g, 200, 1070, 1.02, 'eu', { cara: 'serio', olhar: -1 }); selo(g, 850, 690, 0.95, 'DEZ', '26'); titulo(g, 'FILA', 'GRANDE', t, 0.3); fim(g); });
  C('sacola', (g, t) => { loja(g, t, 1250); const u = out(clamp((t - 0.15) / 0.7)); gente(g, 660, 870, 1.25, 'atend', { fechado: true }); balcao(g, 1180); const x = lerp(230, 440, u); sacola(g, x, 1060, 0.8, '#F2467A', lerp(-0.15, 0.05, u)); braco(g, [[840, 1120], [720, 1190], [x + 90, 1030]], '#E8418A', 1.1); titulo(g, 'NEM', 'OLHOU', t, 0.35); fim(g); });
  C('qualquer', (g, t) => { loja(g, t); zoom(g, lerp(1, 1.05, clamp(t / 1.8)), 540, 1000, () => { gente(g, 540, 900, 1.35, 'atend', { cara: 'sorri' }); for (const k of [-1, 1]) braco(g, [[540 + k * 150, 1100], [540 + k * 300, 1180], [540 + k * 390, 1030]], '#E8418A', 1.2); }); balcao(g, 1320); titulo(g, 'QUALQUER', 'UM', t, 0.3); fim(g); });
  C('igual', (g, t) => { loja(g, t, 1330); gente(g, 540, 755, 0.85, 'atend', { cara: 'sorri' }); const u = out(clamp(t / 0.5)); sacola(g, lerp(80, 235, u), 1140, 0.9); sacola(g, lerp(1000, 845, u), 1140, 0.9); for (const y of [1105, 1190]) { linha(g, TINTA, 68, [[470, y], [610, y]]); linha(g, CREME, 40, [[470, y], [610, y]]); } titulo(g, 'IGUAL', 'POR IGUAL', t, 0.45); fim(g); });
  C('casaco', (g, t) => { loja(g, t, 1330, { araras: false }); glow(g, 540, 1000, 560, CREME, 0.8); em(g, 540, 900, lerp(1.55, 1.7, out(clamp(t / 1.5))), () => { g.strokeStyle = TINTA; g.lineWidth = 13; g.beginPath(); g.arc(0, -135, 32, Math.PI, TAU * 1.1); g.stroke(); linha(g, TINTA, 15, [[-100, -55], [0, -105], [100, -55]]); for (const k of [-1, 1]) { linha(g, TINTA, 82, [[k * 80, -40], [k * 165, 190]]); linha(g, CINZA, 58, [[k * 80, -40], [k * 165, 190]]); } em(g, 0, -145, 1, () => tronco(g, 'casaco', CINZA)); }); [[180, 760], [900, 820], [200, 1170], [890, 1180]].forEach(([x, y], i) => { const r = (46 + Math.sin(t * 6 + i * 2) * 10) * clamp((t - i * 0.15) * 5); forma(g, OURO, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28], [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], 8); }); titulo(g, 'CASACO', 'PERFEITO', t, 0.45); fim(g); });
  const provador = (g, t, ab, fn) => { loja(g, t, 1360, { araras: false }); bloco(g, 190, 640, 700, 720, '#BFF3EA', 14); g.save(); g.beginPath(); g.rect(190, 640, 700, 720); g.clip(); fn(); g.restore();
    for (const k of [-1, 1]) { const x0 = 540 + k * 370, x1 = 540 + k * lerp(0, 285, ab); forma(g, UVA, [[x0, 650], [x1, 650], [x1 + k * 18, 1340], [x0, 1340]], 12); for (let i = 1; i < 4; i++) { const x = lerp(x0, x1, i / 4); linha(g, '#7C47B5', 16, [[x, 675], [x + Math.sin(i) * 12, 1315]]); } } linha(g, TINTA, 36, [[140, 640], [940, 640]]); linha(g, OURO, 18, [[140, 640], [940, 640]]); };
  C('provador', (g, t) => { provador(g, t, out(clamp((t - 0.1) / 0.8)), () => gente(g, 540, 870, 1.3, 'eu', { cara: 'sorri', roupa: 'casaco' })); titulo(g, 'NO', 'PROVADOR', t, 0.3); fim(g); });
  C('bolso', (g, t) => { loja(g, t, 1450, { araras: false }); em(g, 520, 390, 3.1, () => tronco(g, 'casaco', CINZA)); const u = out(clamp((t - 0.15) / 0.9)), y = lerp(1230, 880, u); braco(g, [[1150, 1300], [880, y + 150], [720, y + 35]], CINZA, 1.7); glow(g, 520, y, 270, OURO, 0.55 * u); chave(g, 520, y, 1.5, -0.35 + Math.sin(t * 5) * 0.06); titulo(g, 'NO BOLSO,', 'UMA CHAVE', t, 0.35); fim(g); });
  C('foto', (g, t) => { loja(g, t, 1360); const u = out(clamp(t / 0.6)), y = lerp(1450, 955, u); glow(g, 540, 970, 500, CREME, 0.6); foto(g, 540, y, 1.3, lerp(0.35, -0.07, u)); for (const k of [-1, 1]) { circ(g, 540 + k * 255, y + 250, 62, TINTA); circ(g, 540 + k * 255, y + 250, 49, PELE); } titulo(g, 'UMA FOTO', 'MINHA', t, 0.35); fim(g); });
  C('nunca', (g, t) => { loja(g, t, 1360); zoom(g, lerp(1, 1.16, out(clamp(t / 1.2))), 540, 960, () => foto(g, 540, 955, 1.3, -0.07)); texto(g, '?', 130, 830, 230, OURO, clamp((t - 0.35) * 4), TINTA, 200); texto(g, '?', 950, 1130, 230, OURO, clamp((t - 0.55) * 4), TINTA, 200); titulo(g, 'NUNCA', 'TIREI', t, 0.35); fim(g); });
  C('balcao', (g, t) => { loja(g, t, 1250); gente(g, 800, 900, 1.05, 'atend', { cara: 'serio', olhar: -1 }); eu(g, lerp(170, 320, out(clamp(t / 1.2))), 930, 1.1, { olhao: 26 }); balcao(g, 1210); chave(g, 570, 1180, 0.6, 0.1); titulo(g, 'FUI', 'DEVOLVER', t, 0.35); fim(g); });
  C('naoexiste', (g, t) => { loja(g, t, 1250); zoom(g, lerp(1, 1.07, out(clamp(t / 1.6))), 540, 950, () => { gente(g, 500, 930, 1.55, 'atend', { cara: 'serio' }); braco(g, [[760, 1270], [900, 1150], [895, 940 + Math.sin(t * 9) * 25]], '#E8418A', 1.2); }); balcao(g, 1330); titulo(g, 'TROCA DE TROCA', 'NÃO EXISTE', t, 0.5); fim(g); });
  C('disse', (g, t) => { loja(g, t, 1350); zoom(g, lerp(1, 1.12, clamp(t / 1.2)), 540, 960, () => gente(g, 540, 940, 2.2, 'atend', { cara: 'sorri' })); titulo(g, 'ELA', 'DISSE', t, 0.15); fim(g); });
  C('chaveerrada', (g, t) => { casa(g, t, 0); const tr = t > 0.7 ? Math.sin(t * 34) * 0.12 * clamp(2 - t * 0.7) : 0, x = lerp(300, 535, out(clamp(t / 0.7))); braco(g, [[-80, 1290], [x - 190, 1000]], CINZA, 1.4); chave(g, x, 965, 1.05, tr); texto(g, 'X', 920, 960, 230, RED, clamp((t - 0.9) * 5), CREME, 200); titulo(g, 'A CHAVE', 'NÃO ERA MINHA', t, 0.45); fim(g); });
  C('abriu', (g, t) => { const u = out(clamp((t - 0.15) / 0.8)); casa(g, t, u, () => gente(g, 600, 900, 1.15, 'mulher', { cara: 'bem' })); eu(g, 150, 1160, 0.75, { cara: 'bem' }); titulo(g, 'A MINHA', 'MULHER ABRIU', t, 0.35); fim(g); });
  C('estranhou', (g, t) => { zoom(g, lerp(1, 1.18, out(clamp(t / 0.9))), 560, 920, () => casa(g, t, 1, () => gente(g, 570, 920, 1.35, 'mulher', { cara: 'estranha' }))); titulo(g, 'E', 'ESTRANHOU', t, 0.15); fim(g); });
  C('pois', (g, t) => { casa(g, t, 1, () => gente(g, 575, 920, 1.4, 'mulher', { cara: 'estranha', olhar: -1 })); eu(g, 140, 1170, 0.78); titulo(g, 'POIS', 'NÃO?', t, 0.2); fim(g); });
  const dois = (g, t, k, olhar = 0) => casa(g, t, 1, () => { const hx = lerp(950, 690, out(clamp(k))); for (const j of [-1, 1]) { linha(g, TINTA, 84, [[hx + j * 55, 1180], [hx + j * 62, 1335]]); linha(g, '#3A3F66', 60, [[hx + j * 55, 1180], [hx + j * 62, 1335]]); } gente(g, hx, 830, 1.0, 'homem', { cara: 'serio', olhar: -1 }); gente(g, 440, 1010, 0.95, 'mulher', { cara: 'estranha', olhar }); });
  C('atras', (g, t) => { zoom(g, lerp(1, 1.08, clamp(t / 1.2)), 600, 900, () => dois(g, t, (t - 0.2) / 0.9, 1)); titulo(g, 'ATRÁS', 'DELA', t, 0.25); fim(g); });
  C('meusueter', (g, t) => { casa(g, t, 1, () => zoom(g, lerp(1, 1.08, out(clamp(t / 1.6))), 540, 1000, () => gente(g, 565, 790, 1.55, 'homem', { cara: 'serio' }))); titulo(g, 'O MEU', 'SUÉTER', t, 0.5); fim(g); });
  C('homem', (g, t) => { dois(g, t, 1); eu(g, 135, 1180, 0.72); titulo(g, 'UM', 'HOMEM', t, 0.35); fim(g); });
  C('sorriu', (g, t) => { casa(g, t, 1, () => zoom(g, lerp(1, 1.12, out(clamp(t / 1.3))), 560, 900, () => gente(g, 565, 890, 1.6, 'homem', { cara: t > 0.4 ? 'sorri' : 'serio' }))); titulo(g, 'ELE', 'SORRIU', t, 0.4); fim(g); });
  C('obrigado', (g, t) => { casa(g, t, 1, () => gente(g, 565, 880 + Math.sin(clamp(t / 0.9) * Math.PI) * 45, 1.55, 'homem', { cara: 'sorri', fechado: true })); titulo(g, 'E DISSE:', 'OBRIGADO', t, 0.01); fim(g); });
  C('serviu', (g, t) => { casa(g, t, 1, () => zoom(g, lerp(1.1, 1, out(clamp(t / 1))), 560, 1000, () => { gente(g, 565, 830, 1.5, 'homem', { cara: 'sorri' }); for (const k of [-1, 1]) braco(g, [[565 + k * 230, 1210], [565 + k * 105, 1130]], MAND, 1.0); })); titulo(g, 'SERVIU', 'DIREITINHO', t, 0.45); fim(g); });
  // arte da capa (sem texto): o homem de suéter apertado sorrindo na porta, a chave em primeiro plano
  C('capaarte', g => { g.save(); g.translate(0, 110); casa(g, 0.4, 1, () => gente(g, 570, 960, 1.5, 'homem', { cara: 'sorri' })); g.restore(); sacola(g, 175, 1415, 0.82, '#F2467A', -0.1); chave(g, 800, 1450, 1.15, -0.35); });

  // ───── som: caixa, sino da loja, burburinho, cortina, chave e porta, sintetizados aqui
  const ant = window.SfxExtra;
  window.SfxExtra = function (defs, h) {
    ant && ant(defs, h); const { G, F, O, N, C: L, dec, bus } = h, vol = p => p.vol == null ? 1 : p.vol;
    const env = (q, t, a, d, pico) => { q.gain.setValueAtTime(0.0001, t); q.gain.exponentialRampToValueAtTime(pico, t + a); q.gain.exponentialRampToValueAtTime(0.0001, t + d); };
    const chiado = (t, saida, f, d, a, f2 = f * 0.6) => { const z = N(t, t + d + 0.05), bp = F('bandpass', f, 1.1), q = G(0); bp.frequency.setValueAtTime(f, t); bp.frequency.linearRampToValueAtTime(f2, t + d); env(q, t, d * 0.4, d, a); L(z, bp, q, saida); };
    const toque = (t, saida, f, a, d, tipo = 'sine') => { const o = O(tipo, f, t, t + d * 5), q = G(0); dec(q.gain, t, 0.003, a, d); L(o, q, saida); };
    defs.trBip_54 = function (t, p) { const saida = G(vol(p)), n = p.n || 2; for (let i = 0; i < n; i++) toque(t + i * 0.2, saida, 1480, 0.5, 0.035, 'triangle'); bus(saida, true); return { t, fim: t + n * 0.2 + 0.4 }; };
    defs.trSino_54 = function (t, p) { const saida = G(vol(p)); [[0, 988], [0.28, 784]].forEach(([i, f]) => { toque(t + i, saida, f, 0.45, 0.22); toque(t + i, saida, f * 2.76, 0.12, 0.08); }); bus(saida, true); return { t, fim: t + 1.5 }; };
    defs.trBurburinho_54 = function (t, p) { const saida = G(vol(p)), dur = p.dur || 2; for (let i = 0; i * 0.19 < dur; i++) chiado(t + i * 0.19, saida, 300 + (i * 211) % 600, 0.22, 0.5); bus(saida, true); return { t, fim: t + dur + 0.5 }; };
    defs.trCortina_54 = function (t, p) { const saida = G(vol(p)); chiado(t, saida, 900, 0.55, 1, 3200); for (let i = 0; i < 6; i++) toque(t + 0.05 + i * 0.07, saida, 2600 + i * 120, 0.18, 0.012, 'triangle'); bus(saida, true); return { t, fim: t + 1 }; };
    defs.trChave_54 = function (t, p) { const saida = G(vol(p)), n = p.n || 5; for (let i = 0; i < n; i++) { const s = t + i * 0.085 + (i % 3) * 0.025; toque(s, saida, 2350 + (i * 617) % 1900, 0.35, 0.03, 'triangle'); toque(s, saida, 5100 + (i * 331) % 900, 0.12, 0.015); } bus(saida, true); return { t, fim: t + n * 0.12 + 0.5 }; };
    // porta: trinco e rangido grave
    defs.trPorta_54 = function (t, p) { const saida = G(vol(p)); toque(t, saida, 170, 0.8, 0.04, 'square'); chiado(t + 0.02, saida, 2200, 0.07, 0.6); const o = O('sawtooth', 95, t + 0.15, t + 1.1), bp = F('bandpass', 620, 6), q = G(0); o.frequency.setValueAtTime(80, t + 0.15); o.frequency.linearRampToValueAtTime(150, t + 0.95); env(q, t + 0.15, 0.2, 0.8, 0.5); L(o, bp, q, saida); bus(saida, true); return { t, fim: t + 1.5 }; };
  };
})();
