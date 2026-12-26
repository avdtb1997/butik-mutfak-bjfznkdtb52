/* Müzik: muz/ klasöründeki kayıtlar (CC0, ses/KAYNAK.txt). Mutfakta üç parça sırayla döner; oyuncu kendi cihazından şarkı da seçebilir.
   Seçilen şarkı yalnız bu cihazda, IndexedDB'de durur; hiçbir yere gönderilmez. */
const PARCA = { mutfak1: 'İtalyan mutfağı', mutfak2: 'Paris fırını', mutfak3: 'Yaz ıslığı' };
G.muz = { ac: true, mutfak: 'sira', ...G.muz };
const M = { mod: null, sira: 0, no: 0, src: null, g: null, tut: {}, kendi: null, kendiAd: '' };
const sarkiDB = f => new Promise((ok, no) => { let r; try { r = indexedDB.open('butik-mutfak-sarki', 1); } catch (e) { return no(e); } r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onerror = () => no(r.error); r.onsuccess = () => { const t = r.result.transaction('s', 'readwrite'), q = f(t.objectStore('s')); t.oncomplete = () => { r.result.close(); ok(q.result); }; t.onerror = () => no(t.error); }; });
const sarkiHazir = sarkiDB(s => s.get('kendi')).then(v => { if (v) { M.kendi = v.veri; M.kendiAd = v.ad; } }).catch(() => { /* depo kapalıysa şarkı bu oturumluk kalır */ });
const cozum = b => new Promise((ok, no) => { const p = AC.decodeAudioData(b, ok, no); if (p && p.catch) p.catch(no); });
async function parcaYukle(n) {
  if (M.tut[n]) return M.tut[n];
  if (n === 'kendi') await sarkiHazir;
  const veri = n === 'kendi' ? M.kendi && M.kendi.slice(0) : await fetch(`muz/${n}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); });
  if (!veri) throw 0;
  const b = await cozum(veri); M.tut = { [n]: b }; return b; // tek parça bellekte kalsın
}
function muzSus(f = .5) { M.no++; if (!M.src) return; const s = M.src, g = M.g; M.src = null; s.onended = null; g.gain.cancelScheduledValues(AC.currentTime); g.gain.setTargetAtTime(0, AC.currentTime, f / 3); s.stop(AC.currentTime + f * 1.5); }
const siradaki = () => { if (M.mod !== 'mutfak') return M.mod; const s = G.muz.mutfak; return s === 'sira' ? 'mutfak' + (M.sira % 3 + 1) : s; };
async function muzBasla() {
  muzSus(); if (!M.mod || !G.sound || !G.muz.ac) return;
  const no = M.no; let n = siradaki();
  try {
    audio(); let b; try { b = await parcaYukle(n); } catch (e) { if (n !== 'kendi') throw e; G.muz.mutfak = 'sira'; save(); n = siradaki(); b = await parcaYukle(n); }
    if (no !== M.no) return;
    const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = b; g.gain.value = 0; g.gain.setTargetAtTime({ mutfak: .3, giydirme: .3, podyum: .5 }[M.mod], AC.currentTime, .25); s.connect(g).connect(AC.destination); M.src = s; M.g = g; M.cal = n;
    if (M.mod === 'mutfak' && G.muz.mutfak === 'sira') s.onended = () => { if (no === M.no) { M.sira++; muzBasla(); } }; else s.loop = true;
    s.start();
  } catch (e) { /* müzik yüklenmezse oyun sessiz sürer */ }
}
function muzik(mod) { if (M.mod === mod && (M.src || !G.sound || !G.muz.ac)) return; M.mod = mod; muzBasla(); }
document.addEventListener('visibilitychange', () => { if (AC) document.hidden ? AC.suspend() : AC.resume(); });

/* Ses ve müzik penceresi */
let sesDur = false;
const sesDlg = () => openDlg(`<h2>Ses ve müzik</h2><div class="tl iki"><button data-a="sesac" aria-pressed="${G.sound}"><b>Bütün sesler</b>${G.sound ? 'Açık' : 'Kapalı'}</button><button data-a="muzac" aria-pressed="${G.muz.ac && G.sound}"><b>Müzik</b>${G.muz.ac && G.sound ? 'Açık' : 'Kapalı'}</button></div><h3>Mutfak müziği</h3><div class="tl iki">${[['sira', 'Hepsi sırayla'], ...Object.entries(PARCA), ...(M.kendi ? [['kendi', 'Benim şarkım']] : [])].map(([k, n]) => `<button data-a="muzsec" data-v="${k}" aria-pressed="${G.muz.mutfak === k}"><b>${n}</b>${k === 'kendi' ? esc(M.kendiAd) : k === 'sira' ? 'Üç parça döner' : ''}</button>`).join('')}</div><label class="dosya btn w">${M.kendi ? 'Başka şarkı seç' : 'Kendi şarkını ekle'}<input type="file" accept="audio/*,.mp3,.m4a,.aac,.wav" id="sarki"></label><p class="oznot">Telefonundaki bir ses dosyasını seç, mutfakta o çalsın. Şarkı yalnız bu cihazda kalır, hiçbir yere yüklenmez.</p><div class="row"><button class="btn" data-a="close">Tamam</button>${M.kendi ? '<button class="btn w" data-a="sarkisil">Şarkımı kaldır</button>' : ''}<button class="btn w" data-a="kayit">Kaydımı taşı</button></div>`);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
act.sound = () => { if (view === 'kitchen' && K.on && !K.pause) { K.pause = true; sesDur = true; } sesDlg(); };
const sesDugme = () => document.querySelectorAll('.bar [data-a=sound],.home [data-a=sound]').forEach(b => b.outerHTML = sndBtn());
act.sesac = () => { G.sound = !G.sound; save(); if (!G.sound) { hush(); muzSus(); } else muzBasla(); sesDugme(); sesDlg(); snd('ok'); };
act.muzac = () => { G.muz.ac = !(G.muz.ac && G.sound); if (G.muz.ac && !G.sound) { G.sound = true; sesDugme(); } save(); muzBasla(); sesDlg(); };
act.muzsec = v => { G.muz.mutfak = v; G.muz.ac = true; M.sira = 0; save(); if (M.mod === 'mutfak') muzBasla(); else toast('Mutfağa girince bu çalacak.'); sesDlg(); };
act.sarkisil = () => { sarkiDB(s => s.delete('kendi')).catch(() => {}); M.kendi = null; delete M.tut.kendi; if (G.muz.mutfak === 'kendi') { G.muz.mutfak = 'sira'; if (M.mod === 'mutfak') muzBasla(); } save(); sesDlg(); toast('Şarkın kaldırıldı.'); };
dlg.addEventListener('change', async e => {
  const f = e.target.id === 'sarki' && e.target.files[0]; if (!f) return;
  if (f.size > 40e6) return toast('Bu dosya çok büyük. 40 MB’tan küçük bir şarkı seç.');
  try {
    audio(); const veri = await f.arrayBuffer(); await cozum(veri.slice(0));
    M.kendi = veri; M.kendiAd = f.name.replace(/\.[^.]+$/, '').slice(0, 40); M.tut = {}; G.muz.mutfak = 'kendi'; G.muz.ac = true; save();
    let kaldi = true; try { await sarkiDB(s => s.put({ ad: M.kendiAd, veri }, 'kendi')); } catch (x) { kaldi = false; }
    if (M.mod === 'mutfak') muzBasla(); sesDlg(); toast(kaldi ? 'Şarkın mutfak müziği oldu!' : 'Şarkın çalıyor. Bu cihaz saklamaya izin vermedi, sayfa kapanınca silinir.');
  } catch (x) { snd('bad'); toast('Bu dosya açılamadı. MP3 ya da M4A bir şarkı dene.'); }
});
dlg.addEventListener('close', () => { if (sesDur) { sesDur = false; K.pause = false; } paparazziDur(); if (view === 'dress') muzik('giydirme'); });

/* Podyumda paparazziler: küçük flaş parıltıları ve deklanşör sesi (saniyede en çok üç) */
let papT = 0;
const paparazziDur = () => { clearTimeout(papT); papT = 0; };
function paparazzi() {
  paparazziDur(); let n = 0;
  const at = () => {
    const s = $('.show'); if (!s || !dlg.open) return;
    if (!document.hidden) { const f = document.createElement('i'), sol = Math.random() < .5; f.className = 'flas'; f.style.left = (sol ? 4 + Math.random() * 22 : 74 + Math.random() * 22) + '%'; f.style.top = 62 + Math.random() * 26 + '%'; s.append(f); setTimeout(() => f.remove(), 420); if (G.sound) play('flas' + (1 + n % 3), .28 + Math.random() * .2, .94 + Math.random() * .14); }
    n++; papT = setTimeout(at, n < 16 ? 340 + Math.random() * 420 : 1400 + Math.random() * 2600);
  };
  papT = setTimeout(at, 250);
}
const papArt = `<svg class="pap" viewBox="0 0 560 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[14, 78, 140, 420, 482, 546].map((x, i) => `<g transform="translate(${x} ${i % 2 ? 8 : 0})">` + C(0, 44, 17, '#1b0a18') + P('M-34 100Q-32 62 0 62Q32 62 34 100Z', '#1b0a18') + `<rect x="-17" y="30" width="34" height="22" rx="4" fill="#3a2a3a"/><rect x="-6" y="23" width="12" height="8" rx="2" fill="#3a2a3a"/>` + C(0, 41, 8, '#120812', 'stroke="#8a7a8c" stroke-width="2"') + C(-2, 39, 2, '#cfe6ff') + '</g>').join('')}</svg>`;
