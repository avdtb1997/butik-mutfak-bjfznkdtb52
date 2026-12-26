/* Para sıralaması: şifre yok, yalnız isim. Firebase'in ücretsiz planında durur (anonim giriş + Firestore, SDK'sız).
   Herkes yalnız kendi satırını yazar; kurallar site_ek/firestore.rules dosyasında. SIRA boşsa bölüm görünmez.
   Sıra, harcayınca düşmesin diye bugüne kadar kazanılan toplam paraya göredir (G.kaz). G.hes: { ad, u, rt, on, cik }
   Site ilk açılışta yalnız adı sorar; ad kalır, oyuncu listeye kendiliğinden girer. cik: listeden çıkmış. */
const SIRA = { key: 'AIzaSyAEEs4UySs4ZR1NquBgyHhFkE-NILSUIUQ', proje: 'butik-mutfak' };
const siraVar = () => !!SIRA.key && location.href.startsWith(SITE); // yalnız oyunun kendi sitesinde
if (G.kaz == null) { // eski kayıt: eldeki para + alınanların bedeli
  const kf = id => { for (const s in ITEMS) { const i = ITEMS[s].find(q => q.id === id); if (i) return i.price || 0; } return 0; };
  const alt = (T, own) => Object.entries(own || {}).reduce((a, [k, v]) => a + [].concat(v).reduce((b, i) => b + (T[k] && T[k].o[i] ? T[k].o[i][1] || 0 : 0), 0), 0);
  G.kaz = G.coins + G.owned.reduce((a, id) => a + kf(id), 0) + alt(OZEL, G.kitOwn) + alt(ODA, G.odaOwn) + G.ups.reduce((a, u) => a + (UPS[u] ? UPS[u][2] : 0), 0) + (G.dikSay || 0) * 200; save();
}
const adVar = () => !!(G.hes && G.hes.ad);
const FS = () => `https://firestore.googleapis.com/v1/projects/${SIRA.proje}/databases/(default)/documents`;
const SR = { tk: '', son: 0, at: 0, yaz: -1, l: null, hata: 0, is: null };
const srJson = async (u, o) => { const r = await fetch(u, { ...o, signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined }); const j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(Error('sira'), { kod: r.status, m: JSON.stringify(j.error || j[0] || '') }); return j; };
async function srJeton() {
  if (SR.tk && Date.now() < SR.son) return SR.tk; const h = G.hes = G.hes || {};
  if (h.rt) try {
    const j = await srJson(`https://securetoken.googleapis.com/v1/token?key=${SIRA.key}`, { method: 'POST', body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: h.rt }) });
    SR.tk = j.id_token; h.u = j.user_id; h.rt = j.refresh_token; SR.son = Date.now() + (j.expires_in - 120) * 1000; save(); return SR.tk;
  } catch (e) { if (!(e.kod === 400 && /USER_NOT_FOUND|INVALID_REFRESH|USER_DISABLED|TOKEN_EXPIRED/.test(e.m))) throw e; } // silinmiş hesap: yenisi açılır
  const j = await srJson(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${SIRA.key}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"returnSecureToken":true}' });
  SR.tk = j.idToken; h.u = j.localId; h.rt = j.refreshToken; SR.son = Date.now() + (j.expiresIn - 120) * 1000; save(); return SR.tk;
}
async function siraYaz(zorla) { // değiştiyse, en çok 20 saniyede bir
  if (!siraVar() || !adVar() || G.hes.cik || SR.is) return; const p = Math.max(0, Math.round(G.kaz)); if (!zorla && (p === SR.yaz || Date.now() - SR.at < 20000)) return; SR.at = Date.now();
  SR.is = (async () => {
    const tk = await srJeton();
    await srJson(`${FS()}:commit?key=${SIRA.key}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify({ writes: [{ update: { name: `projects/${SIRA.proje}/databases/(default)/documents/sira/${G.hes.u}`, fields: { ad: { stringValue: G.hes.ad }, para: { integerValue: String(p) } } }, updateTransforms: [{ fieldPath: 't', setToServerValue: 'REQUEST_TIME' }] }] }) });
    SR.yaz = p;
  })();
  try { await SR.is; SR.hata = 0; } catch (e) { SR.hata = e.kod || 1; } finally { SR.is = null; }
}
async function siraOku() {
  const j = await srJson(`${FS()}:runQuery?key=${SIRA.key}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'sira' }], orderBy: [{ field: { fieldPath: 'para' }, direction: 'DESCENDING' }], limit: 50 } }) });
  SR.l = j.filter(d => d.document).map(d => ({ u: d.document.name.split('/').pop(), ad: d.document.fields.ad.stringValue, para: +d.document.fields.para.integerValue })); return SR.l;
}
const benim = () => SR.l && G.hes ? SR.l.findIndex(q => q.u === G.hes.u) : -1;
const srYazi = () => { // açılıştaki şeridin alt yazısı
  const i = benim(); if (i < 0) return 'Kim önde, bir bak';
  const L = SR.l; if (!i) return L[1] ? `Birinci sensin! ${L[1].ad} ${TL(L[0].para - L[1].para)} geride` : 'Birinci sensin! Rakiplerini çağır'; return `${i + 1}. sıradasın, ${L[i - 1].ad} ${TL(L[i - 1].para - L[i].para)} önde`;
};
const siraSerit = () => siraVar() ? `<button class="ikiB sirab" data-a="sira"><b class="d">Para sıralaması</b><span>${esc(srYazi())}</span></button>` : '';
const seritTaze = () => { const e = $('.sirab span'); if (e) e.textContent = srYazi(); };
function siraGecis() { // son bakıştan beri kim kimi geçti
  const i = benim(); if (i < 0) return; const on = SR.l.slice(0, i).map(q => q.u), es = G.hes.on;
  if (es) { const gecen = SR.l.slice(0, i).find(q => !es.includes(q.u)), gect = SR.l.slice(i + 1).find(q => es.includes(q.u)); if (gect) { snd('win'); bant(`${madalya(star(32, 32, 28, '#d42a63'))}<span><b>${esc(gect.ad)} geride kaldı!</b>${i + 1}. sıraya çıktın.</span>`); } else if (gecen) bant(`${madalya(star(32, 32, 28, '#2f6fbf'), '#dfe6ef')}<span><b>${esc(gecen.ad)} seni geçti!</b>Mutfak seni bekliyor.</span>`); }
  G.hes.on = on; save();
}
let srT = 0;
async function siraTaze(zorla) { if (!siraVar() || document.hidden) return; if (!zorla && Date.now() - srT < 60000) return seritTaze(); srT = Date.now(); await siraYaz(zorla); try { await siraOku(); siraGecis(); } catch (e) { SR.hata = e.kod || 1; } seritTaze(); }
const SR_MAD = ['#ffd23f', '#dfe6ef', '#e8a06a'];
const siraListe = () => {
  if (!SR.l) return `<p>${SR.hata ? 'Sıralamaya ulaşılamadı. İnternetini kontrol edip yeniden dene.' : 'Sıralama geliyor…'}</p>`;
  if (!SR.l.length) return '<p>Henüz kimse yok. İlk sen ol!</p>'; const i = benim();
  return `<ol class="srl">${SR.l.map((q, n) => `<li class="${n === i ? 'ben' : ''}">${n < 3 ? madalya(`<text x="32" y="50" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="52" fill="#5a2d1c">${n + 1}</text>`, SR_MAD[n]) : `<i>${n + 1}</i>`}<b>${esc(q.ad)}${n === i ? ' (sen)' : ''}</b><span>${TL(q.para)}</span></li>`).join('')}</ol>`;
};
const siraDlg = () => openDlg(`<h2>Para sıralaması</h2>${siraListe()}<p class="oznot">Sıra, bugüne kadar kazanılan toplam paraya göre. Harcayınca düşmez.</p><div class="row"><button class="btn" data-a="siraad">${G.hes && G.hes.cik ? 'Listeye geri dön' : 'İsmimi değiştir'}</button><button class="btn w" data-a="siray">Yenile</button><button class="btn w" data-a="close">Kapat</button></div>`);
const siraAcik = () => dlg.open && $('.srl, [data-a=siray]');
act.sira = async () => { snd('ok'); if (!adVar()) return act.siraad(); siraDlg(); await siraTaze(1); if (siraAcik()) siraDlg(); };
act.siray = async (v, b) => { snd('tap'); b.disabled = true; await siraTaze(1); if (siraAcik()) siraDlg(); };
act.siraad = () => {
  const ilk = !adVar();
  openDlg(`<h2>Adın ne?</h2><input class="ad" id="srad" maxlength="14" autocomplete="off" enterkeyhint="go" aria-label="Adın" value="${esc(ilk ? '' : G.hes.ad)}"><button class="btn" data-a="sirakay">${ilk ? 'Oyuna başla' : 'Kaydet'}</button><p class="oznot">Adın ve kazandığın para, siteyi açan herkesin gördüğü listede yer alır. Soyadını yazma.</p>${ilk ? '<button class="btn w" data-a="kayit">Eski kaydımı taşı</button>' : `<div class="row">${G.hes.cik ? '' : '<button class="btn w" data-a="siracik">Listeden çık</button>'}<button class="btn w" data-a="close">Vazgeç</button></div>`}`, ilk);
  $('#srad').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); act.sirakay(); } };
};
act.sirakay = () => { // ad hemen kaydolur, liste arkadan gelir: internet yoksa da oyun açılır
  const ad = $('#srad').value.replace(/[<>"&\s]+/g, ' ').trim().slice(0, 14).trim(); if (!ad) { snd('bad'); return $('#srad').focus(); }
  const ilk = !adVar(); G.hes = { ...G.hes, ad, cik: 0 }; save(); snd('win'); closeDlg(); if (ilk) bant(`<span><b>Hoş geldin ${esc(ad)}!</b>Giydir, pişir, kazan. Bakalım listede kaçıncı olacaksın.</span>`);
  const yaz = () => siraTaze(1); SR.is ? SR.is.then(yaz, yaz) : yaz();
};
// adı olmayan oyuncu ana ekrandayken pencere kapanınca (ör. kayıt taşımaktan vazgeçince) yine ad sorulur
const adSor = () => { if (siraVar() && !adVar() && view === 'home' && !dlg.open) act.siraad(); };
act.siracik = async () => {
  const u = G.hes.u; try { if (u) { const tk = await srJeton(); await srJson(`${FS()}:commit?key=${SIRA.key}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify({ writes: [{ delete: `projects/${SIRA.proje}/databases/(default)/documents/sira/${u}` }] }) }); } } catch (e) { return bant('<span><b>Şu an silinemedi</b>İnternetini kontrol edip yeniden dene.</span>'); }
  G.hes.cik = 1; SR.l = null; SR.yaz = -1; save(); closeDlg(); seritTaze(); bant('<span><b>Listeden çıktın</b>İstersen sıralamadan geri dönersin.</span>');
};
if (siraVar()) { dlg.addEventListener('close', () => setTimeout(adSor)); setInterval(() => { if (!document.hidden) siraYaz(); }, 25000); document.addEventListener('visibilitychange', () => { if (document.hidden) siraYaz(); else siraTaze(); }); }
