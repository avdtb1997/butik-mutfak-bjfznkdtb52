/* Mantı, lahmacun, künefe, Türk kahvesi ve özel gün yemekleri. sulu: tencerede fokurdar, renk: tenceredeki yemeğin rengi,
   oz: yalnız o özel günde sipariş edilir. kapat ve serbet: dokunarak yapılan ek adımlar (DOKUN). */
Object.assign(ING, {
  kadayif: ['Kadayıf', E(32, 42, 27, 14, '#d99a3a') + E(32, 38, 27, 14, '#f0bd5e') + S('M9 36q8 -8 15 0t15 -2t16 2M12 42q9 -7 16 0t14 0t11 -2M16 31q8 -5 14 0t16 -1', '#c9822a', 2) + S('M14 39q9 -6 18 -1t18 -2', '#ffe2a0', 1.600)],
  kahve: ['Türk kahvesi', P('M15 18H49L52 56H12Z', '#6b3a24') + P('M42 18H49L52 56H43Z', '#4a2616') + P('M17 18L20 10H44L47 18Z', '#8a5236') + `<rect x="18" y="30" width="28" height="17" rx="3" fill="#ffe9c9"/>` + E(32, 38.500, 7, 5, '#5a2d1c', 'transform="rotate(-20 32 38.5)"') + S('M27 40q5 0 10 -3', '#d9a07a', 1.400)],
  su: ['Su', P('M18 10H46L42 56H22Z', '#dff2fb') + P('M20 24H44.500L42 56H22Z', '#8fd0ee') + P('M40 24H44.500L42 56H37Z', '#5fb0d8') + E(32, 24, 12.500, 3.500, '#c4e9f8') + S('M24 28L26 50', '#fff', 2.500, 'opacity=".8"')],
  susam: ['Susam', P('M8 34H56Q54 56 32 56Q10 56 8 34Z', '#fff') + P('M56 34Q54 56 32 56Q26 56 22 54Q46 54 48 34Z', '#e3d5dc') + E(32, 34, 24, 9, '#efd9a4') + [[18, 33], [25, 30], [33, 35], [41, 31], [47, 35], [28, 37], [37, 28]].map(a => E(a[0], a[1], 2.600, 1.600, '#c9a25a', `transform="rotate(30 ${a[0]} ${a[1]})"`)).join('')],
  tavuk: ['Hindi', P('M10 38C10 22 24 14 36 18C50 20 56 32 52 42C46 54 14 54 10 38Z', '#f3c9a8') + P('M20 46C36 52 50 44 52 34C56 46 46 54 32 53Q22 52 20 46Z', '#d99c78') + S('M46 24L56 12', '#f3c9a8', 8) + C(57, 11, 4, '#fff6ea') + C(53, 8, 3.500, '#fff6ea') + S('M18 32Q26 24 36 26', '#ffe6d2', 3.500)],
  pirinc: ['Pirinç', P('M14 22Q32 12 50 22L54 54Q32 62 10 54Z', '#e9d3ac') + P('M44 19L50 22L54 54Q48 57 42 58Z', '#c9ab78') + E(32, 22, 18, 7, '#fffaf0') + [[24, 21], [31, 24], [38, 21], [33, 18], [27, 25]].map(a => E(a[0], a[1], 2.800, 1.300, '#dcd0ba', `transform="rotate(${a[0] * 9} ${a[0]} ${a[1]})"`)).join('') + S('M20 40H44', '#b08a4e', 2.500)]
});
const lahm = E(32, 40, 29, 17, '#d99c4e') + E(32, 38, 29, 17, '#f3cf92') + E(32, 38, 24.500, 13.500, '#b8472e') + [[20, 34], [30, 31], [42, 34], [24, 42], [36, 43], [46, 40], [31, 38]].map((a, i) => i % 2 ? C(a[0], a[1], 2, '#4ea043') : E(a[0], a[1], 3, 2, '#7a2818')).join('');
const mantiT = (x, y, z = 1) => `<g transform="translate(${x} ${y}) scale(${z})">` + P('M-7 4L-5 -3L0 -7L5 -3L7 4Q0 8 -7 4Z', '#fbe6bf') + P('M0 -7L5 -3L7 4Q4 6 1 6Z', '#e6c48c') + S('M0 -6V2M-5 -2L0 1L5 -2', '#c99e5e', 1.100) + '</g>';
Object.assign(DISH_ART, {
  manti: bowl('#fff8f0', [[20, 31], [30, 29], [41, 31], [25, 35], [36, 35]].map(a => mantiT(...a, .8)).join('') + S('M16 30Q24 26 32 32T49 31', '#d8432e', 2.600) + [[22, 28], [34, 33], [44, 29]].map(a => C(a[0], a[1], 1.200, '#4ea043')).join('')),
  lahmacun: lahm + P('M44 20C54 16 60 22 56 29Q46 30 44 20Z', '#f4d73a') + S('M47 22L54 27', '#fff6c9', 1.600) + P('M8 26Q6 16 14 15Q20 16 16 24Z', '#4ea043'),
  kunefe: E(32, 46, 30, 11, '#c9763a') + E(32, 43, 30, 11, '#e8a266') + E(32, 41, 25, 9, '#f0a63a') + S('M10 40q7 -5 14 0t14 -1t14 1M14 44q8 -5 14 0t18 -1M18 36q8 -3 14 0t14 0', '#c9742a', 1.600) + E(26, 38, 11, 3, '#ffe2a0', 'opacity=".5"') + [[28, 38], [33, 40], [37, 37], [32, 36], [30, 42]].map(a => E(a[0], a[1], 2.600, 1.700, '#6fae3c')).join('') + S('M44 47q3 7 -1 11', '#fff3c8', 3),
  kahvem: E(31, 53, 26, 7, '#d42a63') + E(31, 51.500, 26, 7, '#fff') + E(31, 51.500, 17, 4, '#f3dce4') + P('M15 28H45Q45 50 30 50Q15 50 15 28Z', '#fff') + P('M38 28H45Q45 50 30 50Q27 50 25 49Q38 46 38 28Z', '#e6d9df') + S('M45 32Q55 32 53 38Q51 44 43 43', '#fff', 3.500) + E(30, 28, 15, 5, '#fff') + E(30, 28.500, 12.500, 3.600, '#5a2d1c') + S('M21 28q5 -2.500 9 0t9 0', '#b07a52', 1.600) + S('M16 38h27', '#d42a63', 2) + `<rect x="50" y="45" width="9" height="7" rx="2" fill="#f59bb8"/>` + S('M26 20q-4 -5 0 -10M34 20q-4 -5 0 -10', '#cdb9c2', 2.400),
  pide: E(32, 41, 29, 17, '#b87430') + E(32, 38, 29, 17, '#e8a94e') + E(32, 37, 22, 12, '#f3c574') + S('M14 34L42 47M20 28L50 42M30 25L54 35M50 28L22 47M42 25L13 42M54 34L34 49', '#c98438', 2) + [[24, 33], [36, 33], [30, 39], [42, 39], [20, 40], [34, 45], [44, 33]].map(a => E(a[0], a[1], 1.700, 1.100, '#fff3d4')).join(''),
  baklava: plate + [[32, 24], [20, 32], [44, 32], [32, 40]].map(a => `<g transform="translate(${a[0]} ${a[1]})">` + P('M-14 0L0 8V16L-14 8Z', '#c9812e') + P('M14 0L0 8V16L14 8Z', '#a8641e') + P('M-14 4L0 12L14 4V5.500L0 13.500L-14 5.500Z', '#ffe2a0') + P('M0 -8L14 0L0 8L-14 0Z', '#f0b04a') + P('M0 -3L5 0L0 3L-5 0Z', '#6fae3c') + '</g>').join(''),
  hindi: E(32, 50, 30, 9, '#fff', 'stroke="#dfd2d8" stroke-width="1"') + [[10, 48], [54, 48], [18, 53], [46, 53]].map(a => leaf(a[0], a[1], a[0] < 32 ? 20 : -20)).join('') + P('M12 42C10 24 24 16 34 18C48 18 56 30 52 42C48 54 16 54 12 42Z', '#c9702a') + P('M24 50C40 52 50 44 52 34C56 46 48 52 34 52Z', '#9a4c1c') + S('M18 34Q24 24 36 24', '#ffc98a', 3.500) + S('M15 46Q6 40 9 30', '#b35f22', 7) + C(9, 28, 4, '#fff6ea') + S('M48 46Q59 41 56 30', '#9a4c1c', 7) + C(56, 28, 4, '#fff6ea') + C(12, 53, 3.500, '#d8344f') + C(52, 53, 3.500, '#d8344f'),
  pilav: plate + P('M10 42Q14 20 32 20Q50 20 54 42Q32 52 10 42Z', '#fffaf0') + P('M42 24Q52 30 54 42Q46 46 38 47Q48 38 42 24Z', '#eadfca') + [[20, 34], [28, 27], [38, 30], [25, 40], [44, 38], [34, 37]].map((a, i) => i % 2 ? C(a[0], a[1], 2.600, '#e0b45a') : `<rect x="${a[0] - 4}" y="${a[1] - 3}" width="8" height="6" rx="2" fill="#8a4a2e"/>`).join('') + leaf(32, 21, -20)
});
CAKES.dgpasta = { kat: '#9cc8f0', dolgu: '#fff', krema: '#f7a8bf', sus: (x, y) => `<rect x="${x - 1.500}" y="${y - 11}" width="3" height="12" rx="1" fill="#fff"/>` + S(`M${x - 1.500} ${y - 4}l3 -2M${x - 1.500} ${y - 1}l3 -2`, '#d42a63', 1) + P(`M${x} ${y - 18}q3.500 4 0 6.500q-3.500 -2.500 0 -6.500Z`, '#ffb42e') };
CAKES.dugunpasta = { kat: '#fff8f2', dolgu: '#e6c27a', krema: '#fff', sus: (x, y) => flower(x, y, 3.400, '#f59bb8') };
for (const t of ['dgpasta', 'dugunpasta']) DISH_ART[t] = cakeArt(t);

const DISHES_YENI = {
  kahvem: { n: 'Türk kahvesi', ing: ['kahve', 'su', 'seker'], stir: 1, cook: ['ocak', 6], cezve: 1, sulu: 1, price: 150, day: 1 },
  lahmacun: { n: 'Lahmacun', ing: ['hamur', 'kiyma', 'domates', 'biber'], chop: ['domates', 'biber'], cook: ['firin', 10], price: 260, day: 1 },
  manti: { n: 'Mantı', ing: ['hamur', 'kiyma', 'sogan', 'yogurt'], chop: ['sogan'], kapat: 1, cook: ['ocak', 11], sulu: 1, renk: '#fff0cf', price: 360, day: 2 },
  kunefe: { n: 'Künefe', ing: ['kadayif', 'peynir', 'seker', 'fistik'], chop: ['fistik'], cook: ['ocak', 11], renk: '#f0a63a', serbet: 1, price: 340, day: 3 },
  pide: { n: 'Ramazan pidesi', ing: ['un', 'su', 'yumurta', 'susam'], stir: 1, cook: ['firin', 11], price: 240, day: 1, oz: 'iftar' },
  baklava: { n: 'Baklava', ing: ['hamur', 'fistik', 'seker', 'su'], chop: ['fistik'], cook: ['firin', 13], serbet: 1, price: 420, day: 1, oz: 'bayram' },
  hindi: { n: 'Fırında hindi', ing: ['tavuk', 'patates', 'sarimsak', 'limon'], chop: ['patates', 'limon'], cook: ['firin', 16], price: 520, day: 1, oz: 'yilbasi' },
  dgpasta: { n: 'Doğum günü pastası', ing: ['un', 'yumurta', 'sut', 'krema'], stir: 1, cook: ['firin', 13], deco: 1, price: 480, day: 1, oz: 'dogum' },
  pilav: { n: 'Düğün pilavı', ing: ['pirinc', 'et', 'sogan', 'su'], chop: ['sogan'], cook: ['ocak', 12], sulu: 1, renk: '#fffaf0', price: 420, day: 1, oz: 'dugun' },
  dugunpasta: { n: 'Düğün pastası dilimleri', ing: ['un', 'yumurta', 'krema', 'seker'], stir: 1, cook: ['firin', 13], deco: 1, price: 520, day: 1, oz: 'dugun' }
};
Object.assign(YALAN_YEMEK, {
  kahvem: ['Kahvemde fal baktım, “iade alacaksın” yazıyordu. Fala mı karşı geleceksiniz?', 'Fincanı ters kapatmış, içi bomboştu.'],
  lahmacun: ['Lahmacunu rulo yaptım, dürbün sandım, hiçbir şey göremedim. İade!', 'On iki tane limon sıkılmış, tabak tertemiz.'],
  manti: ['Mantıları saydım, kırk bir tane çıktı. Ben çift sayı severim. Paramı isterim!', 'Yoğurt bıyığıyla kapıyı açtı.'],
  kunefe: ['Künefenin peyniri o kadar uzadı ki karşı komşuya bağlandım. İade istiyorum!', 'Komşusu da tabağı sıyırıyordu.'],
  pide: ['Pidenin üstündeki susamları saydım, bir tane eksik. İade!', 'Eksik susam bıyığındaydı.'],
  baklava: ['Baklava kırk kat değil otuz dokuz kat çıktı. Paramı isterim!', 'Kutuyu cetvelle değil çatalla ölçmüş, boştu.'],
  hindi: ['Hindi bana göz kırptı, korktum. İade!', 'Kemikleri bile kalmamış.'],
  dgpasta: ['Mumu üfledim, dileğim tutmadı. Paramı verin!', 'Dileği “iade alayım”mış, yan komşu duymuş.'],
  pilav: ['Pilav tane tane geldi, ben bütün istemiştim. İade!', 'Üç tabak yemiş, dördüncüye kaşık arıyordu.'],
  dugunpasta: ['Pastadan gelin çıkmadı. Filmde çıkıyordu. İade isterim!', 'Kravatında krema vardı.']
});
/* Dokunma adımları: [başlık, açıklama, resim(kaç kere yapıldı)] */
const DOKUN = {
  kapat: ['Mantıları kapat', 'Hamur karelerine dokun, minik bohçalar gibi kapansınlar.', o => [0, 1, 2, 3, 4, 5].map(i => { const x = 45 + (i % 3) * 55, y = 38 + (i > 2) * 58; return i < o.dok ? mantiT(x, y, 2.900) : `<rect x="${x - 20}" y="${y - 19}" width="40" height="38" rx="3" fill="#fbe9c8" stroke="#dfc391" stroke-width="2"/>` + E(x, y, 9, 7, '#a8503a') + C(x - 3, y - 2, 2, '#d98a6a'); }).join('')],
  serbet: ['Şerbetini dök', 'Sıcak tatlının üstüne şerbeti gezdir. Cosss!', o => `<g transform="translate(36 6) scale(2)">${DISH_ART[o.dish]}</g>` + E(100, 88, 10 + o.dok * 7, 4 + o.dok * 2, '#ffd98a', 'opacity=".55"') + (o.dok ? S(`M${140 - o.dok * 6} 26Q${128 - o.dok * 6} 40 ${126 - o.dok * 6} 78`, '#ffcf6b', 5, 'opacity=".9"') : '') + `<g transform="translate(${146 - o.dok * 6} 18) rotate(-28)">` + P('M-14 -12H14L11 16H-11Z', '#dff2fb') + P('M-13 -4H13L11 16H-11Z', '#ffcf6b') + S('M14 -8Q26 -6 22 4Q20 10 13 8', '#dff2fb', 4) + '</g>']
};
const cezveArt = (x, y, yan) => `<g transform="translate(${x} ${y})">` + S('M20 -34L52 -46', '#7a4a2c', 7) + P('M-20 0H20L15 -26L19 -38H-19L-15 -26Z', '#d98a4a') + P('M8 0H20L15 -26L19 -38H9L6 -26Z', '#b0622a') + E(0, -38, 19, 5.500, '#f0b07a') + E(0, -38, 15, 4, yan ? '#1c0f0a' : '#5a2d1c') + (yan ? '' : S('M-10 -39q5 -3 10 0t10 0', '#c98a5e', 2)) + S('M-14 -14H15', '#ffd0a0', 1.800) + '</g>';
