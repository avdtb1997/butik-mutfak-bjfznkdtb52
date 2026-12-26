/* Kaydı başka adrese taşıma. Kayıt tarayıcıda, adrese bağlı durur; kod bütün kaydı içerir (kendi şarkısı hariç).
   Kod: "BM1." sıkıştırılmış ya da "BM0." düz, sonra base64url. Yeni adres #k=KOD ile de açılabilir. */
const SITE = 'https://avdtb1997.github.io/butik-mutfak-bjfznkdtb52/'; // oyunun kendi sitesi
const YEDEK = KEY + '-yedek';
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const b64c = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const akit = async (u, T) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new T('deflate-raw'))).arrayBuffer());
async function kayitKod() {
  save(); const u = new TextEncoder().encode(JSON.stringify(G));
  try { return 'BM1.' + b64(await akit(u, CompressionStream)); } catch (e) { return 'BM0.' + b64(u); }
}
/* Kodu açar ve denetler. Başkasından gelen kod sayfaya HTML sokamasın diye metinlerden < > " silinir. */
async function kayitAc(kod) {
  const m = String(kod).replace(/\s+/g, '').match(/BM([01])\.([\w-]+)/); if (!m) throw Error('kod');
  let u = b64c(m[2]); if (m[1] === '1') u = await akit(u, DecompressionStream);
  const g = JSON.parse(new TextDecoder().decode(u), (k, v) => k === '__proto__' ? undefined : typeof v === 'string' ? v.replace(/[<>"]/g, '') : v);
  if (!g || typeof g !== 'object' || !Number.isFinite(g.coins) || !Number.isFinite(g.day) || !Array.isArray(g.owned) || !Array.isArray(g.album) || !g.looks || typeof g.looks !== 'object') throw Error('kayit');
  return g;
}
let gelen = null;
const ozet = g => `${TL(g.coins)}, mutfakta ${g.day}. gün, ${g.owned.length} kıyafet, albümde ${g.album.length} kombin`;
const yedekVar = () => { try { return !!localStorage.getItem(YEDEK); } catch (e) { return false; } };
act.kayit = async () => {
  snd('tap'); const kod = await kayitKod();
  openDlg(`<h2>Kaydını taşı</h2><p>Oyunu başka bir adreste ya da telefonda kaldığın yerden sürdürmek için bu kodu orada yapıştır.</p>${SITE && !location.href.startsWith(SITE) ? `<a class="btn y" style="text-align:center;text-decoration:none" target="_blank" rel="noopener" href="${SITE}#k=${kod}">Yeni siteye kaydımla geç</a>` : ''}<textarea id="kkod" readonly rows="3" aria-label="Kayıt kodun">${kod}</textarea><button class="btn" data-a="kkopya">Kodu kopyala</button><h3>Kodun mu var?</h3><textarea id="kgir" rows="3" placeholder="Kodu buraya yapıştır" aria-label="Kayıt kodunu yapıştır"></textarea><div class="row"><button class="btn w" data-a="kyukle">Bu kayıtla devam et</button>${yedekVar() ? '<button class="btn w" data-a="kgeri">Önceki kayda dön</button>' : ''}</div><p class="oznot">Kendi eklediğin şarkı koda girmez, onu yeniden eklersin.</p><button class="btn w" data-a="close">Kapat</button>`);
};
act.kkopya = async () => {
  const t = $('#kkod'); let ok = false; try { await navigator.clipboard.writeText(t.value); ok = true; } catch (e) { t.focus(); t.select(); t.setSelectionRange(0, t.value.length); try { ok = document.execCommand('copy'); } catch (x) { /* elle kopyalanır */ } }
  snd(ok ? 'ok' : 'tap'); bant(`<span><b>${ok ? 'Kod kopyalandı' : 'Kod seçildi'}</b>${ok ? 'Yeni adreste yapıştır.' : 'Üstüne basılı tutup Kopyala de.'}</span>`);
};
async function kayitSor(kod) {
  try { gelen = await kayitAc(kod); } catch (e) { gelen = null; snd('bad'); return bant('<span><b>Bu kod okunamadı</b>Kodun tamamını kopyaladığından emin ol.</span>'); }
  snd('ok'); openDlg(`<h2>Bu kayda geçilsin mi?</h2><p><b>Gelen kayıt:</b> ${ozet(gelen)}</p><p><b>Buradaki kayıt:</b> ${ozet(G)}</p><p>Buradaki kaydın yerini alır. Fikrin değişirse aynı ekrandan önceki kayda dönebilirsin.</p><div class="row"><button class="btn" data-a="kgec">Evet, geç</button><button class="btn w" data-a="close">Vazgeç</button></div>`);
}
act.kyukle = () => kayitSor($('#kgir').value);
const kayitYaz = yeni => { const es = localStorage.getItem(KEY); localStorage.setItem(KEY, yeni); if (es) localStorage.setItem(YEDEK, es); location.reload(); };
act.kgec = () => { if (!gelen) return closeDlg(); try { kayitYaz(JSON.stringify(gelen)); } catch (e) { bant('<span><b>Kaydedilemedi</b>Bu tarayıcı saklamaya izin vermiyor. Gizli sekmedeysen normal sekmede aç.</span>'); } };
act.kgeri = () => { try { kayitYaz(localStorage.getItem(YEDEK)); } catch (e) { bant('<span><b>Önceki kayıt açılamadı</b></span>'); } };
const hashKayit = () => { const m = location.hash.match(/^#k=(BM[01]\.[\w-]+)/); if (!m) return; history.replaceState(null, '', location.pathname + location.search); kayitSor(m[1]); };
