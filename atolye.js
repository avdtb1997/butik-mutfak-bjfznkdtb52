/* Pasta atölyesi: katlar, krema, meyve ve yazı serbest. Pasta tuvali 400x380. */
const PAS_RENK = [['Beyaz', '#fff8f2'], ['Pembe', '#f7a8bf'], ['Çikolata', '#6b3a24'], ['Sarı', '#ffe08a'], ['Nane', '#a8dfc4'], ['Mavi', '#9cc8f0'], ['Lila', '#c9a6e6'], ['Kırmızı', '#d8344f']];
const PAS_SUS = {
  krema: ['Krema gülü', c => P('M-15 6C-18 -6 -6 -8 -7 -14C-3 -24 8 -22 7 -14C10 -8 18 -4 15 6Q0 14 -15 6Z', c) + S('M-10 2Q0 7 10 1M-5 -8Q1 -4 6 -9', dark(c, .18), 2)],
  cilek: ['Çilek', () => P('M0 16C-14 8 -16 -6 -10 -10Q0 -14 10 -10C16 -6 14 8 0 16Z', '#e02f4b') + P('M-10 -10L-4 -15L0 -11L5 -16L10 -10L0 -6Z', '#4f9d4a') + [[-5, -2], [4, -3], [0, 5], [-6, 5], [6, 4]].map(a => C(a[0], a[1], 1.200, '#ffe08a')).join('')],
  kiraz: ['Kiraz', () => S('M0 -4Q2 -20 12 -24', '#4f8a2e', 2.500) + C(0, 5, 11, '#b3122e') + C(-4, 1, 3, '#ff8fa0')],
  mavi: ['Yaban mersini', () => [[-7, 4], [7, 4], [0, -6]].map(a => C(a[0], a[1], 8, '#3b4a9c') + C(a[0], a[1] - 2, 3, '#7485d6')).join('')],
  muz: ['Muz', () => E(0, 0, 14, 11, '#e8bb30') + E(0, -1.500, 13, 9.500, '#fff0b8') + [[-3, -3], [3, -3], [0, 2]].map(a => C(a[0], a[1], 1.300, '#a8783a')).join('')],
  limon: ['Limon', () => C(0, 0, 14, '#f3c623') + C(0, 0, 11.500, '#fff6c9') + S('M0 -10V10M-9 -5L9 5M-9 5L9 -5', '#f3c623', 2)],
  ciko: ['Çikolata', () => `<rect x="-12" y="-12" width="24" height="24" rx="3" fill="#5a2d1c"/>` + S('M0 -12V12M-12 0H12', '#7d4329', 2) + S('M-9 -9H-3', '#a86a48', 2)],
  kalp: ['Kalp', c => heart(0, 0, 12, c === '#fff8f2' ? '#e23e6d' : c)],
  yildiz: ['Yıldız', () => star(0, 0, 14, '#ffd23f')],
  cicek: ['Çiçek', c => flower(0, 0, 9, c === '#fff8f2' ? '#f59bb8' : c)],
  mum: ['Mum', c => `<rect x="-4" y="-22" width="8" height="28" rx="2" fill="${c === '#fff8f2' ? '#8ec7ea' : c}"/>` + S('M-4 -12L4 -17M-4 -3L4 -8', '#fff', 2) + P('M0 -40Q8 -30 0 -23Q-8 -30 0 -40Z', '#ffb42e') + P('M0 -34Q4 -29 0 -25Q-4 -29 0 -34Z', '#fff3c0')],
  seker: ['Renkli şeker', () => [[-9, -5, 20, '#e23e6d'], [2, -8, 80, '#2f9e8f'], [9, 2, -30, '#ffd23f'], [-4, 5, 60, '#2f6fbf'], [6, 9, 10, '#f27a3a']].map(a => `<rect x="${a[0] - 5}" y="${a[1] - 1.700}" width="10" height="3.400" rx="1.700" fill="${a[3]}" transform="rotate(${a[2]} ${a[0]} ${a[1]})"/>`).join('')]
};
G.pastalar = G.pastalar || [];
const PAS_BOS = () => ({ kat: 2, kek: '#fff8f2', kre: '#f7a8bf', akit: 1, sus: [], yazi: '', yr: '#d42a63' });
let PA = null, paT = 'krema', paR = '#fff8f2';
const paKat = n => { const w = [150, 112, 76], h = 62, a = []; let y = 334; for (let i = 0; i < n; i++) { a.push({ w: n === 1 ? 140 : w[i], y0: y - (n === 1 ? 92 : h), y1: y }); y -= h; } return a; };
function pastaSVG(p, x = '') {
  const k = kit(), kt = paKat(p.kat), ust = kt[kt.length - 1], on = kt[0];
  const g = kt.map((q, i) => { const r = q.w * .2, X = 200, side = `M${X - q.w} ${q.y0}V${q.y1}A${q.w} ${r} 0 0 0 ${X + q.w} ${q.y1}V${q.y0}Z`; let d = ''; if (p.akit) { d = `M${X - q.w} ${q.y0}`; const n = 9; for (let j = 0; j < n; j++) { const u0 = -1 + 2 * j / n, u1 = -1 + 2 * (j + 1) / n, y = u => q.y0 + r * Math.sqrt(1 - u * u), L = 12 + (j * 7 + i * 5) % 13; d += `C${X + u0 * q.w} ${y(u0) + L} ${X + u1 * q.w} ${y(u1) + L} ${X + u1 * q.w} ${y(u1)}`; } d += `A${q.w} ${r} 0 0 0 ${X - q.w} ${q.y0}Z`; } return P(side, k.grad(p.kek, .16, .1)) + S(`M${X - q.w} ${q.y1 - 3}A${q.w} ${r} 0 0 0 ${X + q.w} ${q.y1 - 3}`, p.kre, 9, 'stroke-dasharray=".1 11"') + E(X, q.y0, q.w, r, p.kre) + (d ? P(d, p.kre) : '') + E(X - q.w * .2, q.y0 - r * .25, q.w * .55, r * .4, '#fff', 'opacity=".25"'); }).join('');
  const yy = on.y0 + (on.y1 - on.y0) * .62 + on.w * .2, yz = p.yazi ? `<text x="200" y="${yy}" text-anchor="middle" font-family="'Baloo 2',Nunito,sans-serif" font-weight="700" font-size="${Math.min(34, on.w * 3 / Math.max(6, p.yazi.length))}" fill="${p.yr}" stroke="#fff" stroke-width="4" paint-order="stroke">${esc(p.yazi)}</text>` : '';
  return `<svg viewBox="0 0 400 390" role="img" aria-label="Pasta${p.yazi ? ', üstünde ' + esc(p.yazi) + ' yazıyor' : ''}" ${x}>` + E(200, 352, 186, 30, '#fff', 'stroke="#e3cdd6" stroke-width="3"') + E(200, 349, 160, 23, '#f7e6ec') + g + yz + p.sus.map(s => PAS_SUS[s[0]] ? `<g transform="translate(${s[1]} ${s[2]}) scale(1.15)">${PAS_SUS[s[0]][1](s[3])}</g>` : '').join('') + `<defs>${k.defs.join('')}</defs></svg>`;
}
const paIc = (p, x, y) => paKat(p.kat).some(q => Math.abs(x - 200) <= q.w + 4 && y >= q.y0 - q.w * .2 - 14 && y <= q.y1 + q.w * .2 * Math.sqrt(Math.max(0, 1 - ((x - 200) / q.w) ** 2)));
act.atolye = () => { snd('ok'); dugPas = false; PA = PA || PAS_BOS(); view = 'atolye'; atolye(); };
function atolye() {
  app.innerHTML = `<div class="ato"><div class="bar">${icon('back', 'atocik', 'Mutfağa dön')}<h2>Pasta atölyesi</h2>${coins()}${sndBtn()}</div><div class="masa"><div class="pst"></div><div class="tools">${icon('undo', 'pageri', 'Son süsü geri al')}${icon('clean', 'pasil', 'Baştan başla')}</div></div><div class="work"></div></div>`;
  paCiz(); paPanel();
}
const paCiz = () => { $('.pst').innerHTML = pastaSVG(PA); };
const renkler = (a, v) => `<div class="renk">${PAS_RENK.map(([n, c]) => `<button data-a="${a}" data-v="${c}" aria-pressed="${v === c}" aria-label="${n}"><i style="background:${c}"></i></button>`).join('')}</div>`;
function paPanel() {
  const bugun = G.pasGun === G.day, vit = G.pastalar;
  paint('.work', `<h3>Süs seç, pastaya dokun</h3><div class="shelf">${Object.entries(PAS_SUS).map(([k, s]) => `<button data-a="pasus" data-v="${k}" aria-pressed="${paT === k}" class="${paT === k ? 'sec' : ''}"><svg viewBox="-28 -${k === 'mum' ? 44 : 28} 56 56">${s[1](paR)}</svg>${s[0]}</button>`).join('')}</div>${['krema', 'kalp', 'cicek', 'mum'].includes(paT) ? `<h4>Süs rengi</h4>${renkler('parenk', paR)}` : ''}<label class="yaziL"><b>Üstüne yaz</b><input id="pyazi" maxlength="18" value="${esc(PA.yazi)}" placeholder="İyi ki doğdun" autocomplete="off"></label>${renkler('payr', PA.yr)}<h4>Kat sayısı</h4><div class="seg">${[1, 2, 3].map(n => `<button data-a="pakat" data-v="${n}" aria-pressed="${PA.kat === n}"><b>${n} kat</b></button>`).join('')}</div><h4>Kek rengi</h4>${renkler('pakek', PA.kek)}<h4>Krema rengi</h4>${renkler('pakre', PA.kre)}<div class="seg"><button data-a="paakit" aria-pressed="${!!PA.akit}"><b>Akan krema</b>${PA.akit ? 'Var' : 'Yok'}</button></div><button class="btn y" data-a="pakaydet" style="font-size:18px">${dugPas ? 'Düğüne gönder' : bugun ? 'Vitrine koy' : 'Vitrine koy ve sat'}</button><p class="oznot">${bugun ? 'Bugünün pastası satıldı. Yenileri vitrinde durur, yarın bir tane daha satabilirsin.' : 'Her mutfak günü bir pasta satabilirsin. Ne kadar çok süs, o kadar çok kazanç.'}</p>${vit.length ? `<h3>Vitrin</h3><div class="vitrin">${vit.map((p, i) => `<figure>${pastaSVG(p)}<figcaption><button data-a="paac" data-v="${i}">Aç</button> · <button data-a="paat" data-v="${i}">Sil</button></figcaption></figure>`).join('')}</div>` : ''}`);
}
const paYaz = () => { const e = $('#pyazi'); if (e) PA.yazi = e.value; };
const paDeg = f => { paYaz(); f(); snd('tap'); paCiz(); paPanel(); };
document.addEventListener('input', e => { if (e.target.id === 'pyazi') { PA.yazi = e.target.value; paCiz(); } });
document.addEventListener('pointerdown', e => {
  const s = view === 'atolye' && e.target.closest('.pst svg'); if (!s) return;
  const m = s.getScreenCTM().inverse(), x = e.clientX * m.a + m.e, y = e.clientY * m.d + m.f;
  if (!paIc(PA, x, y)) return toast('Süsü pastanın üstüne koy.');
  if (PA.sus.length >= 60) return toast('Bu pastaya daha fazla süs sığmaz!');
  PA.sus.push([paT, Math.round(x), Math.round(y), paR]); snd('put'); paCiz();
});
act.pasus = v => paDeg(() => { paT = v; }); act.parenk = v => paDeg(() => { paR = v; }); act.payr = v => paDeg(() => { PA.yr = v; });
act.pakat = v => paDeg(() => { PA.kat = +v; PA.sus = PA.sus.filter(s => paIc(PA, s[1], s[2])); }); act.pakek = v => paDeg(() => { PA.kek = v; }); act.pakre = v => paDeg(() => { PA.kre = v; }); act.paakit = () => paDeg(() => { PA.akit = PA.akit ? 0 : 1; });
act.pageri = () => { if (!PA.sus.length) return toast('Geri alınacak süs yok.'); PA.sus.pop(); snd('tap'); paCiz(); };
act.pasil = () => { PA = PAS_BOS(); snd('tap'); paCiz(); paPanel(); };
act.atocik = () => { paYaz(); go('kitchen'); };
const PAS_YORUM = ['Müşteri pastayı görünce önce selfie çekti, sonra alkışladı.', 'Çiğdem “Bunu yemeye kıyamam” dedi. Yedi.', 'Pasta o kadar güzel oldu ki kutusuna bile iltifat edildi.', 'Doğan pastayı görünce sandalyeden kalktı. Tarihe geçti.'];
act.pakaydet = () => {
  paYaz(); if (!PA.sus.length) { snd('bad'); return toast('Önce birkaç süs koy.'); }
  const sat = G.pasGun !== G.day, tur = new Set(PA.sus.map(s => s[0])).size, pay = 150 + PA.kat * 50 + Math.min(20, PA.sus.length) * 10 + tur * 25 + (PA.yazi ? 60 : 0);
  G.pastalar.unshift(JSON.parse(JSON.stringify(PA))); G.pastalar.length = Math.min(12, G.pastalar.length); G.pasSay = (G.pasSay || 0) + 1; if (typeof gorevIs === 'function') gorevIs('pasta');
  if (sat) { G.pasGun = G.day; addCoins(pay); snd('cash'); } save(); snd('alkis'); const p = PA; PA = PAS_BOS(); paCiz(); paPanel(); if (dugPasta(p)) { go('kitchen'); act.dugun(); return bant('<span><b>Pasta düğüne ayrıldı.</b>Coni şimdiden bir süs çaldı.</span>'); }
  openDlg(`<h2>${sat ? 'Pasta satıldı!' : 'Vitrinde yerini aldı!'}</h2><div class="pasbuy">${pastaSVG(p)}</div><p>${rand(PAS_YORUM)}</p>${sat ? `<p><b>+${TL(pay)}</b></p>` : ''}<div class="row"><button class="btn" data-a="close">Yeni pasta yap</button><button class="btn w" data-a="atocik">Mutfağa dön</button></div>`);
};
act.paac = i => { PA = JSON.parse(JSON.stringify(G.pastalar[i])); snd('tap'); paCiz(); paPanel(); $('.work').scrollTop = 0; };
act.paat = i => { G.pastalar.splice(i, 1); save(); snd('tap'); paPanel(); };
