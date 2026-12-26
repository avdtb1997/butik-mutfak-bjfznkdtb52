/* Terzi: oyuncunun kendi diktiği elbiseler. G.tasarim'daki her tarif ITEMS.elbise içine normal bir parça olarak girer. */
Object.assign(PRINTS, {
  kalp: (k, c) => k.pat(26, 26, heart(7, 8, 4.500, lite(c, .75)) + heart(20, 20, 4.500, lite(c, .75))),
  yildiz: (k, c) => k.pat(30, 30, star(8, 9, 5, '#ffe08a') + star(22, 23, 4, lite(c, .7))),
  kelebek: (k, c) => k.pat(34, 34, [[10, 10], [26, 26]].map(a => both(m => E(a[0] + m * 4, a[1] - 1, 4, 3, lite(c, .7)) + E(a[0] + m * 3, a[1] + 3, 2.500, 2, lite(c, .5)))).join(''))
});
const T_DESEN = [['', 'Düz'], ['cicek', 'Çiçekli'], ['puan', 'Puantiye'], ['cizgi', 'Çizgili'], ['kare', 'Ekose'], ['kalp', 'Kalpli'], ['yildiz', 'Yıldızlı'], ['kelebek', 'Kelebekli'], ['orgu', 'Triko'], ['isilti', 'Payetli']];
const T_KALIP = [['a', 'A kesim'], ['klos', 'Kloş etek'], ['balo', 'Kabarık balo'], ['kat', 'Kat kat fırfır'], ['duz', 'Düz kesim'], ['tulum', 'Pantolon tulum']];
const T_BOY = [['kisa', 'Diz üstü'], ['midi', 'Midi'], ['uzun', 'Uzun']], T_YAKA = [['yuvarlak', 'Yuvarlak'], ['v', 'V yaka'], ['kare', 'Kare'], ['bogaz', 'Boğazlı']];
const T_KOL = [['kisa', 'Kısa kol'], ['balon', 'Balon kol'], ['truvakar', 'Truvakar'], ['uzun', 'Uzun kol'], ['volan', 'Volanlı']], T_SUS = [['', 'Sade'], ['kemer', 'Kemer'], ['kurdele', 'Kurdele'], ['dugme', 'Düğme'], ['cicek', 'Çiçek'], ['yaka', 'Bebe yaka']];
const T_TAG = { '': ['gunluk'], cicek: ['yaz', 'romantik'], puan: ['retro', 'parti', 'romantik'], cizgi: ['yaz', 'gunluk'], kare: ['kovboy', 'gunluk'], kalp: ['romantik', 'parti'], yildiz: ['masal', 'parti'], kelebek: ['masal', 'yaz'], orgu: ['kis', 'gunluk'], isilti: ['sik', 'rock'] };
const T_BOS = () => ({ kalip: 'klos', boy: 'midi', yaka: 'kare', kol: 'balon', desen: 'cicek', sus: 'kurdele', c: '#e23e6d', c2: '#fff6ee', ad: '' });
function tasarimCiz(t) {
  return (k, c0) => {
    const c = c0 || t.c, d = t.desen, y = { kisa: 412, midi: 480, uzun: 588 }[t.boy], w = { a: 58, 'klos': 84, balo: 112, kat: 92, duz: 42, tulum: 0 }[t.kalip] * (t.boy === 'kisa' ? .86 : 1); let b = '';
    if (t.kalip === 'tulum') b = pants(k, c, { kisa: .4, midi: .72, uzun: .98 }[t.boy], 5, 10).b + (d ? P(tube(LEG_L, .03, .9, 5), 'none') : '');
    else if (t.kalip === 'kat') b = [0, 1, 2, 3].map(i => cloth(k, skirtPath(y - i * (y - 330) / 4, w - i * 11, 7, 6), i % 2 ? t.c2 : c, i % 2 ? 0 : d)).join('');
    else b = (t.kalip === 'balo' ? P(skirtPath(y + 9, w + 5, 7, 6), t.c2) : '') + (t.kalip === 'duz' ? cloth(k, `M135 284C120 310 113 346 ${y > 500 ? 112 : 117} ${y}Q160 ${y + 8} ${y > 500 ? 208 : 203} ${y}C207 346 200 310 185 284Z`, c, d) + skirtFolds(c, y, 34, 2) : cloth(k, skirtPath(y, w, 6, 5), c, d) + skirtFolds(c, y, w, 6));
    b += cloth(k, TORSO(290) + NECKS[t.yaka], c, d);
    const bel = r => P('M133 281Q160 290 187 281L187 292Q160 301 133 292Z', r);
    b += { kemer: bel(t.c2) + `<rect x="152" y="283" width="16" height="14" rx="3" fill="none" stroke="#e0a92e" stroke-width="3"/>`, kurdele: bel(t.c2) + `<g transform="translate(160 291)">` + P('M0 0C-6 -14 -26 -14 -24 0C-26 13 -6 13 0 0C6 -14 26 -14 24 0C26 13 6 13 0 0Z', t.c2, `stroke="${dark(t.c2, .25)}" stroke-width="1"`) + P('M-2 3L-11 34L-3 30L1 8L9 32L15 27L3 3Z', t.c2, `stroke="${dark(t.c2, .25)}" stroke-width="1"`) + C(0, 0, 5, dark(t.c2, .15)) + '</g>', dugme: bel(dark(c, .25)) + [212, 230, 248, 266].map(q => C(160, q, 3.600, t.c2, `stroke="${dark(t.c2, .3)}" stroke-width="1"`)).join(''), cicek: bel(dark(c, .25)) + flower(140, 288, 7, t.c2) + flower(154, 292, 8, '#fff') + flower(127, 230, 7, t.c2) + flower(134, 219, 5, '#fff'), yaka: bel(dark(c, .25)) + both(m => P(`M160 ${t.yaka === 'v' ? 224 : 206}C${160 + m * 6} 222 ${160 + m * 32} 222 ${160 + m * 33} 200L${160 + m * 21} 192Q${160 + m * 14} 206 160 206Z`, t.c2, `stroke="${dark(t.c2, .2)}" stroke-width="1"`)) }[t.sus] || bel(dark(c, .25));
    const sl = { kisa: () => sleeves(k, c, .28, 5, 2, d), balon: () => sleeves(k, c, .34, 10, 0, d, t.c2), truvakar: () => sleeves(k, c, .62, 4, 2, d, t.c2), uzun: () => sleeves(k, c, .92, 4, 0, d, t.c2), volan: () => sleeves(k, c, .5, 4, 14, d) }[t.kol]();
    return { b, sl };
  };
}
const tasarimParca = t => ({ id: t.id, n: esc(t.ad), cc: t.c, tasarim: 1, tags: [...new Set([...T_TAG[t.desen], ...(t.boy === 'uzun' ? ['sik'] : []), ...(t.kalip === 'balo' ? ['masal', 'romantik'] : []), ...(t.kalip === 'tulum' ? ['is', 'gunluk'] : [])])], f: tasarimCiz(t) });
G.tasarim = G.tasarim || []; G.tasarim.forEach(t => ITEMS.elbise.unshift(tasarimParca(t)));
let TS = null;
act.terzi = () => { snd('ok'); TS = TS || T_BOS(); view = 'terzi'; terzi(); };
function terzi() {
  app.innerHTML = `<div class="dress terzi"><div class="bar">${icon('back', 'terzicik', 'Giydirmeye dön')}<h2>Terzi atölyesi</h2>${coins()}${sndBtn()}</div><div class="stage"></div><div class="panel tp"></div></div>`; tsCiz(); tsPanel();
}
function tsCiz() { const L = JSON.parse(JSON.stringify(cur())), kz = isBebek(G.char) ? 'gamze' : G.char, bak = isBebek(G.char) ? defaultLook('gamze') : L; bak.w = { ayak: bak.w.ayak }; const it = { ...tasarimParca({ ...TS, id: 'ts_deneme' }) }; ITEMS.elbise.push(it); bak.w.elbise = { id: 'ts_deneme' }; $('.stage').innerHTML = stageSVG(kz, bak, 'butik'); ITEMS.elbise.pop(); }
const secT = (k, l) => `<div class="sec2">${l.map(([v, n]) => `<button data-a="ts" data-v="${k}|${v}" aria-pressed="${TS[k] === v}">${n}</button>`).join('')}</div>`;
const kumas = d => { const k = kit(), s = cloth(k, 'M4 8Q32 2 60 8V56Q32 62 4 56Z', TS.c, d); return `<svg viewBox="0 0 64 64"><defs>${k.defs.join('')}</defs>${s}</svg>`; };
const renk2 = k => `<div class="renk">${CLOTH_COLORS.concat('#ffffff', '#f3c65a', '#a884d8').map(c => `<button data-a="ts" data-v="${k}|${c}" aria-pressed="${TS[k] === c}" aria-label="Renk ${c}"><i style="background:${c}"></i></button>`).join('')}</div>`;
function tsPanel() {
  paint('.tp', `<h3>Kumaş deseni</h3><div class="shelf">${T_DESEN.map(([v, n]) => `<button data-a="ts" data-v="desen|${v}" aria-pressed="${TS.desen === v}" class="${TS.desen === v ? 'sec' : ''}">${kumas(v)}${n}</button>`).join('')}</div><h3>Kumaş rengi</h3>${renk2('c')}<h3>İkinci renk</h3>${renk2('c2')}<h3>Kalıp</h3>${secT('kalip', T_KALIP)}<h3>Boy</h3>${secT('boy', T_BOY)}<h3>Yaka</h3>${secT('yaka', T_YAKA)}<h3>Kol</h3>${secT('kol', T_KOL)}<h3>Süs</h3>${secT('sus', T_SUS)}<label class="yaziL"><b>Adı</b><input id="tsad" class="gir" maxlength="22" value="${esc(TS.ad)}" placeholder="Benim elbisem" autocomplete="off"></label><button class="btn" data-a="tsdik" style="font-size:18px">Dik (200 TL)</button><p class="oznot">Jüri, güne uyan el emeği elbiseleri çok sever.</p>${G.tasarim.length ? `<h3>Diktiklerin</h3><div class="shelf">${G.tasarim.map(t => { const k = kit(), r = tasarimCiz(t)(k); return `<button data-a="tssok" data-v="${t.id}"><svg viewBox="30 180 260 430"><defs>${k.defs.join('')}</defs>${r.b + r.sl}</svg>${esc(t.ad)}<small>Sil</small></button>`; }).join('')}</div>` : ''}`);
}
const tsAd = () => { const e = $('#tsad'); if (e) TS.ad = e.value; };
act.ts = s => { const i = s.indexOf('|'); tsAd(); TS[s.slice(0, i)] = s.slice(i + 1); snd('tap'); tsCiz(); tsPanel(); };
act.terzicik = () => { if (isBebek(G.char)) return go('pick'); tab = 'elbise'; go('dress'); };
act.tsdik = () => {
  tsAd(); if (G.coins < 200) { snd('bad'); return toast(`${TL(200 - G.coins)} daha lazım.`); } if (G.tasarim.length >= 24) return toast('Dolap doldu. Önce eski bir tasarımını sil.');
  const t = { ...TS, id: 'ts_' + Date.now().toString(36), ad: TS.ad.trim() || 'Benim elbisem ' + (G.tasarim.length + 1) }; G.tasarim.unshift(t); G.dikSay = (G.dikSay || 0) + 1; ITEMS.elbise.unshift(tasarimParca(t)); addCoins(-200); if (typeof gorevIs === 'function') gorevIs('dik');
  const kz = isBebek(G.char) ? 'gamze' : G.char; if (!DU) G.char = kz; mark(); const L = cur(); L.w.elbise = { id: t.id }; delete L.w.ust; delete L.w.alt; save(); snd('win'); TS = T_BOS(); tab = 'elbise'; go('dress'); toast(`${t.ad} dikildi ve giydirildi!`);
};
act.tssok = id => { const t = G.tasarim.find(x => x.id === id); if (!t) return; openDlg(`<h2>${esc(t.ad)} silinsin mi?</h2><p>Bu elbiseyi giyen kombinlerden de çıkar.</p><div class="row"><button class="btn" data-a="close">Kalsın</button><button class="btn w" data-a="tssil" data-v="${id}">Sil</button></div>`); };
act.tssil = id => { G.tasarim = G.tasarim.filter(t => t.id !== id); ITEMS.elbise.splice(ITEMS.elbise.findIndex(i => i.id === id), 1); save(); closeDlg(); snd('tap'); tsPanel(); };
