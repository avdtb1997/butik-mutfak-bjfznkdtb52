/* Kız giydirme */
const SLOTS = [['sac', 'Saç'], ['yuz', 'Makyaj masası'], ['elbise', 'Elbise'], ['ust', 'Üst'], ['alt', 'Alt'], ['dis', 'Dış giyim'], ['ayak', 'Ayakkabı'], ['bas', 'Şapka ve taç'], ['taki', 'Takı'], ['gozluk', 'Gözlük'], ['canta', 'Çanta ve eşya'], ['kanat', 'Kanat'], ['dost', 'Arkadaş']];
const BOX = { elbise: '30 180 260 430', ust: '68 172 184 160', alt: '60 270 200 330', dis: '40 176 240 290', ayak: '105 535 125 90', bas: '80 4 160 112', taki: '98 118 124 118', gozluk: '102 84 116 56', canta: '36 306 106 136', kanat: '0 110 320 290', dost: '14 490 108 130' };
Object.assign(BOX, BB_BOX);
const slotlar = () => isBebek(G.char) ? BB_SLOTS : SLOTS;
const themeId = () => { const s = isBebek(G.char) ? BB_SIRA : TEMA_SIRA; return s[(G.pod - 1) % s.length]; }, theme = () => DU ? DU.t : (isBebek(G.char) ? BB_TEMALAR : TEMALAR)[themeId()];
let tab = 'sac', undo = [], DU = null;
const cur = () => DU ? DU.L[DU.i] : lookOf(G.char);
const mark = () => { undo.push(JSON.stringify(cur())); if (undo.length > 40) undo.shift(); };
const golge = (id, L) => bebekLook(id, L) ? '<ellipse cx="160" cy="606" rx="140" ry="14" fill="#2a1030" opacity=".18"/>' : shadow;
const stageSVG = (id, L, bg, sh = 1, kutu = '') => `<svg viewBox="${kutu || '10 -16 300 676'}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${CHARS[id].name}, ${BGS[bg][0]}">${BGS[bg][1]()}${sh ? golge(id, L) : ''}${dollInner(id, L)}</svg>`;

function renderDress() {
  const c = CHARS[G.char]; if (!slotlar().some(s => s[0] === tab)) tab = 'sac';
  app.innerHTML = `<div class="dress"><div class="bar">${icon('back', 'topick', 'Karakter seç')}<h2>${c.name}</h2>${coins()}${sndBtn()}</div>
  <div class="stage"></div><div class="panel"><div class="tabs"></div><div class="pal"></div><div class="grid"></div></div></div>`;
  drawStage(); drawPanel();
}
act.dutema = () => toast(theme().d);
act.topick = () => { const d = DU && DU.dug; if (DU) { G.char = DU.eski; if (d) G.bg = DU.bg; DU = null; } go(d ? 'kitchen' : 'pick'); };
function drawStage() {
  const t = theme(), du = DU ? (DU.ad || G.ikili.ad)[DU.i] : '';
  paint('.stage', stageSVG(G.char, cur(), G.bg, 1, tab === 'yuz' ? (isBebek(G.char) ? '30 190 260 250' : yakin === 'el' ? '40 258 186 130' : '84 20 152 190') : '') + `<div class="tools">${icon('undo', 'undo', 'Geri al')}${icon('dice', 'rnd', 'Şaşırt beni')}${icon('clean', 'clean', 'Hepsini çıkar')}</div><div class="tools r">${icon('img', 'bg', 'Arka planı değiştir')}${icon('save', 'snap', 'Albüme kaydet')}${icon('grid', 'album', 'Albümü aç')}${DU ? '' : icon('ev', 'oda', 'Odasını döşe')}</div>
  <button class="theme" data-a="${DU ? 'dutema' : 'themes'}"><b>${DU ? esc(du) : G.pod + '. gün'}: ${t.n}</b>${t.d}</button><button class="btn go" data-a="${DU ? 'dubitti' : 'show'}">${DU ? 'Bitirdim!' : 'Podyuma çık'}</button>`);
}
const sw = (a, list, val, f) => list.map(([n, c]) => `<button data-a="${a}" data-v="${c}" aria-pressed="${val === c}">${f(c)}${n}</button>`).join('');
function drawPanel() {
  const L = cur(), w = L.w[tab];
  paint('.tabs', slotlar().map(([id, n]) => `<button data-a="tab" data-v="${id}" aria-pressed="${tab === id}">${n}</button>`).join(''));
  if (tab === 'yuz') {
    const eye = c => `<svg viewBox="0 0 40 40"><path d="M1 21Q20 1 39 21Q20 39 1 21Z" fill="#fff"/>${C(20, 20, 10.5, c)}${C(20, 20, 5, '#1d1018')}${C(24, 15.500, 3, '#fff')}${S('M1 21Q20 1 39 21', '#2a1620', 2.6)}</svg>`;
    paint('.pal', isBebek(G.char) ? 'Efsun’un göz rengini seç.' : 'Göz rengi, ruj, far, allık, oje ve yüz boyama burada.');
    paint('.grid', `<div class="eyes-g"><section><h3>Göz rengi</h3><div class="sw">${sw('eye', EYE_COLORS, L.eye, eye)}</div></section>${isBebek(G.char) ? '' : makyajHTML(L, sw, sw('lip', LIP_COLORS, L.lip, c => `<svg viewBox="0 0 40 40">${P('M3 18Q12 8 20 13Q28 8 37 18Q28 32 20 32Q12 32 3 18Z', c)}${S('M4 18Q20 23 36 18', dark(c, .4), 1.8)}</svg>`))}</div>`);
    return;
  }
  if (tab === 'sac') {
    paint('.pal', HAIR_COLORS.map(([n, c]) => `<button data-a="hc" data-v="${c}" aria-pressed="${L.hc === c}" aria-label="Saç rengi: ${n}" title="${n}"><i style="background:${c}"></i></button>`).join(''));
    paint('.grid', (isBebek(G.char) ? BB_SAC : HAIRS).map(([id, n]) => `<button data-a="hair" data-v="${id}" aria-pressed="${L.hair === id}">${dollSVG(G.char, { ...L, hair: id, w: {} }, { box: isBebek(G.char) ? '40 150 240 270' : '56 -2 210 306' })}${n}</button>`).join(''));
    return;
  }
  const it = findItem(tab, w), col = it && (w.c || defColor(it));
  paint('.pal', it ? CLOTH_COLORS.concat(CLOTH_COLORS.includes(defColor(it)) ? [] : defColor(it)).map(c => `<button data-a="col" data-v="${c}" aria-pressed="${col === c}" aria-label="Renk ${c}"><i style="background:${c}"></i></button>`).join('') : 'Bir parça seç, sonra rengini değiştir.');
  paint('.grid', (tab === 'elbise' ? `<button data-a="terzi" class="dik"><svg viewBox="0 0 64 64" aria-hidden="true">${P('M14 8H50V18H14ZM14 46H50V56H14Z', '#a8722f') + odR(18, 18, 28, 28, '#e23e6d') + S('M18 24H46M18 31H46M18 38H46', '#ff9ab8', 3) + S('M46 40Q60 34 54 16', '#e23e6d', 2.500) + S('M54 16L58 4', '#8c94a8', 3)}</svg>Kendin tasarla</button>` : '') + ITEMS[tab].filter(i => !i.own || i.own === G.char).map(i => {
    const on = it === i, k = kit(), r = i.f(k, on ? col : defColor(i)), s = typeof r === 'string' ? r : (r.back || '') + (r.arka || '') + (r.bacak || '') + (r.kol || '') + (r.b || '') + (r.ust || '') + (r.sl || '') + (r.top || ''), lock = i.price && !G.owned.includes(i.id);
    const box = i.box || (i.own ? '0 180 320 440' : i.id === 'pelerin' ? '30 176 260 440' : BOX[tab]);
    return `<button data-a="wear" data-v="${i.id}" aria-pressed="${on}">${lock ? `<span class="pr">${TL(i.price)}</span>` : ''}<svg viewBox="${box}" aria-hidden="true"><defs>${k.defs.join('')}</defs>${s}</svg>${i.n}</button>`;
  }).join(''));
}
const change = f => { mark(); f(cur()); save(); drawStage(); drawPanel(); };
act.tab = (v, b) => { const z = tab === 'yuz' || v === 'yuz'; tab = v; yakin = ''; if (z) drawStage(); $('.grid').scrollTop = 0; drawPanel(); const n = $(`.tabs [data-v=${v}]`); n.scrollIntoView({ block: 'nearest', inline: 'center' }); };
act.hair = v => { snd('tap'); change(L => L.hair = v); };
act.hc = v => { snd('tap'); change(L => L.hc = v); };
act.eye = v => { snd('tap'); yakin = ''; change(L => L.eye = v); };
act.lip = v => { snd('tap'); yakin = ''; change(L => L.lip = v); };
act.col = v => { snd('tap'); change(L => L.w[tab].c = v); };
act.wear = v => {
  const it = ITEMS[tab].find(i => i.id === v);
  if (it.price && !G.owned.includes(v)) {
    if (G.coins < it.price) { snd('bad'); return toast(`${TL(it.price - G.coins)} daha lazım. Podyumda ya da mutfakta kazanabilirsin.`); }
    G.owned.push(v); addCoins(-it.price); snd('cash'); toast(`${it.n} artık senin!`);
  } else snd('tap');
  change(L => {
    if (L.w[tab] && L.w[tab].id === v) delete L.w[tab];
    else { L.w[tab] = { id: v }; if (tab === 'elbise') { delete L.w.ust; delete L.w.alt; } if (tab === 'ust' || tab === 'alt') delete L.w.elbise; }
  });
};
act.undo = () => { if (!undo.length) return toast('Geri alınacak bir şey yok.'); { const e = JSON.parse(undo.pop()); if (DU) DU.L[DU.i] = e; else G.looks[G.char] = e; } save(); snd('tap'); drawStage(); drawPanel(); };
act.clean = () => { snd('tap'); change(L => L.w = {}); };
act.rnd = () => {
  snd('ok'); const r = a => a[Math.floor(Math.random() * a.length)]; // tamamen rastgele: temanın sırrını vermez
  change(L => {
    L.w = {}; const bb = isBebek(G.char), put = (s, p) => { if (Math.random() > p) return; const a = ITEMS[s].filter(i => (!i.own || i.own === G.char) && (!i.price || G.owned.includes(i.id))); if (!a.length) return; L.w[s] = { id: r(a).id }; if (Math.random() < .5) L.w[s].c = r(CLOTH_COLORS); };
    if (bb) { put('tulum', 1); put('bbas', .9); put('patik', .8); put('onluk', .5); put('emzik', .4); put('oyuncak', .7); put('battaniye', .5); put('dost', .3); L.hair = r(BB_SAC)[0]; return; }
    if (Math.random() < .5) put('elbise', 1); else { put('ust', 1); put('alt', 1); }
    put('ayak', 1); put('dis', .35); put('bas', .5); put('taki', .7); put('gozluk', .2); put('canta', .6); put('kanat', .3); put('dost', .5); L.hair = r(HAIRS)[0];
  });
};
act.bg = () => { const k = Object.keys(BGS); G.bg = k[(k.indexOf(G.bg) + 1) % k.length]; save(); snd('tap'); drawStage(); toast(BGS[G.bg][0]); };
act.themes = () => openDlg(`<h2>${G.pod}. podyum günü</h2><h3>${theme().n}</h3><p>${theme().d}</p><p>Jürinin aklında bu güne uygun gizli parçalar var. Ne kadar çoğunu bulursan o kadar çok puan ve para kazanırsın. Hepsini bulana 250 TL fazladan ödül var.</p>${G.best[themeId()] ? `<p><b>Bu temada en iyi puanın: ${G.best[themeId()]}</b></p>` : ''}<div class="row"><button class="btn" data-a="close">Giydirmeye dön</button><button class="btn w" data-a="podnext">Bu günü atla</button></div>`);
/* Puan: ana kıyafet 45, ayakkabı ve diğer gizli bölümler 55. Gizli parça tam, sadece tarza uyan yarıya yakın puan alır. */
function judge(L, th) {
  const W = L.w, gz = th.giz, key = id => id.startsWith('imza_') ? 'imza' : id, hit = s => W[s] && gz[s] && gz[s].includes(key(W[s].id)), it = s => findItem(s, W[s]);
  const tag = (s, a) => it(s) && it(s).tags.some(t => a.includes(t)), part = s => hit(s) ? 1 : W[s] && tag(s, th.want) && !tag(s, th.no) ? (it(s).tasarim ? .85 : .4) : 0;
  const twin = gz.ust && gz.alt, useDress = W.elbise || !twin, core = L.bb ? ['tulum'] : useDress ? ['elbise'] : ['ust', 'alt'], acc = Object.keys(gz).filter(s => !['tulum', 'elbise', 'ust', 'alt'].includes(s)), slots = core.concat(acc);
  let p = core.reduce((a, s) => a + part(s) * 45 / core.length, 0) + acc.reduce((a, s) => a + part(s) * 55 / acc.length, 0);
  const off = Object.keys(W).filter(s => it(s) && !hit(s) && tag(s, th.no) && !tag(s, th.want)); p = Math.max(5, Math.min(100, Math.round(p - off.length * 4)));
  const found = slots.filter(hit), miss = slots.filter(s => !hit(s));
  return { p, st: Math.max(1, Math.round(p / 20)), found, miss, off, total: slots.length, name: s => it(s).n };
}
const SLOT_N = { elbise: 'elbise', ust: 'üst', alt: 'alt', dis: 'dış giyim', ayak: 'ayakkabı', bas: 'baş aksesuarı', taki: 'takı', gozluk: 'gözlük', canta: 'çanta', tulum: 'kıyafet', bbas: 'başındaki parça', patik: 'patik', onluk: 'önlük', emzik: 'emzik', oyuncak: 'oyuncak', battaniye: 'battaniye', dost: 'arkadaş' };
const JURI = [[100, ['Jüri ayağa kalktı, biri sandalyesini de kaldırdı!', 'Kusursuz! Jüri imza istemeye geldi.']], [75, ['Jüri fısıldaşıyor: “Bu kız işi biliyor.”', 'Alkışlar perdeyi salladı.']], [45, ['Jüri başını yana eğdi. İyi ama bir şey eksik.', 'Fena değil! Jüriden biri gözlüğünü takıp tekrar baktı.']], [0, ['Jüri davetiyeyi tekrar okudu: “Doğru yere mi geldi?”', 'Salonda bir öksürük duyuldu. Bir daha dene!']]];
act.show = () => {
  const L = cur(), th = theme(), r = judge(L, th), pay = p => p * 5 + (p === 100 ? 250 : 0), old = G.podBest || 0, won = Math.max(0, pay(r.p) - pay(old)), id = themeId();
  G.podBest = Math.max(old, r.p); G.best[id] = Math.max(G.best[id] || 0, r.p); addCoins(won); snd(r.p >= 45 ? 'alkis' : 'ok'); if (won) snd('cash'); muzik('podyum'); gorevIs('podyum'); if (r.p > 60) gorevIs('podpuan'); if (isBebek(G.char)) gorevIs('bebek');
  const line = JURI.find(j => r.p >= j[0])[1], tip = r.miss[Math.floor(Math.random() * r.miss.length)];
  openDlg(`<h2>${th.n}</h2><div class="show">${stageSVG(G.char, L, 'podyum')}${papArt}</div><div class="score"><span class="d">${r.p}</span><span>${stars(r.st)}<br><b>${won ? '+' + TL(won) : 'Bugünkü en iyi puanın: ' + G.podBest}</b></span></div><ul class="jury"><li>${line[Math.floor(Math.random() * line.length)]}</li><li><b>Gizli parçalar: ${r.found.length} / ${r.total}</b>${r.found.length ? '<br>Bildiklerin: ' + r.found.map(r.name).join(', ') : ''}</li>${tip ? `<li>Jüri ${SLOT_N[tip]} için başka bir şey hayal ediyordu.</li>` : ''}${r.off.length ? `<li>${r.name(r.off[0])} bu güne pek uymadı.</li>` : ''}</ul><div class="row"><button class="btn" data-a="podnext">Sonraki podyum günü</button>${r.p < 100 ? '<button class="btn w" data-a="close">Aynı günü tekrar dene</button>' : ''}<button class="btn w" data-a="snap">Albüme kaydet</button></div>`); paparazzi();
};
act.podnext = () => { G.pod++; G.podBest = 0; G.bg = theme().bg; save(); closeDlg(); snd('ok'); drawStage(); toast(`${G.pod}. podyum günü: ${theme().n}`); };
act.snap = () => { G.album.unshift({ id: G.char, L: JSON.parse(JSON.stringify(cur())), bg: G.bg }); G.album.length = Math.min(G.album.length, 24); save(); snd('ok'); toast('Albüme kaydedildi.'); gorevIs('album'); };
act.album = () => openDlg(`<h2>Albüm</h2>${G.album.length ? `<div class="album">${G.album.map((a, i) => `<figure><div class="pic">${stageSVG(a.id, a.L, a.bg)}</div><figcaption>${CHARS[a.id].name}${isBebek(a.id) && !a.L.bb ? ' (eski)<span>' : `<span><button data-a="wearAlb" data-v="${i}">Giydir</button> · `}<button data-a="delAlb" data-v="${i}">Sil</button></span></figcaption></figure>`).join('')}</div>` : '<p>Henüz kayıt yok. Beğendiğin kombinde kalp düğmesine bas, burada saklansın.</p>'}<button class="btn w" data-a="close">Kapat</button>`);
act.wearAlb = i => { const a = G.album[i]; if (DU) { if (a.id !== G.char) return toast('Bu kombin başka bir karakterin.'); mark(); DU.L[DU.i] = JSON.parse(JSON.stringify(a.L)); closeDlg(); drawStage(); return drawPanel(); } if (a.id !== G.char) undo = []; else mark(); G.char = a.id; G.looks[a.id] = JSON.parse(JSON.stringify(a.L)); G.bg = a.bg; save(); go('dress'); };
act.delAlb = i => { G.album.splice(i, 1); save(); act.album(); };
