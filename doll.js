/* Bebek çizimi: karakterler, saçlar, kıyafetler. Hepsi SVG, 320x640 tuval. */
let UID = 0;
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
const dark = (c, t = .22) => mix(c, '#2a1030', t);
const lite = (c, t = .3) => mix(c, '#fff6ee', t);

const HAIR_COLORS = [['Siyah', '#2b2028'], ['Koyu kahve', '#4a2b22'], ['Kestane', '#7a4327'], ['Bakır', '#b9502a'], ['Kızıl', '#8e2430'], ['Karamel', '#b67a3f'], ['Bal sarısı', '#e0ae58'], ['Platin', '#efdcb8'], ['Pembe', '#ee8db0'], ['Lila', '#a68bd6'], ['Turkuaz', '#3fa9ab'], ['Gümüş', '#b9bcc9']];
const EYE_COLORS = [['Koyu kahve', '#4b2a1a'], ['Ela', '#9a6a2c'], ['Bal', '#c98a2b'], ['Yeşil', '#3f8f5a'], ['Zümrüt', '#0f8f83'], ['Mavi', '#3f86cf'], ['Buz mavisi', '#7fb9dd'], ['Gri', '#7d8794'], ['Menekşe', '#7d5cc0']];
const LIP_COLORS = [['Doğal', '#d4766f'], ['Pembe', '#e0608a'], ['Mercan', '#ee6c55'], ['Kırmızı', '#c4243c'], ['Mürdüm', '#8d2f52'], ['Şeftali', '#ec9479']];
const CLOTH_COLORS = ['#e23e6d', '#f59bb8', '#f7c948', '#f27a3a', '#c42b34', '#2f9e8f', '#2f6fbf', '#8ec7ea', '#7a59b5', '#f8f1e6', '#8a5a3c', '#2d2a3a'];

const HAIRS = [['dalga', 'Uzun dalgalı'], ['duz', 'Uzun düz'], ['kakul', 'Kâküllü'], ['kut', 'Küt'], ['topuz', 'Topuz'], ['orgu', 'Yan örgü'], ['kuyruk', 'At kuyruğu'], ['ikiz', 'İki toka'], ['kivir', 'Kıvırcık'], ['sal', 'Şal']];

/* Bütün karakterler eşit: hepsi 5 yıldız, imza elbiseleri aynı işçilikte */
const CHARS = {
  banu: { name: 'Banu', stars: 5, title: 'Işıltıyı sever', skin: '#f3c9a8', hair: 'dalga', hc: '#4a2b22', eye: '#3f8f5a', lip: '#c4243c', brow: 1.15, sig: '#c42b34' },
  efsun: { name: 'Efsun', stars: 5, title: 'Zarafetin adresi', skin: '#f8d6bd', hair: 'orgu', hc: '#b9502a', eye: '#c98a2b', lip: '#ee6c55', brow: 1, sig: '#2f9e8f' },
  gamze: { name: 'Gamze', stars: 5, title: 'Gülüşü gamzeli', skin: '#efbf98', hair: 'topuz', hc: '#7a4327', eye: '#4b2a1a', lip: '#e0608a', brow: 1, sig: '#f59bb8' },
  miray: { name: 'Miray', stars: 5, title: 'Neşe kaynağı', skin: '#fadcc6', hair: 'kut', hc: '#e0ae58', eye: '#3f86cf', lip: '#e0608a', brow: .9, sig: '#8ec7ea' },
  merve: { name: 'Merve', stars: 5, title: 'Enerjisi bitmez', skin: '#e8b48c', hair: 'kakul', hc: '#2b2028', eye: '#9a6a2c', lip: '#d4766f', brow: 1, sig: '#f7c948' }
};
const CHAR_ORDER = ['banu', 'efsun', 'gamze', 'miray', 'merve'];

/* --- geometri --- */
const cr = (p, t) => { // Catmull-Rom merkez çizgisi
  const n = p.length - 1, f = Math.min(n - 1e-6, t * n), i = Math.floor(f), u = f - i;
  const g = k => p[Math.max(0, Math.min(n, k))], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
  return [0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u));
};
function tube(p, t0 = 0, t1 = 1, add = 0, flare = 0) { // değişen kalınlıkta uzuv / kol / paça
  const L = [], R = [], N = 18;
  for (let i = 0; i <= N; i++) {
    const t = t0 + (t1 - t0) * i / N, [x, y, w] = cr(p, t), [x2, y2] = cr(p, Math.min(1, t + .01)), [x1, y1] = cr(p, Math.max(0, t - .01));
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, h = w / 2 + add + flare * (i / N) ** 2;
    L.push([x - dy / l * h, y + dx / l * h]); R.push([x + dy / l * h, y - dx / l * h]);
  }
  const r = (Math.hypot(L[0][0] - R[0][0], L[0][1] - R[0][1]) / 2).toFixed(1); // omuz yuvarlak başlar
  return 'M' + [...L, ...R.slice().reverse()].map(q => q.map(v => v.toFixed(1)).join(' ')).join('L') + (t0 ? 'Z' : `A${r} ${r} 0 0 0 ${L[0].map(v => v.toFixed(1)).join(' ')}Z`);
}
const ARM_L = [[127, 212, 25], [113, 246, 21], [105, 284, 18], [95, 322, 15], [88, 350, 11]];
const ARM_R = [[193, 212, 25], [212, 240, 21], [226, 268, 19], [214, 292, 16], [194, 309, 11]];
const LEG_L = [[143, 336, 46], [142, 385, 38], [143, 442, 27], [140, 495, 27], [142, 560, 14], [142, 590, 14]];
const LEG_R = [[177, 336, 46], [179, 385, 38], [180, 442, 27], [185, 495, 27], [186, 560, 14], [188, 590, 14]];
const BODY = 'M150 156L150 186C146 196 128 198 119 207C116 220 124 234 126 246C128 264 137 274 137 288C136 306 122 318 121 342C132 356 188 356 199 342C198 318 184 306 183 288C183 274 192 264 194 246C196 234 204 220 201 207C192 198 174 196 170 186L170 156Z';
const TORSO = y => `M139 194C132 198 124 201 118 206C116 220 123 234 125 247C127 264 135 274 135 288L${y > 300 ? `118 ${y}C140 ${y + 7} 180 ${y + 7} 202 ${y}` : `134 ${y}C148 ${y + 4} 172 ${y + 4} 186 ${y}`}L185 288C185 274 193 264 195 247C197 234 204 220 202 206C196 201 188 198 181 194`;
const NECKS = { yuvarlak: 'C176 212 144 212 139 194Z', v: 'L160 226L139 194Z', kare: 'L178 216L142 216L139 194Z', bogaz: 'L172 176C166 180 154 180 148 176L139 194Z' };

function kit() { // tek bir çizim için defs toplayıcı
  const id = 'd' + (++UID), defs = [];
  let n = 0;
  const add = f => { const k = id + '_' + (n++); defs.push(f(k)); return `url(#${k})`; };
  return {
    id, defs,
    grad: (c, d = .2, l = .22) => add(k => `<linearGradient id="${k}" x1="0" x2="1" y1="0" y2=".35"><stop offset="0" stop-color="${lite(c, l)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${dark(c, d)}"/></linearGradient>`),
    vert: (a, b) => add(k => `<linearGradient id="${k}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`),
    pat: (w, h, s) => add(k => `<pattern id="${k}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${s}</pattern>`)
  };
}
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const S = (d, c, w = 1.5, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const C = (x, y, r, f, z = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${z}/>`;
const spark = (x, y, r, f = "#fff") => (x = +x, y = +y, 0) || P(`M${x} ${y - r}Q${x + r * .15} ${y - r * .15} ${x + r} ${y}Q${x + r * .15} ${y + r * .15} ${x} ${y + r}Q${x - r * .15} ${y + r * .15} ${x - r} ${y}Q${x - r * .15} ${y - r * .15} ${x} ${y - r}Z`, f);
const heart = (x, y, s, f) => P(`M${x} ${y + s}C${x - s * 1.6} ${y - s * .1} ${x - s * .8} ${y - s * 1.2} ${x} ${y - s * .35}C${x + s * .8} ${y - s * 1.2} ${x + s * 1.6} ${y - s * .1} ${x} ${y + s}Z`, f);
const flower = (x, y, r, f, m = '#ffd23f') => [0, 72, 144, 216, 288].map(a => C((x + Math.cos(a * .01745) * r).toFixed(1), (y + Math.sin(a * .01745) * r).toFixed(1), r * .72, f)).join('') + C(x, y, r * .5, m);

/* Kumaş desenleri */
const PRINTS = {
  cicek: (k, c) => k.pat(34, 34, flower(9, 10, 3.6, lite(c, .75)) + flower(26, 27, 3, lite(c, .6), '#f27a3a') + C(25, 8, 1.4, lite(c, .5)) + C(8, 27, 1.4, lite(c, .5))),
  puan: (k, c) => k.pat(16, 16, C(4, 4, 2.2, lite(c, .8)) + C(12, 12, 2.2, lite(c, .8))),
  cizgi: (k, c) => k.pat(12, 13, `<path d="M0 8h12v5H0z" fill="${lite(c, .85)}"/>`),
  kare: (k, c) => k.pat(24, 24, `<path d="M0 0h8v24H0zM0 0h24v8H0z" fill="${dark(c, .5)}" opacity=".35"/><path d="M16 0v24M0 16h24" stroke="#fff" stroke-width="1.3" opacity=".6"/>`),
  orgu: (k, c) => k.pat(10, 9, `<path d="M0 1l5 5 5-5" fill="none" stroke="${dark(c, .3)}" stroke-width="1.4" opacity=".5"/>`),
  isilti: (k, c) => k.pat(38, 38, spark(8, 9, 4) + spark(28, 26, 3, '#fff2b8') + C(26, 7, 1, '#fff') + C(10, 29, 1.2, '#fff'))
};
function cloth(k, d, c, print, x = '') { // gövde + desen
  return P(d, k.grad(c), x) + (print ? P(d, PRINTS[print](k, c)) : '');
}
const sleeves = (k, c, t, add = 3, flare = 0, print, cuff) => [ARM_L, ARM_R].map((a, i) => {
  const d = tube(a, 0, t, add, flare), e = cr(a, t);
  return cloth(k, d, c, print) + (cuff ? P(tube(a, Math.max(0, t - .05), t, add + 1 + flare), cuff) : '') + S(tube(a, t - .004, t, add + flare), dark(c, .35), 1, 'opacity=".5"');
}).join('');
const folds = (c, ds, o = .35) => ds.map(d => S(d, dark(c, .45), 1.6, `opacity="${o}"`)).join('');

/* Etek silueti: bel genişliği sabit, alt genişlik ve boy değişir */
function skirtPath(y, w, wave = 3, amp = 6, top = 284) {
  const l = 160 - w, r = 160 + w, s = (2 * w) / wave;
  let d = `M135 ${top}C128 ${top + 40} ${l + 6} ${y - 90} ${l} ${y}`;
  for (let i = 0; i < wave; i++) d += `Q${l + s * (i + .5)} ${y + amp * 2.2} ${l + s * (i + 1)} ${y + (i === wave - 1 ? 0 : amp * .4)}`;
  return d + `C${r - 6} ${y - 90} 192 ${top + 40} 185 ${top}C170 ${top + 5} 150 ${top + 5} 135 ${top}Z`;
}
const skirtFolds = (c, y, w, n = 4) => folds(c, Array.from({ length: n }, (_, i) => { const u = (i + 1) / (n + 1) * 2 - 1; return `M${160 + u * 22} 300Q${160 + u * w * .55} ${(300 + y) / 2} ${160 + u * w * .86} ${y - 2}`; }), .28);

/* --- KIYAFETLER --- */
/* tags: sik, gunluk, spor, kis, yaz, romantik, geleneksel | lv: en az yıldız gerektirmez, fiyat (coin) */
const gown = lv => (k, c) => { // imza balo elbiseleri: hepsi en işlemeli hâliyle (lv 5)
  const y = 588, w = 74 + lv * 8, gold = '#ffe08a', s = skirtPath(y, w, 5, 5);
  let b = '';
  if (lv >= 5) b += P(`M130 292C90 400 40 520 22 604C90 620 230 620 298 604C280 520 230 400 190 292Z`, k.vert(dark(c, .1), dark(c, .4)));
  b += cloth(k, s, c, lv >= 3 ? 'isilti' : lv === 2 ? 'puan' : 'cicek') + skirtFolds(c, y, w, 6);
  if (lv >= 4) b += P(`M137 286C120 350 108 470 118 592Q160 604 202 592C212 470 200 350 183 286Z`, lite(c, .55), 'opacity=".5"') + S(`M137 286C120 350 108 470 118 592M183 286C200 350 212 470 202 592`, gold, 2.4);
  if (lv >= 2) for (let i = 0; i < 3 + lv; i++) { const u = i / (2 + lv) * 2 - 1; b += lv >= 4 ? spark((160 + u * w * .86).toFixed(1), 572 - 8 * (1 - u * u), 7, gold) : flower(160 + u * w * .86, 574 - 6 * (1 - u * u), 4.5, lite(c, .7)); }
  b += cloth(k, TORSO(290) + (lv >= 4 ? NECKS.v : NECKS.yuvarlak), c, lv >= 4 ? 'isilti' : 0) + folds(c, ['M146 246Q150 270 148 288', 'M174 246Q170 270 172 288']);
  b += P('M133 281Q160 290 187 281L187 292Q160 301 133 292Z', lv >= 3 ? gold : dark(c, .25));
  if (lv >= 5) b += [142, 151, 160, 169, 178].map((x, i) => spark(x, 288 + (i === 2 ? 3 : 1.5), 4.5)).join('') + S('M139 195L160 226L181 195', gold, 2.6) + C(160, 229, 4, '#fff') + spark(160, 229, 8);
  else if (lv >= 2) b += flower(160, 289, 5, lite(c, .7));
  const sl = lv >= 4 ? sleeves(k, lite(c, .18), .82, 3, 9, 'isilti') : sleeves(k, c, .3, 6, 2);
  return { b, sl };
};
const ITEMS = {
  elbise: [
    { id: 'yazlik', n: 'Çiçekli yazlık', c: 0, tags: ['yaz', 'gunluk', 'romantik'], f: (k, c) => ({ b: cloth(k, skirtPath(428, 62, 4), c, 'cicek') + skirtFolds(c, 428, 62) + cloth(k, TORSO(290) + NECKS.kare, c, 'cicek') + P('M134 281Q160 290 186 281L186 290Q160 299 134 290Z', dark(c, .3)), sl: sleeves(k, c, .24, 6, 3, 'cicek') }) },
    { id: 'puanli', n: 'Puantiyeli retro', c: 4, tags: ['gunluk', 'romantik', 'yaz'], f: (k, c) => ({ b: P(skirtPath(446, 82, 6, 5), '#fff') + cloth(k, skirtPath(436, 82, 5), c, 'puan') + skirtFolds(c, 436, 82, 5) + cloth(k, TORSO(290) + NECKS.v, c, 'puan') + P('M139 194L160 226L181 194L190 200L160 238L130 200Z', '#fff') + P('M133 281Q160 290 187 281L187 292Q160 301 133 292Z', '#fff'), sl: sleeves(k, c, .22, 5, 2, 'puan', '#fff') }) },
    { id: 'triko', n: 'Triko kışlık', c: 10, tags: ['kis', 'gunluk'], f: (k, c) => ({ b: cloth(k, skirtPath(432, 46, 3, 3), c, 'orgu') + cloth(k, TORSO(290) + NECKS.bogaz, c, 'orgu') + P('M148 172Q160 178 172 172L173 187Q160 194 147 187Z', dark(c, .12)) + P('M134 282Q160 291 186 282L186 291Q160 300 134 291Z', '#6b3f28') + `<rect x="153" y="283" width="14" height="14" rx="3" fill="none" stroke="#f7c948" stroke-width="3"/>`, sl: sleeves(k, c, .9, 4, 0, 'orgu', dark(c, .15)) }) },
    { id: 'saten', n: 'Saten gece', c: 5, tags: ['sik'], f: (k, c) => ({ b: cloth(k, skirtPath(590, 58, 4, 4), c) + skirtFolds(c, 590, 58, 5) + S('M126 340Q118 460 124 580', '#fff', 5, 'opacity=".28"') + cloth(k, TORSO(290) + NECKS.v, c) + S('M139 195L160 226L181 195', lite(c, .6), 2) + P('M134 280Q160 290 186 280L186 292Q160 301 134 292Z', dark(c, .3)) + C(160, 291, 5, '#ffe08a'), sl: sleeves(k, c, .86, 3, 3) }) },
    { id: 'tul', n: 'Prenses tülü', c: 1, tags: ['sik', 'romantik'], price: 120, f: (k, c) => ({ b: [588, 520, 452, 384].map((y, i) => cloth(k, skirtPath(y, 104 - i * 17, 7, 6), mix(c, '#ffffff', .1 + i * .1), i % 2 ? 'isilti' : 0, 'opacity=".95"')).join('') + skirtFolds(c, 588, 90, 5) + cloth(k, TORSO(290) + NECKS.yuvarlak, c, 'isilti') + P('M133 281Q160 290 187 281L187 291Q160 300 133 291Z', dark(c, .25)) + P('M160 288L142 278V300ZM160 288L178 278V300Z', dark(c, .35)) + C(160, 289, 4, '#fff'), sl: sleeves(k, lite(c, .3), .22, 8, 2, 'isilti') }) },
    { id: 'bindalli', n: 'Kadife bindallı', c: 4, tags: ['geleneksel', 'sik'], price: 150, f: (k, c) => { const g = '#f3c65a', br = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + S('M0 40C-4 20 6 6 0 -14M0 20C-12 18 -14 8 -12 2M0 8C12 6 14 -4 12 -10', g, 2.6) + flower(0, -18, 4, g, '#fff') + flower(-12, 0, 3, g, '#fff') + flower(12, -12, 3, g, '#fff') + '</g>'; return { b: cloth(k, skirtPath(590, 78, 3, 3), c) + skirtFolds(c, 590, 78, 4) + [[160, 520, 1.5], [115, 530, 1.1], [205, 530, 1.1], [140, 430, 1], [182, 430, 1], [160, 350, .9]].map(a => br(...a)).join('') + S('M84 580Q160 598 236 580', g, 4) + S('M84 572Q160 590 236 572', g, 1.5, 'stroke-dasharray="1 6"') + cloth(k, TORSO(290) + NECKS.yuvarlak, c) + br(146, 246, .55) + br(174, 246, .55) + S('M140 196C145 213 175 213 180 196', g, 3) + P('M133 280Q160 290 187 280L187 294Q160 304 133 294Z', g) + [142, 160, 178].map(x => C(x, 291, 3.4, '#c42b34')).join(''), sl: sleeves(k, c, .88, 4, 6, 0, g) }; } },
    { id: 'salopet', n: 'Kot salopet elbise', c: 6, tags: ['gunluk', 'yaz'], f: (k, c) => ({ b: cloth(k, TORSO(292) + NECKS.yuvarlak, '#fbf3e4', 'cizgi') + cloth(k, skirtPath(420, 56, 3, 2), c) + skirtFolds(c, 420, 56, 3) + P('M140 236H180L186 292Q160 300 134 292Z', k.grad(c)) + S('M141 238L133 201M179 238L187 201', dark(c, .1), 7) + C(141, 240, 4, '#f7c948') + C(179, 240, 4, '#f7c948') + `<rect x="149" y="250" width="22" height="20" rx="4" fill="${dark(c, .15)}" stroke="#f7c948" stroke-width="1.4" stroke-dasharray="3 2.4"/>` + S('M103 414Q160 424 217 414', '#f7c948', 1.6, 'stroke-dasharray="4 3"'), sl: sleeves(k, '#fbf3e4', .34, 3, 0, 'cizgi') }) },
    ...CHAR_ORDER.map(id => ({ id: 'imza_' + id, n: 'İmza balo elbisesi', own: id, cc: CHARS[id].sig, tags: ['sik', 'romantik'], f: gown(CHARS[id].stars) }))
  ],
  ust: [
    { id: 'tisort', n: 'Basic tişört', c: 9, tags: ['gunluk', 'spor', 'yaz'], f: (k, c) => ({ b: cloth(k, TORSO(312) + NECKS.yuvarlak, c) + folds(c, ['M128 306Q140 296 144 282', 'M190 300Q180 292 178 280']), sl: sleeves(k, c, .3, 4) }) },
    { id: 'kalpli', n: 'Kalpli tişört', c: 1, tags: ['gunluk', 'romantik', 'yaz'], f: (k, c) => ({ b: cloth(k, TORSO(312) + NECKS.yuvarlak, c) + heart(160, 246, 13, '#fff') + heart(160, 246, 8, '#e23e6d'), sl: sleeves(k, c, .3, 4) }) },
    { id: 'cizgili', n: 'Çizgili penye', c: 6, tags: ['gunluk', 'yaz'], f: (k, c) => ({ b: cloth(k, TORSO(312) + NECKS.yuvarlak, c, 'cizgi'), sl: sleeves(k, c, .62, 3, 0, 'cizgi') }) },
    { id: 'gomlek', n: 'Şık gömlek', c: 7, tags: ['sik', 'gunluk'], tuck: 1, f: (k, c) => ({ b: cloth(k, TORSO(292) + NECKS.v, c) + S('M160 226V292', dark(c, .3), 1.4) + [236, 252, 268, 283].map(y => C(163, y, 1.9, '#fff')).join('') + P('M139 193L160 226L149 236L130 200ZM181 193L160 226L171 236L190 200Z', lite(c, .5), `stroke="${dark(c, .2)}" stroke-width="1"`), sl: sleeves(k, c, .88, 4, 0, 0, lite(c, .5)) }) },
    { id: 'firfir', n: 'Fırfırlı bluz', c: 2, tags: ['romantik', 'sik', 'yaz'], tuck: 1, f: (k, c) => ({ b: cloth(k, TORSO(292) + NECKS.yuvarlak, c) + [214, 230].map((y, i) => P(`M${124 + i * 3} ${y - 6}Q160 ${y + 16} ${196 - i * 3} ${y - 6}L${198 - i * 3} ${y + 7}q-6 9 -12 3q-7 10 -14 3q-6 9 -12 2q-7 9 -14 1q-7 7 -13 -2q-5 5 -9 -4Z`, i ? lite(c, .18) : lite(c, .35), `stroke="${dark(c, .2)}" stroke-width=".8"`)).reverse().join(''), sl: sleeves(k, lite(c, .25), .26, 7, 3) }) },
    { id: 'kazak', n: 'Örgü kazak', c: 3, tags: ['kis', 'gunluk'], f: (k, c) => ({ b: cloth(k, TORSO(320) + NECKS.bogaz, c, 'orgu') + P('M147 173Q160 179 173 173L175 189Q160 197 145 189Z', dark(c, .1)) + S('M119 316Q160 326 201 316', dark(c, .2), 7) + P('M122 232Q160 246 198 232L197 246Q160 260 124 246Z', lite(c, .75)) + [132, 146, 160, 174, 188].map(x => spark(x, 246 - Math.abs(160 - x) * .12, 5, c)).join(''), sl: sleeves(k, c, .92, 5, 0, 'orgu', dark(c, .15)) }) },
    { id: 'kapson', n: 'Kapüşonlu', c: 5, tags: ['spor', 'gunluk', 'kis'], f: (k, c) => ({ b: P('M132 176C118 196 128 214 160 220C192 214 202 196 188 176C176 194 144 194 132 176Z', dark(c, .25)) + cloth(k, TORSO(320) + NECKS.yuvarlak, c) + P('M134 198C140 214 180 214 186 198L192 206C182 226 138 226 128 206Z', lite(c, .15)) + S('M150 216V244M170 216V240', '#fff', 2.4) + P('M138 280H182L190 306H130Z', dark(c, .12)) + S('M119 317Q160 327 201 317', dark(c, .2), 6), sl: sleeves(k, c, .93, 5, 0, 0, dark(c, .15)) }) },
    { id: 'forma', n: 'Spor üst', c: 3, tags: ['spor'], f: (k, c) => ({ b: cloth(k, TORSO(310) + NECKS.yuvarlak, c) + P('M126 246Q160 262 194 246L190 262Q160 278 130 262Z', '#fff') + S('M140 196C146 213 174 213 180 196', '#fff', 3), sl: sleeves(k, c, .28, 4, 0, 0, '#fff') }) },
    { id: 'payet', n: 'Payetli bluz', c: 8, tags: ['sik'], tuck: 1, price: 80, f: (k, c) => ({ b: cloth(k, TORSO(292) + NECKS.yuvarlak, c, 'isilti') + P(TORSO(292) + NECKS.yuvarlak, k.pat(9, 9, C(3, 3, 1.8, '#fff', 'opacity=".45"') + C(7.5, 7.5, 1.6, lite(c, .5), 'opacity=".7"'))), sl: sleeves(k, c, .6, 3, 6, 'isilti') }) }
  ],
  alt: [
    { id: 'kot', n: 'Kot pantolon', c: 6, tags: ['gunluk'], f: (k, c) => pants(k, c, .95, 2, 0) },
    { id: 'bol', n: 'Bol paça', c: 9, tags: ['gunluk', 'sik'], f: (k, c) => pants(k, c, .99, 4, 15) },
    { id: 'kumas', n: 'Kumaş pantolon', c: 11, tags: ['sik'], f: (k, c) => pants(k, c, .96, 4, 4, 1) },
    { id: 'esofman', n: 'Eşofman', c: 5, tags: ['spor'], f: (k, c) => { const p = pants(k, c, .94, 6, 0); p.b += S('M121 346C118 420 126 500 132 565', '#fff', 4) + S('M199 346C203 420 202 500 197 565', '#fff', 4); return p; } },
    { id: 'pileli', n: 'Pileli etek', c: 0, tags: ['gunluk', 'romantik'], f: (k, c) => ({ b: cloth(k, skirtPath(424, 66, 8, 4), c, 'kare') + skirtFolds(c, 424, 66, 7) + belt(c) }) },
    { id: 'tuletek', n: 'Tül etek', c: 1, tags: ['romantik', 'sik'], f: (k, c) => ({ b: [452, 440, 426].map((y, i) => cloth(k, skirtPath(y, 88 - i * 6, 7, 6), lite(c, .5 - i * .2), i === 2 ? 'isilti' : 0, 'opacity=".9"')).join('') + skirtFolds(c, 426, 74, 6) + belt(c) }) },
    { id: 'uzunetek', n: 'Uzun çiçekli etek', c: 2, tags: ['yaz', 'romantik', 'gunluk'], f: (k, c) => ({ b: cloth(k, skirtPath(566, 68, 5, 5), c, 'cicek') + skirtFolds(c, 566, 68, 5) + belt(c) }) },
    { id: 'kalem', n: 'Kalem etek', c: 11, tags: ['sik'], f: (k, c) => ({ b: cloth(k, 'M135 284C122 312 118 350 122 432Q160 440 198 432C202 350 198 312 185 284Z', c) + folds(c, ['M150 300Q144 360 148 430']) + belt(c) }) }
  ],
  dis: [
    { id: 'kotceket', n: 'Kot ceket', c: 6, tags: ['gunluk'], f: (k, c) => coat(k, c, 304, 2, { st: 1 }) },
    { id: 'hirka', n: 'Yumuşak hırka', c: 1, tags: ['gunluk', 'kis', 'romantik'], f: (k, c) => coat(k, c, 340, 4, { pr: 'orgu', bt: 1 }) },
    { id: 'blazer', n: 'Blazer ceket', c: 11, tags: ['sik'], f: (k, c) => coat(k, c, 336, 3, { lap: 1 }) },
    { id: 'trenc', n: 'Trençkot', c: 10, cc: '#d2a679', tags: ['sik', 'gunluk'], f: (k, c) => coat(k, c, 452, 4, { lap: 1, bl: 1 }) },
    { id: 'mont', n: 'Kürklü mont', c: 4, tags: ['kis'], f: (k, c) => coat(k, c, 392, 7, { fur: 1, puf: 1 }) },
    { id: 'pelerin', n: 'Işıltılı pelerin', c: 8, tags: ['sik', 'kis'], price: 100, f: (k, c) => ({ back: P('M134 196C84 300 62 460 48 590Q160 624 272 590C258 460 236 300 186 196Z', k.vert(c, dark(c, .35))) + P('M134 196C84 300 62 460 48 590Q160 624 272 590C258 460 236 300 186 196Z', PRINTS.isilti(k, c)), top: P('M140 192C122 198 112 208 110 226Q160 256 210 226C208 208 198 198 180 192Q160 222 140 192Z', k.grad(c)) + S('M110 226Q160 256 210 226', '#ffe08a', 3) + C(160, 214, 5, '#ffe08a') }) }
  ],
  ayak: [
    { id: 'spor', n: 'Spor ayakkabı', c: 9, tags: ['spor', 'gunluk'], f: (k, c) => feet((x, m) => P(`M${x - 11} 578H${x + 11}V592Q${x + 14 * m + 6} 600 ${x + 17 * m} 611H${x - 13 * m}Q${x - 15 * m} 590 ${x - 11 * m} 578Z`, k.grad(c), `stroke="${dark(c, .25)}" stroke-width="1"`) + S(`M${x - 13 * m} 611H${x + 17 * m}`, '#fff', 6) + S(`M${x - 13 * m} 614.5H${x + 17 * m}`, '#bfb5c0', 1.6) + S(`M${x - 5} 588L${x + 6} 591M${x - 4} 594L${x + 8} 597`, dark(c, .45), 1.6)) },
    { id: 'babet', n: 'Babet', c: 0, tags: ['gunluk', 'romantik', 'yaz'], f: (k, c) => feet((x, m) => P(`M${x - 11 * m} 596Q${x} 608 ${x + 8 * m} 598Q${x + 20 * m} 606 ${x + 17 * m} 613H${x - 11 * m}Z`, k.grad(c)) + C(x + 7 * m, 602, 3, lite(c, .6))) },
    { id: 'topuk', n: 'Topuklu', c: 4, tags: ['sik'], f: (k, c) => feet((x, m) => P(`M${x - 10 * m} 594Q${x} 606 ${x + 7 * m} 597Q${x + 18 * m} 608 ${x + 16 * m} 614H${x + 4 * m}Q${x - 2 * m} 606 ${x - 6 * m} 606L${x - 8 * m} 616H${x - 11 * m}Z`, k.grad(c)) + S(`M${x - 8} 588H${x + 8}`, c, 3)) },
    { id: 'sandalet', n: 'Sandalet', c: 10, tags: ['yaz', 'gunluk'], f: (k, c) => feet((x, m) => S(`M${x - 11 * m} 613H${x + 16 * m}`, dark(c, .2), 5) + S(`M${x - 8} 590L${x + 9 * m} 604M${x + 8} 590L${x - 6 * m} 604M${x - 8} 584H${x + 8}`, c, 3.6)) },
    { id: 'bot', n: 'Bağcıklı bot', c: 10, tags: ['kis', 'gunluk'], over: 1, f: (k, c) => feet((x, m, leg) => P(tube(leg, .78, .985, 5), k.grad(c)) + P(`M${x - 12} 580H${x + 12}Q${x + 20 * m} 598 ${x + 18 * m} 611H${x - 13 * m}Z`, k.grad(c)) + S(`M${x - 13 * m} 613H${x + 18 * m}`, dark(c, .55), 6) + [552, 564, 576, 588].map(y => S(`M${x - 5} ${y}L${x + 6} ${y + 4}`, '#ffe9c4', 1.8)).join('')) },
    { id: 'cizme', n: 'Uzun çizme', c: 11, tags: ['kis', 'sik'], over: 1, f: (k, c) => feet((x, m, leg) => P(tube(leg, .47, .985, 4), k.grad(c)) + P(`M${x - 11} 582H${x + 11}Q${x + 20 * m} 602 ${x + 17 * m} 612H${x + 3 * m}L${x - 5 * m} 607V615H${x - 12 * m}Z`, k.grad(c)) + P(tube(leg, .46, .5, 5.5), lite(c, .2))) }
  ],
  bas: [
    { id: 'kurdele', n: 'Kurdele', c: 0, tags: ['romantik', 'gunluk'], f: (k, c) => `<g transform="translate(200 66) rotate(28)">` + P('M0 0C-8 -18 -30 -18 -28 0C-30 16 -8 16 0 0C8 -18 30 -18 28 0C30 16 8 16 0 0Z', k.grad(c)) + P('M-3 2L-12 26L-3 22L2 8L10 24L16 18L3 2Z', dark(c, .15)) + C(0, 0, 6, dark(c, .2)) + '</g>' },
    { id: 'cicektac', n: 'Çiçek tacı', c: 1, tags: ['yaz', 'romantik'], f: (k, c) => S('M116 88C124 54 196 54 204 88', '#5b8a4c', 5) + [[117, 86, 7], [130, 68, 8], [147, 59, 7], [164, 57, 9], [181, 62, 7], [195, 73, 8], [204, 88, 7]].map((a, i) => flower(a[0], a[1], a[2] * .8, i % 2 ? '#fff' : c)).join('') },
    { id: 'bere', n: 'Ponponlu bere', c: 4, tags: ['kis'], f: (k, c) => cloth(k, 'M112 88C108 44 138 26 160 26C182 26 212 44 208 88Z', c, 'orgu') + P('M108 78Q160 60 212 78L212 96Q160 78 108 96Z', lite(c, .75)) + C(160, 22, 14, lite(c, .8)) + C(156, 18, 7, '#fff', 'opacity=".7"') },
    { id: 'hasir', n: 'Hasır şapka', c: 10, cc: '#e2b866', tags: ['yaz', 'gunluk'], f: (k, c) => `<ellipse cx="160" cy="78" rx="82" ry="17" fill="${dark(c, .2)}"/><ellipse cx="160" cy="74" rx="82" ry="16" fill="${c}"/>` + cloth(k, 'M118 74C118 30 138 24 160 24C182 24 202 30 202 74Q160 88 118 74Z', c, 'orgu') + P('M118 62Q160 77 202 62V75Q160 89 118 75Z', '#e23e6d') },
    { id: 'kulaklik', n: 'Kulaklık', c: 5, tags: ['spor', 'gunluk'], f: (k, c) => S('M114 108C104 30 216 30 206 108', c, 7) + `<rect x="102" y="96" width="18" height="34" rx="9" fill="${dark(c, .2)}"/><rect x="200" y="96" width="18" height="34" rx="9" fill="${dark(c, .2)}"/>` },
    { id: 'tac', n: 'Pırlanta taç', c: 2, tags: ['sik'], price: 90, f: (k, c) => P('M124 70L120 38L137 54L146 28L160 48L174 28L183 54L200 38L196 70Q160 54 124 70Z', k.grad(mix(c, '#ffe08a', .5)), `stroke="${dark(c, .2)}" stroke-width="1"`) + [[120, 37], [146, 27], [174, 27], [200, 37]].map(a => C(a[0], a[1], 4, '#fff')).join('') + spark(160, 54, 9) + spark(138, 60, 5) + spark(182, 60, 5) }
  ],
  taki: [
    { id: 'inci', n: 'İnci takım', c: 9, tags: ['sik'], f: (k, c) => [-20, -14, -7, 0, 7, 14, 20].map(d => C(160 + d, 204 - d * d * .034, 3.6, c, `stroke="${dark(c, .25)}" stroke-width=".7"`)).join('') + [115, 205].map(x => C(x, 132, 4.4, c, `stroke="${dark(c, .25)}" stroke-width=".7"`)).join('') },
    { id: 'kalpkolye', n: 'Kalp kolye', c: 0, tags: ['romantik', 'gunluk'], f: (k, c) => S('M143 190Q160 218 177 190', '#e8b93e', 1.8) + heart(160, 209, 6.5, c) + [115, 205].map(x => heart(x, 133, 4.5, c)).join('') },
    { id: 'halka', n: 'Altın halka', c: 2, tags: ['gunluk', 'yaz'], f: (k, c) => [115, 205].map(x => C(x, 137, 8, 'none', `stroke="${mix(c, '#e8a92e', .5)}" stroke-width="3"`)).join('') },
    { id: 'zumrut', n: 'Taşlı gerdanlık', c: 5, tags: ['sik', 'geleneksel'], price: 70, f: (k, c) => S('M141 190Q160 224 179 190', '#f3c65a', 4) + [[148, 201], [160, 208], [172, 201]].map((a, i) => C(a[0], a[1], i === 1 ? 6 : 4.4, c, 'stroke="#f3c65a" stroke-width="2"') + C(a[0] - 1.4, a[1] - 1.6, 1.4, '#fff')).join('') + [115, 205].map(x => C(x, 131, 3, '#f3c65a') + P(`M${x} 134l5 9l-5 7l-5 -7Z`, c, 'stroke="#f3c65a" stroke-width="1.4"')).join('') }
  ],
  gozluk: [
    { id: 'yuvarlak', n: 'Yuvarlak gözlük', c: 11, tags: ['gunluk'], f: (k, c) => S('M126 111L115 107M194 111L205 107M155 112Q160 108 165 112', c, 2.4) + [140.5, 179.5].map(x => C(x, 113, 15.5, '#ffffff22', `stroke="${c}" stroke-width="2.8"`)).join('') },
    { id: 'gunes', n: 'Güneş gözlüğü', c: 11, tags: ['yaz', 'sik'], f: (k, c) => S('M124 107L115 104M196 107L205 104M153 108H167', c, 3.4) + [0, 1].map(i => P(i ? 'M164 103Q182 98 199 103Q200 128 182 129Q166 128 164 103Z' : 'M156 103Q138 98 121 103Q120 128 138 129Q154 128 156 103Z', k.vert(c, mix(c, '#f59bb8', .35)), `stroke="${c}" stroke-width="2"`)).join('') + S('M129 108L137 121M172 108L180 121', '#fff', 3, 'opacity=".5"') },
    { id: 'kalpgoz', n: 'Kalp gözlük', c: 0, tags: ['yaz', 'romantik'], f: (k, c) => S('M124 107L115 104M196 107L205 104M154 110H166', c, 3) + [140, 180].map(x => `<g opacity=".88">` + heart(x, 113, 15, mix(c, '#ffffff', .15)) + '</g>' + S(`M${x - 8} 105l5 9`, '#fff', 2.6, 'opacity=".7"')).join('') }
  ],
  canta: [
    { id: 'el', n: 'Şık el çantası', c: 4, tags: ['sik', 'gunluk'], f: (k, c) => S('M72 388C72 350 104 350 104 388', dark(c, .3), 4.5) + P('M56 386H120L126 432Q88 440 50 432Z', k.grad(c)) + P('M56 386H120L112 408Q88 414 64 408Z', dark(c, .14)) + C(88, 409, 5, '#ffe08a') },
    { id: 'sepet', n: 'Piknik sepeti', c: 10, cc: '#c98f4e', tags: ['yaz', 'romantik'], f: (k, c) => flower(70, 384, 6, '#f59bb8') + flower(88, 378, 7, '#fff') + flower(106, 384, 6, '#f7c948') + S('M58 392C58 340 118 340 118 392', dark(c, .2), 5) + cloth(k, 'M50 388H126L116 432Q88 440 60 432Z', c, 'orgu') + S('M50 390H126', dark(c, .25), 6) },
    { id: 'sirt', n: 'Kedi çanta', c: 11, tags: ['gunluk', 'spor'], f: (k, c) => S('M88 352V384', dark(c, .2), 4) + P('M62 380L64 362L78 374H98L112 362L114 380Q122 420 88 424Q54 420 62 380Z', k.grad(c)) + C(78, 392, 3.4, '#fff') + C(98, 392, 3.4, '#fff') + P('M85 400H91L88 404Z', '#f59bb8') + S('M70 400H60M72 405L62 409M106 400H116M104 405L114 409', '#fff', 1.3) },
    { id: 'buket', n: 'Çiçek buketi', c: 0, tags: ['romantik', 'sik'], f: (k, c) => S('M88 352L82 392M88 352L92 394M88 352L100 388', '#5b8a4c', 3) + P('M66 330L88 368L112 328Z', '#fbeee0') + [[72, 322], [88, 314], [104, 320], [80, 334], [98, 334], [89, 326]].map((a, i) => flower(a[0], a[1], 7, i % 3 ? c : '#fff')).join('') + P('M80 356H97L95 366H82Z', c) }
  ]
};
function belt(c) { return P('M134 281Q160 288 186 281L187 291Q160 299 133 291Z', dark(c, .25)); }
function pants(k, c, t, add, flare, crease) {
  const hip = 'M135 284C126 306 119 322 119 346Q121 366 130 372H190Q199 366 201 346C201 322 194 306 185 284Q160 291 135 284Z';
  return { b: P(tube(LEG_R, .03, t, add, flare), k.grad(c)) + P(tube(LEG_L, .03, t, add, flare), k.grad(c)) + P(hip, k.grad(c)) + S('M160 330V372', dark(c, .4), 2, 'opacity=".5"') + folds(c, crease ? ['M142 360V560', 'M180 360V560'] : ['M126 338Q138 346 150 342', 'M194 338Q182 346 170 342', 'M133 440Q142 446 152 440']) + S('M126 312Q134 322 144 318M194 312Q186 322 176 318', dark(c, .3), 1.4, 'opacity=".6"') + belt(c) + C(160, 290, 2.6, '#f7c948'), wide: flare > 2 || add > 5 };
}
function coat(k, c, y, add, o) {
  const w = y > 400 ? 60 : y > 350 ? 52 : 45, side = m => { const X = v => 160 + m * v; return `M${X(20)} 192C${X(30)} 198 ${X(38)} 200 ${X(44 + add * .4)} 206C${X(45)} 224 ${X(37 + add * .5)} 240 ${X(35 + add)} 252C${X(32 + add)} 272 ${X(29 + add)} 280 ${X(29 + add)} 290L${X(w + add * .4)} ${y}Q${X(w * .6)} ${y + 7} ${X(o.bl ? 6 : 17)} ${y + 5}L${X(o.bl ? 6 : 14)} 262Z`; };
  let s = [-1, 1].map(m => cloth(k, side(m), c, o.pr) + (o.puf ? [262, 296, 330, 364].map(q => S(`M${160 + m * 16} ${q}Q${160 + m * 32} ${q + 9} ${160 + m * 46} ${q - 2}`, dark(c, .35), 2, 'opacity=".55"')).join('') : '')
    + (o.st ? S(`M${160 + m * 20} 236H${160 + m * 38}M${160 + m * 16} ${y - 4}H${160 + m * 42}`, '#f7c948', 1.4, 'stroke-dasharray="3 2.5"') : '')
    + (o.lap ? P(`M${160 + m * 20} 191L${160 + m * 10} 268L${160 + m * 33} 226L${160 + m * 26} 219L${160 + m * 36} 210Z`, lite(c, .16), `stroke="${dark(c, .35)}" stroke-width="1"`) : '')).join('');
  if (o.bt) s += [262, 286, 310, 332].map(q => C(142, q, 3, '#fff')).join('');
  if (o.bl) s += P('M128 281Q160 291 192 281L193 294Q160 304 127 294Z', dark(c, .25)) + `<rect x="152" y="284" width="16" height="15" rx="3" fill="none" stroke="#6b3f28" stroke-width="3"/>` + [[150, 316], [170, 316], [150, 344], [170, 344]].map(a => C(a[0], a[1], 3, '#6b3f28')).join('');
  if (o.lap && !o.bl) s += C(148, 290, 3.2, '#ffe08a');
  let top = '';
  if (o.fur) top = [[128, 200], [136, 210], [144, 222], [150, 236], [192, 200], [184, 210], [176, 222], [170, 236], [130, 192], [190, 192]].map(a => C(a[0], a[1], 9.5, '#fdf3e7')).join('') + [[126, 198], [142, 218], [178, 218], [194, 198]].map(a => C(a[0], a[1], 5, '#fff')).join('');
  return { b: s, top, sl: sleeves(k, c, .93, add + 2, 0, o.pr, o.fur ? '#fdf3e7' : dark(c, .15)) };
}
const feet = f => ({ b: f(142, -1, LEG_L) + f(188, 1, LEG_R) });

/* --- saç: arka ve ön katman --- */
function hair(k, st, c) {
  const g = k.grad(c, .35, .18), hi = lite(c, .35), dk = dark(c, .4), sh = d => S(d, hi, 3, 'opacity=".45"'), ln = d => S(d, dk, 1.8, 'opacity=".5"');
  const parted = P('M110 124C98 62 126 36 162 36C200 36 222 64 210 124C207 104 200 88 180 76C164 92 138 96 124 100C116 106 113 114 110 124Z', g) + sh('M126 66C138 50 156 45 172 48') + ln('M180 76C172 66 160 60 150 60M124 100C132 88 150 80 166 78');
  const bangs = P('M110 126C96 62 126 36 160 36C194 36 224 62 210 126C207 112 204 104 200 98Q180 104 160 102Q138 104 120 98C115 106 112 114 110 126Z', g) + sh('M124 70C134 52 152 46 174 48') + ln('M136 100Q138 84 146 74M160 102V78M184 100Q182 84 174 74');
  const swept = P('M110 122C100 62 128 36 160 36C192 36 220 62 210 122C205 96 190 76 160 72C130 76 115 96 110 122Z', g) + sh('M126 72C136 54 154 48 174 52') + ln('M128 88C138 66 150 58 160 56M192 88C184 68 174 60 164 58');
  const bk = d => P(d, g);
  switch (st) {
    case 'dalga': return { b: bk('M104 100C84 140 104 164 88 200C74 232 96 250 84 288C108 300 138 286 144 262H178C184 286 214 300 238 286C224 250 246 232 232 198C216 164 236 140 216 100C206 40 114 40 104 100Z') + ln('M104 150C96 186 112 210 100 250M218 150C226 186 208 210 222 250'), f: parted + P('M112 104C98 140 116 160 104 196C96 222 112 240 104 262C126 250 128 224 122 204C116 180 126 160 115 130ZM208 104C222 140 204 160 216 196C224 222 208 240 216 262C194 250 192 224 198 204C204 180 194 160 205 130Z', g) + sh('M108 160C114 178 106 194 108 214M212 158C206 178 214 194 212 214') };
    case 'duz': return { b: bk('M106 96C94 160 96 230 94 292Q128 300 160 292Q196 300 226 292C224 230 226 160 214 96C204 40 116 40 106 96Z') + ln('M112 160L108 286M208 160L212 286'), f: parted + P('M111 106C102 160 104 220 102 268L120 270C124 220 120 170 114 128ZM209 106C218 160 216 220 218 268L200 270C196 220 200 170 206 128Z', g) };
    case 'kakul': return { b: bk('M106 96C94 150 98 200 96 240Q128 250 160 244Q196 250 224 240C222 200 226 150 214 96C204 40 116 40 106 96Z'), f: bangs + P('M110 110C102 150 104 190 104 226L119 226C122 190 118 160 113 132ZM210 110C218 150 216 190 216 226L201 226C198 190 202 160 207 132Z', g) };
    case 'kut': return { b: bk('M106 94C92 130 92 160 98 182Q128 192 160 186Q192 192 222 182C228 160 228 130 214 94C204 40 116 40 106 94Z'), f: parted + P('M111 104C96 136 98 164 104 182C116 182 122 172 121 160C120 146 114 138 113 124ZM209 104C224 136 222 164 216 182C204 182 198 172 199 160C200 146 206 138 207 124Z', g) + sh('M104 144Q102 160 107 172') };
    case 'topuz': return { b: C(160, 28, 26, g) + ln('M142 30C148 12 172 12 178 30M150 38C156 24 168 26 172 38') + sh('M146 18Q154 9 166 11'), f: swept + P('M112 104C106 122 108 136 112 148C116 138 116 126 114 116ZM208 104C214 122 212 136 208 148C204 138 204 126 206 116Z', g) };
    case 'orgu': return { b: bk('M106 98C98 130 100 160 112 178H206C220 160 222 130 214 98C204 40 116 40 106 98Z'), f: parted + P('M209 104C220 136 218 160 210 178L200 172C204 156 200 140 206 126Z', g), over: [0, 1, 2, 3, 4, 5].map(i => { const x = 208 - i * 2.2, y = 178 + i * 17, r = 13 - i * 1.1; return P(`M${x} ${y - 11}C${x - r * 1.5} ${y - 9} ${x - r * 1.3} ${y + 9} ${x} ${y + 12}C${x + r * 1.3} ${y + 9} ${x + r * 1.5} ${y - 9} ${x} ${y - 11}Z`, g) + ln(`M${x - r * .7} ${y - 4}Q${x} ${y + 2} ${x + r * .5} ${y + 7}`); }).join('') + P('M197 276C188 292 192 302 196 310C204 302 208 290 201 276Z', g) + `<rect x="190" y="271" width="16" height="7" rx="3" fill="#ffd23f"/>` };
    case 'kuyruk': return { b: bk('M170 44C214 14 258 54 250 118C246 160 262 184 246 218C236 190 220 176 218 140C216 100 210 74 176 66Z') + sh('M214 48C238 62 238 100 234 130') + ln('M200 50C226 76 226 120 236 170'), f: swept + `<rect x="182" y="40" width="18" height="11" rx="5" transform="rotate(35 191 45)" fill="#e23e6d"/>` };
    case 'ikiz': return { b: bk('M112 84C76 70 58 110 68 150C74 180 60 196 72 220C96 206 104 176 100 150C98 128 104 110 116 104ZM208 84C244 70 262 110 252 150C246 180 260 196 248 220C224 206 216 176 220 150C222 128 216 110 204 104Z') + ln('M84 104C76 130 88 160 78 196M236 104C244 130 232 160 242 196'), f: bangs + C(108, 92, 7, '#ffd23f') + C(212, 92, 7, '#ffd23f') };
    case 'kivir': { const pts = [[104, 84, 24], [98, 116, 25], [92, 150, 26], [98, 184, 26], [112, 210, 22], [216, 84, 24], [222, 116, 25], [228, 150, 26], [222, 184, 26], [208, 210, 22], [120, 54, 24], [146, 40, 24], [174, 40, 24], [200, 54, 24], [160, 90, 46]]; return { b: pts.map(a => C(a[0], a[1], a[2], c)).join('') + pts.slice(0, 14).map(a => S(`M${a[0] - 10} ${a[1] + 4}a11 11 0 1 1 14 8`, dk, 2, 'opacity=".45"') + S(`M${a[0] - 8} ${a[1] - 9}q6 -6 13 -3`, hi, 2.4, 'opacity=".5"')).join(''), f: [[118, 84, 15], [131, 70, 16], [150, 64, 17], [171, 64, 17], [190, 71, 16], [202, 86, 15], [112, 104, 11], [208, 104, 11]].map(a => C(a[0], a[1], a[2], c) + S(`M${a[0] - 7} ${a[1] + 3}a8 8 0 1 1 10 5`, dk, 1.7, 'opacity=".45"')).join('') }; }
    case 'sal': return { b: bk('M108 90C92 130 100 176 112 200H208C220 176 228 130 212 90C202 36 118 36 108 90Z'), f: `<path fill-rule="evenodd" fill="${g}" d="M160 38C116 38 102 74 104 112C106 146 112 172 122 188H198C208 172 214 146 216 112C218 74 204 38 160 38ZM160 70C190 70 201 88 201 110C200 138 182 163 160 165C138 163 120 138 119 110C119 88 130 70 160 70Z"/>` + ln('M112 82C130 54 190 54 208 82M108 120C110 150 118 170 136 184') + sh('M122 62C138 48 160 46 178 50'), over: P('M116 172C136 190 184 190 204 172C216 190 214 206 202 214C176 234 142 232 118 214C106 204 106 188 116 172Z', g) + ln('M116 186C140 208 184 206 206 186M124 206C146 222 180 220 198 206') + P('M184 206C196 236 194 262 186 286L160 276C172 254 172 232 168 214Z', g) + ln('M180 222C184 244 180 262 174 276') + C(176, 210, 4.5, '#ffe08a') };
  }
}
function face(k, ch, L) {
  const e = L.eye, m = x => 320 - x, eye = (x, s) => {
    const g = k.vert(dark(e, .45), lite(e, .22));
    return P(`M${x - 12} 115C${x - 8} 102 ${x + 8} 102 ${x + 12} 115C${x + 7} 125 ${x - 7} 125 ${x - 12} 115Z`, '#fffdfa') + `<g class="iris">` + C(x, 113.5, 8.4, g) + C(x, 113.5, 4, '#1d1018') + C(x + 3, 109.6, 2.7, '#fff') + C(x - 3, 117, 1.4, '#fff', 'opacity=".85"') + '</g>' +
      S(`M${x - 12.5} 115C${x - 8} 101.5 ${x + 8} 101.5 ${x + 12.5} 115`, '#2a1620', 3) + S(`M${x + s * 12} 114.5l${s * 5} -5M${x + s * 9.5} 109.5l${s * 4.4} -5${ch.stars >= 4 ? `M${x + s * 5.5} 106l${s * 2.6} -5` : ''}`, '#2a1620', 2.1) + S(`M${x - 7} 122.5Q${x} 125.5 ${x + 7} 122.5`, dark(ch.skin, .5), 1, 'opacity=".5"');
  };
  const bc = L.hair === 'sal' ? '#4a2b22' : dark(L.hc, L.hc > '#c' ? .4 : .15);
  return P('M108 112C100 108 100 126 111 131ZM212 112C220 108 220 126 209 131Z', dark(ch.skin, .1)) +
    P('M117 100C116 136 136 163 160 167C184 163 204 136 203 100C203 70 184 56 160 56C136 56 117 70 117 100Z', k.grad(ch.skin, .1, .3)) +
    `<ellipse cx="131" cy="133" rx="11" ry="6.5" fill="#f0697e" opacity=".32"/><ellipse cx="189" cy="133" rx="11" ry="6.5" fill="#f0697e" opacity=".32"/>` +
    mkAlt(L.mk) + `<g class="eyes">` + eye(140.5, -1) + eye(179.5, 1) + '</g>' +
    S('M129 98Q139 91 151 96M191 98Q181 91 169 96', bc, 3 * ch.brow) + S('M158 131Q161 134 164 131', dark(ch.skin, .35), 1.8) +
    P('M145.500 141Q154 142.500 160 143.500Q166 142.500 174.500 141Q169 155 160 155Q151 155 145.500 141Z', L.lip) + P('M149 143.300Q160 146 171 143.300Q167 149.500 160 149.500Q153 149.500 149 143.300Z', '#fffdfa') + S('M144.500 140L146.500 141.800M175.500 140L173.500 141.800', dark(L.lip, .35), 1.6) +
    (ch.name === 'Gamze' ? S('M138.500 139Q136.500 142 138.500 144.500M181.500 139Q183.500 142 181.500 144.500', dark(ch.skin, .38), 2) : '') +
    (ch.name === 'Merve' ? [[150, 128], [155, 130.5], [166, 130.5], [171, 128], [146, 131]].map(a => C(a[0], a[1], 1, '#b5744c')).join('') : '') +
    (ch.name === 'Efsun' ? C(177, 151, 1.5, '#5b3226') : '');
}
const findItem = (slot, w) => w && ITEMS[slot].find(i => i.id === w.id);
const defColor = it => it.cc || CLOTH_COLORS[it.c];
const defaultLook = id => { if (isBebek(id)) return bebekDefault(id); const c = CHARS[id]; return { hair: c.hair, hc: c.hc, eye: c.eye, lip: c.lip, w: {} }; };

/* L: {hair,hc,eye,lip,w:{slot:{id,c}}}; opt: {crop, extra, chef} -> svg metni */
function dollInner(id, L, opt = {}) {
  if (bebekLook(id, L)) return bebekInner(id, L);
  const ch = CHARS[id], k = kit(), skin = k.grad(ch.skin, .14, .25), W = L.w || {}, g = {};
  for (const s in ITEMS) { const it = findItem(s, W[s]); if (it) g[s] = { it, r: it.f(k, W[s].c || defColor(it)) }; }
  const H = opt.chef ? { ...hair(k, L.hair, L.hc), b: '' } : hair(k, L.hair, L.hc), shade = d => S(d, dark(ch.skin, .3), 1.3, 'opacity=".5"');
  const legs = P(tube(LEG_R), skin) + P(tube(LEG_L), skin) + P('M133 584Q131 604 122 611H147Q152 598 149 584ZM195 584Q197 604 206 611H183Q178 598 181 584Z', skin);
  let top = '', bot = '', sl = '';
  if (g.elbise) { bot = g.elbise.r.b; sl = g.elbise.r.sl || ''; }
  else {
    const u = g.ust ? g.ust.r : ITEMS.ust[0].f(k, '#fff8f0'), tuck = g.ust && g.ust.it.tuck;
    const a = g.alt ? g.alt.r : pants(k, '#8d8797', .62, 2, 0);
    bot = tuck ? u.b + a.b : a.b + u.b; sl = u.sl;
  }
  if (!g.ayak && !opt.chef) g.ayak = { it: ITEMS.ayak[1], r: ITEMS.ayak[1].f(k, '#fff1e2') };
  const wide = !g.elbise && g.alt && g.alt.r.wide, sh = g.ayak ? g.ayak.r.b : '', over = g.ayak && g.ayak.it.over && !wide, d = g.dis && g.dis.r;
  const hand = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})">` + P('M-5.500 -4C-8 4 -7 14 -2 18C3 19 6 12 5.500 -4Z', skin) + P('M4 1C9 4 9 9 6 12L3 7Z', skin) + tirnak(L.mk) + '</g>';
  const arms = P(tube(ARM_L), skin) + P(tube(ARM_R), skin) + hand(87, 350, 8) + hand(193, 309, 62);
  const body = (g.kanat ? g.kanat.r : '') + (d && d.back || '') + `<g transform="translate(0 7)">${H.b}</g>` + legs +
    (over ? '' : sh) + P(BODY, skin) + shade('M150 197Q156 202 158 201M170 197Q164 202 162 201') + P('M150 164Q160 178 170 164L170 176Q160 184 150 176Z', dark(ch.skin, .22), 'opacity=".45"');
  const dress = opt.chef ? chefCoat(k) : null;
  return `<g class="doll">` + body + (dress ? dress.b : bot) + (over ? (g.elbise ? sh + bot : sh) : '') +
    (d && d.b || '') + arms + (dress ? dress.sl : (d && d.sl) || sl) + (d && d.top || '') +
    (g.canta ? g.canta.r + hand(87, 350, 8) : '') + `<g class="head" transform="translate(0 7)">` + face(k, ch, L) + mkUst(L.mk) + H.f + (g.gozluk ? g.gozluk.r : '') + '</g>' + (g.taki && L.hair !== 'sal' ? g.taki.r : '') + `<g transform="translate(0 7)">` + (H.over || '') + (g.bas ? g.bas.r : '') + (opt.chef ? chefHat(k) : '') + '</g>' + (g.dost ? g.dost.r : '') + '</g>' + `<defs>${k.defs.join('')}</defs>`;
}
function chefCoat(k) {
  return { b: cloth(k, TORSO(330) + NECKS.bogaz, '#fffaf2') + S('M136 212Q160 224 184 212', '#d9cfc4', 1.5) + P('M144 184Q160 200 176 184L184 200L160 222L136 200Z', '#e23e6d') + P('M160 214L150 236L160 231L170 236Z', '#c42b56') + [240, 256, 272].map(y => C(149, y, 3, '#d9a441') + C(171, y, 3, '#d9a441')).join('') + P('M128 284Q160 294 192 284L206 420H114Z', '#1f5f5b') + P('M128 281Q160 291 192 281V291Q160 301 128 291Z', '#174845'), sl: sleeves(k, '#fffaf2', .8, 5, 0, 0, '#e23e6d') };
}
const chefHat = k => P('M118 72C90 66 88 26 120 26C128 2 192 2 200 26C232 26 230 66 202 72V84Q160 68 118 84Z', k.grad('#fffaf2', .1)) + S('M136 66C132 50 134 42 138 36M160 62V34M184 66C188 50 186 42 182 36', '#d9cfc4', 2) + P('M117 68Q160 52 203 68V84Q160 68 117 84Z', '#fff', 'stroke="#e6dccf" stroke-width="1"');
const dollSVG = (id, L, opt = {}) => `<svg viewBox="${opt.box || '20 -4 280 628'}" class="${opt.cls || ''}" role="img" aria-label="${CHARS[id].name}" preserveAspectRatio="${opt.par || 'xMidYMid meet'}">${dollInner(id, L, opt)}</svg>`;
