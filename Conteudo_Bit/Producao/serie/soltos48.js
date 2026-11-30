// Cenários e som do Short solto 48 (Lista da ceia). Só ACRESCENTA ao Motor. Cenários lc_..._48 = cozinha abóbora e terracota, geladeira creme, folha amarela, caneta azul, lá fora índigo com chuva e o vermelho da marca nos títulos.
// Desenho próprio: lista de papel, geladeira, tia de óculos, família, travessa, caneta, porta de vidro e o homem molhado. Sem sangue; sem piscada.
(() => {
  const { CENARIOS } = Motor, W = Motor.W, { rect, circ, glow, vinheta, lerp, clamp, out } = Motor.H_, RED = Motor.H_.P.accent;
  const TAU = Math.PI * 2, TINTA = '#170A08', CREME = '#FFF6E8', PELE = '#B97852', GELO = '#F4E9D2', FOLHA = '#FFF0A8', AZUL = '#1F4FD8';
  const elipse = (g, x, y, rx, ry, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU); g.fill(); g.globalAlpha = 1; };
  const poli = (g, c, pts, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.globalAlpha = 1; };
  const linha = (g, c, lw, pts, a = 1) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.globalAlpha = 1; };
  const forma = (g, c, pts, lw = 12, cb = TINTA) => { poli(g, c, pts); linha(g, cb, lw, [...pts, pts[0]]); };
  const bloco = (g, x, y, w, h, c, borda = 10, cb = TINTA) => { rect(g, x - borda, y - borda, w + borda * 2, h + borda * 2, cb); rect(g, x, y, w, h, c); };
  // palavra grande: encolhe sozinha para caber em `max` (margem lateral mesmo com o zoom da câmera)
  const texto = (g, s, x, y, tam, c, a = 1, borda = TINTA, max = 840) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${tam}px Geist`; const m = g.measureText(s).width; if (m > max) { tam = Math.floor(tam * max / m); g.font = `900 ${tam}px Geist`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (borda) { g.strokeStyle = borda; g.lineWidth = tam * 0.2; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); g.restore(); };
  const fim = g => vinheta(g, 0.12);
  const C = (n, fn) => { fn.claro = true; CENARIOS['lc_' + n + '_48'] = fn; };
  const zoom = (g, k, cx, cy, fn) => { g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); fn(); g.restore(); };
  const em = (g, x, y, s, fn, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); fn(); g.restore(); };
  const todo = (g, c, a = 1) => rect(g, -300, -700, W + 600, 3320, c, a);
  const titulo = (g, a, b, t, d = 0.3, y = 290) => { texto(g, a, 540, y, 150, CREME); texto(g, b, 540, y + 175, 175, RED, clamp((t - d) * 6), CREME); };



  // ───── a lista: (x,y) = centro; folha 600x560 antes da escala. o = {risco 0..1, rasgo 0..1, meu 0..1 (nome em caneta azul), liso, molhada}
  const escrito = (g, s, x, y, tam, c, rot = 0, u = 1) => { if (u <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.font = `italic 800 ${tam}px Geist`; const m = g.measureText(s).width; if (u < 1) { g.beginPath(); g.rect(-m / 2 - 20, -tam, (m + 40) * u, tam * 2); g.clip(); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, 0, 0); g.restore(); };
  const lista = (g, x, y, s, t, o = {}) => em(g, x, y, s, () => { const r = o.risco == null ? 1 : o.risco, rg = o.rasgo == null ? 1 : o.rasgo;
    bloco(g, -300, -280, 600, 560, FOLHA, 13); for (let i = 0; i < 6; i++) rect(g, -265, -140 + i * 78, 530, 4, '#8FB4C8', 0.6);
    elipse(g, 0, -285, 40, 40, TINTA); elipse(g, 0, -285, 30, 30, '#2E8C74'); circ(g, -9, -294, 8, CREME, 0.8);
    escrito(g, 'CEIA', 0, -207, 76, TINTA); escrito(g, 'Cida', -120, -108, 60, TINTA, -0.02); escrito(g, 'Neca', 105, -30, 60, TINTA, 0.02);
    escrito(g, 'Lúcio', 0, 55, 100, TINTA); escrito(g, 'Beto', -130, 142, 60, TINTA, 0.015);
    const n = Math.floor(r * 9); for (let i = 0; i < n; i++) { const dy = 22 + (i * 37) % 62; linha(g, '#2A120C', 11, [[-165 + (i * 23) % 30, dy + (i % 2) * 24], [-40, dy + 12 - (i % 3) * 9], [60, dy + (i % 3) * 12], [168 - (i * 17) % 34, dy + 24 - (i % 2) * 24]], 0.88); }
    if (rg > 0) { const w = 175 * rg; forma(g, '#3A140A', [[-w, 62], [-w * 0.55, 46], [-w * 0.25, 66], [w * 0.1, 40], [w * 0.42, 60], [w, 48], [w * 0.5, 76], [w * 0.18, 68], [-w * 0.2, 88], [-w * 0.6, 70]], 7, CREME); }
    if (o.meu) escrito(g, 'Lúcio', 80, 215, 96, AZUL, -0.07, o.meu);
    if (o.molhada) for (let i = 0; i < 9; i++) { const px = -270 + (i * 197) % 540, py = -250 + ((i * 131 + t * 60) % 500); elipse(g, px, py, 11, 17, '#7FB8E8', 0.75); circ(g, px - 3, py - 5, 4, CREME, 0.9); } });
  // ───── cozinha: parede abóbora com azulejos, geladeira creme, chão xadrez
  const parede = (g, chao = 1430) => { const q = g.createLinearGradient(0, -200, 0, chao); q.addColorStop(0, '#3A0F06'); q.addColorStop(0.35, '#8A2E0C'); q.addColorStop(1, '#E27A24'); rect(g, -300, -700, W + 600, chao + 700, q);
    for (let x = -300; x < W + 300; x += 150) rect(g, x, 860, 5, chao - 860, '#FFD08A', 0.28); for (let y = 860; y < chao; y += 150) rect(g, -300, y, W + 600, 5, '#FFD08A', 0.28);
    rect(g, -300, chao, W + 600, 1400, '#2C120C'); for (let i = 0; i < 40; i++) rect(g, -300 + (i % 10) * 190 + (Math.floor(i / 10) % 2) * 95, chao + Math.floor(i / 10) * 95, 95, 95, '#4A2014'); rect(g, -300, chao - 9, W + 600, 18, TINTA); };
  const ima = (g, x, y, c) => { circ(g, x, y, 31, TINTA); circ(g, x, y, 22, c); circ(g, x - 7, y - 7, 6, CREME, 0.8); };
  const geladeira = (g, x, y, w, h) => { bloco(g, x - w / 2, y, w, h, GELO, 15); rect(g, x - w / 2 + w - 70, y, 70, h, '#D8C8A8'); rect(g, x - w / 2, y + h * 0.28, w, 16, TINTA); bloco(g, x - w / 2 + 35, y + h * 0.33, 30, h * 0.24, '#2E8C74', 9); bloco(g, x - w / 2 + 35, y + h * 0.07, 30, h * 0.15, '#2E8C74', 9); };
  const naPorta = (g, t, o = {}) => { parede(g); geladeira(g, 540, 640, 820, 1000); lista(g, 565, 1100, 0.72, t, o); ima(g, 260, 760, '#2E8C74'); ima(g, 850, 780, '#FFC21F'); ima(g, 240, 1240, '#7A2A7E'); };
  const closeLista = (g, t, o, k = 0.05, cy = 1000, s = 1.05) => { parede(g); geladeira(g, 540, 600, 1180, 1400); zoom(g, lerp(1, 1 + k, clamp(t / 2.5)), 565, 645, () => lista(g, 565, cy, s, t, o)); };
  // ───── gente. tia: (x,y) = centro do rosto. o = {susto, boca 0..1, olha, baixo}
  const tia = (g, x, y, s, t, o = {}) => em(g, x, y, s, () => { forma(g, o.cor || '#6E2466', [[-150, 110], [-70, 80], [70, 80], [150, 110], [215, 520], [-215, 520]], 13); forma(g, CREME, [[-80, 170], [80, 170], [115, 520], [-115, 520]], 9);
    circ(g, 0, -150, 80, TINTA); circ(g, 0, -150, 69, '#C9C2D6'); circ(g, 0, 0, 128, TINTA); circ(g, 0, 0, 116, o.pele || PELE); forma(g, '#C9C2D6', [[-122, -14], [-112, -92], [-50, -128], [50, -128], [112, -92], [122, -14], [74, -64], [0, -76], [-74, -64]], 10);
    for (const k of [-1, 1]) { const ox = (o.olha || 0) * 12, oy = o.baixo ? 14 : 0; if (o.susto) { elipse(g, k * 44, -6, 31, 37, TINTA); elipse(g, k * 44, -6, 24, 30, CREME); circ(g, k * 44 + ox, -4, 10, TINTA); linha(g, TINTA, 11, [[k * 18, -62], [k * 74, -78]]); } else if (o.baixo) linha(g, TINTA, 11, [[k * 24, 2], [k * 66, 6]]); else circ(g, k * 42 + ox, -4 + oy, 14, TINTA);
      g.strokeStyle = '#FFC21F'; g.lineWidth = 8; g.beginPath(); g.arc(k * 43, -3, 46, 0, TAU); g.stroke(); }
    const b = o.boca || 0; if (b > 0) { elipse(g, 0, 62, 34 + b * 8, 12 + b * 30, TINTA); elipse(g, 0, 68, 24, 6 + b * 20, '#7A1830'); } else linha(g, TINTA, 11, [[-30, 66], [30, 66]]); });
  const mao = (g, x, y, s, rot, manga = '#2E8C74') => em(g, x, y, s, () => { linha(g, TINTA, 150, [[0, 70], [0, 700]]); linha(g, manga, 122, [[0, 70], [0, 700]]); elipse(g, 0, 20, 92, 105, TINTA); elipse(g, 0, 20, 80, 93, PELE); for (let i = 0; i < 3; i++) { linha(g, TINTA, 50, [[-60, -25 + i * 44], [-104, -38 + i * 44]]); linha(g, PELE, 30, [[-60, -25 + i * 44], [-104, -38 + i * 44]]); } }, rot);
  // caneta: (x,y) = ponta
  const caneta = (g, x, y, rot, s = 1) => em(g, x, y, s, () => { forma(g, '#D8D0C0', [[0, 0], [-26, -70], [26, -70]], 9); bloco(g, -34, -430, 68, 360, AZUL, 11); bloco(g, -34, -470, 68, 40, CREME, 9); rect(g, 12, -420, 12, 210, '#8FB0FF'); }, rot);
  const escrevendo = (g, x, y, rot, s = 1) => { caneta(g, x, y, rot, s); mao(g, x + Math.sin(rot) * 260 * s, y - Math.cos(rot) * 260 * s, s, rot - Math.PI * 1.02); };
  // ───── travessa de louça com borda azul; q = 0..1 quebra
  const travessa = (g, x, y, s, rot = 0) => em(g, x, y, s, () => { elipse(g, 0, 0, 270, 96, TINTA); elipse(g, 0, 0, 256, 83, CREME); elipse(g, 0, 0, 205, 60, '#2D5BB8'); elipse(g, 0, 0, 185, 50, '#F4E9D2'); elipse(g, 0, -22, 125, 55, '#A8481C'); elipse(g, -30, -36, 55, 22, '#E08A3A'); }, rot);
  const cacos = (g, x, y, u) => { const P2 = [[-300, 20, -1], [-170, -70, 0.7], [-40, 40, -0.4], [110, -30, 0.9], [240, 50, -0.8], [320, -60, 0.5]]; P2.forEach(([dx, dy, r], i) => em(g, x + dx * u, y + dy * u - Math.sin(u * Math.PI) * (90 + i % 3 * 50), 1, () => { forma(g, CREME, [[-75, 18], [-20, -52], [66, -26], [40, 40]], 10); linha(g, '#2D5BB8', 15, [[-35, 4], [38, -14]]); }, r * u * 2)); for (let i = 0; i < 7; i++) elipse(g, x + (i - 3) * 85 * u, y + 40 + (i % 2) * 25, 40, 17, '#A8481C', u); };
  // ───── o homem molhado: (x,y) = centro do rosto. o = {boca 0..1}
  const homem = (g, x, y, s, t, o = {}) => em(g, x, y, s, () => { forma(g, '#254A52', [[-175, 125], [-70, 90], [70, 90], [175, 125], [240, 640], [-240, 640]], 13); forma(g, '#122A30', [[-62, 94], [0, 230], [62, 94]], 8);
    elipse(g, 0, 0, 132, 150, TINTA); elipse(g, 0, 0, 120, 138, '#A9B8CE'); forma(g, '#141C30', [[-135, 40], [-138, -80], [-80, -150], [20, -166], [100, -132], [140, -50], [132, 50], [102, -30], [78, 16], [56, -62], [20, -18], [-8, -78], [-48, -22], [-70, -62], [-98, 4]], 9);
    for (const k of [-1, 1]) { elipse(g, k * 46, -4, 30, 21, TINTA); circ(g, k * 46, -4, 10, '#FFF2A8'); glow(g, k * 46, -4, 38, '#FFF2A8', 0.5); }
    const b = o.boca || 0, h = 24 + b * 34; forma(g, '#2A0A18', [[-80, 48], [-40, 60], [0, 64], [40, 60], [80, 48], [52, 58 + h], [0, 66 + h], [-52, 58 + h]], 9); rect(g, -46, 63, 92, 17, CREME); for (let i = -2; i <= 2; i++) rect(g, i * 20 - 2, 63, 4, 17, TINTA);
    for (let i = 0; i < 7; i++) { const px = -110 + (i * 97) % 220, v = (t * 0.7 + i * 0.29) % 1; elipse(g, px, -70 + v * 260, 9, 16, '#BFE4FF', 0.9 * (1 - v)); } });
  const chuva = (g, t, x, y, w, h, n = 46) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let i = 0; i < n; i++) { const px = x + (i * 137) % w, py = y + ((i * 241 + t * 900) % (h + 80)) - 40; linha(g, '#BFD8FF', 5, [[px, py], [px - 12, py + 46]], 0.55); } g.restore(); };
  // porta de casa com vidro; o conteúdo de fora é recortado no vidro. Vidro: x 230..850, y 620..1420
  const entrada = (g, t, fora, folha = '#2E8C74') => zoom(g, 0.88, 540, 1520, () => { parede(g, 1520); bloco(g, 150, 520, 780, 1000, folha, 18, TINTA); bloco(g, 230, 620, 620, 800, '#232A52', 20, '#FFD08A');
    g.save(); g.beginPath(); g.rect(230, 620, 620, 800); g.clip(); const q = g.createLinearGradient(0, 620, 0, 1420); q.addColorStop(0, '#181C44'); q.addColorStop(1, '#5A6AA8'); rect(g, 230, 620, 620, 800, q); glow(g, 760, 700, 260, '#C8D8FF', 0.45); if (fora) fora(); chuva(g, t, 230, 620, 620, 800); poli(g, CREME, [[270, 620], [360, 620], [230, 900], [230, 770]], 0.14); poli(g, CREME, [[800, 620], [850, 620], [850, 700], [520, 1420], [440, 1420]], 0.08); g.restore();
    circ(g, 892, 1130, 34, TINTA); circ(g, 892, 1130, 23, '#FFC21F'); });
  const maoLista = (g, x, y, s, t, o) => { lista(g, x, y, s, t, o); for (const [dx, dy] of [[-292, 120], [-292, 180]]) { elipse(g, x + dx * s, y + dy * s, 62 * s, 32 * s, TINTA); elipse(g, x + dx * s, y + dy * s, 50 * s, 22 * s, '#A9B8CE'); } };

  // enquadramento do gancho, repetido no fim do vídeo
  const abertura = (g, t) => { parede(g); geladeira(g, 540, 905, 780, 700); lista(g, 565, 1130, 0.68, t); ima(g, 260, 985, '#2E8C74'); ima(g, 850, 1000, '#FFC21F'); };

  // ───── cenários (no gancho o texto fica abaixo da cartela de abertura)
  C('gancho', (g, t) => { zoom(g, lerp(1, 1.04, clamp(t / 2)), 565, 1130, () => abertura(g, t)); texto(g, 'NOME RISCADO?', 540, 560, 110, CREME); texto(g, 'NÃO ESCREVA', 540, 688, 122, RED, 1, CREME); texto(g, 'DE NOVO', 540, 820, 134, RED, 1, CREME); fim(g); });
  C('trinta', (g, t) => { parede(g); geladeira(g, 700, 660, 520, 950); lista(g, 710, 1000, 0.56, t); ima(g, 540, 760, '#FFC21F'); tia(g, 260, 900, 1.05, t, { olha: 1 }); titulo(g, 'HÁ TRINTA', 'ANOS', t, 0.5); fim(g); });
  C('geladeira', (g, t) => { zoom(g, lerp(1.08, 1, clamp(t / 1.5)), 565, 1100, () => naPorta(g, t)); titulo(g, 'NA PORTA DA', 'GELADEIRA', t, 0.15); fim(g); });
  C('lucio', (g, t) => { closeLista(g, t, { risco: clamp((t - 0.7) / 0.6) * 0.5, rasgo: 0 }); titulo(g, 'O NOME ERA', 'LÚCIO', t, 0.5); fim(g); });
  C('rasgou', (g, t) => { const u = clamp(t / 1.4); closeLista(g, t, { risco: 0.5 + u * 0.5, rasgo: out(clamp((t - 1.5) / 0.5)) }, 0.1); if (t < 1.6) caneta(g, 565 + Math.sin(t * 17) * 190, 1030 + Math.sin(t * 9) * 25, 0.75, 0.9); titulo(g, 'O PAPEL', 'RASGOU', t, 1.5); fim(g); });
  C('quem', (g, t) => { parede(g); bloco(g, 250, 640, 580, 640, '#E8C070', 24); bloco(g, 295, 685, 490, 550, '#232A52', 10); circ(g, 540, 900, 128, '#0E1028'); forma(g, '#0E1028', [[330, 1230], [380, 1070], [480, 1020], [600, 1020], [700, 1070], [750, 1230]], 0.1); texto(g, '?', 540, 905, 190 + Math.sin(t * 3) * 10, CREME, 1, TINTA); titulo(g, 'QUEM É', 'LÚCIO?', t, 0.3); fim(g); });
  const familia = (g, t, o) => { parede(g, 1560); bloco(g, 360, 620, 360, 260, '#232A52', 18, '#FFD08A'); chuva(g, t, 360, 620, 360, 260, 18); rect(g, 534, 620, 12, 260, '#FFD08A');
    tia(g, 215, 985, 0.8, t, Object.assign({ olha: 1 }, o)); tia(g, 865, 985, 0.8, t, Object.assign({ olha: -1, cor: '#254A52', pele: '#8A5434' }, o)); tia(g, 540, 1040, 0.86, t, Object.assign({ cor: '#2D5BB8', pele: '#D9A077' }, o)); bloco(g, -100, 1240, 1280, 80, '#7A3418', 14); rect(g, -300, 1334, W + 600, 900, '#2C120C'); };
  C('cozinha', (g, t) => { familia(g, t, {}); titulo(g, 'PERGUNTEI', 'NA COZINHA', t, 0.1); fim(g); });
  C('silencio', (g, t) => { zoom(g, lerp(1, 1.07, clamp(t / 1.8)), 540, 1020, () => familia(g, t, { baixo: 1, olha: 0 })); rect(g, -300, -700, W + 600, 2700, '#120410', 0.35 * clamp(t * 2)); titulo(g, 'NINGUÉM', 'RESPONDEU', t, 0.15); fim(g); });
  C('natal', (g, t) => { parede(g, 1560); linha(g, TINTA, 8, [[-20, 640], [270, 700], [540, 650], [810, 700], [1100, 640]]); for (let i = 0; i < 11; i++) { const x = 40 + i * 100, y = 676 + Math.sin(i * 1.15) * 24 + 20, c = ['#FFE14A', '#37D6C0', '#FF7AA8'][i % 3]; glow(g, x, y, 60, c, 0.55); elipse(g, x, y, 22, 32, TINTA); elipse(g, x, y, 15, 25, c); }
    for (const [x, c] of [[200, '#7A2A7E'], [540, '#254A52'], [880, '#7A2A7E']]) { const vazia = x === 540; bloco(g, x - 120, 800, 240, 460, '#8A4A1C', 14); bloco(g, x - 75, 850, 150, 260, '#2C120C', 8); if (!vazia) tia(g, x, 960, 0.68, t, { cor: x < 500 ? '#6E2466' : '#254A52' }); else glow(g, x, 960, 270, '#C8D8FF', 0.55 * clamp(t)); }
    bloco(g, -100, 1180, 1280, 70, CREME, 14); rect(g, -300, 1264, W + 600, 70, '#2D8C74'); for (const x of [200, 540, 880]) { elipse(g, x, 1180, 105, 28, TINTA); elipse(g, x, 1178, 92, 20, '#E8E0F0'); } titulo(g, 'FICOU DE', 'FORA?', t, 0.6); fim(g); });
  C('caneta', (g, t) => { const u = out(clamp(t / 0.8)); closeLista(g, t, {}, 0.02); escrevendo(g, lerp(900, 700, u), lerp(1500, 1200, u), 0.55); titulo(g, 'PEGUEI A', 'CANETA', t, 0.1); fim(g); });
  C('escrevi', (g, t) => { const u = clamp((t - 0.15) / 1.3); closeLista(g, t, { meu: Math.max(0.001, u) }, 0.08); escrevendo(g, lerp(525, 810, u), 1225 + (u < 1 ? Math.sin(t * 22) * 16 : 0) - u * 20, 0.6); titulo(g, 'ESCREVI', 'DE NOVO', t, 0.4); fim(g); });
  C('viu', (g, t) => { parede(g, 1560); zoom(g, lerp(1, 1.1, clamp(t / 1.2)), 540, 920, () => { tia(g, 540, 1010, 1.5, t, { susto: 1, boca: clamp(t * 2) * 0.7 }); travessa(g, 540, 1320, 1); for (const k of [-1, 1]) { elipse(g, 540 + k * 260, 1320, 54, 44, TINTA); elipse(g, 540 + k * 260, 1320, 42, 33, PELE); } }); titulo(g, 'MINHA TIA', 'VIU', t, 0.15); fim(g); });
  C('travessa', (g, t) => { parede(g, 1180); for (const k of [-1, 1]) { const q = [[540 + k * 330, 690], [540 + k * 275, 800]]; linha(g, TINTA, 130, q); linha(g, '#6E2466', 104, q); circ(g, 540 + k * 260, 845, 62, TINTA); circ(g, 540 + k * 260, 845, 50, PELE); }
    const q = clamp(t / 0.5); if (q < 1) travessa(g, 540, lerp(870, 1180, q * q), 1.15, q * 0.5); else { const u = out(clamp((t - 0.5) / 0.5)); cacos(g, 540, 1180, u); for (let i = 0; i < 8; i++) { const a = -Math.PI * (0.08 + i * 0.12); linha(g, CREME, 14, [[540 + Math.cos(a) * 260, 1160 + Math.sin(a) * 180], [540 + Math.cos(a) * (310 + u * 90), 1160 + Math.sin(a) * (215 + u * 65)]], 1 - clamp((t - 1) * 2)); } } titulo(g, 'SOLTOU A', 'TRAVESSA', t, 0.35); fim(g); });
  const falaTia = (g, t, k) => { parede(g, 1560); rect(g, -300, -700, W + 600, 2700, '#14041C', 0.4); zoom(g, lerp(1, 1 + k, clamp(t / 2.5)), 540, 1060, () => tia(g, 540, 1060, 1.7, t, { susto: 1, boca: 0.2 + Math.abs(Math.sin(t * 9)) * 0.55 })); };
  C('vinte', (g, t) => { falaTia(g, t, 0.07); titulo(g, 'FORAM', 'VINTE ANOS', t, 0.5); fim(g); });
  // caminho na chuva: estrada até a casa, vulto que se aproxima
  C('caminho', (g, t) => { const q = g.createLinearGradient(0, -200, 0, 1000); q.addColorStop(0, '#0C0E2A'); q.addColorStop(1, '#6A5A9A'); rect(g, -300, -700, W + 600, 2700, q); rect(g, -300, 870, W + 600, 1500, '#151C36'); forma(g, '#4A5580', [[500, 875], [580, 875], [1150, 1900], [-70, 1900]], 12);
    em(g, 540, 880, 1, () => { forma(g, '#8A2E0C', [[-130, -130], [0, -235], [130, -130]], 10); bloco(g, -105, -130, 210, 130, '#E27A24', 10); bloco(g, -28, -80, 56, 80, '#FFE14A', 8); }); glow(g, 540, 840, 260, '#FFB52E', 0.4);
    for (let i = 0; i < 6; i++) { const v = i / 6, y = 940 + v * v * 420; elipse(g, 540 + (i % 2 ? 1 : -1) * (14 + v * 70), y, 14 + v * 40, 7 + v * 18, '#BFD8FF', clamp((t - i * 0.2) * 4) * 0.8); } chuva(g, t, -100, 400, 1280, 1300, 90); titulo(g, 'O CAMINHO', 'DELE', t, 0.4); fim(g); });
  C('campainha', (g, t) => { parede(g, 1560); for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i / 3) % 1; g.globalAlpha = (1 - u) * clamp(u * 5); g.strokeStyle = CREME; g.lineWidth = 18; g.beginPath(); g.arc(540, 960, 250 + u * 200, 0, TAU); g.stroke(); g.globalAlpha = 1; } bloco(g, 330, 690, 420, 560, '#C9C2D6', 18); circ(g, 540, 900, 150, TINTA); circ(g, 540, 900, 128, '#FFC21F'); circ(g, 540, 900 + (t < 0.4 ? 8 : 0), t < 0.4 ? 78 : 92, '#B8361A'); em(g, 540, 1120, 1, () => { forma(g, TINTA, [[-50, 30], [-35, -40], [35, -40], [50, 30]], 6); rect(g, -66, 24, 132, 18, TINTA); circ(g, 0, 56, 15, TINTA); }); titulo(g, 'A CAMPAINHA', 'TOCOU', t, 0.15); fim(g); });
  C('vidro', (g, t) => { const u = out(clamp(t / 1.6)); entrada(g, t, () => homem(g, 540, lerp(1060, 940, u), lerp(1, 1.5, u), t)); titulo(g, 'PELO', 'VIDRO', t, 0.2); fim(g); });
  C('namao', (g, t) => { const u = out(clamp(t / 0.8)); entrada(g, t, () => { homem(g, 540, 760, 1.15, t); maoLista(g, 580, lerp(1650, 1035, u), 0.58, t, { meu: 1, molhada: 1 }); }); titulo(g, 'COM A LISTA', 'NA MÃO', t, 0.3); fim(g); });
  C('mesma', (g, t) => { parede(g, 1560); const u = out(clamp(t / 0.5)); lista(g, lerp(-100, 285, u), 880, 0.74, t); lista(g, lerp(1180, 795, u), 1060, 0.74, t, { molhada: 1 }); if (t > 0.5) texto(g, '=', 540, 975, 170, CREME); titulo(g, 'A MESMA', 'LISTA', t, 0.2); fim(g); });
  C('letra', (g, t) => { parede(g, 1560); const k = lerp(0.93, 0.99, out(clamp(t / 1.4))), cy = 600 + 338 * k; lista(g, 565, cy, k, t, { meu: 1, molhada: 1 }); const u = out(clamp((t - 0.35) / 0.6)); if (u > 0) { g.strokeStyle = RED; g.lineWidth = 15; g.beginPath(); g.ellipse(565 + 80 * k, cy + 212 * k, 190 * k, 76 * k, -0.07, 0, TAU * u); g.stroke(); } titulo(g, 'A MINHA', 'LETRA', t, 0.3); fim(g); });
  C('riscar', (g, t) => { closeLista(g, t, { meu: 1 }, 0.04); escrevendo(g, 650 + Math.sin(t * 15) * 150, 1205 + Math.sin(t * 8) * 14, 0.6); titulo(g, 'TENTEI', 'RISCAR', t, 0.1); fim(g); });
  C('falhou', (g, t) => { closeLista(g, t, { meu: 1 }, 0.08, 905, 0.9); for (let i = 0; i < 3; i++) if (t > i * 0.3) linha(g, '#C8B880', 8, [[520, 1055 + i * 26], [600, 1045 + i * 26]]), linha(g, '#C8B880', 8, [[650, 1058 + i * 26], [740, 1040 + i * 26]]); escrevendo(g, 750 + Math.sin(t * 6) * 40, 1105, 0.55); titulo(g, 'A CANETA', 'FALHOU', t, 0.3); fim(g); });
  C('lafora', (g, t) => { entrada(g, t, () => homem(g, 540, 930, lerp(1.45, 1.75, clamp(t / 2)), t, { boca: Math.abs(Math.sin(t * 8)) * 0.6 })); titulo(g, 'LÁ FORA,', 'ELE FALOU', t, 0.4); fim(g); });
  C('convite', (g, t) => { entrada(g, t); const u = out(clamp(t / 2.4)); glow(g, 540, 930, 700, '#8FA0E8', 0.4); zoom(g, lerp(1, 1.12, u), 540, 930, () => { homem(g, 540, 1010, 1.75, t, { boca: Math.abs(Math.sin(t * 7)) * (t < 1.8 ? 0.7 : 0.15) }); }); chuva(g, t, -100, 540, 1280, 900, 40); titulo(g, 'O', 'CONVITE', t, 0.3); fim(g); });
  // arte da capa (sem texto): o homem molhado atrás do vidro segurando a lista; parede contínua até o topo
  C('capaarte', g => zoom(g, 0.9, 540, 1520, () => { entrada(g, 0.35, () => { homem(g, 540, 850, 1.5, 0.35, { boca: 0.5 }); maoLista(g, 575, 1175, 0.62, 0.35, { meu: 1, molhada: 1 }); }); }));

  // ───── som: caneta no papel, louça quebrando, campainha de duas notas, chuva e batida molhada, sintetizados aqui
  const ant = window.SfxExtra;
  window.SfxExtra = function (defs, h) {
    ant && ant(defs, h); const { G, F, O, N, C: L, dec, bus } = h, vol = p => p.vol == null ? 1 : p.vol;
    const env = (q, t, a, d, pico) => { q.gain.setValueAtTime(0.0001, t); q.gain.exponentialRampToValueAtTime(pico, t + a); q.gain.exponentialRampToValueAtTime(0.0001, t + d); };
    const risco = (t, saida, f, d, a) => { const z = N(t, t + d + 0.05), bp = F('bandpass', f, 2.2), q = G(0); bp.frequency.linearRampToValueAtTime(f * 1.5, t + d); env(q, t, d * 0.3, d, a); L(z, bp, q, saida); };
    defs.lcCaneta_48 = function (t, p) { const saida = G(vol(p)), dur = p.dur || 1.2; for (let s = 0, i = 0; s < dur; s += 0.14, i++) risco(t + s, saida, 2600 + (i * 531) % 1500, 0.07 + (i % 3) * 0.02, 1); bus(saida, false); return { t, fim: t + dur + 0.3 }; };
    // ponta seca: arranhões curtos e cliques
    defs.lcFalha_48 = function (t, p) { const saida = G(vol(p)); for (let i = 0; i < 4; i++) { const s = t + i * 0.22; risco(s, saida, 5200, 0.05, 0.8); const o = O('square', 1500, s + 0.09, s + 0.13), q = G(0); dec(q.gain, s + 0.09, 0.001, 0.25, 0.008); L(o, q, saida); } bus(saida, false); return { t, fim: t + 1.1 }; };
    defs.lcLouca_48 = function (t, p) { const saida = G(vol(p)); const z = N(t, t + 0.5), hp = F('highpass', 1800, 0.7), q = G(0); dec(q.gain, t, 0.002, 1, 0.09); L(z, hp, q, saida); const o = O('sine', 140, t, t + 0.3), qo = G(0); dec(qo.gain, t, 0.003, 0.8, 0.07); L(o, qo, saida); for (let i = 0; i < 14; i++) { const s = t + 0.03 + (i * 0.137) % 0.65, c = O('sine', 1900 + (i * 877) % 3600, s, s + 0.3), g2 = G(0); dec(g2.gain, s, 0.002, 0.32, 0.05); L(c, g2, saida); } bus(saida, true); return { t, fim: t + 1.1 }; };
    defs.lcCampainha_48 = function (t, p) { const saida = G(vol(p)); [[0, 740], [0.5, 587]].forEach(([d, f]) => { for (const [m, a] of [[1, 0.8], [2.01, 0.25], [3.02, 0.1]]) { const s = t + d, o = O('sine', f * m, s, s + 1.3), q = G(0); dec(q.gain, s, 0.006, a, 0.35); L(o, q, saida); } }); bus(saida, true); return { t, fim: t + 1.9 }; };
    defs.lcChuva_48 = function (t, p) { const saida = G(vol(p)), dur = p.dur || 2; const z = N(t, t + dur), hp = F('highpass', 900, 0.6), lp = F('lowpass', 4200, 0.6), q = G(0); env(q, t, Math.min(0.5, dur * 0.3), dur, 0.7); L(z, hp, lp, q, saida); for (let i = 0; i < dur * 12; i++) risco(t + (i * 0.271) % dur, saida, 1500 + (i * 419) % 2000, 0.03, 0.4); bus(saida, false); return { t, fim: t + dur + 0.2 }; };
  };
})();
