/* Mutfağı özelleştirme: her parçada ücretsiz klasik + ucuzdan pahalıya 5 seçenek.
   Görünüm seçilen seçenekten (G.kit), özellik sahip olunan en iyi seçenekten (G.kitOwn) gelir. Sıra ve anahtarlar kayıtta tutulur, değiştirme. */
const OZEL = {
  bicak: { n: 'Bıçak', p: ['6 dokunuşta doğrar', '5 dokunuşta doğrar', '4 dokunuşta doğrar', '3 dokunuşta doğrar', '2 dokunuşta doğrar', 'Tek dokunuşta doğrar'], v: [6, 5, 4, 3, 2, 1], o: [['Klasik bıçak', 0], ['Paslanmaz bıçak', 250], ['Seramik bıçak', 500], ['Şef bıçağı', 900], ['Şam çeliği bıçak', 2200], ['Altın işlemeli usta bıçağı', 5000]] },
  tezgah: { n: 'Tezgâh', tip: 1, v: [0, 5, 10, 20, 35, 60], o: [['Beyaz tezgâh', 0], ['Meşe tezgâh', 400], ['Mozaik tezgâh', 800], ['Siyah granit', 1500], ['Gül mermeri', 3000], ['Altın damarlı oniks', 6000]] },
  ocak: { n: 'Ocak ve fırın', p: ['Normal hızda pişirir', '%5 hızlı pişirir', '%10 hızlı pişirir', '%18 hızlı pişirir', '%26 hızlı pişirir', '%35 hızlı pişirir'], v: [0, .05, .1, .18, .26, .35], o: [['Siyah klasik', 0], ['Krem emaye', 500], ['Kırmızı retro', 1000], ['Çelik profesyonel', 2000], ['Lacivert pirinç', 4000], ['Gül altını şef ocağı', 8000]] },
  tencere: { n: 'Tencere', p: ['Ek kazanç yok', 'Ocak yemeğine +10 TL', 'Ocak yemeğine +20 TL', 'Ocak yemeğine +30 TL', 'Ocak yemeğine +45 TL', 'Ocak yemeğine +70 TL'], v: [0, 10, 20, 30, 45, 70], o: [['Bakır tencere', 0], ['Çiçekli emaye', 300], ['Çelik tencere', 700], ['Kırmızı döküm', 1400], ['Siyah granit tencere', 2600], ['Altın tencere', 5500]] },
  tahta: { n: 'Kesme tahtası', tip: 1, v: [0, 5, 10, 15, 25, 40], o: [['Kayın tahta', 0], ['Bambu tahta', 150], ['Zeytin ağacı', 350], ['Kalpli pembe', 700], ['Mermer tahta', 1300], ['Epoksi nehir', 2800]] },
  dolap: { n: 'Dolap', tip: 1, v: [0, 5, 10, 20, 30, 50], o: [['Zümrüt dolap', 0], ['Bulut beyazı', 600], ['Pudra pembe', 1200], ['Gece mavisi', 2200], ['Ceviz', 3800], ['Siyah ve altın', 7000]] },
  fayans: { n: 'Fayans', tip: 1, v: [0, 5, 10, 15, 25, 40], o: [['Beyaz fayans', 0], ['Nane yeşili', 300], ['Damalı', 650], ['Mavi çini', 1500], ['Gül kurusu balıksırtı', 2600], ['Altın derzli mermer', 5000]] }
};
const ozPerk = (c, t) => OZEL[c].p ? OZEL[c].p[t] : t ? `Her siparişe +${OZEL[c].v[t]} TL bahşiş` : 'Ek bahşiş yok';
const ozOwn = (c, t) => !t || (G.kitOwn[c] || []).includes(t);
const ozVal = c => OZEL[c].v[Math.max(0, ...(G.kitOwn[c] || []))];
const ozTip = () => Object.keys(OZEL).reduce((a, c) => a + (OZEL[c].tip ? ozVal(c) : 0), 0);

/* Renkler */
const DOLAP = [['#1c736e', '#0f4a47', '#f3c65a', '#17615d'], ['#f6f2ea', '#cdc3b3', '#a98f5f', '#8fb0bd'], ['#efb9c6', '#d08a9e', '#fff4f0', '#b4647f'], ['#263d70', '#14244a', '#f3c65a', '#1a2b52'], ['#80502f', '#55321c', '#f0cb86', '#46604f'], ['#211e27', '#d9a441', '#ffdc7a', '#322b38']];
const OCAK = [ // gövde, üst bant, şerit, cam, davlumbaz açık/koyu/parlak/alt
  ['#2d2a3a', '#4a4459', '#d9a441', '#17131f', '#d9a441', '#b57f2b', '#f3c65a', '#9c6a22'], ['#f5e9d0', '#e0cfab', '#b98a4a', '#3a2e24', '#f5e9d0', '#dccaa6', '#fff8e8', '#b98a4a'],
  ['#c3262f', '#97161f', '#eef0f4', '#2a1014', '#c3262f', '#97161f', '#eef0f4', '#a9b0ba'], ['#bcc5cf', '#dfe5ea', '#5b6672', '#1c2127', '#c6ced6', '#98a3af', '#eef2f5', '#6b7683'],
  ['#20376b', '#142347', '#e6b856', '#0d1530', '#20376b', '#142347', '#f0c76a', '#a87a2a'], ['#e6aa98', '#c98371', '#fff0e2', '#3a1f22', '#eebaa9', '#c98371', '#fff0e2', '#b06a58']];
const TENCERE = [['#c9713a', '#9c4c24', '#8a4a24', '#ffd0a0'], ['#fdf6ef', '#e6d5c8', '#d42a63', '#fff'], ['#cfd6de', '#a3adb9', '#6f7a87', '#fff'], ['#cf2f36', '#9c1d25', '#5a1116', '#ff9a94'], ['#44404f', '#2b2833', '#c98a4a', '#9a94a8'], ['#f3c64e', '#cb962c', '#8a5a12', '#fff4c4']];
const TAHTA = [['#d39a5c', '#b0763c', '#dcaa70'], ['#e6c683', '#c29a52', '#f0d79e'], ['#b98246', '#8a5a2a', '#cf9d60'], ['#f5b3c4', '#d98099', '#fbcfda'], ['#f3f0f1', '#c9c2c8', '#fff'], ['#7a4a2a', '#4f2d17', '#93603a']];

/* Desenler: [defs, dolgu] */
const ozPat = (id, w, h, s, x = 0, y = 0) => [`<pattern id="${id}" x="${x}" y="${y}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${s}</pattern>`, `url(#${id})`];
const ozR = (x, y, w, h, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const tezgahMat = t => [
  () => ['', '#fff7f0'],
  () => ozPat('tz1', 120, 40, ozR(0, 0, 120, 40, '#c99458') + S('M0 7Q40 2 80 8T120 7M0 18Q30 24 70 17T120 18M0 31Q50 26 120 31', '#a8733c', 1.800) + S('M0 39.500H120M60 0V40', '#8f5f2f', 1.200)),
  () => ozPat('tz2', 40, 30, ozR(0, 0, 40, 30, '#fff8ee') + ['#e8776a', '#3f9c95', '#f4c95c', '#7a8fd0', '#f4c95c', '#e8776a', '#7dbb8c', '#3f9c95', '#7a8fd0', '#3f9c95', '#e8776a', '#f4c95c'].map((c, i) => ozR(i % 4 * 10 + 1, (i / 4 | 0) * 10 + 1, 8, 8, c, 'rx="1.500"')).join('')),
  () => ozPat('tz3', 60, 40, ozR(0, 0, 60, 40, '#26242c') + [[6, 8], [19, 22], [31, 6], [44, 17], [54, 33], [12, 34], [37, 31], [25, 14], [50, 5]].map((a, i) => C(a[0], a[1], i % 3 ? 1.200 : 2, ['#8d889b', '#d8d3e0', '#5d586b'][i % 3])).join('')),
  () => ozPat('tz4', 160, 50, ozR(0, 0, 160, 50, '#efb7bd') + S('M0 12Q30 26 60 10T120 22T160 12M20 50Q50 30 84 44T160 36', '#fff', 3, 'opacity=".9"') + S('M0 30Q40 40 90 26T160 30M100 0Q110 20 130 24', '#c97885', 1.400)),
  () => ozPat('tz5', 170, 50, ozR(0, 0, 170, 50, '#f3dcae') + P('M0 0H60Q40 20 0 22ZM80 50Q110 24 170 30V50Z', '#e2ad62', 'opacity=".7"') + S('M0 24Q40 20 62 2M62 2Q80 30 120 24T170 24M78 50Q110 24 170 32', '#b97816', 2.600) + S('M20 50Q50 34 90 38', '#fff8e2', 3))
][t]();
const fayansMat = t => {
  const tugla = (id, a, b) => ozPat(id, 92, 96, ozR(0, 0, 92, 96, a) + S('M0 0H92M0 48H92M40 0V48M86 48V96', b, 2.200), 0, 96);
  return [
    () => tugla('fy0', '#f7f1ec', '#dfd1c8'), () => tugla('fy1', '#c4e6d4', '#94c8ae'),
    () => ozPat('fy2', 48, 48, ozR(0, 0, 48, 48, '#fff8ee') + ozR(0, 0, 24, 24, '#5c5666') + ozR(24, 24, 24, 24, '#5c5666'), 0, 96),
    () => ozPat('fy3', 64, 64, ozR(0, 0, 64, 64, '#f8fbfd') + S('M0 0H64V64H0Z', '#b9cfe0', 2) + [0, 90, 180, 270].map(r => `<g transform="rotate(${r} 32 32)">${P('M32 30Q22 20 32 6Q42 20 32 30Z', '#1f4e9c') + P('M32 24Q28 19 32 12Q36 19 32 24Z', '#d8433f') + P('M0 0H16Q14 14 0 16Z', '#2aa3b0') + S('M17 17L26 26', '#1f4e9c', 2.400) + C(16, 16, 3, '#1f4e9c')}</g>`).join('') + C(32, 32, 4, '#2aa3b0'), 0, 94),
    () => ozPat('fy4', 48, 24, ozR(0, 0, 48, 24, '#dfa3a6') + P('M0 0L24 24V12L12 0ZM0 12V24H12Z', '#e9b8b9') + S('M0 0L24 24L48 0M0 12L12 24M12 0L24 12L36 0M36 24L48 12M24 0V24M0 0V24', '#fbe6e2', 1.800), 0, 96),
    () => ozPat('fy5', 190, 95, ozR(0, 0, 190, 95, '#f8f5f3') + S('M10 95Q40 60 30 30T60 0M120 0Q110 40 140 56T176 95M60 95Q70 70 94 60', '#cfc8cc', 2.400) + S('M34 44Q60 50 80 30M142 58Q160 50 184 60', '#e0dadc', 1.600) + S('M0 1H190M0 48H190M95 0V48M1 48V95', '#d9a441', 2.600), 0, 96)
  ][t]();
};

/* Tencere: (x, y) tabanın ortası */
function tencereArt(x, y, t, ust) {
  const [a, b, c, h] = TENCERE[t];
  return S(`M${x - 46} ${y - 30}H${x + 46}`, c, 7) + P(`M${x - 36} ${y - 46}H${x + 36}V${y - 18}Q${x + 36} ${y - 6} ${x + 24} ${y - 6}H${x - 24}Q${x - 36} ${y - 6} ${x - 36} ${y - 18}Z`, a) + P(`M${x + 14} ${y - 46}H${x + 36}V${y - 18}Q${x + 36} ${y - 6} ${x + 24} ${y - 6}H${x + 8}Z`, b)
    + (t === 1 ? [[-22, -24], [-3, -17], [16, -25]].map(q => flower(x + q[0], y + q[1], 6, '#e85a86', '#ffd23f')).join('') : t === 4 ? [[-26, -30], [-14, -16], [-4, -32], [8, -20], [20, -31], [27, -15], [-24, -14]].map(q => C(x + q[0], y + q[1], 1.400, h)).join('') : S(`M${x - 28} ${y - 36}V${y - 18}`, h, 3.500))
    + (t === 5 ? S(`M${x - 34} ${y - 26}H${x + 34}`, '#fff4c4', 2) + C(x, y - 26, 5, '#d42a63') : '')
    + (ust ? E(x, y - 46, 36, 8, ust) : P(`M${x - 38} ${y - 44}Q${x} ${y - 68} ${x + 38} ${y - 44}Z`, b) + S(`M${x - 22} ${y - 51}Q${x - 10} ${y - 57} ${x} ${y - 57}`, h, 2.500) + C(x, y - 59, 5, c));
}

/* Bıçak 120x60, ucu solda */
function bicakArt(t) {
  const gen = 'M2 16Q28 54 78 48V13H2Z', rivet = c => C(86, 20.500, 2, c) + C(97, 20.500, 2, c) + C(108, 20.500, 2, c), sap = (c, e = '') => `<rect x="76" y="12" width="42" height="17" rx="7" fill="${c}" ${e}/>`;
  if (t === 1) return P('M4 18Q30 50 78 45V14H4Z', '#edf1f6') + P('M4 18Q30 50 78 45V38Q34 42 4 18Z', '#b4bfcd') + S('M20 18H70', '#fff', 2) + sap('#2b2f38') + rivet('#cfd6de');
  if (t === 2) return P('M4 18Q30 50 78 45V14H4Z', '#fff') + P('M4 18Q30 50 78 45V38Q34 42 4 18Z', '#d9ecec') + S('M4 18Q30 50 78 45V14H4Z', '#bfd8da', 1.500) + flower(60, 26, 5, '#f3a9bb', '#ffd23f') + sap('#ef7f9d') + S('M84 17H108', '#ffd0dc', 2.500);
  if (t === 3) return P(gen, '#e4e9f0') + P('M2 16Q28 54 78 48V40Q34 44 2 16Z', '#9fabbb') + S('M16 17H72', '#fff', 2.500) + ozR(74, 11, 7, 22, '#8a95a5', 'rx="2"') + sap('#1f1c22') + rivet('#e4e9f0');
  if (t === 4) return P(gen, '#aab4c2') + S('M12 20Q26 26 38 19T62 20T78 18M18 27Q32 33 44 26T66 27T78 25M28 34Q40 40 52 33T78 32M40 41Q52 45 62 40T78 40', '#66717f', 2) + S('M12 23Q26 29 38 22T62 23T78 21M28 37Q40 43 52 36T78 35', '#e9eef4', 1.400) + ozR(74, 10, 7, 24, '#c98a3a', 'rx="2"') + sap('#7a4524') + S('M84 17Q96 14 114 19M84 24Q98 21 112 25', '#55301a', 1.600);
  if (t === 5) return P(gen, '#ffe08a') + P('M2 16Q28 54 78 48V40Q34 44 2 16Z', '#cf9a2c') + S('M24 21Q32 33 40 24T56 24T72 24M36 34Q46 40 56 34T74 34', '#a86f16', 1.800) + S('M10 15H74', '#fffbe0', 2.500) + ozR(73, 9, 8, 26, '#fff0b0', 'rx="3"') + sap('#4a1230') + S('M84 14.500H112M84 26.500H112', '#ffd76a', 2) + P('M97 15l6 5.500l-6 5.500l-6 -5.500Z', '#ff5f8f') + C(116, 20.500, 4, '#ffd76a');
  return P('M4 18Q30 50 78 44V14H4Z', '#dfe5ee') + P('M4 18Q30 50 78 44V38Q34 42 4 18Z', '#a9b4c6') + sap('#3a2a2e');
}

/* Kesme tahtası dokusu, 200x120 */
const tahtaDoku = t => ['',
  S([10, 24, 38, 52, 66, 80, 94, 108].map(y => `M0 ${y}H200`).join(''), '#cda75f', 1.500) + S('M44 10V24M120 24V38M76 52V66M160 66V80M30 80V94M130 94V108', '#b98f48', 2),
  S('M0 20Q60 4 100 30T200 24M0 44Q50 30 90 52T200 48M0 74Q70 92 110 70T200 78M0 100Q60 84 120 102T200 96', '#8f5d2c', 2.400) + S('M130 60q14 -12 26 0q-12 12 -26 0q10 -5 18 0', '#6f441d', 2.400) + S('M0 32Q60 18 100 42T200 36M0 88Q60 104 120 86T200 88', '#d9ab6c', 2),
  [[28, 26], [100, 18], [170, 34], [60, 66], [140, 74], [24, 98], [96, 104], [180, 100]].map((a, i) => heart(a[0], a[1], i % 2 ? 9 : 12, i % 2 ? '#fff' : '#ea7f9c')).join(''),
  S('M0 30Q40 60 80 36T150 50T200 26M40 120Q70 80 120 92T200 74', '#c3bac3', 3) + S('M0 70Q30 84 60 70T110 74M120 0Q130 24 160 26', '#dcd5da', 2.400),
  S('M0 12H200M0 104Q80 98 200 108M0 26Q60 20 120 28', '#5a3319', 2.400) + P('M0 44Q40 26 84 46T200 38V80Q150 96 104 78T0 86Z', '#2fa6bf') + P('M0 56Q44 40 90 58T200 52V66Q150 78 100 66T0 70Z', '#7fdbe6') + S('M10 52Q50 42 90 56M120 72Q150 78 190 68', '#eafcff', 2.200)][t];
const tahtaSvg = t => t ? `<svg class="doku" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${tahtaDoku(t)}</svg>` : '';
const tahtaCss = t => `--b1:${TAHTA[t][0]};--b2:${TAHTA[t][1]};--b3:${TAHTA[t][2]}`;
/* Sahnedeki küçük tahta */
const tahtaProp = t => P('M170 288H400L414 306H156Z', TAHTA[t][0]) + (t === 5 ? P('M165 295Q230 288 290 297T407 295L411 301Q330 306 280 302T160 302Z', '#4fc3d6') : t === 3 ? [190, 240, 290, 340, 385].map(x => heart(x, 297, 5, '#fff')).join('') : t ? S('M172 294Q240 299 300 293T402 296M166 301Q260 297 408 302', TAHTA[t][1], 1.600) : '') + P('M156 306H414V312H156Z', t ? TAHTA[t][1] : '#a86f38');

/* Kart resimleri 64x64 */
const ozThumb = {
  bicak: t => `<g transform="translate(1 14) scale(.52)"><g transform="rotate(-8 60 30)">${bicakArt(t)}</g></g>`,
  tezgah: t => { const m = tezgahMat(t), d = DOLAP[0]; return `<defs>${m[0]}</defs>` + ozR(7, 34, 46, 26, d[0]) + S('M12 40H28V60M32 40H48V60', d[1], 2) + `<g transform="scale(.7)">${P('M2 24L14 12H82L90 24V50H78V38H2Z', m[1]) + P('M2 24H90V27H2Z', '#fff', 'opacity=".5"') + P('M2 35H78V38H2Z', '#000', 'opacity=".18"')}</g>`; },
  ocak: t => { const o = OCAK[t]; return ozR(8, 14, 48, 46, o[0], 'rx="4"') + ozR(8, 14, 48, 5, o[1]) + ozR(6, 10, 52, 5, o[2], 'rx="2"') + [16, 26.500, 37.500, 48].map(x => C(x, 24, 3, t === 5 ? '#ff7fa0' : o[2])).join('') + S('M14 32H50', o[2], 2.500) + ozR(13, 36, 38, 19, o[3], 'rx="3"') + ozR(18, 49, 28, 2, '#f08a2c'); },
  tencere: t => `<g transform="translate(32 62) scale(.64)">${tencereArt(0, 0, t)}</g>`,
  tahta: t => `<svg x="4" y="12" width="56" height="40" viewBox="0 0 200 143">${ozR(0, 0, 200, 143, TAHTA[t][0], 'rx="22"')}<g transform="translate(0 6)">${tahtaDoku(t)}</g>${ozR(0, 128, 200, 15, TAHTA[t][1], 'rx="8"')}<rect x="5" y="5" width="190" height="128" rx="18" fill="none" stroke="${TAHTA[t][2]}" stroke-width="9"/></svg>`,
  dolap: t => { const d = DOLAP[t]; return ozR(4, 4, 56, 56, d[3], 'rx="6"') + [8, 33].map((x, i) => ozR(x, 8, 23, 48, d[0], 'rx="2"') + `<rect x="${x + 4}" y="12" width="15" height="40" fill="none" stroke="${d[1]}" stroke-width="2"/>` + S(`M${i ? x + 2 : x + 21} 28V38`, d[2], 2.800)).join(''); },
  fayans: t => { const m = fayansMat(t); return `<defs>${m[0]}</defs><svg x="4" y="4" width="56" height="56" viewBox="${t === 5 ? '0 96 150 150' : '0 96 100 100'}">${ozR(0, 90, 200, 200, m[1])}</svg>`; }
};
