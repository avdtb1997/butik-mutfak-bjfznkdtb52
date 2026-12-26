/* Anne-kız podyumu: aynı telefonda sırayla giydirme. DU doluyken giydirme ekranı G.looks yerine DU'daki kombini kullanır. */
G.ikili = { ad: ['Anne', 'Kızım'], kiz: ['gamze', 'miray'], skor: [0, 0], ...G.ikili };
const temaAd = (id, i) => { const s = isBebek(id) ? BB_SIRA : TEMA_SIRA, k = s[i % s.length]; return (isBebek(id) ? BB_TEMALAR : TEMALAR)[k]; };
const duKur = () => openDlg(`<h2>Anne-kız podyumu</h2><p>Sırayla giydirin, jüri karar versin. Birinin sırası gelince diğeri gözünü kapatsın!</p>${[0, 1].map(i => `<div class="oyuncu"><label>${i + 1}. oyuncu<input class="ad" data-i="${i}" maxlength="14" value="${esc(G.ikili.ad[i])}"></label><div class="kiz5">${CHAR_ORDER.map(id => `<button data-a="dukiz" data-v="${i}|${id}" aria-pressed="${G.ikili.kiz[i] === id}" aria-label="${CHARS[id].name}">${headSVG(id, isBebek(id) ? undefined : gownLook(id))}<span>${CHARS[id].name}</span></button>`).join('')}</div></div>`).join('')}<p class="oznot">Skor: ${esc(G.ikili.ad[0])} ${G.ikili.skor[0]}, ${esc(G.ikili.ad[1])} ${G.ikili.skor[1]}</p><div class="row"><button class="btn" data-a="dubasla">Başlayalım</button><button class="btn w" data-a="close">Vazgeç</button></div>`);
const duAd = () => document.querySelectorAll('dialog .ad').forEach(e => { G.ikili.ad[+e.dataset.i] = e.value.trim() || ['Anne', 'Kızım'][+e.dataset.i]; });
act.ikili = () => { snd('ok'); duKur(); };
act.dukiz = v => { const [i, id] = v.split('|'); duAd(); G.ikili.kiz[+i] = id; save(); snd('tap'); duKur(); };
act.dubasla = () => { duAd(); save(); DU = { i: 0, tema: Math.floor(Math.random() * 90), L: [null, null], r: [null, null], eski: G.char }; duSira(); };
function duSira() {
  const i = DU.i, id = G.ikili.kiz[i], t = temaAd(id, DU.tema); snd('win');
  openDlg(`<h2>Sıra ${esc(G.ikili.ad[i])} oyuncusunda!</h2><p>${i ? `${esc(G.ikili.ad[0])} işini bitirdi. ` : ''}Telefonu al, <b>${CHARS[id].name}</b> seni bekliyor.</p><ul class="jury"><li><b>Tema: ${t.n}</b><br>${t.d}</li></ul><button class="btn" data-a="dugiydir">Hazırım, giydirmeye başla</button>`, 1);
}
act.dugiydir = () => { const i = DU.i; G.char = G.ikili.kiz[i]; DU.L[i] = defaultLook(G.char); DU.t = temaAd(G.char, DU.tema); undo = []; tab = 'sac'; G.bg = DU.t.bg; go('dress'); };
act.dubitti = () => {
  const i = DU.i; DU.r[i] = judge(DU.L[i], DU.t); snd('ok'); if (DU.dug) return dugGiyBitti();
  if (!i) { DU.i = 1; return duSira(); }
  duSonuc();
};
function duSonuc() {
  const A = G.ikili, [a, b] = DU.r, pay = Math.round((a.p + b.p) * 3), fark = Math.abs(a.p - b.p), kz = fark < 3 ? -1 : a.p > b.p ? 0 : 1; if (kz >= 0) A.skor[kz]++; else { A.skor[0]++; A.skor[1]++; }
  const odul = ['Işıltı ödülü', 'Zarafet ödülü', 'En tatlı poz ödülü', 'Cesur seçim ödülü', 'Jürinin kalbi ödülü'], ek = odul[Math.floor(Math.random() * odul.length)], sahne = [0, 1].map(i => `<g transform="translate(${i ? 118 : -118} 0)">${golge(A.kiz[i], DU.L[i])}${dollInner(A.kiz[i], DU.L[i])}</g>`).join('');
  addCoins(pay); snd('alkis'); snd('cash'); gorevIs('ikili'); const L = DU.L; G.char = DU.eski; DU = null; muzik('podyum');
  openDlg(`<h2>${kz < 0 ? 'Berabere! İkiniz de kazandınız!' : `Kazanan: ${esc(A.ad[kz])}!`}</h2><div class="show"><svg viewBox="-60 -16 440 676" preserveAspectRatio="xMidYMid meet" role="img" aria-label="İki oyuncunun podyumu">${BGS.podyum[1]()}${sahne}</svg>${papArt}</div><div class="ikiskor">${[0, 1].map(i => `<div class="${kz === i ? 'kz' : ''}"><b>${esc(A.ad[i])}</b><span class="d">${(i ? b : a).p}</span>${stars((i ? b : a).st)}<small>Gizli parça: ${(i ? b : a).found.length} / ${(i ? b : a).total}</small></div>`).join('')}</div><ul class="jury">${kz < 0 ? '<li>Jüri iki saat tartıştı, sonunda kupayı ortadan ikiye böldü.</li>' : `<li><b>${esc(A.ad[1 - kz])}</b> da eli boş dönmedi: ${ek}!</li>`}<li>İkinize birden +${TL(pay)}. Genel skor ${A.skor[0]} - ${A.skor[1]}</li></ul><div class="row"><button class="btn" data-a="ikili">Rövanş!</button><button class="btn w" data-a="dualbum">İkisini de albüme kaydet</button><button class="btn w" data-a="ducik">Bitir</button></div>`, 1);
  duSon = L.map((l, i) => ({ id: A.kiz[i], L: l, bg: 'podyum' })); save(); paparazzi();
}
let duSon = null;
act.dualbum = (v, b) => { if (!duSon) return; G.album.unshift(...JSON.parse(JSON.stringify(duSon))); G.album.length = Math.min(G.album.length, 24); duSon = null; save(); b.disabled = true; snd('ok'); toast('İkisi de albümde.'); gorevIs('album'); };
act.ducik = () => { closeDlg(); go('pick'); };
