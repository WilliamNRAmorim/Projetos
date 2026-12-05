// Longos novos (05/12/2026): l01 "A Vela das Almas" (âmbar e ocre) e l02 "Plantão 24 Horas" (verde-farmácia sobre azul-noite).
// Só ACRESCENTA ao Motor e é carregado apenas por longo_novo.html. Os cenários reusados ganham parâmetros que só agem quando a cena os pede
// (tom, assento, cruzSemNome, anoitecer, entardecer, luzVela, lamparina, cor...); sem eles o desenho é o original, pixel a pixel.
// Pensado para o modo horizontal (&wide=1): a ação importante fica entre y 450 e 1650 do mundo 1080x1920, na largura inteira.
// Sem sangue e sem violência: o osso é pequeno e limpo, os mortos são silhuetas, a mão no ombro é só um toque.
(() => {
  const { CENARIOS, OBJETOS, W, H, GY } = Motor, { rect, poly, circ, line, rrect, text, glow, vgrad, rgba, vinheta, rnd, lerp, clamp, out } = Motor.H_;
  const A = { breu: '#0B0704', terra: '#1C120A', terra2: '#2A1A0E', mad: '#3A2414', mad2: '#4E321C', madC: '#6A4626', ocre: '#C8892B', amb: '#E8892B', vela: '#FFC46A', cal: '#CDB48A', osso: '#EDE2C8', branco: '#E9E4D8' };
  const V = { noite: '#04070D', azul: '#0A1222', azul2: '#13203A', verde: '#2FE08A', verdeE: '#0F5A3A', branco: '#DDE8E2', amarelo: '#E3B81E', metal: '#1A2230' };
  const fase = (t, c, f) => clamp(t / Math.max(0.5, c.dur || 8)) >= f; // fração da cena (c.dur vem do motor)

  // ───────── utilidades ─────────
  const TONS = { ocre: ['#C8781E', 0.82], ocreClaro: ['#C8862E', 0.45], verde: ['#1F8A6A', 0.62], noiteVerde: ['#1A5A5A', 0.7] };
  const tonaliza = (g, c) => { if (!c.tom || !TONS[c.tom]) return; const [cor, a] = TONS[c.tom]; g.save(); g.globalCompositeOperation = 'color'; g.globalAlpha = c.tomA ?? a; g.fillStyle = cor; g.fillRect(-600, -600, W + 1200, H + 1200); g.restore(); };
  const escurece = (g, a, cor = '#000') => { if (a > 0) rect(g, -600, -600, W + 1200, H + 1200, cor, a); };
  const tabuas = (g, x0, y0, w, h, c1, c2, passo = 92, sem = 0) => { rect(g, x0, y0, w, h, c1); for (let x = x0; x < x0 + w; x += passo) { rect(g, x, y0, 5, h, c2); for (let k = 0; k < 2; k++) { const yy = y0 + rnd(x * 0.7 + k + sem) * h; g.fillStyle = 'rgba(0,0,0,0.22)'; g.beginPath(); g.ellipse(x + 30 + rnd(x + k) * 40, yy, 7, 14, 0, 0, Math.PI * 2); g.fill(); } line(g, x + 46, y0, x + 50, y0 + h, 'rgba(255,220,160,0.035)', 3); } };
  const assoalho = (g, y0, c1, c2) => { rect(g, 0, y0, W, H - y0, c1); for (let y = y0 + 18, i = 0; y < H; y += 22 + i * 7, i++) { rect(g, 0, y, W, 3, c2); for (let k = 0; k < 4; k++) rect(g, rnd(i * 4 + k) * W, y - 22 - i * 7, 3, 22 + i * 7, c2, 0.7); } };
  const chama = (g, x, y, s, t, f = 1, seed = 0) => { // chama de vela com o pé em (x, y)
    if (f <= 0.02) return; const fl = (0.86 + 0.14 * Math.sin(t * 13 + seed) * Math.sin(t * 7.3 + seed * 3)) * f;
    glow(g, x, y - 12 * s, 130 * s * f, '#FFB04A', 0.5 * f); g.fillStyle = '#FFC46A'; g.beginPath(); g.moveTo(x, y - 36 * s * fl); g.quadraticCurveTo(x + 11 * s, y - 10 * s, x, y); g.quadraticCurveTo(x - 11 * s, y - 10 * s, x, y - 36 * s * fl); g.fill();
    g.fillStyle = '#FFF4D8'; g.beginPath(); g.ellipse(x, y - 8 * s, 4 * s, 8 * s * fl, 0, 0, Math.PI * 2); g.fill(); };
  const vela = (g, x, y, t, s = 1, o = {}) => { const h = (o.h || 60) * s; rect(g, x - 7 * s, y - h, 14 * s, h, '#EFE6CF'); rect(g, x - 7 * s, y - h, 5 * s, h, 'rgba(0,0,0,0.14)'); circ(g, x + 3 * s, y - h + 6 * s, 4 * s, '#F8F0DA'); line(g, x, y - h, x, y - h - 7 * s, '#1A1410', 2 * s); if (o.acesa !== false) chama(g, x, y - h - 5 * s, s, t, o.f ?? 1, x); };
  const trapo = (g, x, y, w, h, r = 0, cor = '#B8A88A') => { g.save(); g.translate(x, y); g.rotate(r); rect(g, -w / 2, -h / 2, w, h, cor); for (let i = 0; i < 3; i++) rect(g, -w / 2, -h / 2 + (i + 0.5) * h / 3.2, w, 3, 'rgba(0,0,0,0.25)'); poly(g, [[w / 2, -h / 2], [w / 2 + 12, -h / 2 + 8], [w / 2, -h / 2 + 16]], cor); g.restore(); };
  const osso = (g, x, y, s = 1, r = 0, cor = A.osso) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(4, 16, 70, 10, 0, 0, Math.PI * 2); g.fill(); rrect(g, -46, -9, 92, 18, 9, cor); for (const sx of [-1, 1]) { circ(g, sx * 50, -8, 13, cor); circ(g, sx * 52, 8, 12, cor); } line(g, -40, 4, 40, 4, 'rgba(120,90,50,0.35)', 3); g.restore(); };
  const camisola = (g, x, y, t, s = 1, bal = 0) => { // camisolinha branca de criança pendurada num prego em (x, y)
    circ(g, x, y, 6, '#1A1410'); g.save(); g.translate(x, y); g.rotate(bal * Math.sin(t * 1.6)); g.scale(s, s); line(g, -24, 18, 0, 0, '#D8D0BE', 3); line(g, 24, 18, 0, 0, '#D8D0BE', 3);
    poly(g, [[-42, 20], [42, 20], [64, 110], [44, 116], [62, 250], [-62, 250], [-44, 116], [-64, 110]], '#E6E0D0'); poly(g, [[-42, 20], [-10, 20], [-20, 250], [-62, 250], [-44, 116], [-64, 110]], 'rgba(120,90,50,0.18)'); rrect(g, -16, 18, 32, 14, 7, '#C8BEA8'); for (let i = 0; i < 6; i++) line(g, -58 + i * 23, 244, -56 + i * 23, 256, '#D8D0BE', 4); g.restore(); };
  const banco = (g, x, y = GY, s = 1, tipo = 'banco') => { // assento baixo sob uma pose "sentada" (sem ele o personagem flutua)
    if (tipo === 'pedra') { g.fillStyle = '#5A4028'; g.beginPath(); g.ellipse(x, y - 52 * s, 110 * s, 62 * s, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(255,200,120,0.18)'; g.beginPath(); g.ellipse(x - 20 * s, y - 80 * s, 60 * s, 22 * s, 0, 0, Math.PI * 2); g.fill(); return; }
    if (tipo === 'cadeira') { rect(g, x - 70 * s, y - 380 * s, 14 * s, 380 * s, A.mad2); rect(g, x + 56 * s, y - 380 * s, 14 * s, 380 * s, A.mad2); for (let i = 0; i < 3; i++) rect(g, x - 70 * s, y - (370 - i * 60) * s, 140 * s, 12 * s, A.mad2); }
    if (tipo === 'balanco') { g.strokeStyle = A.mad; g.lineWidth = 12 * s; g.beginPath(); g.arc(x, y - 260 * s, 270 * s, Math.PI * 0.36, Math.PI * 0.64); g.stroke(); rect(g, x - 76 * s, y - 420 * s, 14 * s, 300 * s, A.mad2); rect(g, x + 62 * s, y - 420 * s, 14 * s, 300 * s, A.mad2); for (let i = 0; i < 4; i++) rect(g, x - 76 * s, y - (410 - i * 50) * s, 152 * s, 10 * s, A.mad2); }
    rect(g, x - 92 * s, y - 128 * s, 184 * s, 20 * s, A.madC); rect(g, x - 92 * s, y - 112 * s, 184 * s, 6 * s, 'rgba(0,0,0,0.3)'); for (const k of [-1, 1]) { rect(g, x + k * 78 * s - 7 * s, y - 110 * s, 14 * s, 110 * s, A.mad); } };
  const assentos = (g, c) => { for (const a of c.assento || []) banco(g, a.x * W, a.y ?? GY, a.escala || 1, a.tipo || 'banco'); };
  // embrulha um cenário existente: rota alternativa (quando a cena pede) + extras + assentos + tom. Sem as chaves novas, chama o original intacto.
  const embrulha = (nome, extra, rota) => { const orig = CENARIOS[nome]; if (!orig) return; const f = (g, t, c = {}) => { const alt = rota && rota(c); if (alt) alt(g, t, c); else orig(g, t, c); if (extra) extra(g, t, c); assentos(g, c); if (!alt) tonaliza(g, c); }; Object.assign(f, orig); CENARIOS[nome] = f; };

  // ───────── silhuetas: encapuzado (adulto ou criança) e motorista de capa amarela ─────────
  // Pés em (x, y). s = escala (1 = 640 px de altura no adulto). dir 1 = olha para a direita, -1 esquerda, 0 = de frente.
  function encap(g, x, y, s, t, o = {}) {
    const dir = o.dir ?? 1, d = dir || 1, cri = o.crianca, robe = o.cor || '#E2DACB', somb = 'rgba(70,40,10,0.28)', pele = '#D6CDBE', bob = o.anda ? Math.abs(Math.sin(t * 3.2 + (o.seed || 0))) * 6 : 0;
    g.save(); g.globalAlpha = o.alfa ?? 1; g.translate(x, y - bob * s); g.scale(s * (dir < 0 ? -1 : 1), s);
    if (!o.semSombra) { g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(0, 2 + bob, 110, 16, 0, 0, Math.PI * 2); g.fill(); }
    const sh = cri ? -400 : -440, hem = cri ? -96 : -6, hw = cri ? 92 : 122, hy = cri ? -478 : -520, hr = cri ? 74 : 66;
    if (cri) { for (const k of [-1, 1]) { line(g, k * 22, hem, k * 24, -16, pele, 16); g.fillStyle = pele; g.beginPath(); g.ellipse(k * 24 + 10, -8, 22, 10, 0, 0, Math.PI * 2); g.fill(); } } // pés descalços
    const rg = g.createLinearGradient(0, sh, 0, hem); rg.addColorStop(0, robe); rg.addColorStop(0.55, o.escuro ? '#8A7C64' : '#C9BEA8'); rg.addColorStop(1, '#6A5A44'); poly(g, [[-62, sh], [62, sh], [hw, hem], [hw * 0.4, hem + 8], [-hw * 0.3, hem + 4], [-hw, hem]], rg); poly(g, [[-62, sh], [-14, sh], [-34, hem + 4], [-hw, hem]], somb);
    for (let i = 0; i < 3; i++) line(g, -30 + i * 30, sh + 60, -40 + i * 38, hem - 10, 'rgba(60,35,10,0.18)', 4);
    if (o.inclina) g.rotate(0); const inc = o.inclina || 0;
    g.save(); g.translate(0, sh); g.rotate(inc); g.translate(0, -sh);
    poly(g, [[-78, sh - 20], [78, sh - 20], [70, sh + 40], [-70, sh + 40]], robe); // capa dos ombros
    g.fillStyle = robe; g.beginPath(); g.ellipse(0, hy, hr, hr * 1.22, 0, 0, Math.PI * 2); g.fill(); poly(g, [[-hr * 0.7, hy - hr * 0.7], [-hr * 0.15, hy - hr * 1.75], [hr * 0.35, hy - hr * 0.9]], robe); // capuz fundo, com ponta
    g.fillStyle = somb; g.beginPath(); g.ellipse(-hr * 0.35, hy, hr * 0.62, hr * 1.12, 0, 0, Math.PI * 2); g.fill();
    if (!o.costas) { g.fillStyle = '#080503'; g.beginPath(); if (dir === 0) g.ellipse(0, hy + 10, hr * 0.56, hr * 0.86, 0, 0, Math.PI * 2); else g.ellipse(hr * 0.5, hy + 8, hr * 0.38, hr * 0.8, 0, 0, Math.PI * 2); g.fill(); } // não há rosto: só o fundo do capuz
    g.restore();
    const ox = 18, oy = sh + 26, mao = o.mao || 'vela', f = o.chama ?? 1;
    const braco = (tx, ty) => { line(g, ox, oy, tx, ty, robe, 40); line(g, ox, oy, tx, ty, somb, 40); circ(g, tx, ty, 15, pele); };
    if (dir === 0) { line(g, -50, oy, -14, sh + 150, robe, 38); line(g, 50, oy, 14, sh + 150, robe, 38); circ(g, -8, sh + 152, 14, pele); circ(g, 8, sh + 152, 14, pele); if (o.vela !== false) vela(g, 0, sh + 150, t, 1.3, { h: 56, f, }); }
    else if (mao === 'ombro' && o.alvo) { const tx = (o.alvo[0] - x) / (s * (dir < 0 ? -1 : 1)), ty = (o.alvo[1] - y) / s; braco(tx, ty); g.fillStyle = pele; g.beginPath(); g.ellipse(tx + 8, ty + 6, 30, 16, 0.3, 0, Math.PI * 2); g.fill(); line(g, -10, oy, 26, sh + 170, robe, 36); if (o.vela !== false) vela(g, 30, sh + 170, t, 1.2, { h: 50, f }); }
    else if (mao === 'estende' || mao === 'osso') { braco(150, sh + 110); if (mao === 'osso') osso(g, 168, sh + 104, 0.5, -0.3); line(g, -10, oy, 26, sh + 170, robe, 36); if (o.vela !== false) vela(g, 30, sh + 170, t, 1.2, { h: 50, f }); }
    else { braco(78, sh + 150); if (o.vela !== false) vela(g, 78, sh + 140, t, 1.35, { h: 58, f }); }
    g.restore();
  }
  OBJETOS.encapuzado = (g, o, u) => { const a = clamp(u / 0.5) * (o.some != null ? 1 - clamp((u - o.some) / 1.2) : 1); if (a <= 0) return; encap(g, o.x * W, o.y ?? GY, o.escala || 1, u, Object.assign({}, o, { alfa: a, inclina: o.inclina ? Math.sin(Math.min(u, 2) * 0.8) * o.inclina : 0, chama: o.brilha != null && u > o.brilha ? 1.6 : 1, alvo: o.alvo ? [o.alvo[0] * W, o.alvo[1]] : null })); };

  function motorista(g, x, y, s, t, o = {}) { // homem alto de capa amarela e boné, rosto na sombra, pingando
    const d = o.dir ?? -1, gest = o.gesto || 'neutro', capa = '#E3B81E', capaS = '#A8860F', pele = '#A7B2AE', bota = '#14161A', cab = gest === 'cabecaBaixa' ? 1 : 0;
    g.save(); g.translate(x, y); g.scale(s * (d < 0 ? -1 : 1), s);
    if (!o.vidro) { g.fillStyle = 'rgba(40,60,40,0.45)'; g.beginPath(); g.ellipse(0, 4, 150 + 20 * Math.sin(t), 22, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(227,184,30,0.12)'; g.beginPath(); g.ellipse(10, 6, 120, 14, 0, 0, Math.PI * 2); g.fill(); }
    for (const k of [-1, 1]) { rrect(g, k * 40 - 22, -210, 44, 205, 10, bota); rrect(g, k * 40 - 24, -18, 64, 22, 8, bota); }
    const sh = -470; poly(g, [[-80, sh], [80, sh], [118, -168], [-112, -168]], capa); poly(g, [[-80, sh], [-30, sh], [-60, -168], [-112, -168]], capaS); line(g, 6, sh + 20, 12, -176, 'rgba(0,0,0,0.25)', 5); for (let i = 0; i < 4; i++) circ(g, 22, sh + 60 + i * 70, 6, '#6A5208');
    rect(g, -112, -184, 230, 16, '#C9A012'); // barra da capa
    rrect(g, -60, sh - 34, 120, 52, 20, capa); // gola alta
    const hx = cab * 18, hy = -540 + cab * 26; circ(g, hx, hy, 52, pele); g.fillStyle = '#0B0E10'; g.beginPath(); g.ellipse(hx + 4, hy - 4, 54, 50, 0, 0, Math.PI * 2); g.fill(); // rosto fundo na sombra
    if (o.olhos) { circ(g, hx + 22, hy + 2, 6, '#CFE8E8', 0.8); circ(g, hx - 4, hy + 2, 6, '#CFE8E8', 0.8); }
    rrect(g, hx - 56, hy - 70, 112, 44, 18, '#1C2638'); poly(g, [[hx + 30, hy - 34], [hx + 118, hy - 26], [hx + 112, hy - 14], [hx + 20, hy - 20]], '#141C2A'); // boné com aba
    const ar = (tx, ty, lado = 1) => { line(g, lado * 66, sh + 26, tx, ty, capa, 42); line(g, lado * 66, sh + 26, tx, ty, lado < 0 ? capaS : 'rgba(0,0,0,0.08)', 42); circ(g, tx, ty, 17, pele); };
    if (gest === 'mao' && o.alvo) { const tx = (o.alvo[0] - x) / (s * (d < 0 ? -1 : 1)), ty = (o.alvo[1] - y) / s; ar(-76, -200, -1); ar(tx, ty); g.fillStyle = pele; g.beginPath(); g.ellipse(tx + 10, ty, 26, 18, 0, 0, Math.PI * 2); g.fill(); }
    else if (gest === 'recebe') { ar(110, -300, -1); ar(126, -330); rect(g, 70, -400, 130, 82, '#0E1014'); rect(g, 70, -400, 130, 14, '#262A32'); }
    else if (gest === 'estende') { ar(-76, -200, -1); ar(170, -330); }
    else { ar(-76, -196 + cab * 10, -1); ar(82, -196 + cab * 10); }
    for (let i = 0; i < 7; i++) { const k = (t * 1.3 + rnd(i) * 3) % 1, px = -100 + rnd(i + 9) * 210; circ(g, px, -168 + k * 170, 4, '#BFD8E0', 0.7 * (1 - k)); } // pingos da capa
    g.restore();
  }
  OBJETOS.motorista = (g, o, u) => { const a = clamp(u / 0.5); if (a <= 0) return; const x = o.x * W, y = o.y ?? GY, s = o.escala || 1;
    g.save(); g.globalAlpha = a * (o.vidro ? 0.62 : 1); if (o.vidro) g.filter = 'saturate(0.55) brightness(0.62) blur(1.5px)';
    if (o.some != null && u > o.some) { const k = out(clamp((u - o.some) / 3)); g.beginPath(); g.rect(-200, -200, W + 400, lerp(y + 40, y - 700 * s, k) + 200); g.clip(); g.globalAlpha *= 1 - 0.5 * k; } // apaga de baixo para cima
    motorista(g, x, y, s, u, Object.assign({}, o, { alvo: o.alvo ? [o.alvo[0] * W, o.alvo[1]] : null })); g.restore();
    if (o.vidro) { g.save(); for (let i = 0; i < 26; i++) { const xx = x - 170 * s + rnd(i + 3) * 340 * s, k = (u * 0.35 + rnd(i)) % 1; line(g, xx, y - 700 * s + k * 640 * s, xx + 2, y - 700 * s + k * 640 * s + 50, 'rgba(200,230,240,0.35)', 3); } g.restore(); } };
  OBJETOS.pisca_luz = (g, o, u) => { const k = Math.floor(u * (o.hz || 11)), on = rnd(k * 1.7 + 3) > (o.corte ?? 0.35); escurece(g, on ? 0.06 : (o.forca ?? 0.55), '#02040A'); };
  OBJETOS.corte = (g, o, u, cx) => { // corte seco para outro cenário durante a fala (o.de/o.ate: palavra da legenda ou segundos)
    const de = typeof o.de === 'string' ? cx.inicio(o.de) : (o.de ?? 1), ate = typeof o.ate === 'string' ? cx.inicio(o.ate) : (o.ate ?? de + 3), uu = cx.u; if (uu < de || uu > ate || !CENARIOS[o.cenario]) return;
    g.save(); rect(g, -600, -600, W + 1200, H + 1200, '#000'); CENARIOS[o.cenario](g, uu - de, Object.assign({ dur: ate - de }, o.c || {})); const f = Math.max(0, 1 - (uu - de) / 0.12) + Math.max(0, 1 - (ate - uu) / 0.1); if (f > 0) rect(g, -600, -600, W + 1200, H + 1200, '#F2F6F4', 0.6 * clamp(f)); g.restore(); };

  // ═════════ L01 · A VELA DAS ALMAS (âmbar e ocre) ═════════
  CENARIOS.fresta_janela = (g, t, c = {}) => { // de dentro: parede de tábuas com uma fresta vertical (x 392) e a janela tapada com trapos; a luz de vela anda; c.para (fração da cena): a luz para e algo fica em frente à fresta; c.sombras: capuzes passando
    vgrad(g, 0, 1240, '#140C06', '#22150B'); tabuas(g, 0, 160, W, 1080, '#1E130A', '#0C0704', 96, 3); rect(g, 0, 0, W, 170, '#0C0704'); for (let x = 0; x < W; x += 160) rect(g, x, 120, 40, 60, '#160E07');
    assoalho(g, 1240, '#140C06', '#0A0604');
    const fx = 392, y0 = 520, y1 = 1210, parou = c.para != null && fase(t, c, c.para), p = parou ? 0.5 : ((t * 0.16 + 0.15) % 1), anda = Math.sin(p * Math.PI);
    let oc = 0; if (c.sombras) { const m = t % 3.4; oc = Math.exp(-Math.pow(m - 1.7, 2) * 10); }
    const I = (0.55 + 0.35 * anda) * (0.9 + 0.1 * Math.sin(t * 11)) * (1 - 0.75 * oc);
    rect(g, 560, 470, 460, 640, '#0C0704'); for (const [xa, xb] of [[590, 785], [795, 990]]) { tabuas(g, xa, 500, xb - xa, 580, '#2E1C0E', '#120A05', 48, xa); line(g, xa + 10, 560, xb - 10, 1020, '#120A05', 14); rect(g, xa, 560, xb - xa, 16, '#120A05'); rect(g, xa, 1004, xb - xa, 16, '#120A05'); } // janela fechada, folhas com travessa
    for (let i = 0; i < 9; i++) trapo(g, 790, 520 + i * 64, 22, 50, 0.1 * Math.sin(i), '#A8987A'); for (let i = 0; i < 6; i++) trapo(g, 600 + i * 66, 494, 54, 18, 0.05 * i, '#A8987A'); // trapos nas frestas da janela
    const off = lerp(520, -520, p); g.save(); g.globalCompositeOperation = 'lighter'; poly(g, [[fx - 2, y0], [fx + 4, y0], [fx + off + 230, H], [fx + off - 120, H]], '#FFB04A', 0.07 * I); poly(g, [[fx - 2, y0 + 120], [fx + 4, y0 + 120], [fx + off * 0.4 + 120, 1240], [fx + off * 0.4 - 60, 1240]], '#FFB04A', 0.05 * I); g.restore(); // a luz entra pela fresta e varre o chão
    glow(g, fx, (y0 + y1) / 2, 260, '#FFB04A', 0.35 * I); g.fillStyle = rgba('#FFD28A', clamp(I)); g.beginPath(); g.moveTo(fx - 3, y0); for (let y = y0; y <= y1; y += 40) g.lineTo(fx - 3 + Math.sin(y * 0.05) * 2, y); for (let y = y1; y >= y0; y -= 40) g.lineTo(fx + 5 + Math.sin(y * 0.07) * 2, y); g.fill();
    if (parou) { const k = clamp((t / Math.max(0.5, c.dur || 8) - c.para) * 6); rect(g, fx - 4, 640, 10, 360, '#050302', k); g.save(); g.globalAlpha = 0.55 * k; g.fillStyle = '#050302'; g.beginPath(); g.ellipse(fx + 40, 1560, 150, 70, 0, 0, Math.PI * 2); g.fill(); poly(g, [[fx - 10, 1250], [fx + 20, 1250], [fx + 120, 1500], [fx - 40, 1500]], '#050302'); g.restore(); } // algo parou em frente à fresta
    if (oc > 0.05) { g.save(); g.globalAlpha = 0.5 * oc; g.fillStyle = '#050302'; g.beginPath(); g.ellipse(fx + off * 0.7, 1600, 90, 150, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
    rect(g, 20, 1020, 260, 220, '#1A1009'); rect(g, 20, 1000, 260, 26, A.mad); // baú encostado na parede
    vinheta(g, 0.55);
  };

  CENARIOS.varanda_oferenda = (g, t, c = {}) => { // parapeito externo da janela à noite: pires com água e vela (c.vela = vela inteira acesa; sem ela, toco aceso); porta da casa à esquerda
    vgrad(g, 0, 440, '#040302', '#120A05'); for (let i = 0; i < 26; i++) circ(g, rnd(i) * W, rnd(i + 5) * 360, 1.5 + rnd(i) * 1.5, '#E8D8B8', 0.15 + 0.2 * rnd(i + 2));
    rect(g, 0, 380, W, 70, '#0A0603'); for (let x = 20; x < W; x += 120) rect(g, x, 440, 30, 26, '#0A0603'); // beiral com caibros
    vgrad(g, 450, 1240, '#3A2614', '#2A1A0E'); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.ellipse(rnd(i) * W, 470 + rnd(i + 3) * 740, 30 + rnd(i) * 60, 10 + rnd(i + 1) * 18, 0, 0, Math.PI * 2); g.fill(); } rect(g, 0, 1180, W, 60, '#1A1009'); // parede de pau a pique caiada e suja
    rect(g, 50, 580, 300, 660, '#0C0704'); vgrad(g, 600, 1240, '#8A5422', '#5A3414', 74, 252); glow(g, 200, 900, 380, '#FFB04A', 0.22); rect(g, 74, 600, 30, 640, '#2A1A0E'); // porta aberta com luz de lampião
    rect(g, 530, 600, 410, 400, '#0C0704'); for (const [xa, xb] of [[548, 732], [742, 922]]) { tabuas(g, xa, 616, xb - xa, 366, '#2E1C0E', '#120A05', 46, xa); line(g, xa + 8, 640, xb - 8, 960, '#120A05', 12); }
    for (let i = 0; i < 6; i++) trapo(g, 737, 630 + i * 60, 20, 46, 0.12 * Math.sin(i * 2), '#9A8A6C'); for (let i = 0; i < 6; i++) trapo(g, 560 + i * 62, 610, 50, 16, 0.06 * i, '#9A8A6C');
    rect(g, 510, 990, 450, 26, A.madC); rect(g, 510, 990, 450, 6, '#8A6238'); rect(g, 520, 1016, 430, 14, 'rgba(0,0,0,0.4)'); // parapeito
    const px = 620, py = 990; g.fillStyle = '#D8CCB0'; g.beginPath(); g.ellipse(px, py - 4, 52, 12, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(120,150,160,0.75)'; g.beginPath(); g.ellipse(px, py - 7, 38, 7, 0, 0, Math.PI * 2); g.fill(); circ(g, px + 6, py - 8, 4, '#FFD28A', 0.8); // pires com água
    vela(g, 700, py, t, 1.1, { h: c.vela ? 120 : 26 }); glow(g, 700, 900, 420, '#FFB04A', 0.2);
    assoalho(g, 1240, '#24160C', '#120A05'); rect(g, 1000, 420, 50, 820, '#1A1009'); rect(g, 1000, 420, 14, 820, '#2A1A0E');
    vinheta(g, 0.5);
  };

  CENARIOS.quarto_avo = (g, t, c = {}) => { // quarto da vovó: cama estreita de ferro, prego com a camisolinha, lata de biscoitos sob a cama; porta à esquerda com fresta; c.vela: vela acesa no criado e a lata aberta com velas pequenas
    vgrad(g, 0, 1240, '#2E1E10', '#3A2614'); for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(0,0,0,0.1)'; g.beginPath(); g.ellipse(rnd(i + 7) * W, 200 + rnd(i) * 1000, 40 + rnd(i) * 80, 12 + rnd(i) * 20, 0, 0, Math.PI * 2); g.fill(); } rect(g, 0, 0, W, 150, '#140C06'); for (let x = 60; x < W; x += 240) rect(g, x, 150, 26, 40, '#140C06');
    assoalho(g, 1240, '#22150B', '#100904');
    rect(g, 0, 470, 196, 770, '#0C0704'); rect(g, 20, 490, 150, 750, '#2A1A0E'); rect(g, 170, 490, 12, 750, '#FFB04A', 0.35 + 0.1 * Math.sin(t * 3)); glow(g, 176, 860, 160, '#FFB04A', 0.15); // porta com fresta de luz (de onde o Davi olha)
    rect(g, 760, 460, 190, 230, '#0C0704'); tabuas(g, 772, 472, 166, 206, '#2E1C0E', '#120A05', 42, 9); for (let i = 0; i < 4; i++) trapo(g, 856, 486 + i * 54, 16, 40, 0.1, '#9A8A6C'); // janelinha tapada
    camisola(g, 452, 590, t, 0.9, c.balanca ? 0.06 : 0.015);
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(840, 1240, 260, 24, 0, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 6; i++) line(g, 1000 + i * 12, 820, 1000 + i * 12, 1240, '#120C0A', 6); line(g, 994, 820, 1066, 820, '#120C0A', 12); circ(g, 994, 820, 10, '#120C0A'); // cabeceira de ferro
    rect(g, 640, 1000, 400, 86, '#5A3A1E'); for (let i = 0; i < 8; i++) rect(g, 640 + i * 50, 1000, 24, 86, '#6A4A2A'); rrect(g, 900, 960, 120, 50, 20, '#D8CCB0'); rect(g, 640, 1086, 400, 12, '#1A1009'); for (const lx of [650, 1020]) rect(g, lx, 1090, 12, 150, '#120C0A'); // cama
    if (!c.vela) { circ(g, 810, 1190, 0, '#000'); g.fillStyle = '#6A5226'; g.beginPath(); g.ellipse(810, 1196, 70, 18, 0, 0, Math.PI * 2); g.fill(); rect(g, 740, 1146, 140, 50, '#7A5E2C'); g.fillStyle = '#8A6E36'; g.beginPath(); g.ellipse(810, 1146, 70, 18, 0, 0, Math.PI * 2); g.fill(); line(g, 744, 1170, 876, 1170, 'rgba(0,0,0,0.3)', 3); } // lata de biscoitos sob a cama
    rect(g, 510, 1000, 120, 240, '#3A2414'); rect(g, 500, 990, 140, 16, A.madC); rect(g, 526, 1060, 88, 6, '#1A1009'); // criado-mudo
    if (c.vela) { vela(g, 600, 990, t, 1.1, { h: 80 }); glow(g, 600, 900, 620, '#FFB04A', 0.28); rect(g, 512, 958, 64, 32, '#7A5E2C'); g.fillStyle = '#0E0804'; g.beginPath(); g.ellipse(544, 958, 32, 8, 0, 0, Math.PI * 2); g.fill(); for (let i = 0; i < 4; i++) rect(g, 524 + i * 12, 940, 7, 22, '#EFE6CF'); poly(g, [[512, 958], [576, 958], [590, 920], [526, 914]], '#8A6E36'); } // lata aberta com velas pequenas
    else { line(g, 570, 990, 570, 930, '#1A1009', 6); line(g, 552, 950, 588, 950, '#1A1009', 6); glow(g, 300, 700, 700, '#FFB04A', 0.08); } // cruz pequena no criado
    vinheta(g, 0.5);
  };

  CENARIOS.mesa_osso = (g, t, c = {}) => { // close da mesa da cozinha: pano de prato, osso pequeno com vapor fino; as mãos da vovó entram pela direita (c.semMaos tira)
    vgrad(g, 0, 1040, '#3A2614', '#24160C'); for (let i = 0; i < 24; i++) { g.fillStyle = 'rgba(0,0,0,0.1)'; g.beginPath(); g.ellipse(rnd(i + 2) * W, 300 + rnd(i) * 700, 50 + rnd(i) * 60, 14, 0, 0, Math.PI * 2); g.fill(); }
    rect(g, 40, 560, 300, 14, A.madC); for (let i = 0; i < 4; i++) { rrect(g, 60 + i * 70, 470 + (i % 2) * 20, 50, 90 - (i % 2) * 20, 8, ['#5A4A3A', '#6A5A3A', '#4A3A2A', '#7A6040'][i]); } // prateleira com potes
    line(g, 760, 0, 760, 360, '#0C0704', 4); rrect(g, 728, 360, 64, 90, 14, '#2A1A0E'); circ(g, 760, 410, 20, '#FFD28A'); glow(g, 760, 410, 700, '#FFB04A', 0.3); // lampião pendurado
    rect(g, 0, 1040, W, H - 1040, '#1A1009');
    poly(g, [[440, 1010], [W + 40, 1010], [W + 40, 1330], [330, 1330]], '#5A3A1E'); for (let i = 0; i < 6; i++) line(g, 430 - i * 18, 1010 + i * 64, W + 40, 1010 + i * 64, 'rgba(0,0,0,0.25)', 3); rect(g, 330, 1330, W, 40, '#2A1A0E'); rect(g, 380, 1370, 30, 360, '#1A1009'); // tampo da mesa
    glow(g, 640, 1160, 420, '#FFB04A', 0.18);
    g.save(); g.translate(620, 1170); g.rotate(-0.07); rect(g, -170, -100, 340, 200, '#E2D4B4'); for (let i = -170; i < 170; i += 40) rect(g, i, -100, 16, 200, 'rgba(200,120,40,0.35)'); for (let j = -100; j < 100; j += 40) rect(g, -170, j, 340, 16, 'rgba(200,120,40,0.25)'); g.restore(); // pano de prato xadrez
    osso(g, 620, 1158, 1.05, -0.22); for (let i = 0; i < 3; i++) { g.strokeStyle = `rgba(240,230,210,${0.18 + 0.06 * Math.sin(t * 2 + i)})`; g.lineWidth = 5; g.beginPath(); for (let k = 0; k <= 12; k++) { const y = 1140 - k * 22, x = 590 + i * 30 + Math.sin(k * 0.6 + t * 1.8 + i * 2) * (6 + k * 1.6); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } // vapor fino
    rrect(g, 830, 1030, 64, 56, 12, '#C8BEA8'); g.strokeStyle = '#C8BEA8'; g.lineWidth = 8; g.beginPath(); g.arc(898, 1056, 18, -1.2, 1.2); g.stroke(); // xícara
    if (!c.semMaos) { const k = out(clamp((t - 0.8) / 1.4)), dx = (1 - k) * 360; for (const [yy, r] of [[1110, -0.1], [1236, 0.08]]) { g.save(); g.translate(820 + dx, yy); g.rotate(r); rect(g, 40, -40, 200, 80, '#7A5A3A'); rrect(g, -80, -36, 130, 72, 28, '#B98A63'); for (let i = 0; i < 4; i++) rrect(g, -120, -34 + i * 18, 60, 15, 7, '#B98A63'); line(g, -60, -20, -30, 20, 'rgba(0,0,0,0.18)', 3); g.restore(); } } // mãos grossas da vovó
    vinheta(g, 0.5);
  };

  const sombraCapuz = (g, bx, by, hx, hy, larg, a) => { const L = Math.hypot(hx - bx, hy - by), ang = Math.atan2(hy - by, hx - bx) - Math.PI / 2; g.save(); g.translate(bx, by); g.rotate(ang); g.globalAlpha = a; g.fillStyle = '#080402';
    g.beginPath(); g.moveTo(-larg * 0.05, 0); g.lineTo(larg * 0.05, 0); g.lineTo(larg * 0.42, L * 0.74); g.lineTo(larg * 0.5, L * 0.78); g.lineTo(larg * 0.36, L * 0.84); g.quadraticCurveTo(larg * 0.42, L * 0.97, 0, L * 1.04); g.quadraticCurveTo(-larg * 0.42, L * 0.97, -larg * 0.36, L * 0.84); g.lineTo(-larg * 0.5, L * 0.78); g.closePath(); g.fill(); g.restore(); };
  CENARIOS.soleira_sombras = (g, t, c = {}) => { // porta entreaberta vista de dentro; a luz das velas entra pela fresta e estende 13 sombras de capuz nas tábuas (doze altas, a última bem pequena, à direita)
    // c.soPequena: só a sombra pequena, parada na soleira; c.fecha (fração da cena): a porta bate, a luz some e a barra de ferro cai; c.camisola: camisolinha no prego balançando
    vgrad(g, 0, 1240, '#1A1009', '#24160C'); tabuas(g, 0, 140, W, 1100, '#1E130A', '#0C0704', 96, 5); rect(g, 0, 0, W, 150, '#0A0603');
    const kd = c.fecha != null ? clamp((t / Math.max(0.5, c.dur || 8) - c.fecha) * 8) : 0, aberta = 1 - out(kd), gx0 = 700, gx1 = lerp(700, 930, aberta), fl = 0.88 + 0.12 * Math.sin(t * 9) * Math.sin(t * 4.1);
    assoalho(g, 1240, '#1E1309', '#0C0704');
    rect(g, 640, 470, 320, 780, '#0A0603'); rect(g, 670, 500, 260, 740, '#050302'); // batente
    if (aberta > 0.02) { vgrad(g, 500, 1240, '#2A1608', '#6A3A14', gx0, gx1 - gx0); for (let i = 0; i < 5; i++) { const xx = gx0 + 30 + i * 46; if (xx < gx1 - 10) { glow(g, xx, 900 + (i % 2) * 30, 60, '#FFB04A', 0.5 * fl * aberta); poly(g, [[xx - 16, 1060], [xx - 12, 880], [xx, 850], [xx + 12, 880], [xx + 16, 1060]], '#1A0E06', 0.85); } } } // lá fora: capuzes e velas
    const porta = lerp(gx0, 930, 0); tabuas(g, 672, 500, Math.max(28, gx0 - 672 + (930 - gx1)), 740, '#3A2414', '#1A1009', 44, 1); void porta; // folha da porta (fecha da esquerda para a direita)
    if (kd > 0.6) { rect(g, 600, 880, 400, 30, '#141010'); for (const bx of [640, 960]) rect(g, bx - 16, 864, 32, 62, '#2A2422'); } // barra de ferro
    if (aberta > 0.02) { g.save(); g.beginPath(); g.moveTo(gx0, 1240); g.lineTo(gx1, 1240); g.lineTo(1560, 1820); g.lineTo(-480, 1820); g.closePath(); g.clip(); const lg = g.createLinearGradient(0, 1240, 0, 1800); lg.addColorStop(0, rgba('#D88A3E', 0.95 * aberta * fl)); lg.addColorStop(0.6, rgba('#8A4E22', 0.8 * aberta)); lg.addColorStop(1, rgba('#3A2010', 0.6 * aberta)); g.fillStyle = lg; g.fillRect(-600, 1240, W + 1200, 600); for (let y = 1258, i = 0; y < H; y += 22 + i * 7, i++) rect(g, -600, y, W + 1200, 4, '#2A1608', 0.45); g.restore(); rect(g, gx0, 1236, gx1 - gx0, 8, '#FFC46A', 0.8 * aberta); // a luz das velas no assoalho
      const n = c.soPequena ? 1 : 13; for (let i = 0; i < n; i++) { const ult = c.soPequena || i === 12, u = c.soPequena ? 0.6 : i / 12, bx = lerp(gx0 + 10, gx1 - 10, u), hx = c.soPequena ? 820 : lerp(40, 1060, u) + Math.sin(t * 1.3 + i) * 6, hy = ult ? 1250 + (c.soPequena ? 130 : 150) : 1600 - Math.abs(u - 0.5) * 110;
        sombraCapuz(g, bx, 1244, ult && !c.soPequena ? lerp(bx, hx, 0.5) : hx, hy, ult ? 40 : 66, 0.92 * aberta); } } // treze sombras: doze altas e uma pequena
    camisola(g, 470, 600, t, 0.85, c.camisola ? 0.09 : 0.015);
    if (aberta > 0.02) glow(g, (gx0 + gx1) / 2, 900, 520, '#FFB04A', 0.18 * aberta);
    vinheta(g, 0.55);
  };

  CENARIOS.procissao_estrada = (g, t, c = {}) => { // estrada de terra à noite, sem lua; a fila de doze encapuzados com velas e um pequeno e descalço no fim
    // c.parada (fila parada, velas apagando e acendendo), c.fimDaFila (a fila já passou, longe à direita), c.viradosCasa (todos de frente, virados para a casa), c.casa (casa à direita, porta aberta com lampião), c.vazia (estrada vazia, pingos de cera em fila, pires caído)
    vgrad(g, 0, 900, '#030201', '#1C1006'); glow(g, 760, 900, 700, '#C8781E', 0.1);
    poly(g, [[0, 860], [180, 800], [420, 840], [640, 780], [880, 830], [W, 790], [W, 930], [0, 930]], '#0A0603'); for (let i = 0; i < 9; i++) { const x = 60 + i * 128, h = 60 + rnd(i + 2) * 70; poly(g, [[x - 26, 900], [x, 900 - h], [x + 26, 900]], '#070402'); }
    vgrad(g, 900, H, '#140C05', '#080502'); for (let i = 0; i < 60; i++) { const x = rnd(i + 1) * W, y = 960 + rnd(i + 4) * 900; line(g, x, y, x - 6, y - 20 - rnd(i) * 20, '#1E1408', 4); }
    const ry = x => 1235 - (x - 400) * 0.491, rl = x => clamp(lerp(320, 50, (x + 100) / 1180), 40, 400); // estrada: centro e largura
    g.fillStyle = '#3A2412'; g.beginPath(); for (let x = -100; x <= W + 100; x += 40) g.lineTo(x, ry(x) - rl(x) / 2); for (let x = W + 100; x >= -100; x -= 40) g.lineTo(x, ry(x) + rl(x) / 2); g.closePath(); g.fill();
    for (const k of [-0.25, 0.25]) { g.strokeStyle = '#2A1A0C'; g.lineWidth = 6; g.beginPath(); for (let x = -100; x <= W + 100; x += 40) g.lineTo(x, ry(x) + rl(x) * k); g.stroke(); } // sulcos de carroça
    for (let i = 0; i < 40; i++) { const x = rnd(i + 30) * W; circ(g, x, ry(x) + (rnd(i) - 0.5) * rl(x) * 0.8, 2 + rnd(i) * 3, '#5A3A1C', 0.6); }
    if (c.casa) { const hx = 800; rect(g, hx, 760, 300, 480, '#22150B'); poly(g, [[hx - 40, 770], [hx + 140, 640], [W + 80, 770]], '#0C0704'); rect(g, hx + 30, 840, 140, 400, '#0A0603'); vgrad(g, 850, 1240, '#E8A050', '#9A5A22', hx + 40, 120); glow(g, hx + 100, 1000, 420, '#FFB04A', 0.35); poly(g, [[hx + 40, 1240], [hx + 160, 1240], [hx + 20, 1420], [hx - 220, 1420]], '#FFB04A', 0.12); } // casa com a porta aberta
    const fila = [];
    if (c.vazia) { for (let i = 0; i < 26; i++) { const x = 300 + i * 30; g.fillStyle = '#EFE2C4'; g.globalAlpha = 0.75 - i * 0.02; g.beginPath(); g.ellipse(x, ry(x) + Math.sin(i * 1.7) * 8, 6 - i * 0.12, 3, 0, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; } // pingos de cera em fila, indo embora
      g.save(); g.translate(420, 1300); g.rotate(0.5); g.fillStyle = '#D8CCB0'; g.beginPath(); g.ellipse(0, 0, 50, 14, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(0, 4, 40, 8, 0, 0, Math.PI * 2); g.fill(); g.restore(); // pires caído
      for (let i = 0; i < 70; i++) { const k = (t * 0.06 + rnd(i)) % 1; circ(g, rnd(i + 8) * W, 700 + k * 600, 2 + rnd(i) * 2, '#C8A070', 0.25 * (1 - k)); } // poeira baixando
    } else if (c.fimDaFila) { for (let i = 0; i < 12; i++) { const x = lerp(790, 975, i / 11); fila.push({ x, s: lerp(0.26, 0.15, i / 11), dir: 1 }); } }
    else if (c.viradosCasa) { for (let i = 0; i < 12; i++) { const x = lerp(250, 740, Math.pow(i / 11, 0.85)); fila.push({ x, s: lerp(0.5, 0.3, i / 11), dir: 0 }); } }
    else if (c.casa) { for (let i = 0; i < 13; i++) { const x = lerp(560, 740, i / 12); fila.push({ x, s: lerp(0.26, 0.17, i / 12), dir: 1, cri: i === 12 }); } }
    else { for (let i = 0; i < 13; i++) { const u = Math.pow(i / 12, 0.85), x = lerp(390, 965, u); fila.push({ x, s: i === 0 ? 0.36 : lerp(0.47, 0.19, u), dir: 1, cri: i === 0 }); } }
    for (let i = fila.length - 1; i >= 0; i--) { const f = fila[i], fx = f.x + (c.parada || c.viradosCasa ? 0 : (t * 6) % 40 - 20); const ch = c.parada ? clamp(0.5 + 1.4 * Math.sin(t * 1.7 + i * 1.9)) : 1;
      encap(g, fx, ry(fx), f.s, t, { dir: f.dir, crianca: f.cri, anda: !(c.parada || c.viradosCasa), seed: i, chama: ch }); }
    if (c.fimDaFila || c.casa) { for (let i = 0; i < 8; i++) { const x = 300 + i * 36; circ(g, x, ry(x), 4, '#EFE2C4', 0.5); } }
    vinheta(g, 0.55);
  };

  // cozinha da roça (tom ocre): fogão a lenha, mesa com lampião, janela tapada com trapos, cadeira da vovó (c.cadeiraX); c.fogao (brasa acesa, chama azulada), c.madrugada (só o lampião), c.osso (osso na mesa)
  function cozinhaRoca(g, t, c) {
    vgrad(g, 0, 1060, '#3A2614', '#2A1A0E'); for (let i = 0; i < 36; i++) { g.fillStyle = 'rgba(0,0,0,0.1)'; g.beginPath(); g.ellipse(rnd(i + 11) * W, 200 + rnd(i) * 820, 40 + rnd(i) * 70, 12 + rnd(i) * 16, 0, 0, Math.PI * 2); g.fill(); } rect(g, 0, 0, W, 170, '#140C06'); for (let x = 30; x < W; x += 200) rect(g, x, 170, 30, 40, '#140C06');
    rect(g, 0, 1060, W, H - 1060, '#22150B'); for (let y = 1090, i = 0; y < H; y += 30 + i * 8, i++) rect(g, 0, y, W, 3, '#140C06');
    rect(g, 20, 840, 380, 240, '#5A3A22'); for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) rect(g, 24 + k * 76 + (r % 2) * 36, 846 + r * 58, 70, 52, r % 2 ? '#62402A' : '#563620'); rect(g, 10, 820, 400, 30, '#141010'); for (const ox of [120, 270]) { g.strokeStyle = '#2A2422'; g.lineWidth = 6; g.beginPath(); g.ellipse(ox, 822, 52, 10, 0, 0, Math.PI * 2); g.stroke(); }
    rect(g, 330, 160, 44, 662, '#141010'); rrect(g, 90, 740, 90, 80, 10, '#2A2422'); // chaminé e panela
    const br = c.fogao ? 1 : 0.25; rect(g, 70, 920, 130, 90, '#0A0604'); for (let i = 0; i < 7; i++) circ(g, 90 + i * 16, 990 - (i % 2) * 6, 10, '#FF6A1A', (0.5 + 0.4 * Math.sin(t * 5 + i)) * br); glow(g, 135, 970, 260, '#FF7A2A', 0.5 * br);
    if (c.fogao) { g.fillStyle = 'rgba(120,170,255,0.75)'; g.beginPath(); g.moveTo(130, 960 - 30 * (0.8 + 0.2 * Math.sin(t * 9))); g.quadraticCurveTo(150, 975, 135, 995); g.quadraticCurveTo(115, 975, 130, 960 - 30 * (0.8 + 0.2 * Math.sin(t * 9))); g.fill(); osso(g, 140, 994, 0.45, 0.1, '#F2E8D2'); } // chama azulada sobre o osso nas brasas
    rect(g, 470, 420, 230, 290, '#0C0704'); for (const [xa, xb] of [[482, 582], [588, 688]]) tabuas(g, xa, 432, xb - xa, 266, '#2E1C0E', '#120A05', 50, xa); for (let i = 0; i < 5; i++) trapo(g, 585, 444 + i * 52, 16, 40, 0.1 * Math.sin(i), '#9A8A6C'); for (let i = 0; i < 4; i++) trapo(g, 494 + i * 56, 426, 46, 14, 0.06 * i, '#9A8A6C'); // janela tapada com trapos
    rect(g, 760, 520, 290, 14, A.madC); for (let i = 0; i < 4; i++) rrect(g, 780 + i * 66, 444 + (i % 2) * 22, 48, 76 - (i % 2) * 22, 8, ['#5A4A3A', '#6A5A3A', '#4A3A2A', '#7A6040'][i]); for (let i = 0; i < 3; i++) { line(g, 800 + i * 90, 560, 800 + i * 90, 600, '#140C06', 3); circ(g, 800 + i * 90, 640, 34, '#2A2422'); } // prateleira e panelas penduradas
    const cx = (c.cadeiraX ?? 0.73) * W; banco(g, cx, GY, 0.92, 'cadeira');
    rect(g, 540, 980, 220, 20, A.madC); rect(g, 550, 1000, 200, 10, '#2A1A0E'); for (const lx of [556, 732]) rect(g, lx, 1000, 14, 240, '#2A1A0E'); // mesa
    rrect(g, 620, 900, 44, 80, 10, '#2A1A0E'); rrect(g, 626, 912, 32, 50, 12, 'rgba(255,210,140,0.5)'); circ(g, 642, 936, 10, '#FFD28A'); const lp = c.madrugada ? 0.42 : 0.3; glow(g, 642, 936, 620, '#FFB04A', lp); // lampião
    g.fillStyle = '#D8CCB0'; g.beginPath(); g.ellipse(706, 978, 34, 8, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(120,150,160,0.75)'; g.beginPath(); g.ellipse(706, 975, 24, 5, 0, 0, Math.PI * 2); g.fill(); // pires
    if (c.osso) osso(g, 586, 972, 0.42, -0.1);
    if (c.madrugada) { const gr = g.createRadialGradient(642, 936, 160, 642, 936, 900); gr.addColorStop(0, 'rgba(6,4,2,0)'); gr.addColorStop(1, 'rgba(6,4,2,0.6)'); g.fillStyle = gr; g.fillRect(-600, -600, W + 1200, H + 1200); }
    vinheta(g, 0.5);
  }
  // casa da roça por fora em ocre: c.entardecer (padrão), c.anoitecer, c.manha; c.cadeira (cadeira de balanço em c.cadeiraX)
  function rocaOcre(g, t, c) {
    const m = c.manha ? 1 : 0, an = c.anoitecer ? 1 : 0;
    vgrad(g, 0, 980, m ? '#8A7A62' : an ? '#0C0704' : '#2A1408', m ? '#F2D0A0' : an ? '#7A3A12' : '#E07A2A'); if (!m && !an) { circ(g, 200, 900, 90, '#FFC46A', 0.9); glow(g, 200, 900, 600, '#FF9A3A', 0.45); } if (m) glow(g, 860, 900, 700, '#FFF0C8', 0.5); if (an) glow(g, 160, 960, 520, '#C8501E', 0.3);
    poly(g, [[0, 900], [260, 850], [560, 900], [860, 840], [W, 880], [W, 990], [0, 990]], m ? '#5A5040' : an ? '#0A0603' : '#3A1E0C'); for (let i = 0; i < 6; i++) { const x = 40 + i * 190, h = 70 + rnd(i + 5) * 60; poly(g, [[x - 30, 960], [x, 960 - h], [x + 30, 960]], m ? '#4A4232' : '#1A0E06'); }
    vgrad(g, 980, H, m ? '#B08A5A' : an ? '#2A1A0C' : '#6A3E1A', m ? '#6A5032' : '#140C06'); for (let i = 0; i < 70; i++) { const x = rnd(i) * W, y = 1000 + rnd(i + 2) * 880; line(g, x, y, x - 4, y - 16 - rnd(i) * 14, m ? '#8A6A3A' : '#2A1A0C', 4); }
    const hx = 390, hy = 700, hw = 600, par = m ? '#C8B08A' : an ? '#3A2614' : '#8A5A2E'; rect(g, hx, hy, hw, 540, par); for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(0,0,0,0.1)'; g.beginPath(); g.ellipse(hx + rnd(i + 3) * hw, hy + 40 + rnd(i) * 480, 40, 12, 0, 0, Math.PI * 2); g.fill(); }
    poly(g, [[hx - 70, hy + 10], [hx + hw / 2, hy - 180], [hx + hw + 70, hy + 10]], m ? '#6A3A22' : '#2A1008'); for (let i = 0; i < 12; i++) line(g, hx - 60 + i * 62, hy + 6, hx + hw / 2, hy - 176, 'rgba(0,0,0,0.25)', 3); rect(g, hx - 70, hy + 4, hw + 140, 16, '#1A0A04');
    const luz = an || c.noite; rect(g, hx + 70, hy + 170, 180, 370, '#120A05'); rect(g, hx + 82, hy + 182, 156, 358, luz ? '#C87A30' : '#3A2414'); if (luz) glow(g, hx + 160, hy + 360, 340, '#FFB04A', 0.35);
    rect(g, hx + 360, hy + 120, 170, 180, '#120A05'); rect(g, hx + 372, hy + 132, 146, 156, luz ? '#E8A050' : m ? '#5A4A3A' : '#2A1A0E'); for (let i = 0; i < 3; i++) trapo(g, hx + 445, hy + 150 + i * 44, 14, 34, 0.1, '#9A8A6C');
    rect(g, hx - 30, 1240, hw + 60, 24, '#1A0E06'); for (const px of [hx - 20, hx + hw + 4]) rect(g, px, hy + 10, 20, 530, '#2A1A0C'); // alpendre
    for (let i = 0; i < 6; i++) rect(g, 10 + i * 64, 1130, 12, 130, '#2A1A0C'); rect(g, 0, 1150, 380, 10, '#2A1A0C'); rect(g, 0, 1200, 380, 10, '#2A1A0C'); // cerca
    if (c.cadeira) banco(g, (c.cadeiraX ?? 0.76) * W, GY, 0.92, 'balanco');
    for (let i = 0; i < 40; i++) { const k = (t * 0.05 + rnd(i)) % 1; circ(g, rnd(i + 4) * W, 1240 - k * 500, 2 + rnd(i) * 2, m ? '#F2E0B8' : '#FFC46A', 0.2 * (1 - k)); } // poeira no ar
    vinheta(g, m ? 0.35 : 0.5);
  }

  embrulha('cozinha', null, c => c.tom === 'ocre' ? cozinhaRoca : null);
  embrulha('roca_fora', null, c => c.tom === 'ocre' ? rocaOcre : null);
  embrulha('quarto_roca', (g, t, c) => { // c.luzVela: faixa de luz amarela que anda na parede (a procissão passa lá fora); c.lamparina: só uma lamparina no chão
    if (c.luzVela) { const p = (t * 0.12) % 1; g.save(); g.globalCompositeOperation = 'lighter'; poly(g, [[lerp(-200, 1100, p), 140], [lerp(-60, 1240, p), 140], [lerp(-160, 1140, p) + 60, 1240], [lerp(-300, 1000, p) + 60, 1240]], '#FFB04A', 0.16); g.restore(); glow(g, lerp(-130, 1170, p), 500, 260, '#FFC46A', 0.16); }
    if (c.lamparina) { const gr = g.createRadialGradient(560, 1120, 120, 560, 1120, 1000); gr.addColorStop(0, 'rgba(4,3,2,0.1)'); gr.addColorStop(1, 'rgba(4,3,2,0.72)'); g.fillStyle = gr; g.fillRect(-600, -600, W + 1200, H + 1200); rect(g, 520, 1180, 80, 60, '#2A1A0E'); rrect(g, 540, 1130, 40, 54, 10, '#4A3A2A'); chama(g, 560, 1132, 0.9, t, 1, 4); glow(g, 560, 1100, 520, '#FFB04A', 0.25); }
  });
  embrulha('rio_noite', (g, t, c) => { if (c.entardecer) { glow(g, 800, 900, 900, '#FF9A3A', 0.25); vgrad(g, 0, 300, 'rgba(20,10,4,0.55)', 'rgba(20,10,4,0)'); } });
  embrulha('campo_manha');
  embrulha('cemiterio_noite', (g, t, c) => { // c.cruzSemNome: cruz pequena de madeira, sem nome, flores frescas e terra limpa; c.anoitecer: céu caindo, luz de vela distante na estrada
    if (c.anoitecer) { vgrad(g, 0, 1100, 'rgba(10,6,3,0.7)', 'rgba(60,24,6,0.35)'); rect(g, 0, 1000, W, H - 1000, '#0A0603', 0.45); const f = 0.7 + 0.3 * Math.sin(t * 7); glow(g, 960, 990, 120, '#FFB04A', 0.6 * f); circ(g, 960, 990, 5, '#FFD28A', f); }
    if (c.cruzSemNome) { const x = 720, y = 1262; g.fillStyle = c.anoitecer ? '#3A2A1A' : '#7A5A3A'; g.beginPath(); g.ellipse(x, y + 10, 170, 34, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.08)'; g.beginPath(); g.ellipse(x - 20, y, 120, 16, 0, 0, Math.PI * 2); g.fill(); // terra limpa, varrida
      rect(g, x - 9, y - 190, 18, 200, '#5A3A1E'); rect(g, x - 58, y - 150, 116, 16, '#5A3A1E'); rect(g, x - 9, y - 190, 6, 200, 'rgba(0,0,0,0.2)');
      for (let i = 0; i < 9; i++) { const fx = x - 70 + i * 17, fy = y - 6 - (i % 3) * 8; line(g, fx, fy + 20, fx + (i % 2 ? 4 : -4), fy, '#4A5A2A', 3); circ(g, fx + (i % 2 ? 4 : -4), fy, 8, ['#F2E6C8', '#FFB04A', '#E8D8B0'][i % 3]); } } // flores frescas
  });

  // ═════════ L02 · PLANTÃO 24 HORAS (verde-farmácia sobre azul-noite) ═════════
  const cruzVerde = (g, x, y, s, on, cor = V.verde) => { const c0 = on ? cor : '#0E2A20'; rect(g, x - 26 * s, y - 70 * s, 52 * s, 140 * s, c0); rect(g, x - 70 * s, y - 26 * s, 140 * s, 52 * s, c0); if (on) { glow(g, x, y, 260 * s, cor, 0.45); rect(g, x - 14 * s, y - 58 * s, 28 * s, 116 * s, '#C8FFE4', 0.5); rect(g, x - 58 * s, y - 14 * s, 116 * s, 28 * s, '#C8FFE4', 0.5); } };
  const piscaCruz = (t, c) => c.cruz === 'pisca' ? !((t > 0.6 && t < 0.85) || (t > 1.25 && t < 1.5) || (t > 1.9 && t < 2.15)) : c.cruz !== 'apagada' && !c.manha;
  const gotas = (g, t, x0, y0, w, h, n = 90) => { for (let i = 0; i < n; i++) { const x = x0 + rnd(i + 1) * w, y = y0 + rnd(i + 7) * h, r = 2 + rnd(i + 3) * 5; circ(g, x, y, r, '#BFE8E0', 0.22); circ(g, x - r * 0.3, y - r * 0.3, r * 0.35, '#FFFFFF', 0.25); } for (let i = 0; i < 14; i++) { const x = x0 + rnd(i + 40) * w, k = (t * 0.12 + rnd(i + 50)) % 1, y = y0 + k * h; line(g, x, y - 80, x + 2, y, 'rgba(190,232,224,0.28)', 3); } };
  const rua = (g, t, x0, y0, w, h, manha) => { // a avenida vista pelo vidro
    vgrad(g, y0, y0 + h, manha ? '#7A8AA0' : '#03060C', manha ? '#E8C8A0' : '#0C1A2A', x0, w); for (let i = 0; i < 5; i++) { const bx = x0 + i * 230 - 30, bh = 260 + rnd(i + 2) * 220; rect(g, bx, y0 + h * 0.62 - bh, 210, bh, manha ? '#5A6478' : '#0A1220'); for (let k = 0; k < 6; k++) if (rnd(i * 6 + k) > 0.55) rect(g, bx + 26 + (k % 3) * 60, y0 + h * 0.62 - bh + 30 + Math.floor(k / 3) * 70, 32, 40, manha ? '#8A94A8' : '#3A5A7A', 0.6); }
    rect(g, x0, y0 + h * 0.62, w, h * 0.38, manha ? '#5A5A5A' : '#060A12'); for (let i = 0; i < 8; i++) line(g, x0 + rnd(i) * w, y0 + h * 0.66 + rnd(i + 1) * h * 0.3, x0 + rnd(i) * w, y0 + h, manha ? 'rgba(255,230,190,0.2)' : 'rgba(47,224,138,0.12)', 6);
    rect(g, x0 + w * 0.78, y0 + 40, 14, h * 0.6, '#04070C'); if (!manha) { glow(g, x0 + w * 0.78 + 7, y0 + 60, 200, '#BFD8FF', 0.25); } if (!manha) { g.save(); g.strokeStyle = 'rgba(170,200,220,0.25)'; g.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = x0 + rnd(i + 70) * w, y = y0 + ((t * 0.9 + rnd(i + 80)) % 1) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6, y + 34); g.stroke(); } g.restore(); } };

  CENARIOS.farmacia_vitrine = (g, t, c = {}) => { // de dentro da farmácia, de frente para a vitrine e a porta de vidro (centro), a avenida na chuva lá fora
    // c.toques (batidas no vidro), c.cruz ('pisca' | 'apagada'), c.persiana ('desce' | 'sobe' | 'meio' | 'fechada'), c.manha
    const m = c.manha, on = piscaCruz(t, c);
    vgrad(g, 0, 380, '#0A1220', '#101C30'); for (const lx of [200, 620]) { rect(g, lx, 230, 300, 22, m ? '#5A6070' : '#E8F8F0'); if (!m) glow(g, lx + 150, 260, 380, '#C8FFE8', 0.2); } // tubos fluorescentes
    rua(g, t, 0, 380, W, 860, m); if (m) { glow(g, 300, 900, 800, '#FFE0B0', 0.4); }
    g.save(); g.scale(-1, 1); text(g, 'FARMÁCIA 24 HORAS', -540, 470, 64, on ? V.verde : '#2A5A44', { align: 'center' }); g.restore(); // adesivo do vidro, visto de dentro (espelhado)
    gotas(g, t, 0, 380, W, 860, m ? 30 : 110);
    for (const x of [0, 300, 780, 1060]) rect(g, x, 380, 22, 860, V.metal); rect(g, 0, 370, W, 24, V.metal); rect(g, 0, 1226, W, 22, V.metal); rect(g, 532, 380, 16, 860, V.metal); // caixilhos e a porta dupla
    for (const hx of [506, 562]) rrect(g, hx, 740, 12, 240, 6, '#9AA8B0'); rect(g, 524, 1000, 32, 46, '#2A3442'); circ(g, 540, 1023, 7, '#9AA8B0'); // puxadores e tranca
    rect(g, 120, 700, 120, 150, '#EDEDE6'); for (let i = 0; i < 6; i++) rect(g, 136, 730 + i * 18, 80 - (i % 2) * 24, 5, '#2A3442'); text(g, 'REGRAS', 180, 722, 18, '#0A1220', { align: 'center', mono: 1, w: 700 }); for (const [a, b] of [[114, 694], [228, 694]]) rect(g, a, b, 22, 12, '#C8C0A0', 0.8); // o papel das regras colado no vidro
    cruzVerde(g, 900, 560, 0.7, on); if (on) { g.save(); g.globalCompositeOperation = 'lighter'; poly(g, [[820, 1240], [980, 1240], [1180, H], [620, H]], V.verde, 0.06); g.restore(); }
    if (c.toques) { for (let i = 0; i < c.toques; i++) { const t0 = 0.5 + i * 0.45, k = (t - t0) / 0.5; if (k > 0 && k < 1) { g.strokeStyle = `rgba(220,255,240,${0.7 * (1 - k)})`; g.lineWidth = 5; g.beginPath(); g.arc(820, 800, 20 + k * 90, 0, Math.PI * 2); g.stroke(); circ(g, 820, 800, 14, '#FFFFFF', 0.5 * (1 - k)); } } } // as batidas no vidro
    const per = c.persiana === 'desce' ? out(clamp((t - 0.5) / 2.2)) * 0.82 : c.persiana === 'sobe' ? 0.95 - out(clamp((t - 0.4) / 3)) * 0.9 : c.persiana === 'meio' ? 0.5 : c.persiana === 'fechada' ? 1 : 0;
    rect(g, 0, 330, W, 44, '#2A3140'); if (per > 0) { const ph = 860 * per; for (let y = 380; y < 380 + ph; y += 26) { rect(g, 0, y, W, 24, '#3A4252'); rect(g, 0, y + 20, W, 4, '#1A2030'); } rect(g, 0, 380 + ph - 10, W, 14, '#5A6272'); } // persiana de aço
    rect(g, 0, 1248, W, H - 1248, m ? '#8A8A80' : '#0C141E'); for (let x = 0; x < W; x += 120) line(g, x, 1248, x * 1.3 - 160, H, 'rgba(255,255,255,0.05)', 3); for (let y = 1300; y < H; y += 80) rect(g, 0, y, W, 3, 'rgba(255,255,255,0.05)'); // piso de cerâmica
    rect(g, 0, 1248, 90, 600, '#141E2C'); for (let i = 0; i < 5; i++) for (let k = 0; k < 2; k++) rect(g, 8 + k * 40, 1270 + i * 100, 32, 60, ['#2FE08A', '#DDE8E2', '#3A5A7A'][(i + k) % 3], 0.5); // ponta da gôndola
    vinheta(g, 0.5);
  };

  CENARIOS.farmacia_balcao = (g, t, c = {}) => { // prateleiras ao fundo, relógio de parede (c.relogio "HH:MM" parado | "andando"), balcão de perfil no meio (atendente à esquerda, cliente à direita)
    // c.sombra (sombra alta de capa amarela nas prateleiras da direita), c.trilhaAgua, c.maoMolhada, c.manha, c.caixaAzul, c.caixaEscura
    const m = c.manha;
    vgrad(g, 0, 1240, '#0C1424', '#101C30'); for (const lx of [140, 640]) { rect(g, lx, 150, 300, 20, m ? '#5A6070' : '#E8F8F0'); if (!m) glow(g, lx + 150, 170, 360, '#C8FFE8', 0.18); }
    for (let r = 0; r < 5; r++) { const y = 330 + r * 160; rect(g, 0, y + 120, W, 16, '#1E2A3A'); let x = 10, i = 0; while (x < W - 20) { const bw = 40 + rnd(r * 40 + i) * 60, bh = 60 + rnd(r * 40 + i + 3) * 50, cor = ['#DDE8E2', '#3A5A7A', '#2FE08A', '#C8D2CC', '#5A6A8A', '#E8EEF0'][Math.floor(rnd(r * 40 + i + 5) * 6)]; rect(g, x, y + 120 - bh, bw - 6, bh, cor, cor === '#2FE08A' ? 0.55 : 0.4); x += bw; i++; } } // prateleiras de remédio
    if (m) { g.save(); g.globalCompositeOperation = 'lighter'; poly(g, [[-200, 0], [240, 0], [700, 1240], [-200, 1240]], '#FFD8A0', 0.1); g.restore(); } else glow(g, 120, 300, 260, V.verde, 0.15);
    if (!m) { rect(g, 40, 230, 170, 70, '#06100C'); text(g, '24H', 125, 285, 58, V.verde, { align: 'center' }); glow(g, 125, 265, 200, V.verde, 0.3); }
    const rx = 540, ry = 600; circ(g, rx, ry, 92, '#0A0E14'); circ(g, rx, ry, 80, '#E8EEEA'); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; line(g, rx + Math.sin(a) * 64, ry - Math.cos(a) * 64, rx + Math.sin(a) * 74, ry - Math.cos(a) * 74, '#0A0E14', i % 3 ? 3 : 6); } // relógio de parede
    const anda = c.relogio === 'andando', [hh, mm] = (anda ? '23:42' : (c.relogio || '23:41')).split(':').map(Number), am = mm / 60 * Math.PI * 2, ah = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, as = anda ? t * Math.PI * 2 / 60 * 6 : 0.62 + Math.sin(t * 40) * 0.01 * (Math.sin(t * 3) > 0.6 ? 1 : 0);
    line(g, rx, ry, rx + Math.sin(ah) * 40, ry - Math.cos(ah) * 40, '#0A0E14', 9); line(g, rx, ry, rx + Math.sin(am) * 62, ry - Math.cos(am) * 62, '#0A0E14', 6); line(g, rx, ry, rx + Math.sin(as) * 66, ry - Math.cos(as) * 66, '#D02A1A', 3); circ(g, rx, ry, 6, '#0A0E14');
    rect(g, 0, 1240, W, H - 1240, m ? '#6A6A64' : '#0B121E'); for (let x = -200; x < W + 200; x += 120) line(g, x, 1240, x * 1.4 - 216, H, 'rgba(255,255,255,0.05)', 3); for (let y = 1290; y < H; y += 80) rect(g, 0, y, W, 3, 'rgba(255,255,255,0.05)');
    if (c.trilhaAgua || c.sombra) { for (let i = 0; i < 12; i++) { const x = W - i * 44 + Math.sin(i) * 10, y = 1268 + Math.sin(i * 0.9) * 12; g.fillStyle = 'rgba(200,180,70,0.3)'; g.beginPath(); g.ellipse(x, y, 34, 10, 0, 0, Math.PI * 2); g.fill(); circ(g, x - 10, y - 2, 4, '#FFF8D0', 0.35); } } // trilha de água amarelada até a gaveta
    if (c.sombra) { g.save(); g.globalAlpha = 0.78; g.fillStyle = '#03050A'; g.beginPath(); g.moveTo(700, 1240); g.lineTo(680, 620); g.lineTo(720, 520); g.quadraticCurveTo(790, 330, 870, 520); g.lineTo(910, 620); g.lineTo(900, 1240); g.closePath(); g.fill(); poly(g, [[720, 470], [930, 480], [920, 506], [720, 500]], '#03050A'); g.restore(); line(g, 910, 620, 900, 1240, 'rgba(227,184,30,0.35)', 4);
      for (let i = 0; i < 3; i++) { const k = clamp((t - 0.8 - i * 0.9) / 0.6); if (k > 0) { g.save(); g.translate(760 + i * 60, lerp(600 + i * 160, 1220, k * k)); g.rotate(k * 2 + i); rect(g, -26, -18, 52, 36, ['#DDE8E2', '#3A5A7A', '#C8D2CC'][i]); g.restore(); } } } // caixas caindo
    rect(g, 420, 990, 250, 250, '#16222E'); rect(g, 420, 1040, 250, 120, '#0A1A20'); for (let i = 0; i < 4; i++) rect(g, 440 + i * 56, 1060, 40, 80, ['#DDE8E2', '#3A5A7A', '#2FE08A', '#C8D2CC'][i], 0.35); rect(g, 420, 1040, 250, 6, 'rgba(200,255,230,0.2)'); rect(g, 410, 972, 270, 22, '#C8D2CC'); rect(g, 410, 990, 270, 6, '#6A7A80'); rect(g, 420, 1200, 250, 40, V.verdeE); // balcão de perfil, vitrine embaixo
    rrect(g, 440, 912, 90, 62, 8, '#1E2A36'); rect(g, 452, 924, 50, 20, V.verde, 0.6); // caixa registradora
    rect(g, 610, 1052, 52, 70, '#EDEDE6'); for (let i = 0; i < 4; i++) rect(g, 618, 1066 + i * 12, 34, 3, '#2A3442');
    if (c.caixaAzul) { rect(g, 560, 932, 90, 42, '#2F5FA8'); rect(g, 560, 932, 90, 10, '#4A7AC8'); }
    if (c.caixaEscura) { rect(g, 548, 930, 96, 44, '#0E1014'); rect(g, 548, 930, 96, 10, '#262A32'); }
    if (c.maoMolhada) { g.save(); g.globalAlpha = 0.45; g.fillStyle = '#BFE8E0'; g.beginPath(); g.ellipse(640, 1096, 24, 30, 0, 0, Math.PI * 2); g.fill(); for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(620 + i * 13, 1052 - (i === 1 || i === 2 ? 8 : 0), 5, 16, 0, 0, Math.PI * 2); g.fill(); } g.beginPath(); g.ellipse(668, 1090, 6, 14, -0.8, 0, Math.PI * 2); g.fill(); for (let i = 0; i < 3; i++) line(g, 628 + i * 12, 1124, 628 + i * 12, 1150 + i * 8, '#BFE8E0', 3); g.restore(); } // marca de mão molhada no vidro
    vinheta(g, 0.5);
  };

  const NOMES = ['NEIDE', 'JÚLIO', 'OSMAR', 'LÚCIA R.', 'CÉLIA', 'DITO', 'MARLI', 'JOSUÉ', 'IRENE', 'SÔNIA', 'PAULO'];
  CENARIOS.gaveta_azul = (g, t, c = {}) => { // a gaveta de baixo aberta, vista de cima: caixas azuis com nomes a caneta e uma caixa escura sem nome no canto; c.verso: o papel virado (a quinta regra) e o gravador de fita
    vgrad(g, 0, 860, '#0A1220', '#13203A'); for (let i = 0; i < 3; i++) rect(g, 0, 180 + i * 220, W, 10, '#1E2A3A'); rect(g, 0, 760, W, 100, '#16222E'); rect(g, 0, 760, W, 8, '#2A3A4A'); glow(g, 760, 760, 600, V.verde, 0.12);
    poly(g, [[410, 860], [1040, 860], [1080, 1250], [360, 1250]], '#1E2A3A'); poly(g, [[430, 876], [1024, 876], [1056, 1236], [384, 1236]], '#070C14'); // caixa da gaveta
    const cols = 4, rows = 3; let n = 0; for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const v = (r + 0.5) / rows, x0 = lerp(440, 396, v), x1 = lerp(1016, 1046, v), cw = (x1 - x0) / cols, bx = x0 + k * cw + 6, by = 886 + r * 116, esc = r === 0 && k === cols - 1;
      rect(g, bx, by, cw - 12, 100, esc ? '#0E1014' : '#24508E'); rect(g, bx, by, cw - 12, 16, esc ? '#262A32' : '#3A6AB0'); if (!esc) { g.save(); g.translate(bx + (cw - 12) / 2, by + 66); g.rotate(-0.05 + rnd(n) * 0.1); text(g, NOMES[n % NOMES.length], 0, 0, 26, '#E8EEF8', { align: 'center', mono: 1, w: 500 }); g.restore(); n++; } }
    rect(g, 360, 1250, 720, 90, '#22303E'); rect(g, 360, 1250, 720, 8, '#3A4A5A'); rrect(g, 640, 1280, 160, 18, 8, '#9AA8B0'); // frente da gaveta e puxador
    rect(g, 0, 1340, W, H - 1340, '#0B121E');
    if (c.verso) { g.save(); g.translate(560, 1180); g.rotate(-0.12); rect(g, -150, -96, 300, 200, '#EDEDE6'); for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(30,50,90,0.75)'; g.lineWidth = 3; g.beginPath(); for (let x = -126; x < 100 - (i % 2) * 50; x += 10) g.lineTo(x, -60 + i * 26 + Math.sin(x * 0.3 + i) * 3); g.stroke(); } text(g, '5.', -128, -66, 26, '#1E325A', { mono: 1, w: 700 }); g.restore(); // o verso do papel, à caneta
      g.save(); g.translate(930, 1160); rrect(g, -80, -50, 160, 100, 12, '#2C2C2A'); rrect(g, -60, -34, 90, 56, 8, '#121210'); for (const ox of [-40, 10]) circ(g, ox, -6, 14, '#3A3428'); circ(g, 56, 24, 7, '#8A2A20'); g.restore(); } // gravador pequeno
    vinheta(g, 0.5);
  };

  const telaCam = (g, x, y, w, h, t, nome, hora, desenho) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); rect(g, x, y, w, h, '#1E2422'); desenho(g, x, y, w, h); for (let yy = y; yy < y + h; yy += 6) rect(g, x, yy, w, 2, 'rgba(0,0,0,0.25)'); const b = ((t * 0.3) % 1) * h; rect(g, x, y + b, w, 30, 'rgba(255,255,255,0.05)'); for (let i = 0; i < 30; i++) rect(g, x + rnd(i + Math.floor(t * 12)) * w, y + rnd(i * 3 + Math.floor(t * 12)) * h, 3, 2, '#FFFFFF', 0.25);
    text(g, nome, x + 14, y + 30, 20, '#E8F0EC', { mono: 1, w: 700 }); text(g, hora, x + w - 14, y + h - 14, 18, '#E8F0EC', { mono: 1, w: 500, align: 'right' }); g.restore(); };
  const figCam = (g, x, y, s, cor = '#9AA49E', o = {}) => { rrect(g, x - 26 * s, y - 120 * s, 52 * s, 90 * s, 14 * s, cor); circ(g, x, y - 140 * s, 20 * s, o.cabeca || cor); for (const k of [-1, 1]) line(g, x + k * 12 * s, y - 34 * s, x + k * 14 * s, y, cor, 14 * s); if (o.coque) circ(g, x, y - 162 * s, 10 * s, '#4A524E'); if (o.braco) line(g, x + 20 * s, y - 108 * s, x + o.braco[0] * s, y + o.braco[1] * s, cor, 12 * s); };
  CENARIOS.monitor_cftv = (g, t, c = {}) => { // o monitor de segurança na salinha: 4 câmeras em preto e branco; c.vulto: a câmera do caixa em tela cheia, a Rafa de costas e o homem de capa e boné atrás dela
    vgrad(g, 0, 1240, '#060A14', '#0C1424'); for (let i = 0; i < 4; i++) rect(g, 0, 200 + i * 240, W, 4, '#101A2C'); rect(g, 60, 360, 200, 260, '#0E1626'); for (let i = 0; i < 4; i++) rect(g, 76, 380 + i * 60, 168, 40, ['#1A2A3A', '#16222E'][i % 2]); // armário de pastas
    rect(g, 330, 1170, 750, 30, '#1A2232'); rect(g, 350, 1200, 710, 40, '#0E1420'); rect(g, 660, 1110, 120, 60, '#0E1018'); // mesa e pé do monitor
    rrect(g, 360, 590, 700, 530, 18, '#0E1018'); const x = 386, y = 614, w = 648, h = 476;
    if (c.vulto) telaCam(g, x, y, w, h, t, 'CAM 2 · CAIXA', '12/03 02:51:07', (g, x, y, w, h) => { vgrad(g, y, y + h, '#3A403C', '#22282A', x, w); rect(g, x, y + h * 0.7, w, h * 0.3, '#2A302C'); for (let i = 0; i < 5; i++) rect(g, x, y + 40 + i * 60, w, 6, '#4A524E'); // prateleiras ao fundo
      const k = clamp((t - 0.6) / 1.2); g.save(); g.globalAlpha = 0.35 + 0.65 * k; figCam(g, x + w * 0.62, y + h * 0.95, 2.2, '#C8BC6A', { cabeca: '#101210' }); rect(g, x + w * 0.62 - 50, y + h * 0.95 - 350, 100, 22, '#101210'); line(g, x + w * 0.62 - 30, y + h * 0.95 - 250, x + w * 0.46, y + h * 0.95 - 238, '#C8BC6A', 26); circ(g, x + w * 0.45, y + h * 0.95 - 236, 18, '#B8C0BC'); g.restore(); // o homem alto de capa (tom amarelado na imagem) e boné, a mão aberta no ombro
      figCam(g, x + w * 0.42, y + h * 0.98, 1.7, '#8A948E', { coque: 1 }); line(g, x + w * 0.42 - 20, y + h * 0.98 - 190, x + w * 0.42, y + h * 0.98 - 230, '#8A948E', 18); });
    else { const hw = w / 2, hh = h / 2;
      telaCam(g, x, y, hw - 3, hh - 3, t, 'CAM 1 · ENTRADA', '02:47:12', (g, x, y, w, h) => { rect(g, x + 40, y + 40, w - 80, h - 60, '#3A403C'); rect(g, x + w / 2 - 2, y + 40, 4, h - 60, '#1E2422'); for (let i = 0; i < 12; i++) line(g, x + 50 + rnd(i) * (w - 100), y + 50 + rnd(i + 3) * 60, x + 52 + rnd(i) * (w - 100), y + 90 + rnd(i + 3) * 60, '#8A948E', 2); });
      telaCam(g, x + hw + 3, y, hw - 3, hh - 3, t, 'CAM 2 · CAIXA', '02:47:12', (g, x, y, w, h) => { rect(g, x + 110, y + 120, 90, 60, '#4A524E'); figCam(g, x + 90, y + h - 20, 0.85, '#B4BEB8', { coque: 1, braco: [70, -96] }); rect(g, x + 150, y + h - 120, 30, 20, '#D8E0DC'); }); // a Rafa entregando a caixa a ninguém
      telaCam(g, x, y + hh + 3, hw - 3, hh - 3, t, 'CAM 3 · CORREDOR', '02:47:12', (g, x, y, w, h) => { poly(g, [[x, y + h], [x + w * 0.4, y + h * 0.3], [x + w * 0.6, y + h * 0.3], [x + w, y + h]], '#2A302C'); for (let i = 0; i < 4; i++) { rect(g, x + 10 + i * 20, y + 40 + i * 10, 30, h - 60 - i * 20, '#4A524E'); rect(g, x + w - 40 - i * 20, y + 40 + i * 10, 30, h - 60 - i * 20, '#4A524E'); } });
      telaCam(g, x + hw + 3, y + hh + 3, hw - 3, hh - 3, t, 'CAM 4 · DEPÓSITO', '02:47:12', (g, x, y, w, h) => { for (let i = 0; i < 6; i++) rect(g, x + 30 + (i % 3) * 80, y + 60 + Math.floor(i / 3) * 70, 64, 56, '#5A625E'); }); }
    g.save(); g.globalCompositeOperation = 'multiply'; rect(g, x, y, w, h, '#B8F0D8'); g.restore(); circ(g, x + w - 30, y + 30, 9, '#FF3B1F', Math.sin(t * 4) > 0 ? 1 : 0.2); // REC
    glow(g, 710, 850, 760, '#9FE0C0', 0.16); rect(g, 0, 1240, W, H - 1240, '#080C14');
    vinheta(g, 0.5);
  };

  CENARIOS.onibus_chuva = (g, t, c = {}) => { // lampejo: o ônibus noturno de lado, na chuva, sem ninguém dentro, faróis na avenida
    vgrad(g, 0, 1240, '#02040A', '#0A1626'); for (let i = 0; i < 5; i++) { const bx = i * 240 - 40, bh = 300 + rnd(i + 7) * 260; rect(g, bx, 760 - bh, 220, bh, '#060C18'); }
    rect(g, 0, 1160, W, H - 1160, '#05080E'); for (let i = 0; i < 10; i++) line(g, rnd(i) * W, 1200 + rnd(i + 2) * 300, rnd(i) * W + 6, 1600, 'rgba(255,220,140,0.12)', 8);
    const dx = (t * 60) % 30, bx = 40 + dx, by = 760; rrect(g, bx, by, 960, 380, 26, '#B8B4A0'); rect(g, bx, by + 250, 960, 20, '#2FE08A', 0.35); rect(g, bx + 30, by + 40, 800, 150, '#0A121C'); for (let i = 1; i < 6; i++) rect(g, bx + 30 + i * 133, by + 40, 10, 150, '#B8B4A0'); for (let i = 0; i < 6; i++) rect(g, bx + 40 + i * 133, by + 50, 110, 30, '#7AA090', 0.15); // ônibus vazio
    rect(g, bx + 850, by + 40, 90, 200, '#0A121C'); rect(g, bx + 30, by + 4, 400, 30, '#0A121C'); text(g, 'NOTURNO', bx + 230, by + 28, 26, '#FFB02A', { align: 'center', mono: 1, w: 700 });
    for (const wx of [bx + 200, bx + 760]) { circ(g, wx, by + 380, 64, '#0A0A0C'); circ(g, wx, by + 380, 26, '#3A3A3E'); }
    circ(g, bx + 948, by + 300, 20, '#FFF0C0'); g.save(); g.globalCompositeOperation = 'lighter'; poly(g, [[bx + 950, by + 290], [bx + 1500, by + 160], [bx + 1500, by + 520], [bx + 950, by + 312]], '#FFE8A0', 0.16); g.restore(); glow(g, bx + 948, by + 300, 200, '#FFE8A0', 0.5);
    g.save(); g.strokeStyle = 'rgba(190,210,230,0.4)'; g.lineWidth = 3; for (let i = 0; i < 140; i++) { const x = rnd(i + 5) * (W + 200) - 100, y = ((t * 1.6 + rnd(i + 9)) % 1) * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 60); g.stroke(); } g.restore();
    vinheta(g, 0.55);
  };

  // rua_roxa com c.cor: a mesma rua noturna, em verde-farmácia, com a farmácia acesa à direita e a cruz pulsando
  function ruaVerde(g, t, c) {
    const cor = c.cor || V.verde, pul = 0.75 + 0.25 * Math.sin(t * 3);
    vgrad(g, 0, 1240, '#03060C', '#0C1A2A'); for (let i = 0; i < 3; i++) { const x = i * 200 - 40, h = 420 + rnd(i + 4) * 300; rect(g, x, 1000 - h, 190, h + 240, i % 2 ? '#0A1424' : '#08101C'); for (let k = 0; k < 6; k++) if (rnd(i * 6 + k) > 0.6) rect(g, x + 30 + (k % 2) * 90, 1000 - h + 50 + Math.floor(k / 2) * 120, 50, 70, '#3A5A7A', 0.5); }
    rect(g, 560, 560, 500, 680, '#121C2C'); rect(g, 560, 560, 500, 90, '#0A1220'); text(g, 'FARMÁCIA', 810, 625, 58, '#E8F8F0', { align: 'center' }); // fachada
    vgrad(g, 700, 1200, '#9FE8C8', '#5AB898', 600, 420); g.globalAlpha = 0.85; for (let r = 0; r < 4; r++) rect(g, 610, 760 + r * 110, 400, 10, '#2A5A4A'); for (let i = 0; i < 30; i++) rect(g, 614 + rnd(i) * 380, 720 + Math.floor(rnd(i + 3) * 4) * 110, 26, 36, '#1E4A3A'); g.globalAlpha = 1; rect(g, 600, 700, 420, 500, 'rgba(10,30,24,0.25)'); for (const x of [600, 810, 1006]) rect(g, x, 700, 14, 500, '#0A1220');
    glow(g, 810, 950, 520, cor, 0.25); cruzVerde(g, 960, 470, 0.75 * (0.95 + 0.05 * pul), true, cor); glow(g, 960, 470, 380, cor, 0.25 * pul);
    rect(g, 0, 1240, W, H - 1240, '#060A12'); rect(g, 0, 1240, W, 30, '#121C2C'); for (let x = 20; x < W; x += 200) rect(g, x, 1520, 110, 12, '#2A4A5A', 0.6);
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) line(g, 920 + i * 16, 1280, 900 + i * 22, 1800, cor, 6, 0.06 * pul); line(g, 810, 1290, 800, 1700, '#9FE8C8', 40, 0.05); g.restore(); // reflexo verde no asfalto molhado
    for (const [x, y, r] of [[300, 1420, 120], [700, 1600, 160], [180, 1700, 90]]) { g.fillStyle = 'rgba(47,224,138,0.08)'; g.beginPath(); g.ellipse(x, y, r, r * 0.18, 0, 0, Math.PI * 2); g.fill(); } // poças
    rect(g, 120, 560, 16, 700, '#04070C'); rect(g, 90, 540, 80, 24, '#04070C'); rect(g, 100, 556, 60, 10, '#E8F0FF'); glow(g, 128, 570, 340, '#BFD8FF', 0.22); poly(g, [[100, 570], [160, 570], [380, 1240], [-120, 1240]], '#BFD8FF', 0.05);
    g.save(); g.strokeStyle = 'rgba(170,200,220,0.22)'; g.lineWidth = 2; for (let i = 0; i < 80; i++) { const x = rnd(i + 70) * W, y = ((t * 0.9 + rnd(i + 80)) % 1) * 1300; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6, y + 34); g.stroke(); } g.restore();
    vinheta(g, 0.55);
  }
  embrulha('rua_roxa', null, c => c.cor ? ruaVerde : null);
  embrulha('gravador_mesa', (g, t, c) => { if (c.noite) { escurece(g, 0.35, '#02060C'); glow(g, 540, 860, 600, V.verde, 0.1); } });
  embrulha('onibus_traseira');
  for (const n of ['fresta_janela', 'varanda_oferenda', 'quarto_avo', 'mesa_osso', 'soleira_sombras', 'procissao_estrada', 'farmacia_vitrine', 'farmacia_balcao', 'gaveta_azul', 'monitor_cftv', 'onibus_chuva']) embrulha(n); // assento e tom também nos novos
})();
