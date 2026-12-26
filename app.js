/* Ortak: kayıt, ses, ekranlar arası geçiş */
const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
const KEY = 'butik-mutfak-1';
const G = { coins: 60, owned: [], looks: {}, album: [], best: {}, day: 1, ups: [], mode: 'rahat', sound: true, seen: {}, char: 'banu', bg: 'butik', pod: 1, podBest: 0 };
try { Object.assign(G, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* kayıt yoksa sıfırdan */ }
if (!G.tl) { G.coins *= 10; G.tl = 1; } // eski altınlar TL'ye çevrildi
// Mutfak parçaları; eski "Şef bıçağı" geliştirmesi yeni bıçaklara taşınır
const ilkKit = !G.kitOwn; G.kitOwn = G.kitOwn || {}; G.kit = { bicak: 0, tezgah: 0, ocak: 0, tencere: 0, tahta: 0, dolap: 0, fayans: 0, ...G.kit };
if (ilkKit && G.ups.includes('bicak')) { G.kitOwn.bicak = [3]; G.kit.bicak = 3; }
// Efsun artık bebek; büyük hâlinin kombini kayıtta durur
if (G.looks.efsun && !G.looks.efsun.bb) { G.efsunEski = G.looks.efsun; G.looks.efsun = { ...bebekDefault('efsun'), hc: G.efsunEski.hc, eye: G.efsunEski.eye }; }
// kaldırılan bölümün izleri: eski kayıt sorunsuz açılsın, para ve eşyalar kalsın
if (G.bg === 'dugun') G.bg = 'butik'; G.album.forEach(a => { if (a.bg === 'dugun') a.bg = 'butik'; }); delete G.dugun; if (G.roz) delete G.roz.dugun;
const TL = n => n.toLocaleString('tr-TR') + ' TL';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(G)); } catch (e) { /* gizli sekme olabilir */ } };
let view = 'home';
const act = {}; // data-a -> işlev

const IC = {
  back: 'M15 5l-7 7 7 7', undo: 'M4 9h10a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4', dice: 'M5 5h14v14H5zM9 9h.01M15 15h.01M12 12h.01', clean: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', save: 'M12 20C4 14 4 5 9 5c2 0 3 2 3 2s1-2 3-2c5 0 5 9-3 15z', book: 'M4 6h16v13H4zM8 15l3-4 3 3 2-2 3 4', ev: 'M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6', on: 'M4 10v4h4l5 4V6L8 10zM16 9q3 3 0 6', off: 'M4 10v4h4l5 4V6L8 10zM16 10l4 4M20 10l-4 4', pause: 'M8 5v14M16 5v14', img: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4', grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'
};
const icon = (n, a, label) => `<button class="ic" data-a="${a}" aria-label="${label}" title="${label}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[n]}"/></svg></button>`;
const coins = () => `<span class="coin"><i>₺</i><span class="cn">${TL(G.coins)}</span></span>`;
const stars = n => `<span class="stars" role="img" aria-label="${n} yıldız">${'★'.repeat(n)}<b>${'☆'.repeat(5 - n)}</b></span>`;
const sndBtn = () => icon(G.sound ? 'on' : 'off', 'sound', 'Ses ve müzik');

/* Yeniden çizerken odağı ve kaydırmayı koru */
function paint(el, html) {
  if (typeof el === 'string') el = $(el);
  if (!el) return;
  const f = document.activeElement, key = f && el.contains(f) && f.dataset.a ? [f.dataset.a, f.dataset.v] : null, x = el.scrollLeft, y = el.scrollTop;
  el.innerHTML = html; el.scrollLeft = x; el.scrollTop = y;
  if (key) { const n = [...el.querySelectorAll(`[data-a="${key[0]}"]`)].find(b => b.dataset.v === key[1]); if (n) n.focus({ preventScroll: true }); }
}
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), Math.max(2200, m.length * 60)); }

/* Sesler: ses/ klasöründe gerçek kayıtlar; arayüz sesleri yumuşak sinüs. Kaynaklar ses/KAYNAK.txt'de */
const KAYIT = ['kes1', 'kes2', 'kes3', 'domates1', 'domates2', 'domates3', 'limon1', 'limon2', 'limon3', 'limonata', 'cirp', 'cizirti', 'fokurtu', 'ocak', 'firin', 'hazir', 'kasa', 'telefon', 'koy', 'kapi', 'flas1', 'flas2', 'flas3', 'alkis', 'havla', 'fren', 'zil', 'kadeh'];
const KES = { domates: 'domates', muz: 'domates', et: 'domates', cilek: 'domates', limon: 'limon' }; // sulu olanlar; diğerleri çıtır kesim
const KES_HIZ = { havuc: .92, patates: .88, marul: 1.14, sogan: 1.02, biber: 1.06, salatalik: 1, isirgan: 1.18, et: .9, muz: .95, cikolata: .84, fistik: 1.1 };
let AC, OUT; const BUF = {}, LOOP = {}; let loaded = false;
function audio() {
  if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); OUT = AC.createDynamicsCompressor(); OUT.threshold.value = -10; OUT.connect(AC.destination); }
  if (AC.state === 'suspended') AC.resume();
  if (!loaded) { loaded = true; KAYIT.forEach(n => fetch(`ses/${n}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((y, n2) => AC.decodeAudioData(b, y, n2))).then(b => { BUF[n] = b; }).catch(() => { /* yüklenmezse o ses susar */ })); }
}
function play(n, vol = .7, rate = 1) {
  if (!BUF[n]) return false;
  const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = BUF[n]; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g).connect(OUT); s.start(); return true;
}
/* Sürekli sesler (karıştırma, cızırtı, fokurtu): vol 0 olunca yumuşakça susar */
function loop(n, vol, fade = .12) {
  const L = LOOP[n]; if (!AC || (!L && !vol)) return;
  if (!L) { if (!BUF[n]) return; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = BUF[n]; s.loop = true; g.gain.value = 0; s.connect(g).connect(OUT); s.start(0, Math.random() * 1.5); LOOP[n] = { s, g, v: 0 }; return loop(n, vol, fade); }
  if (L.v === vol) return; L.v = vol; L.g.gain.cancelScheduledValues(AC.currentTime); L.g.gain.setTargetAtTime(vol, AC.currentTime, fade);
  if (!vol) { delete LOOP[n]; L.s.stop(AC.currentTime + fade * 8); }
}
const hush = () => Object.keys(LOOP).forEach(n => loop(n, 0));
let kesN = 0;
function snd(kind, what) {
  if (!G.sound) return;
  try {
    audio(); const r = .95 + Math.random() * .1;
    if (kind === 'none') return; // yalnız ses motorunu uyandır
    if (kind === 'chop') return play((KES[what] || 'kes') + (1 + kesN++ % 3), .85, r * (KES_HIZ[what] || 1));
    const k = { ready: ['hazir', .5], call: ['telefon', .5], cash: ['kasa', .5], bell: ['kapi', .35], alkis: ['alkis', .5], kadeh: ['kadeh', .4], havla: ['havla', .5, r], fren: ['fren', .5, r], zil: ['zil', .5], para: ['kadeh', .2, r * 1.5], stove: ['ocak', .7], oven: ['firin', .7], put: ['koy', .35, r] }[kind];
    if (k) return play(...k);
    const seq = { tap: [[520, .04]], ok: [[587, .1], [880, .18]], bad: [[196, .14], [165, .2]], win: [[523, .13], [659, .13], [784, .13], [1047, .4]] }[kind];
    let t = AC.currentTime;
    for (const [f, d] of seq) for (const [m, v] of [[1, .13], [2, .03], [3.01, .012]]) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f * m; const at = t + seq.findIndex(q => q[0] === f) * d; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .008); g.gain.exponentialRampToValueAtTime(.0005, at + d + .22); o.connect(g).connect(OUT); o.start(at); o.stop(at + d + .24); }
  } catch (e) { /* ses yoksa sessiz */ }
}
function addCoins(n, iade) { G.coins += n; if (G.kaz != null && (n > 0 || iade)) G.kaz = Math.max(0, G.kaz + n); // kaz: toplam kazanç, alışverişle düşmez, müşteriye iadeyle düşer
  save(); document.querySelectorAll('.cn').forEach(e => e.textContent = TL(G.coins)); }
function openDlg(html, lock) { dlg.innerHTML = `<div class="dl">${html}</div>`; dlg.dataset.lock = lock ? 1 : ''; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
const closeDlg = () => dlg.open && dlg.close();
dlg.addEventListener('cancel', e => { if (dlg.dataset.lock) e.preventDefault(); });
dlg.addEventListener('click', e => { if (e.target === dlg && !dlg.dataset.lock) closeDlg(); });
act.close = closeDlg;
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled && act[b.dataset.a]) act[b.dataset.a](b.dataset.v, b); });

const lookOf = id => G.looks[id] || (G.looks[id] = defaultLook(id));
const gownLook = id => { const L = defaultLook(id); if (isBebek(id)) { L.w = { tulum: { id: 'bb_prenses' }, bbas: { id: 'bb_minitac' } }; return L; } L.w = { elbise: { id: 'imza_' + id }, taki: { id: 'inci' } }; L.w.bas = { id: 'tac' }; return L; };

function go(v) { view = v; hush(); if (v === 'kitchen' && G.sound) { try { audio(); } catch (e) { /* ilk dokunuşta denenir */ } } closeDlg(); ({ home, pick, dress: renderDress, kitchen: renderKitchen })[v](); muzik({ dress: 'giydirme', pick: 'giydirme', kitchen: 'mutfak' }[v] || null); if (v === 'home') siraTaze(); }
act.go = go;
function home() {
  app.innerHTML = `<div class="home"><header><h1>Butik ve mutfak</h1><span style="display:flex;gap:10px;align-items:center">${coins()}${gorBtn()}${sndBtn()}</span></header>${siraSerit()}<div class="duo">
  <button class="gate" data-a="go" data-v="pick"><svg viewBox="-90 14 500 760" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${BGS.butik[1]()}<g transform="translate(-110 4)">${dollInner('gamze', gownLook('gamze'))}</g><g transform="translate(110 4)">${dollInner('efsun', gownLook('efsun'))}</g></svg><div><span><span class="d">Kız giydirme</span><small>Karakterini seç, giydir, podyuma çıkar</small></span><span class="btn w">Oyna</span></div></button>
  <button class="gate k" data-a="go" data-v="kitchen"><svg viewBox="110 0 360 420" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${kitchenScene(G.ups, G.kit, 'acilis')}<g transform="translate(330 236) scale(1.25)">${DISH_ART.pizza}</g><g transform="translate(118 236) scale(1.25)">${DISH_ART.pasta}</g></svg><div><span><span class="d">Gamze’nin mutfağı</span><small>Siparişi al, pişir, paketle, kuryeye ver</small></span><span class="btn y">Oyna</span></div></button></div></div>`;
}
function pick() {
  app.innerHTML = `<div class="pick"><div class="bar">${icon('back', 'home', 'Ana ekran')}<h2>Kimi giydirelim?</h2>${coins()}</div><button class="ikiB" data-a="ikili"><b class="d">Anne-kız podyumu</b><span>Aynı telefonda sırayla giydirin, jüri seçsin</span></button><div class="cast">${CHAR_ORDER.map(id => { const c = CHARS[id]; return `<button data-a="char" data-v="${id}" style="background:${mix(c.sig, '#ffffff', .62)}">${dollSVG(id, G.looks[id] && Object.values(G.looks[id].w).some(Boolean) ? G.looks[id] : gownLook(id), { box: isBebek(id) ? '-20 130 360 500' : '0 -4 320 628' })}<span><b class="d">${c.name}</b>${stars(c.stars)}${c.title}</span></button>`; }).join('')}</div></div>`;
}
act.home = () => go('home');
act.char = id => { G.char = id; undo = []; save(); snd('ok'); go('dress'); };

function boot(d) {
  if (d && ['home', 'pick', 'dress', 'kitchen'].includes(d.view)) { view = d.view; if (d.K && !(d.K.orders || []).concat(d.K.calls || []).some(o => o.who && !TIPLER[o.who] && !CHARS[o.who])) { K = d.K; K.pause = false; K.calls = K.calls || []; } }
  if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => ({ view, K }));
  go(view); hashKayit(); if (typeof adSor === 'function') adSor();
  setInterval(tick, 100);
  document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
}
