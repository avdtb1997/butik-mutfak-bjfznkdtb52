/* Günlük görevler ve rozetler. gorevIs(k, n) oyunun her yerinden çağrılır; sayaçlar G.say'da birikir.
   Görevler her takvim günü yenilenir (G.gor), rozetler bir kez kazanılır (G.roz). */
G.say = G.say || {}; G.roz = G.roz || {};
const GOREV = {
  siparis: ['8 paket teslim et', 8, 250, 'm'], bes: ['5 tane beş yıldızlı paket gönder', 5, 250, 'm'], kazan: ['Mutfakta 2.000 TL kazan', 2000, 200, 'm'], yalan: ['Yalandan iade isteyen birini yakala', 1, 250, 'm'], pasta: ['Pasta atölyesinde bir pasta süsle', 1, 200, 'm'], kurye: ['Kuryeyle bir paket yetiştir', 1, 200, 'm'], ozel: ['Mutfakta bir özel gün geçir', 1, 300, 'm'],
  podyum: ['3 kere podyuma çık', 3, 250, 'g'], podpuan: ['Podyumda 60 puanı geç', 1, 300, 'g'], album: ['Beğendiğin bir kombini albüme kaydet', 1, 150, 'g'], bebek: ['Efsun bebeği podyuma çıkar', 1, 200, 'g'], ikili: ['Anne-kız podyumu oynayın', 1, 300, 'g'], makyaj: ['Makyaj masasında birine makyaj yap', 1, 150, 'g'], dik: ['Kendi elbiseni tasarla', 1, 250, 'g']
};
const madalya = (ic, c = '#ffd23f', yok) => `<svg viewBox="0 0 64 64" aria-hidden="true">${P('M20 4H30L36 26H26ZM44 4H34L28 26H38Z', yok ? '#d9ccd2' : '#d42a63')}${C(32, 40, 21, yok ? '#c9bcc4' : dark(c, .25))}${C(32, 39, 19, yok ? '#ece4e8' : c)}<g transform="translate(17.500 24.500) scale(.453)" ${yok ? 'opacity=".28" style="filter:grayscale(1)"' : ''}>${ic}</g></svg>`;
const s_ = k => G.say[k] || 0, rzD = k => () => DISH_ART[k], hikS = () => Object.values(G.hik || {}).filter(d => d.s).length;
/* ad, nasıl kazanılır, resim, [şu an, hedef] */
const ROZET = {
  ilk: ['İlk paket', 'Bir sipariş teslim et', rzD('menemen'), () => [Math.max(s_('siparis'), G.day > 1 ? 1 : 0), 1]],
  usta: ['Mahallenin aşçısı', '50 paket teslim et', rzD('burger'), () => [s_('siparis'), 50]],
  efsane: ['Efsane aşçı', '200 paket teslim et', rzD('hindi'), () => [s_('siparis'), 200], '#ff9ab8'],
  gun10: ['On gün açık', 'Mutfakta 10. günü bitir', rzD('corba'), () => [G.day - 1, 10]],
  dedektif: ['Yalan dedektörü', '10 yalancı iadeyi yakala', () => C(28, 28, 18, '#dff2fb', 'stroke="#5d4a50" stroke-width="6"') + S('M41 41L57 57', '#5d4a50', 9), () => [s_('yalan'), 10]],
  saygi: ['Saygı lütfen', '5 saygısız siparişi reddet', () => P('M10 22H54V46H34L22 58V46H10Z', '#d8344f') + S('M22 28L42 40M42 28L22 40', '#fff', 5), () => [s_('red'), 5]],
  menu: ['Her şeyden bir tabak', 'Sıradan gün menüsündeki her yemeği yap', rzD('manti'), () => { const m = Object.keys(DISHES).filter(k => !DISHES[k].oz); return [m.filter(k => G.pis[k]).length, m.length]; }],
  ozel: ['Dört mevsim bayram', 'İftar, bayram, yılbaşı ve doğum gününü yaşa', rzD('baklava'), () => [['iftar', 'bayram', 'yilbasi', 'dogum'].filter(k => (G.ozSay || {})[k]).length, 4], '#8ec7ea'],
  pasta: ['Pasta sanatçısı', '5 pasta süsle', rzD('pasta'), () => [G.pasSay || 0, 5]],
  kurye: ['Sarsılmaz kurye', 'Bir paketi hiç çarpmadan götür', () => `<g transform="translate(32 30) scale(.46)">${motorArt()}</g>`, () => [G.kurTam || 0, 1]],
  hikaye: ['Mahalle masalcısı', 'Üç müdavim hikâyesini de bitir', () => P('M8 14Q20 8 32 16Q44 8 56 14V52Q44 46 32 54Q20 46 8 52Z', '#fff') + S('M32 16V54M14 24Q22 20 27 24M37 24Q44 20 50 24M14 34Q22 30 27 34M37 34Q44 30 50 34', '#a84a78', 3), () => [hikS(), 3]],
  dugun: ['Düğün mimarı', 'Büyük düğünü yap', () => C(24, 36, 14, 'none', 'stroke="#d99a1e" stroke-width="6"') + C(40, 36, 14, 'none', 'stroke="#f0b83a" stroke-width="6"') + P('M40 12L46 18L40 25L34 18Z', '#8fd8f5'), () => [G.dugun && G.dugun.s ? 1 : 0, 1], '#ff9ab8'],
  podyum: ['Podyum yıldızı', '10 kere podyuma çık', () => star(32, 32, 26, '#d42a63'), () => [Math.max(s_('podyum'), Object.keys(G.best).length), 10]],
  tam: ['Jüri ayakta', 'Bir temada 100 puan al', () => star(32, 32, 26, '#8a5ad0') + star(32, 32, 13, '#fff'), () => [Object.values(G.best).some(v => v >= 100) ? 1 : 0, 1], '#8ec7ea'],
  tema8: ['Her güne bir stil', '8 farklı temada podyuma çık', () => P('M20 10L8 20L14 30L19 27V54H45V27L50 30L56 20L44 10Q32 20 20 10Z', '#2f9e8f'), () => [Object.keys(G.best).length, 8]],
  dolap: ['Dolap taştı', '15 kıyafet satın al', () => `<rect x="10" y="8" width="44" height="46" rx="4" fill="#a8722f"/><rect x="14" y="12" width="17" height="38" fill="#f0c795"/><rect x="33" y="12" width="17" height="38" fill="#e0ad72"/>` + C(28, 32, 2.500, '#5d3a1a') + C(36, 32, 2.500, '#5d3a1a'), () => [G.owned.length, 15]],
  terzi: ['Moda tasarımcısı', '3 kıyafet tasarla', () => C(18, 48, 8, 'none', 'stroke="#d42a63" stroke-width="5"') + C(46, 48, 8, 'none', 'stroke="#d42a63" stroke-width="5"') + S('M22 41L46 8M42 41L18 8', '#8c94a8', 5), () => [G.dikSay || 0, 3]],
  bebek: ['Bebek bakıcısı', 'Efsun’u 5 kere podyuma çıkar', () => E(32, 30, 20, 20, '#f6cfb2') + C(25, 28, 3, '#3a2030') + C(39, 28, 3, '#3a2030') + S('M27 38Q32 43 37 38', '#c4506a', 3) + S('M32 10q-6 -8 2 -8q6 2 1 7', '#8a5a3c', 3), () => [s_('bebek'), 5]],
  ikili: ['Anne-kız takımı', 'Anne-kız podyumunu 3 kere oynayın', () => heart(24, 26, 17, '#d42a63') + heart(44, 42, 11, '#ff6fa5'), () => [s_('ikili'), 3], '#ff9ab8'],
  ev: ['Ev kuşu', 'Odalara 8 eşya al', () => P('M6 32L32 8L58 32H50V56H14V32Z', '#e87c5c') + `<rect x="26" y="38" width="12" height="18" fill="#fff"/>`, () => [Object.values(G.odaOwn || {}).reduce((a, v) => a + (v.length || 0), 0), 8]],
  zengin: ['Kumbara şişti', 'Cebinde 20.000 TL biriksin', () => E(32, 36, 23, 17, '#ff9ab8') + C(50, 32, 8, '#ff9ab8') + C(44, 28, 2.500, '#3a2030') + S('M20 50V58M42 50V58', '#e87a9c', 7) + `<rect x="24" y="17" width="16" height="4" rx="2" fill="#a84a78"/>`, () => [G.coins, 20000]]
};
const bugunK = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function gorBak() { // gün değiştiyse yeni üç görev: biri mutfaktan, biri giydirmeden, biri karışık
  const g = bugunK(); if (G.gor && G.gor.g === g) return G.gor.t;
  const old = G.gor ? G.gor.t.map(t => t.k) : [], sec = f => rand(Object.keys(GOREV).filter(k => !old.includes(k) && f(k))), a = sec(k => GOREV[k][3] === 'm'), b = sec(k => GOREV[k][3] === 'g'), c = sec(k => k !== a && k !== b);
  G.gor = { g, t: [a, b, c].map(k => ({ k, n: 0 })) }; save(); return G.gor.t;
}
const gorBitti = t => t.n >= GOREV[t.k][1], gorBekle = () => gorBak().filter(t => gorBitti(t) && !t.al).length;
let bantT = 0; const bantS = [];
function bant(html) { bantS.push(html); if (!bantT) bantGos(); }
function bantGos() { // pencerenin üstünde de görünsün diye açık pencerenin içine konur
  const h = bantS.shift(); if (!h) { bantT = 0; return; } const e = document.createElement('div'); e.className = 'bant'; e.setAttribute('role', 'status'); e.innerHTML = h; (dlg.open ? dlg : document.body).append(e); bantT = setTimeout(() => { e.remove(); bantGos(); }, 3000);
}
function gorevIs(k, n = 1) {
  G.say[k] = s_(k) + n; const t = gorBak().find(q => q.k === k);
  if (t && !gorBitti(t)) { t.n = Math.min(GOREV[k][1], t.n + n); if (gorBitti(t)) bant(`${madalya(star(32, 32, 26, '#2f9e8f'))}<span><b>Görev tamam!</b>${GOREV[k][0]}</span>`); }
  save(); rozetBak(); gorNokta();
}
const gorNokta = () => document.querySelectorAll('[data-a=gorev]').forEach(b => b.classList.toggle('var', gorBekle() > 0));
function rozetBak(sessiz) {
  const yeni = Object.keys(ROZET).filter(k => !G.roz[k] && ROZET[k][3]()[0] >= ROZET[k][3]()[1]); if (!yeni.length) return;
  yeni.forEach(k => { G.roz[k] = 1; if (!sessiz) bant(`${madalya(ROZET[k][2](), ROZET[k][4])}<span><b>Yeni rozet: ${ROZET[k][0]}</b>+200 TL</span>`); }); addCoins(200 * yeni.length); return yeni.length;
}
function gorevDlg() {
  const ts = gorBak(), hep = ts.every(t => t.al);
  openDlg(`<h2>Günlük görevler</h2><div class="gorl">${ts.map((t, i) => { const [ad, h, od] = GOREV[t.k]; return `<div class="gor"><div><b>${ad}</b><div class="meter"><i style="width:${t.n / h * 100}%"></i></div><span>${Math.floor(t.n).toLocaleString('tr-TR')} / ${h.toLocaleString('tr-TR')}</span></div>${t.al ? '<b class="tik">Alındı</b>' : `<button class="btn ${gorBitti(t) ? 'y' : 'w'}" data-a="goral" data-v="${i}" ${gorBitti(t) ? '' : 'disabled'}>${TL(od)}</button>`}</div>`; }).join('')}</div><p class="oznot">${hep ? 'Bugünkü görevler bitti. Yarın üç yeni görev var.' : 'Üçünü de bitirene 300 TL fazladan ödül.'}</p><h2>Rozetler <small>${Object.keys(ROZET).filter(k => G.roz[k]).length} / ${Object.keys(ROZET).length}</small></h2><div class="rozl">${Object.entries(ROZET).map(([k, r]) => { const v = G.roz[k], [a, b] = r[3](); return `<div class="${v ? 'v' : ''}">${madalya(r[2](), r[4], !v)}<b>${r[0]}</b><span>${r[1]}${v || b === 1 ? '' : `<br>${Math.min(a, b).toLocaleString('tr-TR')} / ${b.toLocaleString('tr-TR')}`}</span></div>`; }).join('')}</div><button class="btn w" data-a="close">Kapat</button>`);
}
act.gorev = () => { snd('ok'); rozetBak(); gorevDlg(); };
act.goral = i => { const t = gorBak()[i]; if (!t || t.al || !gorBitti(t)) return; t.al = 1; const hep = gorBak().every(q => q.al), y = dlg.scrollTop; addCoins(GOREV[t.k][2] + (hep ? 300 : 0)); snd(hep ? 'alkis' : 'cash'); if (hep) bant(`${madalya(star(32, 32, 26, '#d42a63'))}<span><b>Üç görev de bitti!</b>+300 TL fazladan</span>`); gorevDlg(); dlg.scrollTop = y; gorNokta(); };
const gorBtn = () => `<button class="ic gb ${gorBekle() ? 'var' : ''}" data-a="gorev" aria-label="Görevler ve rozetler" title="Görevler ve rozetler">${madalya(star(32, 32, 28, '#d42a63'))}</button>`;
rozetBak(true); // eski kayıtta zaten hak edilmiş rozetler sessizce verilir
