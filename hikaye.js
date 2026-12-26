/* Müdavim hikâyeleri: her bölüm bir sipariş. q[0] doğru seçim. Yanlış seçimde de hikâye sürer, sadece final değişir.
   Bölüm sırası kayıtta (G.hik) tutulur; bölümlerin yerini değiştirme, sona ekle. */
const HIKAYE = {
  huseyin: { n: 'Hüseyin’in diyet iddiası', b: [
    { b: 'Operasyon başlıyor', t: 'Abla, Hasan’la iddiaya girdik. Bir ay dışarıdan yemek yok, dayanamayan bulaşık yıkıyor. Kod adım Kelebek. Kurye kapıda üç kere öksürsün.', q: ['Üç kere öksür', '“Kelebeeek!” diye bağır', 'Zile yaslan'], ok: 'Kurye üç kere öksürdü. Hüseyin camdan ip sarkıttı, paket havalandı.', no: 'Hasan camdan baktı. Kurye kendini posta kutusu sandırmaya çalıştı.' },
    { b: 'Koku krizi', t: 'Abla geçen paketin kokusu bütün sokağa yayıldı! Hasan “kim köfte yaptı?” diye dolanıyor. Bu sefer kokusuz bir plan lazım.', q: ['Paketin üstüne lavanta kesesi koy', 'Kapağı açık götür', 'Soğan sosu ekle'], ok: 'Hasan derin bir nefes aldı: “Oh, çamaşırlar mis gibi.”', no: 'Hasan kokuyu takip edip Hüseyin’in kapısına kadar geldi, orada hapşırdı.' },
    { b: 'Sahte ders grubu', t: 'Abla bugün “ders grubu geliyor” dedim. Kurye gözlük taksın, elinde kitap olsun lütfen.', q: ['Gözlük tak, kitap taşı', 'Kaskla gir, “Yemek!” de', 'Dersi gerçekten anlat'], ok: 'Hasan kuryeye çay ikram etti, “Çalışkan çocuk” dedi. Kurye iki integral çözdü.', no: 'Hasan kuryeye “Hangi okuldasın?” dedi. Kurye “Kapı numarası 7” dedi.' },
    { b: 'Şüpheli market poşeti', t: 'Abla Hasan çöpte sizin kutuyu bulmuş! “Kedinindir” dedim. Bu sefer market poşetine koyun, üstüne maydanoz.', q: ['Market poşeti, üstüne maydanoz', 'Kutunun üstüne “Hüseyin’e” yaz', 'Poşete dedektif büyüteci koy'], ok: 'Hasan poşete baktı: “Aferin, sebze almış.” Maydanoz kahraman ilan edildi.', no: 'Hasan not defteri aldı. İlk sayfaya “ŞÜPHELİ: HÜSEYİN” yazdı.' },
    { b: 'Hasan’ın tuhaf hâlleri', t: 'Abla bir şey fark ettim. Hasan da “antrenmana gidiyorum” diye çıkıyor, geri gelince yanağında sos oluyor. Garip değil mi?', q: ['Paketi sessizce bırak, etrafı gözle', 'Hasan’a yanağını sor', 'Antrenmana katıl'], ok: 'Kurye merdivende birini gördü. Adam üç kere öksürdü. Bu parola tanıdık!', no: 'Hasan kıpkırmızı oldu: “Ne sosu? O… protein kremi!” Krem acı biberliydi.' },
    { b: 'Büyük yakalanma', t: 'Abla bu gece son operasyon. Aynı saatte iki paket gelecekmiş, biri kod adı “Demir Pazı”. O kim ki?', q: ['İki paketi de aynı anda kapıya getir', 'Birini sakla', 'İkisini de kediye ver'], ok: 'Kapı açıldı. Bir yanda Hüseyin, bir yanda Hasan. İkisi de öksürdü.', no: 'Paketler karıştı, ama ikisi de aynı anda kapıya koştu. Kafa kafaya çarpıştılar.' }
  ], son: [
    { w: 'hasan', t: '“İddiayı ben açtım, ilk gün ben dayanamadım. Demir Pazı benim.” O günden beri cuma akşamları birlikte sipariş veriyorlar. Bulaşığı kim mi yıkıyor? Kâğıt tabak yıkıyor.' },
    { w: 'hasan', t: '“Demek Kelebek sensin! Ben de iki haftadır seni takip ediyorum… Ispanağı kim yedi, onu konuşalım!” Ceza: ikisi de bir hafta bulaşık. Yanında sipariş serbest, çünkü ikisi de suçlu.' }
  ] },
  dogan: { n: 'Doğan sandalyeden kalkıyor', b: [
    { b: 'Kayıp terlik', t: 'Kanka oyunda turnuva var, sandalyeden üç gündür kalkmadım. Terliklerimi göremiyorum. Kurye kapıdan sesle yol tarif etsin.', q: ['“Sola, sola, tamam!” diye yol tarif et', 'Terlikleri sakla', 'Oyunu kapat'], ok: 'Doğan kapıya ulaştı. Alkış istedi, aldı.', no: 'Doğan dolaba girdi, orada da bir terlik buldu. Tekiydi.' },
    { b: 'Süpürge baskını', t: 'Kanka büyük temizlik başladı, süpürge sandalyeme doğru geliyor! Kurye beş dakika oyalasın, ne olur.', q: ['Süpürgenin önüne halı ser', 'Süpürgeye sandalyeyi göster', '“Altı da kirli” de'], ok: 'Süpürge kırk dakika halıyla uğraştı. Doğan odayı topladı (yatağın altına).', no: 'Süpürge terliği yuttu. Terliğin eşi de böylece bulundu.' },
    { b: 'Güneş ışığı', t: 'Kanka turnuvanın finali dışarıda, parktaymış! Dışarı… Nasıl çıkılıyordu? Yemeği parka yollar mısın, cesaret olsun.', q: ['Yemeği parka götür, elini salla', 'Eve götür', 'Güneşi kapat'], ok: 'Doğan güneşi gördü: “Bu grafikler çok iyi!”', no: 'Doğan kapıya kadar geldi, güneşi görüp “çok parlak ayar” dedi.' },
    { b: 'Final', t: 'Kanka finaldeyim! Rakibim 9 yaşında ve çok ciddi. Şans yemeği lazım, yanına peçete koy, terliyorum.', q: ['İki kişilik peçete koy, rakibine de ikram et', 'Rakibi gıdıkla', 'Fişi çek'], ok: 'Rakibi yemeği görünce “berabere mi kalsak?” dedi. Kupayı ortadan paylaştılar.', no: 'Doğan yenildi ama rakibi ona yemeğinden bir lokma verdi.' }
  ], son: [
    { w: 'dogan', t: '“Kanka kupayı kazandım ama en güzeli ne biliyor musun? Dışarıda ayaklarım varmış!” Doğan artık haftada iki gün parkta, siparişi de yürüyerek alıyor. Arada asansör kullanıyor ama ona da spor diyor.' },
    { w: 'dogan', t: '“Kanka kaybettim ama o 9 yaşındaki çocuk bana saklambaç öğretti. Üç saattir saklanıyorum, kimse aramıyor.” Sonunda yemek kokusuna kendi çıktı.' }
  ] },
  cigdem: { n: 'Pamuk ile Coni', b: [
    { b: 'Yanlış kapı', t: 'Geçen paketimi üst kata, Amerikalı Halil’e bırakmışsınız! Onun kedisi Coni bir güzel yemiş. Üstüne patisiyle not basmış. Benim kedim Pamuk o notu bırakmıyor!', q: ['Pamuk’a nazik bir pati notu ekle', 'Paketi yine üst kata bırak', 'Notu megafonla oku'], ok: 'Pamuk notu üç kere kokladı, sonra üstünde uyudu.', no: 'Paket yine yanlış gitti. Ama bu sefer tabak yalanmış, içinde bir tüyle geri geldi.' },
    { b: 'Balık kılçığı', t: 'Pamuk en sevdiği balığı Coni’ye yollamak istiyor. Yarısını yemiş ama niyet önemli. Paketin yanına koyar mısınız?', q: ['Balığa kurdele tak, “Pamuk’tan” de', '“Hiç kimseden” de', 'Balığı yolda ye'], ok: 'Coni balığı yemedi, yastığının altına sakladı. Halil iki gündür kokuyu arıyor.', no: 'Coni kapıda on dakika “kimden?” diye düşündü. Sonunda bıyığını taradı.' },
    { b: 'Sepet kazası', t: 'Ben sepeti sarkıttım, içine Pamuk atlamış! Üst kattan da Coni atlamış. İpler dolandı, ikisi havada! Kurye acele etmesin.', q: ['İpi yavaş yavaş aç, pisi pisi de', 'İpe bir düğüm daha at', 'Sepete sen de bin'], ok: 'İki balkon arasında yarım saat mırlandılar. Konu: tavuk ve hayat.', no: 'Sepetler birbirine takılı kaldı. İkisi de hâlinden memnundu.' },
    { b: 'İki kişilik mama', t: 'Bu akşam iki kedilik olsun. Pamuk’un misafiri var. Kim olduğunu sormayın! Coni. Sormayın dedim ama.', q: ['Masaya mum ışıklı lamba ekle, hiçbir şey sorma', '“Kim o, kim o?” diye miyavla', 'Üç kişilik yap, kurye de otursun'], ok: 'Aynı spagettiyi iki uçtan yediler. Ortada burun buruna geldiler, ikisi de hapşırdı.', no: 'Kurye de sofraya oturdu, bütün akşam dizinde iki kedi uyudu.' },
    { b: 'Büyük soru', t: 'Coni bugün kapıya bir yumak bırakmış, ucunda minik çıngıraklı bir tasma! Pamuk görmemiş gibi yapıyor. Şunu kalpli kutuya koyar mısınız?', q: ['Tasmayı kalpli kutuya koy', 'Tasmayı çorbaya at', 'Tasmayı kendin tak'], ok: 'Pamuk kutuyu açtı, içine oturdu. Kedi dilinde bu “evet” demek.', no: 'Pamuk önce kutuyu yemeye kalktı, sonra içine oturdu. Kedi dilinde bu “evet” demek.' }
  ], son: [
    { w: 'cigdem', t: '“Kedilerimiz evleniyor! Düğün yemeği sizden. Bütün mahalle davetli, Mücahit davul çalacak. Bir de gelin alayını güzelce giydirin!”', dugun: 1 },
    { w: 'halil', t: '“Oh my God, Coni evleniyor! Yemekler sizden, yumaklar benden. Bu sefer yemekleri doğru kapıya getirin, please!”', dugun: 1 }
  ] }
};
G.hik = G.hik || {}; // kişi: { i: sıradaki bölüm, y: yanlış sayısı, s: 1 (final görüldü) }
for (const [eski, yeni] of [['sude', 'huseyin'], ['berke', 'dogan'], ['necla', 'cigdem']]) if (G.hik[eski]) { G.hik[yeni] = G.hik[yeni] || G.hik[eski]; delete G.hik[eski]; } // eski kayıtlardaki kişi adları
const hikD = w => G.hik[w] || (G.hik[w] = { i: 0, y: 0 });
const hikVar = w => HIKAYE[w] && hikD(w).i < HIKAYE[w].b.length;
/* Gün başında o günün hikâye müşterileri seçilir */
const hikGun = () => { const a = shuf(Object.keys(HIKAYE).filter(hikVar)); return (a.includes('cigdem') ? ['cigdem', ...a.filter(w => w !== 'cigdem')] : a).slice(0, 2); }; // Çiğdem her gün arar, düğün gecikmesin
function hikTeslim(o, oops) { // paket verilince bölüm kapanır, dönüşte pencere açılır
  const w = o.hik, d = hikD(w), H = HIKAYE[w], b = H.b[d.i], no = d.i + 1; d.i++; if (oops) d.y++; save();
  K.calls.push({ hik: w, t: .4, h: `${H.n}: ${no}. bölüm`, b: b.b, m: oops ? b.no : b.ok, son: d.i >= H.b.length });
}
function hikAc(c) { // openCall buraya yönlendirir
  const w = c.hik, H = HIKAYE[w], d = hikD(w); snd('ok');
  if (c.final) { const s = H.son[d.y > 1 ? 1 : 0]; d.s = 1; addCoins(500); K.money += 500; snd('alkis'); if (s.dugun && !G.dugun) G.dugun = { a: 1 }; save(); if (typeof rozetBak === 'function') rozetBak(); return openDlg(`<h2>Final: ${H.n}</h2><div class="bub big2">${headSVG(s.w)}<p><b>${nm(s.w)}</b>${s.t}</p></div><p><b>Hikâyeyi bitirme ödülü +500 TL</b></p>${s.dugun ? '<p>Mutfak ekranında yeni bir düğme var: <b>Büyük düğün</b>.</p>' : ''}<button class="btn" data-a="kcont">Mutfağa dön</button>`, 1); }
  openDlg(`<h2>${c.b}</h2><p class="bolum">${c.h}</p><div class="bub big2">${headSVG(w)}<p>${c.m}</p></div><div class="nokta">${H.b.map((_, i) => `<i class="${i < d.i ? 'on' : ''}"></i>`).join('')}</div><button class="btn" data-a="kcont">${c.son ? 'Sonra ne oldu?' : 'Devamı yakında…'}</button>`, 1);
  if (c.son) K.calls.unshift({ hik: w, final: 1, t: 0 });
}
act.hikaye = () => { snd('tap'); openDlg(`<h2>Hikâye defteri</h2>${Object.entries(HIKAYE).map(([w, H]) => { const d = hikD(w); return `<details class="hk" ${d.i && !d.s ? 'open' : ''}><summary>${headSVG(w)}<span><b>${H.n}</b>${d.s ? 'Tamamlandı' : d.i ? `${d.i} / ${H.b.length} bölüm` : 'Henüz başlamadı'}</span></summary>${H.b.slice(0, d.i).map((b, i) => `<p><b>${i + 1}. ${b.b}</b><br>${b.t}</p>`).join('')}${d.s ? `<p><b>Final</b><br>${H.son[d.y > 1 ? 1 : 0].t}</p>` : `<p class="oznot">Devamı için mutfakta ${nm(w)} siparişlerini teslim et.</p>`}</details>`; }).join('')}<button class="btn w" data-a="close">Kapat</button>`); };
