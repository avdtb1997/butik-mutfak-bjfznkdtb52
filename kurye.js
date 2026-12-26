/* Kurye yolda: üç şeritli yol, yukarıdan aşağı akar. Parmakla sağa sola kaydır, dokun ya da ok tuşlarını kullan.
   Paket hiç kaybolmaz: çarpınca sallanır ve bahşiş azalır. */
const dugunKart = () => typeof dugKart === 'function' ? dugKart() : '';
const motorArt = () => E(0, 62, 26, 9, '#2a1030', 'opacity=".22"') +
  `<rect x="-6" y="28" width="12" height="38" rx="6" fill="#2d2a3a"/><rect x="-6" y="-56" width="12" height="32" rx="6" fill="#2d2a3a"/>` + P('M-15 -34Q0 -46 15 -34L18 12H-18Z', '#d42a63') + P('M4 -40Q12 -38 15 -34L18 12H8Z', '#a81f4c') +
  S('M-30 -30Q-14 -40 0 -36Q14 -40 30 -30', '#3a2a2e', 5) + S('M-30 -30L-36 -27M30 -30L36 -27', '#2d2a3a', 8) + C(0, -40, 6, '#fff3b0') +
  S('M-14 -8Q-28 -14 -29 -28M14 -8Q28 -14 29 -28', '#2f9e8f', 10) + P('M-19 -12Q0 -22 19 -12L17 18H-17Z', '#2f9e8f') + C(0, -16, 16, '#ffd23f') + P('M-14 -20Q0 -34 14 -20Q8 -26 0 -26Q-8 -26 -14 -20Z', '#5d4a50') + S('M0 -31V-4', '#fff', 3.500) +
  `<rect x="-24" y="10" width="48" height="42" rx="5" fill="#e0ad72"/><rect x="-24" y="10" width="48" height="10" rx="4" fill="#f0c795"/><rect x="-24" y="44" width="48" height="8" rx="4" fill="#b98550"/>` + heart(0, 32, 9, '#d42a63');
const kopekArt = c => E(0, 30, 34, 7, '#2a1030', 'opacity=".2"') + `<g class="kos1">${S('M-18 10L-26 28M16 10L26 26', dark(c, .2), 7)}</g><g class="kos2">${S('M-12 10L-6 28M10 10L4 28', c, 7)}</g>` + `<g class="kuy">${S('M-24 0Q-38 -8 -36 -22', c, 7)}</g>` + E(-2, 2, 27, 15, c) + E(-6, 8, 17, 7, lite(c, .5)) + C(27, -13, 15, c) + P('M17 -22Q8 -20 12 -2Q20 -4 21 -18Z', dark(c, .3)) + E(39, -8, 10, 7, lite(c, .5)) + C(47, -11, 3.500, '#2d2a3a') + C(29, -17, 2.600, '#2d2a3a') + P('M34 -4Q40 2 45 -4Q44 6 39 6Q34 5 34 -4Z', '#f0567f') + S('M17 -1Q23 4 31 2', '#d42a63', 4);
const KY_ENGEL = {
  cukur: { w: 27, h: 15, art: () => P('M-33 2Q-30 -17 -8 -15Q10 -22 26 -10Q38 2 26 14Q6 23 -14 17Q-34 16 -33 2Z', '#6f6a80') + P('M-26 3Q-22 -9 -6 -9Q10 -14 21 -5Q29 4 18 10Q0 16 -14 11Q-27 11 -26 3Z', '#2d2a3a') + P('M-18 5Q-6 -3 14 3Q8 10 -6 9Z', '#4b4860') + S('M-33 2L-44 6M26 -10L36 -19M10 17L16 27', '#6f6a80', 3), m: ['Çukur değil, belediye havuzu!', 'Hop! Paket zıpladı, köfteler de.', 'Bu çukurun posta kodu varmış.'] },
  dubal: { w: 18, h: 20, art: () => E(0, 22, 25, 7, '#2a1030', 'opacity=".22"') + P('M-24 14H24V22H-24Z', '#d9601f') + P('M-7 -28H7L17 14H-17Z', '#f27a3a') + P('M-10 -12H10L13 0H-13Z', '#fff') + P('M2 -28H7L17 14H8Z', '#2a1030', 'opacity=".12"'), m: ['Dubayla tanıştınız.', 'Duba “pardon” dedi.'] },
  su: { w: 28, h: 14, art: () => P('M-34 4Q-36 -12 -12 -11Q4 -20 20 -10Q40 -8 33 6Q22 18 -4 14Q-30 18 -34 4Z', '#7cc4e6') + P('M-22 0Q-14 -8 0 -7', '#fff', 'opacity=".0"') + S('M-20 -2Q-12 -8 -2 -6M8 6Q16 7 22 2', '#dff2fb', 3), m: ['Şlap! Kaldırımdaki teyze ıslandı.', 'Su birikintisi derinmiş, balık selam verdi.'] },
  tavuk: { w: 18, h: 18, art: () => E(0, 20, 20, 6, '#2a1030', 'opacity=".2"') + S('M-4 12V21M5 12V21', '#f0a63a', 3.500) + P('M-22 -8Q-14 16 4 14Q20 12 18 -6Q16 -14 8 -10Q-6 -2 -22 -8Z', '#fff') + C(13, -14, 9, '#fff') + P('M8 -22Q9 -29 13 -24Q16 -30 19 -22Z', '#d8344f') + P('M21 -15L30 -12L21 -9Z', '#f0a63a') + C(15, -15, 1.800, '#2d2a3a') + P('M-10 0Q0 10 8 0Q0 -4 -10 0Z', '#e6d9df'), m: ['Tavuk neden karşıya geçti? Paket için.', 'Gıdak! Tavuk kuryeye bir yıldız verdi.'] },
  kopek: { w: 27, h: 22, art: i => kopekArt(['#c98a4e', '#8a5a3c', '#e8d2b0'][i % 3]), m: ['Köpek paketi kokladı, onayladı.', 'Hav! Bir köfte bahşiş gitti.', 'Köpek kuryeyi değil, köfteyi seviyor.'] }
};
const KY_AL = { para: () => C(0, 0, 15, '#d99a1e') + C(0, -2, 14, '#ffd23f') + `<text x="0" y="5" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="19" fill="#a8641e">₺</text>`, kalp: () => C(0, 0, 18, '#fff') + heart(0, 0, 12, '#e23e6d') };
const evArt = (x, y, i) => { const c = ['#e87c5c', '#4fa89c', '#e0a23f', '#a86fb8', '#5f8fc4'][i % 5], d = dark(c, .2); return `<g transform="translate(${x} ${y})">` + `<rect x="-56" y="-58" width="112" height="116" rx="4" fill="#2a1030" opacity=".12" transform="translate(6 7)"/>` + P('M-56 -58H56L0 0Z', lite(c, .16)) + P('M-56 -58L0 0L-56 58Z', c) + P('M56 -58L0 0L56 58Z', d) + P('M-56 58H56L0 0Z', dark(c, .1)) + S('M-56 -58L56 58M56 -58L-56 58', lite(c, .4), 3) + (i % 2 ? `<rect x="12" y="-42" width="16" height="16" fill="#f4e8e0"/><rect x="15" y="-39" width="10" height="10" fill="#5d4a50"/>` : C(-22, 12, 10, '#e6eef4') + C(-22, 12, 4, '#8fa3b4')) + '</g>'; };
const agacArt = (x, y) => `<g transform="translate(${x} ${y})">` + C(4, 5, 23, '#2a1030', 'opacity=".12"') + C(0, 0, 23, '#4c9a52') + C(-6, -6, 14, '#69b866') + C(9, 8, 8, '#3c8344') + '</g>';
const kuryeKart = () => `<svg viewBox="-50 -66 100 136" aria-hidden="true">${motorArt()}</svg>`;
const SERIT = [-80, 0, 80], KY_BOY = 740, KY_M = 590;
let KY = null;
act.kurye = () => { hush(); view = 'kurye'; muzik('mutfak'); kuryeCiz(); };
function kuryeCiz() {
  KY = { on: false, n: (KY && KY.n || 0) + 1 };
  app.innerHTML = `<div class="kury"><div class="bar">${icon('back', 'kycik', 'Mutfağa dön')}<h2>Kurye yolda</h2><span class="kysag" role="img" aria-label="Paketin durumu"></span>${coins()}${sndBtn()}</div><div class="yol" tabindex="0" aria-label="Sağa sola kaydırarak kaç"><svg preserveAspectRatio="xMidYMid meet"><g id="kyzemin"></g><g id="kyseyler"></g><g id="kymotor" transform="translate(0 590)"><g id="kysars">${motorArt()}</g></g></svg><div class="kyyol"><i></i></div></div></div>`;
  kyOlc(); let s = ''; // zemin 1280 birimde bir tekrar eder
  for (const y0 of [-1280, 0]) { s += `<g transform="translate(0 ${y0})">`; for (let i = 0; i < 8; i++) { const y = 80 + i * 160; for (let j = 0; j < 7; j++) for (const y1 of [-1, 1]) { const x = y1 * (226 + j * 150); s += (i + j * 3 + (y1 > 0 ? 1 : 0)) % 4 ? evArt(x, y, i + j * 2 + (y1 > 0 ? 3 : 0)) : agacArt(x - 20, y - 26) + agacArt(x + 24, y + 26); } } s += '</g>'; }
  const cizgi = Array.from({ length: 32 }, (_, i) => [-40, 40].map(x => `<rect x="${x - 3}" y="${-1280 + i * 80 + 16}" width="6" height="42" rx="3" fill="#fff" opacity=".75"/>`).join('')).join('');
  $('#kyzemin').innerHTML = `<rect x="-1400" y="-1300" width="2800" height="2700" fill="#a9d18e"/><rect x="-152" y="-1300" width="304" height="2700" fill="#efe2d2"/><rect x="-124" y="-1300" width="248" height="2700" fill="#8f8aa3"/><rect x="-130" y="-1300" width="6" height="2700" fill="#cdbfae"/><rect x="124" y="-1300" width="6" height="2700" fill="#cdbfae"/>` + cizgi + s;
  kySag(5);
  const ilk = G.kuryeGun !== G.day;
  $('.yol').insertAdjacentHTML('beforeend', `<div class="kygir"><h3>Paketi sağ salim götür!</h3><p>Sağa sola kaydır ya da gitmek istediğin tarafa dokun. Bilgisayarda ok tuşları da olur.</p><p>Çukurdan, köpekten ve meraklı tavuktan kaç. Yoldaki bahşişleri topla.</p>${ilk ? '<p><b>Bugünün ilk teslimatına 200 TL</b></p>' : ''}<button class="btn y" data-a="kybas">Yola çık</button></div>`);
}
const kyOlc = () => { const s = $('.yol svg'), r = s && s.getBoundingClientRect(); if (!r || !r.height) return; const w = Math.max(320, KY_BOY * r.width / r.height); s.setAttribute('viewBox', `${-w / 2} 0 ${w} ${KY_BOY}`); };
addEventListener('resize', () => { if (view === 'kurye') kyOlc(); });
const kySag = n => { const e = $('.kysag'); if (e) { e.innerHTML = Array.from({ length: 5 }, (_, i) => `<svg viewBox="0 0 24 24" aria-hidden="true">${heart(12, 12, 9, i < n ? '#ffd23f' : '#a81f4c')}</svg>`).join(''); e.setAttribute('aria-label', `Paketin durumu: 5 üzerinden ${n}`); } };
act.kycik = () => { KY = null; go('kitchen'); };
act.kybas = () => {
  const usta = G.mode === 'usta', no = KY.n; const g = $('.kygir'); if (g) g.remove(); kySag(5); $('#kyseyler').innerHTML = '';
  KY = { on: true, n: no, s: 1, x: 0, y: 0, hiz: usta ? 300 : 230, uz: usta ? 11500 : 8200, sag: 5, para: 0, dok: 0, son: 420, sey: [], t: 0, once: performance.now(), k: 0, bos: 1 };
  snd('zil'); $('.yol').focus({ preventScroll: true }); requestAnimationFrame(kyKare);
};
const kyGit = d => { if (!KY || !KY.on) return; const s = Math.max(0, Math.min(2, KY.s + d)); if (s !== KY.s) { KY.s = s; snd('tap'); } };
function kyEkle(tur, serit, y = -60) {
  const kop = tur === 'kopek', yon = Math.random() < .5 ? 1 : -1, id = ++KY.k, al = KY_AL[tur];
  const q = { id, tur, al: !!al, x: kop ? -yon * 215 : SERIT[serit], y, vx: kop ? yon * (G.mode === 'usta' ? 120 : 92) : tur === 'tavuk' ? 16 : 0, yon, hav: 0 };
  $('#kyseyler').insertAdjacentHTML('beforeend', `<g id="ky${id}"><g transform="scale(${q.yon < 0 && kop ? -1 : 1} 1)">${al ? al() : KY_ENGEL[tur].art(id)}</g></g>`);
  q.e = document.getElementById('ky' + id); KY.sey.push(q);
}
function kyDalga() { // her dalgada en az bir şerit açık kalır
  const y = KY, r = Math.random(), a = shuf([0, 1, 2]), sabit = ['cukur', 'cukur', 'dubal', 'su', 'tavuk'];
  if (r < .27 && y.son > 900) { kyEkle('kopek', 0); kyEkle('para', a[0], -190); }
  else { kyEkle(rand(sabit), a[0]); if (Math.random() < (G.mode === 'usta' ? .6 : .32)) kyEkle(rand(sabit), a[1], -60 - Math.random() * 40); const ol = Math.random() < .12 && y.sag < 5 ? 'kalp' : 'para'; kyEkle(ol, a[2]); if (ol === 'para') { kyEkle('para', a[2], -110); if (Math.random() < .5) kyEkle('para', a[2], -160); } }
}
function kyKare(now) {
  const y = KY; if (!y || !y.on || view !== 'kurye' || !$('#kymotor')) return;
  const dt = Math.min(.04, (now - y.once) / 1000); y.once = now;
  if (!dlg.open && !document.hidden) kyAdim(dt);
  requestAnimationFrame(kyKare);
}
function kyAdim(dt) {
  const y = KY, v = y.hiz * (1 + Math.min(.45, y.y / y.uz * .45)) * (y.dur > 0 ? .45 : 1); y.t += dt; y.dur -= dt; y.dok -= dt; y.y += v * dt;
  y.x += (SERIT[y.s] - y.x) * Math.min(1, dt * 11); const eg = (SERIT[y.s] - y.x) * .22, zip = y.dur > 0 ? Math.sin(y.t * 40) * 7 : 0;
  $('#kymotor').setAttribute('transform', `translate(${y.x.toFixed(1)} ${KY_M})`); $('#kysars').setAttribute('transform', `rotate(${(eg + zip).toFixed(1)}) translate(0 ${(Math.sin(y.t * 22) * 1.2).toFixed(1)})`); $('#kysars').setAttribute('opacity', y.dok > 0 && Math.sin(y.t * 26) > .2 ? .55 : 1);
  $('#kyzemin').setAttribute('transform', `translate(0 ${(y.y % 1280).toFixed(1)})`);
  if (y.y > y.son && y.y < y.uz - 900) { kyDalga(); y.son = y.y + (G.mode === 'usta' ? 300 : 370); }
  if (!y.kapi && y.y > y.uz - 640) { y.kapi = 1; $('#kyseyler').insertAdjacentHTML('beforeend', `<g id="kyson"><rect x="-124" y="-16" width="248" height="32" fill="#fff"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${-124 + (i >> 1) * 31 + (i % 2) * 15.500}" y="${i % 2 ? 0 : -16}" width="15.500" height="16" fill="#2d2a3a"/>`).join('')}<g transform="translate(0 -62)"><rect x="-86" y="-22" width="172" height="40" rx="10" fill="#d42a63"/><text y="6" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="20" fill="#fff">Müşterinin evi</text></g></g>`); }
  for (const q of [...y.sey]) {
    q.y += v * dt; q.x += q.vx * dt * (q.tur === 'kopek' && q.y < 40 ? .3 : 1); if (q.tur === 'tavuk' && Math.abs(q.x) > 100) q.vx = -q.vx;
    if (q.tur === 'kopek' && !q.hav && q.y > 60) { q.hav = 1; snd('havla'); }
    q.e.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`);
    const T = KY_ENGEL[q.tur], dx = Math.abs(q.x - y.x), dy = Math.abs(q.y - KY_M);
    if (q.al ? dx < 38 && dy < 52 : !q.vur && dx < T.w + 15 && dy < T.h + 38) {
      if (q.al) { q.e.remove(); y.sey = y.sey.filter(z => z !== q); if (q.tur === 'kalp') { y.sag = Math.min(5, y.sag + 1); kySag(y.sag); snd('ok'); } else { y.para += 10; snd('para'); } continue; }
      if (y.dok <= 0) { q.vur = 1; y.sag = Math.max(0, y.sag - 1); y.dok = 1.3; y.dur = .45; y.carp = (y.carp || 0) + 1; kySag(y.sag); snd('fren'); toast(rand(T.m)); }
    }
    if (q.y > KY_BOY + 80) { q.e.remove(); y.sey = y.sey.filter(z => z !== q); }
  }
  const s = $('#kyson'); if (s) s.setAttribute('transform', `translate(0 ${(KY_M - (y.uz - y.y)).toFixed(1)})`);
  const b = $('.kyyol i'); if (b) b.style.width = Math.min(100, y.y / y.uz * 100) + '%';
  if (y.y >= y.uz) kyBitti();
}
const KY_SON = ['Paket çorbaya döndü ama müşteri “fusion mutfak” deyip alkışladı.', 'Paketin bir köşesi içeri, bir köşesi dışarı bakıyor. Müşteri çerçeveletecek.', 'Kutu biraz yamuk, içindekiler birbirine sarılmış. Müşteri duygulandı.', 'Pizza hafif sağa yatmış. Müşteri de sağa yatıp yedi.', 'Bir küçük sallantı, o kadar. Müşteri kapıda bekliyordu.', 'Tek damla dökülmedi! Müşteri kuryeyi alnından öpmek istedi, kask engel oldu.'];
function kyBitti() {
  const y = KY; y.on = false; const ilk = G.kuryeGun !== G.day, tl = y.para + y.sag * 20 + (ilk ? 200 : 0), yz = Math.max(1, y.sag); G.kuryeGun = G.day; G.kurSay = (G.kurSay || 0) + 1; if (y.sag === 5) G.kurTam = (G.kurTam || 0) + 1; addCoins(tl); if (typeof gorevIs === 'function') gorevIs('kurye');
  $('#kysars').setAttribute('opacity', 1); snd(y.sag >= 4 ? 'alkis' : 'win'); kySag(y.sag);
  openDlg(`<div class="gzb">${gzYuz(y.sag >= 4 ? 'gulen' : y.sag >= 2 ? 'goz' : 'saskin')}<h2>Paket teslim edildi!</h2></div><p>${stars(yz)}</p><p>${KY_SON[y.sag]}</p><p>Yoldan ${TL(y.para)}, sağlam paket için ${TL(y.sag * 20)}${ilk ? ', günün ilk teslimatı için 200 TL' : ''}.</p><p><b>+${TL(tl)}</b></p><div class="row"><button class="btn" data-a="kytek">Bir paket daha</button><button class="btn w" data-a="kycik2">Mutfağa dön</button></div>`, 1);
}
act.kytek = () => { closeDlg(); act.kybas(); };
act.kycik2 = () => { closeDlg(); act.kycik(); };
addEventListener('keydown', e => { if (view !== 'kurye' || dlg.open) return; const d = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 }[e.key]; if (d) { e.preventDefault(); kyGit(d); } });
let kyP = null;
document.addEventListener('pointerdown', e => { if (view === 'kurye' && KY && KY.on && e.target.closest('.yol')) kyP = { x: e.clientX, k: 0 }; });
document.addEventListener('pointermove', e => { if (!kyP) return; const d = e.clientX - kyP.x; if (Math.abs(d) > 34) { kyGit(Math.sign(d)); kyP.x = e.clientX; kyP.k = 1; } });
document.addEventListener('pointerup', e => { if (!kyP) return; const p = kyP, s = $('#kymotor'); kyP = null; if (p.k || !s) return; const r = s.getBoundingClientRect(); kyGit(e.clientX > r.left + r.width / 2 ? 1 : -1); });
document.addEventListener('pointercancel', () => { kyP = null; });
