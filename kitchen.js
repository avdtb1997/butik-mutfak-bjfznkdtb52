/* Gamze'nin mutfağı: paket sipariş */
const DISHES = {
  salata: { n: 'Çoban salata', ing: ['domates', 'salatalik', 'sogan', 'limon'], chop: ['domates', 'salatalik', 'sogan'], price: 160, day: 1 },
  menemen: { n: 'Menemen', ing: ['domates', 'biber', 'yumurta'], chop: ['domates', 'biber'], cook: ['ocak', 9], price: 200, day: 1 },
  limonata: { n: 'Naneli limonata', ing: ['limon', 'seker', 'nane'], chop: ['limon'], stir: 1, price: 140, day: 1 },
  corba: { n: 'Mercimek çorbası', ing: ['mercimek', 'sogan', 'havuc'], chop: ['sogan', 'havuc'], cook: ['ocak', 12], price: 220, day: 2 },
  burger: { n: 'Hamburger', ing: ['ekmek', 'kiyma', 'marul', 'domates'], chop: ['marul', 'domates'], cook: ['ocak', 10], price: 280, day: 2 },
  pizza: { n: 'Pizza', ing: ['hamur', 'domates', 'peynir', 'biber'], chop: ['domates', 'biber'], cook: ['firin', 13], price: 320, day: 3 },
  makarna: { n: 'Domatesli makarna', ing: ['makarna', 'domates', 'peynir'], chop: ['domates'], cook: ['ocak', 11], price: 240, day: 3 },
  kofte: { n: 'Köfte patates', ing: ['kiyma', 'patates', 'sogan'], chop: ['patates', 'sogan'], cook: ['firin', 14], price: 340, day: 4 },
  pasta: { n: 'Çilekli pasta', deco: 1, ing: ['un', 'yumurta', 'sut', 'cilek'], chop: ['cilek'], stir: 1, cook: ['firin', 15], price: 400, day: 4 },
  sufle: { n: 'Çikolatalı sufle', ing: ['cikolata', 'yumurta', 'un'], stir: 1, cook: ['firin', 11], price: 380, day: 5 }
};
Object.assign(DISHES, DISHES_EK, DISHES_YENI);
const EXTRAS = { pecete: ['Peçete', P('M10 14H50L54 52H14Z', '#fff', 'stroke="#d9c9d4" stroke-width="1.5"') + P('M10 14H50L52 32Z', '#f6b9c6')], catal: ['Çatal kaşık', S('M20 32V56', '#8c94a8', 5) + S('M12 8V22Q12 30 20 30T28 22V8M20 8V28', '#8c94a8', 4) + S('M46 30V56', '#8c94a8', 5) + E(46, 19, 9, 13, '#8c94a8') + E(44, 16, 4, 7, '#c6ccda')], sos: ['Acı sos', P('M24 8H40L38 22H26Z', '#3f8f3f') + P('M22 22H42Q48 28 47 36L45 58H19L17 36Q16 28 22 22Z', '#d9342b') + `<rect x="19" y="34" width="26" height="14" fill="#fff"/>` + P('M26 44Q34 46 39 37Q34 38 26 44Z', '#d9342b')], not: ['Kalpli not', `<rect x="8" y="14" width="48" height="38" rx="4" fill="#fff" stroke="#d9c9d4" stroke-width="1.5"/>` + heart(32, 32, 11, '#d42a63')], kurabiye: ['Kurabiye', C(32, 33, 23, '#c98a4a') + C(29, 30, 20, '#dda562') + [[22, 24], [36, 22], [42, 34], [28, 38], [18, 34], [36, 44]].map(a => C(a[0], a[1], 3.200, '#5a2d1c')).join('')] };
const UPS = { kurye: ['Hızlı kurye', 'Müşteriler daha uzun süre bekler.', 1000], ocak3: ['Üçüncü ocak gözü', 'Aynı anda bir yemek daha pişir.', 1200], firin2: ['İkinci fırın katı', 'Fırına iki tepsi birden sığar.', 1500], cicek: ['Orkide', 'Pencere şenlenir, her siparişe 20 TL fazla bahşiş.', 600], avize: ['Kristal avize', 'Mutfak ışıldar, her siparişe 40 TL fazla bahşiş.', 1400], sus: ['Pasta süsleme seti', 'Pastalar iki kat hızlı süslenir, her pastaya 50 TL fazla ödenir.', 1100], kedi: ['Mutfak kedisi Pamuk', 'Tezgâhta oturur, her siparişe 30 TL fazla bahşiş kazandırır.', 2000] };
const STEP_N = { topla: 'Malzemeleri topla', dogra: 'Doğra', karistir: 'Karıştır', kapat: DOKUN.kapat[0], serbet: DOKUN.serbet[0], ocak: 'Ocakta pişir', firin: 'Fırında pişir', susle: 'Pastayı süsle', dilim: 'Dilimle', paket: 'Paketle' };
const WHO = ['banu', 'miray'], TIP = Object.keys(TIPLER);
const nm = id => (TIPLER[id] || CHARS[id]).name;
/* Aynı espri, hepsi görülmeden tekrar gelmesin */
function pickNew(key, n) { const s = (G.seen[key] || []).length >= n ? [] : G.seen[key] || [], left = Array.from({ length: n }, (_, i) => i).filter(i => !s.includes(i)), i = rand(left); G.seen[key] = [...s, i]; save(); return i; }
let K = { on: false };
const rand = a => a[Math.floor(Math.random() * a.length)], shuf = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const stepsOf = d => ['topla', d.chop && 'dogra', d.stir && 'karistir', d.kapat && 'kapat', d.cook && d.cook[0], d.serbet && 'serbet', d.deco && 'susle', d.slice && 'dilim', 'paket'].filter(Boolean);
const step = o => stepsOf(DISHES[o.dish])[o.st], activeO = () => K.orders.find(o => o.id === K.act), hasUp = u => G.ups.includes(u);
const slots = t => t === 'ocak' ? (hasUp('ocak3') ? 3 : 2) : (hasUp('firin2') ? 2 : 1);

if (!G.pis) { G.pis = {}; if (G.day > 1) Object.keys(DISHES).filter(k => !DISHES_YENI[k] && DISHES[k].day < G.day).forEach(k => { G.pis[k] = 1; }); }
function renderKitchen() {
  app.innerHTML = `<div class="kit"><div class="bar">${icon('back', 'kback', 'Ana ekran')}<h2>Gamze’nin mutfağı</h2><span id="kinfo"></span>${coins()}${gorBtn()}${sndBtn()}</div><div class="tix"></div><div class="scene"><svg viewBox="0 0 900 460" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Gamze mutfakta">${kitchenScene(G.ups, ozLook())}</svg></div><div class="cook"></div><div class="work"></div></div>`;
  $('.scene svg').setAttribute('viewBox', innerWidth <= 760 ? '150 18 740 350' : '0 0 900 460');
  Object.values(GAMZE).forEach(u => { new Image().src = u; }); // yüz değişirken boşluk olmasın
  drawAll();
}
act.kback = () => { OZ.cat = ''; if (K.on && !K.pause) { K.pause = true; openDlg(`<h2>Mutfak beklemede</h2><p>Siparişler seni bekliyor.</p><div class="row"><button class="btn" data-a="kres">Devam et</button><button class="btn w" data-a="kquit">Günü bırak</button></div>`, 1); } else go('home'); };
act.kres = () => { K.pause = false; closeDlg(); };
act.kquit = () => { K = { on: false }; if (G.ozg === 'dugun') G.ozg = ''; go('home'); };
const drawAll = () => { drawTix(); drawCook(); drawWork(); drawProps(); };
const headSVG = (id, L) => TIPLER[id] ? tipHead(id) : dollSVG(id, L || lookOf(id), { box: isBebek(id) ? '50 196 220 220' : '84 26 152 164' });

function newOrder(kaba) { // kaba: {who, t, ek} saygısız ya da özür dileyen müşteri
  const pool = ozgHavuz() || Object.keys(DISHES).filter(k => DISHES[k].day <= G.day && !DISHES[k].oz), last = K.orders.map(o => o.dish).concat(K.son || []), fresh = pool.filter(k => !last.includes(k)), hic = fresh.filter(k => !G.pis[k]), d = rand(hic.length && Math.random() < .6 ? hic : fresh.length ? fresh : pool), D = DISHES[d]; K.son = [d]; // hiç yapılmamış yemekler öne geçer
  const busy = K.orders.map(o => o.who), hk = !kaba && K.n && K.hik.length && !busy.includes(K.hik[0]) ? K.hik.shift() : '', who = hk || (kaba ? kaba.who : rand((Math.random() < .86 ? TIP : WHO).filter(w => !busy.includes(w) && w !== K.lastWho)) || rand(TIP)), jk = hk ? HIKAYE[hk].b[hikD(hk).i] : kaba ? { t: kaba.t } : ozgNot() || NOTLAR[who][pickNew('n_' + who, NOTLAR[who].length)];
  K.lastWho = who;
  const shelf = shuf(D.ing.concat(shuf(Object.keys(ING).filter(i => !D.ing.includes(i))).slice(0, 9 - D.ing.length)));
  const max = (95 + (D.cook ? D.cook[1] : 0) - Math.min(25, G.day * 3)) * (hasUp('kurye') ? 1.3 : 1);
  const o = { id: ++K.n, who, dish: d, st: 0, got: [], cuts: {}, mix: 0, bag: [], ext: shuf(Object.keys(EXTRAS)).slice(0, 1 + (G.day > 1 && Math.random() < .6 ? 1 : 0)), shelf, jk, qo: jk.q ? shuf(jk.q) : null, say: '', ek: kaba ? kaba.ek : '', hik: hk, sus: 0, dil: 0, dok: 0, miss: 0, pat: max, max, slot: null, ct: 0 };
  K.orders.push(o); if (!kaba) K.left--; if (!activeO()) K.act = o.id; snd('bell');
}
act.kstart = () => {
  K = { on: true, orders: [], act: 0, n: 0, left: G.mode === 'rahat' ? 4 + Math.min(3, G.day) : 5 + Math.min(5, G.day), next: 0, money: 0, st: [], lost: 0, pause: false, calls: [], lies: 0, rude: 0, bed: 0, hik: G.ozg ? [] : hikGun(), oz: G.ozg || '', iftar: G.ozg === 'iftar' ? IFTAR_SN() : 0 };
  const kalan = Object.keys(HIKAYE).find(w => hikD(w).i >= HIKAYE[w].b.length && !hikD(w).s); if (kalan) K.calls.push({ hik: kalan, final: 1, t: 1 }); // yarıda kalan final
  newOrder(); K.next = G.mode === 'rahat' ? 16 : 11; closeDlg(); renderKitchen();
};
act.mode = v => { G.mode = v; save(); snd('tap'); drawWork(); };

function drawTix() {
  $('#kinfo').textContent = K.on ? K.oz === 'iftar' ? K.iftar > 0 ? `İftara ${Math.floor(Math.ceil(K.iftar) / 60)}:${String(Math.ceil(K.iftar) % 60).padStart(2, '0')}` : 'Afiyet olsun' : K.oz ? OZG[K.oz].n : `${G.day}. gün` : '';
  paint('.tix', !K.on ? `<p class="empty">Bugünün siparişleri burada görünecek.</p>` : (K.orders.map(o => `<button class="tk" data-a="tk" data-v="${o.id}" aria-pressed="${K.act === o.id}">${headSVG(o.who)}<span><b>${DISHES[o.dish].n}</b>${nm(o.who)}</span><span>${o.slot !== null ? 'Pişiyor' : STEP_N[step(o)]}</span>${G.mode === 'usta' ? `<span class="m"><i id="p${o.id}"></i></span>` : ''}</button>`).join('') || '<p class="empty">Yeni sipariş yolda…</p>') + (K.left ? `<p class="empty">Sırada ${K.left} sipariş</p>` : ''));
}
function drawCook() {
  const cell = (t, i) => { const o = K.on && K.orders.find(q => q.slot === i && step(q) === t), nm = t === 'ocak' ? `Ocak ${i + 1}` : slots('firin') > 1 ? `Fırın ${i + 1}` : 'Fırın'; if (!o) return `<button disabled><b>${nm}</b>Boş</button>`; const s = cookState(o); return `<button data-a="take" data-v="${o.id}" class="${s}"><b>${DISHES[o.dish].n}</b>${s === 'ready' ? 'Hazır, dokun al!' : s === 'burn' ? 'Yandı, dokun' : 'Pişiyor…'}<i id="c${o.id}"></i></button>`; };
  paint('.cook', ['ocak', 'firin'].map(t => Array.from({ length: slots(t) }, (_, i) => cell(t, i)).join('')).join(''));
  const steam = (x, y) => `<g class="steam">${S(`M${x - 12} ${y}q-8 -10 0 -18t0 -18M${x + 12} ${y}q-8 -10 0 -18t0 -18`, '#fff', 4, 'opacity=".8"')}</g>`;
  let b = '', v = '';
  for (let i = 0; i < 3; i++) {
    const x = 622 + i * 101, o = K.on && K.orders.find(q => q.slot === i && step(q) === 'ocak');
    if (i < slots('ocak')) b += `<rect x="${x - 36}" y="262" width="72" height="9" rx="3" fill="#2d2a3a"/>`;
    if (!K.on && i < 2) b += tencereArt(x, 268, ozLook().tencere);
    if (o) { const s = cookState(o); b += P(`M${x - 24} 262q6 -12 10 -2q4 -14 10 0q4 -14 9 0q5 -13 10 0q4 -10 9 2Z`, '#ff9a2e') + `<g data-a="take" data-v="${o.id}" style="cursor:pointer">` + (DISHES[o.dish].cezve ? cezveArt(x, 262, s === 'burn') : o.dish === 'cag' ? `<rect x="${x - 48}" y="186" width="96" height="80" fill="transparent"/><g transform="translate(${x - 50} 214) scale(.5)">${cagSis()}</g>` : tencereArt(x, 262, G.kit.tencere, s === 'burn' ? '#2a1a18' : o.dish === 'isirgancorba' ? '#7dbb4c' : DISHES[o.dish].renk || '#ffcf6b')) + (s === 'ready' ? C(x, 178, 17, '#2f8f5b') + S(`M${x - 7} 178l5 6l9 -11`, '#fff', 4) : s === 'burn' ? C(x, 178, 17, '#a81f24') + S(`M${x} 169v11M${x} 187v.5`, '#fff', 4.500) : steam(x, 208)) + '</g>'; }
  }
  for (let i = 0; i < slots('firin'); i++) {
    const o = K.on && K.orders.find(q => q.slot === i && step(q) === 'firin'), n = slots('firin'), y = n > 1 ? 322 + i * 56 : 340, h = n > 1 ? 52 : 100;
    if (o) { const s = cookState(o); v += `<g data-a="take" data-v="${o.id}" style="cursor:pointer"><rect x="590" y="${y + (n > 1 ? 4 : -10)}" width="266" height="${h}" rx="6" fill="${s === 'burn' ? '#5a1a14' : '#f08a2c'}"/><rect x="600" y="${y + h - 12}" width="246" height="5" fill="#ffd98a"/><g transform="translate(${n > 1 ? 698 : 678} ${y + h - (n > 1 ? 54 : 100)}) scale(${n > 1 ? .8 : 1.450})">${rawArt(o)}</g>${s ? C(828, y + h / 2, 16, s === 'ready' ? '#2f8f5b' : '#a81f24') + (s === 'ready' ? S(`M821 ${y + h / 2}l5 6l9 -11`, '#fff', 4) : S(`M828 ${y + h / 2 - 8}v10M828 ${y + h / 2 + 8}v.5`, '#fff', 4)) : ''}</g>`; } else v += `<rect x="600" y="${y + h - 12}" width="246" height="4" fill="#4a4459"/>`;
  }
  $('#burners').innerHTML = b; $('#ovens').innerHTML = v;
}
const cookT = o => DISHES[o.dish].cook[1] * (1 - ozVal('ocak'));
const cookState = o => { const d = DISHES[o.dish].cook[1]; return o.ct < cookT(o) ? '' : G.mode === 'usta' && o.ct > d * 1.9 + 3 ? 'burn' : 'ready'; };
const rawArt = o => CAKES[o.dish] && step(o) !== 'paket' ? cakeArt(o.dish, 0) : DISH_ART[o.dish];
function drawProps() { // Gamze'nin önündeki tezgâh
  const o = K.on && activeO(); let s = '';
  if (!K.on) s = tahtaProp(ozLook().tahta) + `<g transform="translate(236 262) rotate(-4) scale(1.05 .8)">${bicakArt(ozLook().bicak)}</g>`;
  if (o && o.slot === null) {
    const t = step(o), put = (a, x, y, z) => `<g transform="translate(${x} ${y}) scale(${z})">${a}</g>`;
    if (t === 'topla') s = o.got.map((g, i) => put(ING[g][1], 130 + i * 74, 246, 1)).join('');
    else if (t === 'dogra') s = tahtaProp(G.kit.tahta) + DISHES[o.dish].chop.map((g, i) => put(ING[g][1], 186 + i * 68, 238, .95)).join('');
    else if (t === 'karistir') s = P('M210 240H360Q356 308 285 308Q214 308 210 240Z', '#fff') + P('M360 240Q356 308 285 308Q262 308 246 300Q330 300 340 240Z', '#e3d5dc') + E(285, 240, 75, 12, '#ffe9b0') + S('M300 240L340 180', '#c98a3a', 8);
    else if (t === 'paket') s = put(DISH_ART[o.dish], 170, 226, 1.300) + P('M300 236H390V308H300Z', '#e0ad72') + P('M390 236L408 226V296L390 308Z', '#b98550') + heart(345, 268, 13, '#d42a63');
    else s = put(t === 'susle' ? cakeArt(o.dish, o.sus) : rawArt(o), 236, 222, 1.350);
  }
  $('#props').innerHTML = s;
}
function drawWork() {
  const el = $('.work');
  $('.kit').classList.toggle('ozen', !K.on && !!OZ.cat);
  if (!K.on && OZ.cat) return drawOzel(el);
  if (!K.on) {
    const neu = Object.values(DISHES).filter(d => d.day === G.day && !d.oz), menu = G.ozg ? OZG[G.ozg].men : Object.keys(DISHES).filter(k => DISHES[k].day <= G.day && !DISHES[k].oz);
    return paint(el, `<h3>${G.day}. gün</h3><p>${G.day > 1 && neu.length ? `Menüde yeni: <b>${neu.map(d => d.n).join(', ')}</b>.` : 'Siparişi al, tarifteki adımları yap, paketle ve kuryeye ver.'}</p><div class="seg">${[['rahat', 'Rahat', 'Süre yok, yemek yanmaz. Küçükler için.'], ['usta', 'Usta', 'Müşteri bekler, yemek yanabilir. Kazanç daha çok.']].map(m => `<button data-a="mode" data-v="${m[0]}" aria-pressed="${G.mode === m[0]}"><b>${m[1]}</b>${m[2]}</button>`).join('')}</div><button class="btn y" style="font-size:19px" data-a="kstart">Mutfağı aç</button>${ozgPanel()}<button class="btn" style="font-size:18px" data-a="ozac">Mutfağını özelleştir</button><div class="ikile"><button class="kart" data-a="atolye">${pastaSVG({ kat: 2, kek: '#fff8f2', kre: '#f7a8bf', akit: 1, yazi: '', yr: '#d42a63', sus: [['cilek', 200, 196], ['krema', 150, 206, '#fff8f2'], ['krema', 250, 206, '#fff8f2']] })}<b>Pasta atölyesi</b></button><button class="kart" data-a="hikaye">${headSVG('huseyin')}<b>Hikâye defteri</b></button><button class="kart" data-a="kurye">${kuryeKart()}<b>Kurye yolda</b></button>${dugunKart()}</div><h3 style="margin-top:6px">Bugünün menüsü</h3><div class="rec">${menu.map(k => `<span>${svg64(DISH_ART[k])}${DISHES[k].n}</span>`).join('')}</div><h3 style="margin-top:6px">Mutfağı geliştir</h3>${upsHTML()}`);
  }
  const o = activeO();
  if (!o) return paint(el, `<div class="big">${svg64(ING.limon[1])}<h3>${K.orders.length ? 'Yukarıdan bir sipariş seç' : 'Kısa bir mola'}</h3><p>${K.orders.length ? 'Fişe dokununca tezgâha gelir.' : K.left ? 'Yeni sipariş birazdan düşer.' : 'Son müşteri yemeğini yiyor. Bakalım ne diyecek…'}</p></div>`);
  const D = DISHES[o.dish], t = step(o), all = stepsOf(D), name = nm(o.who), bub = o.jk ? `<div class="bub">${o.hik ? `<em>${hikD(o.hik).i + 1}. bölüm</em>` : ''}${headSVG(o.who)}<p><b>${name}</b>${o.jk.t}</p></div>` : '';
  let h = `<div class="steps" role="img" aria-label="Adım ${o.st + 1} / ${all.length}">${all.map((_, i) => `<i class="${i < o.st ? 'on' : i === o.st ? 'now' : ''}"></i>`).join('')}</div><h3>${o.slot !== null ? D.n + ' pişiyor' : STEP_N[t]}</h3>`;
  if (o.slot !== null) h += `<div class="big">${svg64(rawArt(o))}<p>Hazır olunca <b>${t === 'ocak' ? 'ocaktan' : 'fırından'}</b> al. Bu arada başka bir siparişe başlayabilirsin.</p></div>${bub}`;
  else if (t === 'topla') h += `${bub}<p><b>${D.n}</b> için: ${D.ing.map(i => o.got.includes(i) ? `<s>${ING[i][0]}</s>` : ING[i][0]).join(', ')}</p><div class="shelf">${o.shelf.map(i => `<button data-a="ing" data-v="${i}" class="${o.got.includes(i) ? 'on' : ''}">${svg64(ING[i][1])}${ING[i][0]}</button>`).join('')}</div>`;
  else if (t === 'dogra') {
    const i = D.chop.find(c => (o.cuts[c] || 0) < 6) || D.chop[0], c = o.cuts[i] || 0, n = Math.floor(c + .01) + 1;
    h += `<p>${ING[i][0]}: tahtaya art arda dokun.</p><button class="board" style="${tahtaCss(G.kit.tahta)}" data-a="chop" aria-label="${ING[i][0]} doğra">${tahtaSvg(G.kit.tahta)}<span class="cut" style="gap:${c ? 5 : 0}px">${Array.from({ length: n }, (_, q) => `<span style="width:calc(var(--z,128px)/${n})"><svg viewBox="0 0 64 64" style="margin-left:calc(var(--z,128px)/${-n}*${q})">${ING[i][1]}</svg></span>`).join('')}</span><svg class="knife" viewBox="0 0 120 60">${bicakArt(G.kit.bicak)}</svg></button><div class="meter"><i style="width:${D.chop.reduce((a, x) => a + (o.cuts[x] || 0), 0) / D.chop.length / 6 * 100}%"></i></div>`;
  } else if (t === 'karistir') h += `<p>Kaşığı kâsenin içinde çevir ya da art arda dokun.</p><button class="bowl" data-a="stir" aria-label="Karıştır"><svg viewBox="0 0 200 200">${C(100, 104, 94, '#d9c5cd') + C(100, 100, 94, '#fff') + C(100, 100, 80, o.dish === 'limonata' ? '#ffe267' : ['sufle', 'cikopasta', 'kahvem'].includes(o.dish) ? '#7d4329' : '#ffe9b8')}<g id="swirl">${S('M100 60a40 40 0 1 1 -40 40a26 26 0 1 1 26 26', ['sufle', 'cikopasta'].includes(o.dish) ? '#a86a48' : '#fff', 7, 'opacity=".7"')}</g><g id="spoon"><ellipse cx="100" cy="46" rx="15" ry="20" fill="#c98a3a"/>${S('M100 46L150 -10', '#a86f2a', 11)}</g></svg></button><div class="meter"><i id="mixm" style="width:${o.mix}%"></i></div>`;
  else if (t === 'susle') h += `<p>Pastaya dokun, süslerini tek tek yerleştir.</p><button class="board cake" style="${tahtaCss(G.kit.tahta)}" data-a="susle" aria-label="Pastayı süsle">${tahtaSvg(G.kit.tahta)}${svg64(cakeArt(o.dish, o.sus))}</button><div class="meter"><i style="width:${o.sus / 6 * 100}%"></i></div>`;
  else if (DOKUN[t]) h += `<p>${DOKUN[t][1]}</p><button class="board" style="${tahtaCss(G.kit.tahta)}" data-a="dok" aria-label="${DOKUN[t][0]}">${tahtaSvg(G.kit.tahta)}<svg viewBox="0 0 200 130" class="cag">${DOKUN[t][2](o)}</svg></button><div class="meter"><i style="width:${o.dok / 6 * 100}%"></i></div>`;
  else if (t === 'dilim') h += `<p>Cağı ince ince kes, lavaşın üstüne düşsün.</p><button class="board" style="${tahtaCss(G.kit.tahta)}" data-a="dilim" aria-label="Cağ kebabını dilimle">${tahtaSvg(G.kit.tahta)}<svg viewBox="0 0 200 130" class="cag">${cagSis(Math.floor(o.dil + .01))}${E(100, 108, 84, 17, '#d9a866') + E(100, 104, 84, 17, '#f3d9a4')}${Array.from({ length: Math.floor(o.dil + .01) }, (_, i) => { const x = 52 + i * 19, y = 104 + (i % 2 ? 4 : -4); return `<rect x="${x - 14}" y="${y - 5}" width="29" height="11" rx="5" fill="#8a3f2a" transform="rotate(${i % 2 ? 12 : -10} ${x} ${y})"/>` + S(`M${x - 7} ${y}h14`, '#d98a5e', 2.500); }).join('')}</svg><svg class="knife" viewBox="0 0 120 60">${bicakArt(G.kit.bicak)}</svg></button><div class="meter"><i style="width:${o.dil / 6 * 100}%"></i></div>`;
  else if (t === 'ocak' || t === 'firin') { const free = freeSlot(t) >= 0; h += `<div class="big">${svg64(rawArt(o))}<p>${free ? `${D.n} pişmeye hazır.` : (t === 'ocak' ? 'Ocak' : 'Fırın') + ' dolu. Pişen yemeği alınca yer açılır.'}</p><button class="btn y" data-a="cook" ${free ? '' : 'disabled'}>${t === 'ocak' ? 'Ocağa koy' : 'Fırına ver'}</button></div>`; }
  else h += `${bub}<p class="note"><b>Pakete koy:</b> ${o.ext.map(e => EXTRAS[e][0]).join(' ve ')}</p><div class="shelf">${Object.entries(EXTRAS).map(([k, e]) => `<button data-a="ext" data-v="${k}" class="${o.bag.includes(k) ? 'on' : ''}" aria-pressed="${o.bag.includes(k)}">${svg64(e[1])}${e[0]}</button>`).join('')}</div>${o.qo ? `<h3 style="font-size:19px">Kuryeye ne diyelim?</h3><div class="tl say">${o.qo.map((q, i) => `<button data-a="say" data-v="${i}" aria-pressed="${o.say === q}">${q}</button>`).join('')}</div>` : ''}<button class="btn" data-a="send">Kuryeye ver</button>`;
  paint(el, h); bindBowl(o);
}
/* Özelleştirme ekranı: dokununca sahnede denenir, satın alınca kalıcı olur */
const OZ = { cat: '', t: 0, son: 'bicak' };
const ozLook = () => OZ.cat ? { ...G.kit, [OZ.cat]: OZ.t } : G.kit;
function ozScene() { $('.scene svg').innerHTML = kitchenScene(G.ups, ozLook()); drawCook(); drawProps(); }
function drawOzel(el) {
  const c = OZ.cat, t = OZ.t, Z = OZEL[c], own = ozOwn(c, t), fiyat = Z.o[t][1], eksik = fiyat - G.coins;
  paint(el, `<div class="ozh">${icon('back', 'ozkapat', 'Mutfağa dön')}<h3>Mutfağını özelleştir</h3></div><div class="oztab">${Object.keys(OZEL).map(k => `<button data-a="ozcat" data-v="${k}" aria-pressed="${k === c}">${OZEL[k].n}</button>`).join('')}</div><div class="oz">${Z.o.map((o, i) => `<button data-a="ozsec" data-v="${i}" aria-pressed="${i === t}">${svg64(ozThumb[c](i))}<b>${o[0]}</b><span>${G.kit[c] === i ? 'Kullanımda' : ozOwn(c, i) ? 'Senin' : TL(o[1])}</span></button>`).join('')}</div><p class="oznot">Kazanç ve hız, sahip olduğun en iyi parçadan gelir. Görünümü istediğin gibi seç.</p><div class="ozbar"><div><b>${Z.o[t][0]}</b>${ozPerk(c, t)}</div>${own ? '<strong>Kullanımda</strong>' : `<button class="btn y" data-a="ozal">${TL(fiyat)}<br><small>${eksik > 0 ? TL(eksik) + ' daha lazım' : 'Satın al'}</small></button>`}</div>`);
}
const ozGit = c => { OZ.cat = OZ.son = c; OZ.t = G.kit[c]; ozScene(); drawWork(); };
act.ozac = () => { snd('tap'); ozGit(OZ.son); $('.work').scrollTop = 0; };
act.ozcat = c => { snd('tap'); ozGit(c); };
act.ozkapat = () => { OZ.cat = ''; ozScene(); drawWork(); };
act.ozsec = v => { OZ.t = +v; if (ozOwn(OZ.cat, OZ.t)) { G.kit[OZ.cat] = OZ.t; save(); snd('put'); } else snd('tap'); ozScene(); drawWork(); };
act.ozal = () => {
  const c = OZ.cat, t = OZ.t, [ad, f] = OZEL[c].o[t]; if (ozOwn(c, t)) return;
  if (G.coins < f) { snd('bad'); return toast(`${ad} için ${TL(f - G.coins)} daha lazım.`); }
  (G.kitOwn[c] = G.kitOwn[c] || []).push(t); G.kit[c] = t; addCoins(-f); snd('cash'); toast(`${ad} artık senin!`); ozScene(); drawWork();
};
const upsHTML = () => `<div style="display:grid;gap:8px">${Object.entries(UPS).map(([k, u]) => `<div class="up"><div><b>${u[0]}</b>${u[1]}</div>${hasUp(k) ? '<b>Alındı</b>' : `<button class="btn w" data-a="up" data-v="${k}">${TL(u[2])}</button>`}</div>`).join('')}</div>`;
act.up = v => { const u = UPS[v]; if (G.coins < u[2]) { snd('bad'); return toast(`${TL(u[2] - G.coins)} daha lazım.`); } G.ups.push(v); addCoins(-u[2]); snd('cash'); toast(`${u[0]} mutfağa eklendi!`); renderKitchen(); };
const freeSlot = t => { for (let i = 0; i < slots(t); i++) if (!K.orders.some(o => o.slot === i && step(o) === t)) return i; return -1; };
const next = o => { o.st++; snd('ok'); drawAll(); $('.work').scrollTop = 0; };

act.tk = id => { K.act = +id; snd('tap'); drawAll(); $('.work').scrollTop = 0; };
act.ing = (v, b) => {
  const o = activeO(); if (!o || step(o) !== 'topla' || o.got.includes(v)) return;
  if (!DISHES[o.dish].ing.includes(v)) { o.miss++; snd('bad'); gamzeYuz('supheli', 1.6); b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 350); return toast(`Bu tarifte ${ING[v][0].toLocaleLowerCase('tr')} yok.`); }
  o.got.push(v); snd('put'); drawWork(); drawProps();
  if (o.got.length === DISHES[o.dish].ing.length) next(o);
};
act.chop = () => {
  const o = activeO(); if (!o || step(o) !== 'dogra') return; const D = DISHES[o.dish], i = D.chop.find(c => (o.cuts[c] || 0) < 6); if (!i) return;
  o.cuts[i] = Math.min(6, (o.cuts[i] || 0) + 6 / ozVal('bicak') + 1e-6); snd('chop', i);
  if (D.chop.every(c => o.cuts[c] >= 6)) return next(o);
  drawWork(); const k = $('.knife'); if (k) k.classList.add('hit');
};
act.susle = () => { const o = activeO(); if (!o || step(o) !== 'susle') return; o.sus = Math.min(6, o.sus + (hasUp('sus') ? 2 : 1)); snd('put'); if (o.sus >= 6) return next(o); drawWork(); };
act.dilim = () => { const o = activeO(); if (!o || step(o) !== 'dilim') return; o.dil = Math.min(6, o.dil + 6 / ozVal('bicak') + 1e-6); snd('chop', 'et'); if (o.dil >= 6) return next(o); drawWork(); const k = $('.knife'); if (k) k.classList.add('hit'); };
let stirT = 0;
act.dok = () => { const o = activeO(), t = o && step(o); if (!DOKUN[t]) return; o.dok++; if (t === 'serbet' && G.sound) { snd('none'); stirT = performance.now() + 250; loop('limonata', .7, .04); } else snd('put'); if (o.dok >= 6) { o.dok = 0; return next(o); } drawWork(); };
function stir(n) { const o = activeO(); if (!o || step(o) !== 'karistir') return; o.mix = Math.min(100, o.mix + n); stirT = performance.now(); if (G.sound) { snd('none'); loop(o.dish === 'limonata' ? 'limonata' : 'cirp', .8, .04); } const m = $('#mixm'); if (m) m.style.width = o.mix + '%'; const s = $('#swirl'); if (s) s.setAttribute('transform', `rotate(${o.mix * 14} 100 100)`); if (o.mix >= 100) next(o); }
let ang = 0, dragged = false;
const spoon = a => { const s = $('#spoon'); if (s) s.setAttribute('transform', `rotate(${a} 100 100)`); };
function bindBowl() {
  const b = $('.bowl'); if (!b) return; let last = null;
  const at = e => { const r = b.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 57.296; };
  b.onpointerdown = e => { last = at(e); dragged = false; b.setPointerCapture(e.pointerId); };
  b.onpointermove = e => { if (last === null) return; const a = at(e); let d = Math.abs(a - last); if (d > 180) d = 360 - d; last = a; if (d > .5) dragged = true; spoon(a + 90); stir(Math.min(d, 60) / 26); };
  b.onpointerup = b.onpointercancel = () => { last = null; };
}
act.stir = () => { if (dragged) { dragged = false; return; } ang += 50; spoon(ang); stir(8); };
act.cook = () => { const o = activeO(); if (!o) return; const t = step(o), i = freeSlot(t); if (i < 0) return; o.slot = i; o.ct = 0; snd(t === 'ocak' ? 'stove' : 'oven'); const n = K.orders.find(q => q.slot === null); if (n) K.act = n.id; drawAll(); $('.work').scrollTop = 0; };
act.take = id => {
  const o = K.orders.find(q => q.id === +id); if (!o || o.slot === null) return; const s = cookState(o);
  if (!s) return toast('Biraz daha pişsin.');
  if (s === 'burn') { o.miss++; o.ct = 0; snd('bad'); toast('Yandı! Gamze yenisini koydu.'); return drawCook(); }
  o.slot = null; K.act = o.id; next(o);
};
act.ext = v => { const o = activeO(); if (!o) return; o.bag = o.bag.includes(v) ? o.bag.filter(x => x !== v) : [...o.bag, v]; snd('tap'); drawWork(); };
act.say = i => { const o = activeO(); if (!o || !o.qo) return; o.say = o.qo[i]; snd('tap'); drawWork(); };
act.send = () => {
  const o = activeO(); if (!o || step(o) !== 'paket') return; const D = DISHES[o.dish];
  if (o.qo && !o.say) { snd('bad'); return toast('Önce kuryeye ne diyeceğini seç.'); }
  const oops = o.qo && o.say !== o.jk.q[0] ? 1 : 0;
  const wrong = Object.keys(EXTRAS).filter(e => o.ext.includes(e) !== o.bag.includes(e)).length, slow = G.mode === 'usta' && o.pat < o.max * .25 ? 1 : 0;
  const st = Math.max(1, 5 - Math.min(2, o.miss) - Math.min(2, wrong) - oops - slow - (o.ek === 'kaba' ? 2 : 0)); let pay = D.price + st * (G.mode === 'usta' ? 30 : 10) + ozTip() + (D.cook && D.cook[0] === 'ocak' && o.dish !== 'cag' ? ozVal('tencere') : 0) + (hasUp('cicek') ? 20 : 0) + (hasUp('avize') ? 40 : 0) + (hasUp('kedi') ? 30 : 0) + (D.deco && hasUp('sus') ? 50 : 0) + (o.ek === 'kaba' ? 60 : o.ek === 'ozur' ? 80 : 0);
  const [prim, pm] = K.oz ? OZG[K.oz].prim(o, st) : [0, '']; pay += prim; G.pis[o.dish] = 1; const eni = o.ek === 'bedava' && Math.random() < .45; if (o.ek === 'bedava') pay = eni ? D.price + 150 : 0;
  K.orders = K.orders.filter(q => q !== o); K.st.push(st); K.money += pay; addCoins(pay); snd('cash');
  toast(o.ek === 'bedava' ? `${nm(o.who)}: ${eni ? `${rand(BEDAVA_SON)} +${TL(pay)}` : '“Eniştemin haberi var” dedi ve paketle koştu. Dua etti, para yok.'}` : (o.hik ? `${nm(o.who)}: Hikâye sürüyor… ${st} yıldız, +${TL(pay)}` : o.qo ? `${oops ? o.jk.no : o.jk.ok} ${st} yıldız, +${TL(pay)}` : o.ek === 'kaba' ? `${nm(o.who)}: “Fena değildi… Ama bunu kimseye söylemem!” ${st} yıldız, +${TL(pay)}` : `${nm(o.who)}: ${wrong ? 'Pakette bir karışıklık olmuş.' : st === 5 ? 'Bayıldım, eline sağlık Gamze!' : 'Teşekkürler, güzel olmuş.'} ${st} yıldız, +${TL(pay)}`) + (pm ? `. ${pm}` : ''));
  gorevIs('siparis'); gorevIs('kazan', pay); if (st === 5) gorevIs('bes');
  gamzeYuz(st === 5 ? 'gulen' : st === 4 ? 'goz' : 'saskin');
  if (o.hik) hikTeslim(o, oops); else ring(o, wrong, pay);
  const n = K.orders.find(q => q.slot === null); K.act = n ? n.id : 0; K.next = Math.min(K.next, 3);
  if (dayOver()) return endDay();
  drawAll(); $('.work').scrollTop = 0;
};
const dayOver = () => !K.orders.length && !K.left && !K.calls.length;
/* Teslimattan sonra telefon: gerçek hata varsa haklı, yoksa yalandan şikâyet */
function ring(o, wrong, pay) {
  const real = wrong > 0, last = !K.left && !K.orders.length;
  if (o.ek) return;
  if (real ? Math.random() < .3 : !TIPLER[o.who] || K.lies >= 2 || !(Math.random() < (KABA[o.who] ? .85 : .4) || last && !K.lies)) return;
  if (!real) K.lies++;
  const miss = o.ext.filter(e => !o.bag.includes(e)), extra = o.bag.filter(e => !o.ext.includes(e)), l = real ? null : Math.random() < .5 ? YALAN_KISI[o.who] : YALAN_YEMEK[o.dish];
  K.calls.push({ who: o.who, dish: o.dish, pay, si: K.st.length - 1, real, ext: o.ext, bag: o.bag, t: 6, say: real ? (miss.length ? `${miss.map(e => EXTRAS[e][0]).join(' ve ')} istemiştim ama paketten çıkmadı.` : `Paketten istemediğim ${extra.map(e => EXTRAS[e][0].toLocaleLowerCase('tr')).join(' ve ')} çıktı.`) + ' Paramı iade eder misiniz?' : l[0], ev: real ? 'Müşteri üzgündü, paketi bana da gösterdi.' : l[1] });
}
const names = a => a.map(e => EXTRAS[e][0]).join(', ') || 'Hiçbir şey';
let callAt = 0;
function openCall() {
  const c = K.calls[0]; K.pause = true; if (c.hik) { K.calls.shift(); return hikAc(c); }
  callAt = performance.now(); snd('call');
  gamzeYuz(c.bedava ? 'supheli' : c.rude ? 'kizgin' : 'supheli', 4);
  if (c.bedava) return openDlg(`<div class="gzb">${gzYuz('supheli')}<h2>${nm(c.who)} bedava yemek istiyor!</h2></div><div class="bub big2">${headSVG(c.who)}<p><b>${nm(c.who)}</b>${c.say}</p></div><p>Gamze, siparişi ücretsiz vermek ister misin?</p><div class="tl"><button data-a="bedava" data-v="ver"><b>Tamam, ücretsiz olsun</b>Para almazsın. Belki eniştenin gerçekten haberi vardır.</button><button data-a="bedava" data-v="kapat"><b>Kızıp telefonu yüzüne kapat</b>Çat! Mutfağa 30 TL keyif primi.</button><button data-a="bedava" data-v="blof"><b>“Dur, enişteni arayayım” de</b>Blöf mü, değil mi, görelim.</button></div>`, 1);
  if (c.rude) return openDlg(`<div class="gzb">${gzYuz('kizgin')}<h2>Saygısız bir müşteri arıyor!</h2></div><div class="bub big2">${headSVG(c.who)}<p><b>${nm(c.who)}</b>${c.say}</p></div><p>Ne yapalım?</p><div class="tl"><button data-a="rude" data-v="red"><b>Siparişi reddet</b>Saygı yoksa yemek de yok. Ekibe 50 TL moral primi.</button><button data-a="rude" data-v="uyar"><b>Kibarca uyar</b>Belki özür diler, belki kapatır.</button><button data-a="rude" data-v="kabul"><b>Sabret, siparişi al</b>60 TL fazla öder ama yıldızı kıt verir.</button></div>`, 1);
  openDlg(`<div class="gzb">${gzYuz('supheli')}<h2>Telefon çalıyor!</h2></div><div class="bub big2">${headSVG(c.who)}<p><b>${nm(c.who)}</b>${c.say}</p></div><div class="fis"><b>${DISHES[c.dish].n}, ${TL(c.pay)}</b><span>İstenen: ${names(c.ext)}</span><span>Pakete konan: ${names(c.bag)}</span><span>Kuryenin notu: ${c.ev}</span></div><p>Sence doğru mu söylüyor?</p><div class="tl"><button data-a="call" data-v="iade"><b>Parayı iade et</b>${TL(c.pay)} geri gider.</button><button data-a="call" data-v="yok"><b>İade yok, fiş burada!</b>Yalansa 80 TL ödül kazanırsın.</button><button data-a="call" data-v="kurabiye"><b>Gönül alma kurabiyesi yolla</b>30 TL tutar, kimse küsmez.</button></div>`, 1);
}
act.call = v => {
  const c = K.calls[0]; if (!c) return closeDlg(); if (performance.now() - callAt < 500) return; let d = 0, h, t;
  if (v === 'kurabiye') { d = -30; h = 'Kurabiye barışı'; t = c.real ? 'Özür kurabiyesi çok beğenildi. Bir daha paketi iki kere kontrol edelim.' : 'Şikâyetini unuttu, kurabiyenin tarifini sordu.'; }
  else if (v === 'iade') { d = -c.pay; h = c.real ? 'Dürüst davrandın' : 'Kandırıldın!'; t = c.real ? 'Müşteri haklıydı. Çok memnun kaldı, 5 yıldız verdi.' : rand(KANDIRDI); if (c.real) K.st[c.si] = 5; }
  else { d = c.real ? 0 : 80; h = c.real ? 'Eyvah, müşteri haklıymış' : 'Yalanı yakaladın!'; t = c.real ? 'Fişe tekrar baktın, paket gerçekten yanlış gitmiş. Müşteri 1 yıldız verdi.' : rand(YAKALANDI); if (c.real) K.st[c.si] = 1; else gorevIs('yalan'); }
  const yz = v === 'kurabiye' ? 'normal' : v === 'iade' ? (c.real ? 'gulen' : 'saskin') : c.real ? 'saskin' : 'goz'; gamzeYuz(yz, 5);
  K.calls.shift(); d = Math.max(d, -G.coins); K.money += d; addCoins(d, d < 0); snd(d > 0 ? 'win' : v === 'yok' || (v === 'iade' && !c.real) ? 'bad' : 'ok');
  openDlg(`<div class="gzb">${gzYuz(yz)}<h2>${h}</h2></div><div class="bub big2">${headSVG(c.who)}<p><b>${nm(c.who)}</b>${t}</p></div>${d ? `<p><b>${d > 0 ? '+' : ''}${TL(d)}</b></p>` : ''}<button class="btn" data-a="kcont">Mutfağa dön</button>`, 1);
};
act.bedava = v => {
  const c = K.calls[0]; if (!c || !c.bedava || performance.now() - callAt < 500) return; K.calls.shift(); let h, t, d = 0, yz;
  if (v === 'ver') { h = 'Bir tabak benden!'; t = rand(BEDAVA_VER); yz = 'gulen'; newOrder({ who: c.who, t: 'Eniştemin haberi var, eline sağlık şimdiden!', ek: 'bedava' }); }
  else if (v === 'kapat') { h = 'Telefon yüzüne kapandı!'; t = rand(BEDAVA_KAPAT); yz = 'kizgin'; d = 30; K.money += d; addCoins(d); }
  else { h = 'Blöf tutmadı!'; t = rand(BEDAVA_BLOF); yz = 'goz'; newOrder({ who: c.who, t: 'Param hazır, bozuk da var. Eniştemi aramaya gerek yok!', ek: 'ozur' }); }
  snd(v === 'kapat' ? 'fren' : 'win'); gamzeYuz(yz, 5);
  openDlg(`<div class="gzb">${gzYuz(yz)}<h2>${h}</h2></div><div class="bub big2">${headSVG(c.who)}<p><b>${nm(c.who)}</b>${t}</p></div>${d ? `<p><b>+${TL(d)}</b></p>` : ''}<button class="btn" data-a="kcont">Mutfağa dön</button>`, 1);
};
act.rude = v => {
  const c = K.calls[0]; if (!c || !c.rude || performance.now() - callAt < 500) return; K.calls.shift(); let h, t, d = 0;
  const ozur = v === 'uyar' && Math.random() < .55;
  if (v === 'red') { h = 'Sipariş reddedildi!'; t = rand(KABA_RED); d = 50; K.money += d; addCoins(d); gorevIs('red'); }
  else if (v === 'kabul') { h = 'Derin bir nefes…'; t = '“Hah, sonunda! Çabuk ol!” Gamze içinden ona kadar saydı.'; newOrder({ who: c.who, t: 'Hâlâ gelmedi mi? Saatime bakıyorum!', ek: 'kaba' }); }
  else if (ozur) { h = 'Özür diledi!'; t = rand(KABA_OZUR); newOrder({ who: c.who, t: 'Kusura bakmayın, az önce ayıp ettim. Acelesi yok, elinize sağlık.', ek: 'ozur' }); }
  else { h = 'Telefonu kapattı'; t = rand(KABA_KAPAT); }
  snd(v === 'red' || ozur ? 'win' : 'tap'); const yz = v === 'red' ? 'goz' : v === 'kabul' ? 'kizgin' : ozur ? 'gulen' : 'supheli'; gamzeYuz(yz, 5);
  openDlg(`<div class="gzb">${gzYuz(yz)}<h2>${h}</h2></div><div class="bub big2">${headSVG(c.who)}<p><b>${nm(c.who)}</b>${t}</p></div>${d ? `<p><b>+${TL(d)}</b></p>` : ''}<button class="btn" data-a="kcont">Mutfağa dön</button>`, 1);
};
act.kcont = () => { closeDlg(); K.pause = false; if (dayOver()) return endDay(); drawAll(); };
function endDay() {
  const avg = K.st.length ? K.st.reduce((a, b) => a + b, 0) / K.st.length : 0, r = K; K = { on: false }; const ok = r.st.length > 0; if (ok) G.day++; save(); snd('win'); renderKitchen();
  const neu = ok ? Object.keys(DISHES).filter(k => DISHES[k].day === G.day && !DISHES[k].oz) : [], ozl = ozgBitir(r);
  openDlg(`<div class="gzb">${gzYuz(ok ? 'gulen' : 'saskin')}<h2>${ok ? 'Gün bitti, eline sağlık!' : 'Bugün siparişler yetişmedi'}</h2></div><div class="score"><span class="d">${avg.toFixed(1).replace('.', ',')}</span><span>${stars(Math.round(avg))}<br><b>${r.money < 0 ? '' : '+'}${TL(r.money)}</b></span></div><p>${r.st.length} sipariş teslim edildi${r.lost ? `, ${r.lost} müşteri bekleyemedi` : ', kimse beklemekten sıkılmadı'}.</p>${ozl}${neu.length ? `<h3>Yeni tarif</h3><div class="rec">${neu.map(k => `<span>${svg64(DISH_ART[k])}${DISHES[k].n}</span>`).join('')}</div>` : ''}<div class="row"><button class="btn" data-a="close">${ok ? 'Sonraki güne geç' : 'Yeniden dene'}</button><button class="btn w" data-a="go" data-v="pick">Kazandığınla kıyafet al</button></div>`); if (r.oz === 'dugun' && ok) { dugYemek(); act.dugun(); bant(`<span><b>Davetliler doydu!</b>+${TL(r.money)}</span>`); } else rozetBak();
}
let lastT = 0;
function tick() {
  const now = performance.now(), dt = Math.min(.5, (now - lastT) / 1000); lastT = now;
  if (now - stirT > 260) { loop('limonata', 0, .07); loop('cirp', 0, .07); }
  const on = view === 'kitchen' && K.on && !K.pause && !document.hidden && G.sound ? K.orders.filter(o => o.slot !== null && step(o) === 'ocak').map(o => o.dish) : [], wet = d => DISHES[d].sulu || ['corba', 'makarna', 'isirgancorba'].includes(d);
  loop('cizirti', on.some(d => !wet(d)) ? .16 : 0, .3); loop('fokurtu', on.some(wet) ? .22 : 0, .3);
  if (view !== 'kitchen' || !K.on || K.pause || document.hidden) return;
  const c = K.calls[0]; const ao = activeO(), busy = ao && ao.slot === null && ['dogra', 'karistir', 'susle', 'dilim', 'kapat', 'serbet'].includes(step(ao)); // hızlı dokunurken araya girmesin
  if (c && (c.t -= dt) <= 0 && !dlg.open && !busy) return openCall();
  if (K.iftar > 0) { const a = Math.ceil(K.iftar); K.iftar -= dt; const b = Math.max(0, Math.ceil(K.iftar)); if (a !== b || !K.ifg) { K.ifg = 1; $('#kinfo').textContent = b ? `İftara ${Math.floor(b / 60)}:${String(b % 60).padStart(2, '0')}` : 'Afiyet olsun'; if (!b) { snd('win'); toast('Güm! İftar topu patladı. Afiyet olsun!'); } } }
  let redraw = false; const was = K.act;
  K.next -= dt;
  if (K.left && (K.next <= 0 || !K.orders.length && K.next < 13) && K.orders.length < 3) { if (!K.bed && K.n > 1 && !K.calls.length && Math.random() < .3) { K.bed = 1; K.left--; const w = rand(Object.keys(BEDAVA)); K.calls.push({ bedava: 1, who: w, t: 0, say: BEDAVA[w][pickNew('b_' + w, BEDAVA[w].length)] }); } else if (K.rude < 2 && !K.calls.length && Math.random() < (K.rude ? .12 : .3)) { K.rude++; K.left--; const w = rand(Object.keys(KABA)); K.calls.push({ rude: 1, who: w, t: 0, say: KABA[w][pickNew('k_' + w, KABA[w].length)] }); } else newOrder(); K.next = G.mode === 'rahat' ? 20 : Math.max(12, 20 - G.day); redraw = true; }
  for (const o of [...K.orders]) {
    if (o.slot !== null) { const a = cookState(o); o.ct += dt; const b = cookState(o); if (a !== b) { snd(b === 'ready' ? 'ready' : 'bad'); if (b === 'burn') gamzeYuz('saskin'); drawCook(); } const e = document.getElementById('c' + o.id); if (e) e.style.width = Math.min(100, o.ct / cookT(o) * 100) + '%'; }
    if (G.mode === 'usta') {
      o.pat -= dt; const e = document.getElementById('p' + o.id); if (e) { const q = Math.max(0, o.pat / o.max); e.style.width = q * 100 + '%'; e.style.background = q < .25 ? '#c4243c' : q < .5 ? '#e39a12' : ''; }
      if (o.pat <= 0) { K.orders = K.orders.filter(q => q !== o); K.lost++; snd('bad'); toast(`${nm(o.who)} daha fazla bekleyemedi.`); if (K.act === o.id) { const n = K.orders.find(q => q.slot === null); K.act = n ? n.id : 0; } if (dayOver()) return endDay(); redraw = true; }
    }
  }
  if (redraw) { drawTix(); drawCook(); if (K.act !== was || !activeO()) { drawWork(); drawProps(); } }
}
