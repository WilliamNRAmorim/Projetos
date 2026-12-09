// Teste A/B do galo (m16ia): cenário "gl_ia" = imagem do Gemini em tela cheia + SÓ o texto grande da cena de código original.
// Cena no JSON: { "cenario": "gl_ia", "ia": { "img": "galo_ia/10_xicara.jpg", "de": "gl_xicara" } }.
// A cena original roda num contexto que descarta tudo que pinta forma (fill, stroke, retângulos, imagens) e deixa passar fillText/strokeText,
// então a palavra sai na mesma posição, tamanho, cor e tempo da versão atual. Só ACRESCENTA ao Motor.
(() => {
  const { CENARIOS, W, H } = Motor, cache = {};
  const NADA = new Set(['fill', 'stroke', 'fillRect', 'strokeRect', 'clearRect', 'drawImage', 'putImageData']);
  // texto miúdo (números do relógio, rótulos) faz parte do desenho e não da palavra grande: também sai
  const grande = o => (+(/(\d+)px/.exec(o.font) || [0, 0])[1]) >= 80;
  const soTexto = g => new Proxy(g, {
    get: (o, k) => NADA.has(k) || ((k === 'fillText' || k === 'strokeText') && !grande(o)) ? () => {} : (typeof o[k] === 'function' ? o[k].bind(o) : o[k]),
    set: (o, k, v) => { o[k] = v; return true; },
  });
  const img = src => { if (!cache[src]) { const i = new Image(); i.src = 'assets/cenarios/' + src; cache[src] = i; } return cache[src]; };
  CENARIOS.gl_ia = (g, u, c) => {
    const i = img(c.ia.img); if (i.complete && i.naturalWidth) g.drawImage(i, 0, 0, W, H);
    const fn = CENARIOS[c.ia.de]; if (fn) fn(soTexto(g), u, c);
  };
  // pré-carrega as 14 imagens já na carga da página (o render só começa depois das vozes)
  ['01_galo_poleiro', '02_sitio_noite', '03_menino_acorda', '04_relogio_meianoite', '05_fresta_luz', '06_cozinha_vulto', '07_pe_assoalho',
   '08_tia_dormindo', '09_cobertor', '10_xicara', '11_sombra_porta', '12_sombra_garras', '13_amanhecer', '14_menino_porta'].forEach(n => img(`galo_ia/${n}.jpg`));
})();
