/* Komik müşteriler, sipariş notları ve yalancı iade talepleri. Metinler çocuk da oynayacağı için küfürsüz. */
const TIPLER = {
  hasan: { name: 'Hasan', skin: '#dda074', hc: '#2b2028', st: 'bant', bg: '#ffd0b0', top: '#e23e6d' },
  huseyin: { name: 'Hüseyin', skin: '#eab98f', hc: '#3a2620', st: 'dagin', bg: '#cfe8c9', top: '#7a59b5' },
  dogan: { name: 'Doğan', skin: '#eeb98f', hc: '#4a2f22', st: 'yan', sakal: 1, bg: '#ffe29a', top: '#2f6fbf' },
  ugur: { name: 'Uğur', skin: '#f3c9a8', hc: '#4a4459', st: 'yan', goz: 1, kravat: 1, bg: '#c9cfe6', top: '#2d2a3a' },
  derya: { name: 'Derya', skin: '#f6cfb2', hc: '#6b3a24', st: 'uzun', bg: '#bfe6e0', top: '#2f9e8f' },
  halil: { name: 'Amerikalı Halil', skin: '#e8b48c', hc: '#8a5a3c', st: 'kep', biyik: 1, bg: '#bcdcf0', top: '#c42b34' },
  mucahit: { name: 'Mücahit', skin: '#e2aa80', hc: '#3a2a2e', st: 'kasket', biyik: 1, bg: '#d9d2c4', top: '#2f6fbf' },
  cigdem: { name: 'Çiğdem', skin: '#f3cdb3', hc: '#8a4a2a', st: 'topuz', goz: 1, bg: '#f6b9c6', top: '#8d2f52' },
  savas: { name: 'Savaş', skin: '#e0ab82', hc: '#2d2226', st: 'yan', biyik: 1, sakal: 1, bg: '#cfe0b8', top: '#4f7a3a' },
  lutfiye: { name: 'Lütfiye', skin: '#f3c9a8', hc: '#5b2e1f', st: 'topuz', kizgin: 1, bg: '#f0a58c', top: '#7a2f5e' },
  mervek: { name: 'Merve', skin: '#e8b48c', hc: '#2b2028', st: 'kakul', kizgin: 1, bg: '#f7d27a', top: '#d42a63' }
};
function tipHead(id) {
  const t = TIPLER[id], h = t.hc, d = dark(t.skin, .3);
  const arka = { topuz: C(32, 7, 7, h) + E(32, 25, 19, 19, h), kabarik: [[14, 26], [17, 15], [26, 9], [38, 9], [47, 15], [50, 26], [13, 36], [51, 36]].map(a => C(a[0], a[1], 9, h)).join(''), uzun: P('M32 6C12 6 11 24 11 40Q11 54 14 60H50Q53 54 53 40C53 24 52 6 32 6Z', h), kakul: P('M32 6C12 6 11 24 11 40Q11 52 13 58H51Q53 52 53 40C53 24 52 6 32 6Z', h),
    esarp: P('M32 5C12 5 9 24 12 40Q14 52 22 56H42Q50 52 52 40C55 24 52 5 32 5Z', h) }[t.st] || '';
  const on = {
    topuz: P('M15 28C13 12 24 9 32 9C40 9 51 12 49 28C45 20 38 17 32 17C26 17 19 20 15 28Z', h),
    dagin: P('M14 28L10 18L17 19L15 9L24 14L28 5L34 12L42 5L43 13L52 11L48 19L54 24L49 28Q42 18 32 20Q21 18 14 28Z', h),
    kabarik: P('M15 26Q20 12 32 13Q44 12 49 26Q40 18 32 20Q24 18 15 26Z', h),
    esarp: P('M32 8C16 8 13 22 15 34Q19 17 32 16Q45 17 49 34C51 22 48 8 32 8Z', lite(h, .2)) + flower(17, 13, 2.5, '#fff') + flower(46, 13, 2.5, '#fff') + flower(32, 11, 2.3, '#fff'),
    kel: P('M14 33Q11 24 16 20L18 30ZM50 33Q53 24 48 20L46 30Z', h) + S('M24 13Q29 9 35 11', '#fff', 2.6, 'opacity=".6"') + S('M31 10Q33 3 38 6', h, 1.4),
    uzun: P('M15 30C12 13 22 9 33 9C45 9 52 15 49 30Q46 20 33 16Q22 21 15 30Z', h) + S('M33 11Q24 13 19 20', lite(h, .3), 1.8),
    kakul: P('M14 28C12 12 22 8 32 8C42 8 52 12 50 28Q50 25 47 25Q32 21 17 25Q14 25 14 28Z', h) + S('M24 12Q22 17 22 22M32 10V21M40 12Q42 17 42 22', lite(h, .25), 1.2),
    kep: P('M13 23C12 9 24 6 33 6C44 6 52 11 51 22Q32 17 13 23Z', '#2f4f9c') + P('M12 24Q32 15 52 22Q58 27 60 30Q46 23 30 24Q18 25 12 24Z', '#c42b34') + star(32, 14, 5, '#fff'),
    kasket: P('M13 23C12 9 24 6 33 6C44 6 52 11 51 22Q32 15 13 23Z', '#6b6257') + P('M11 25Q30 14 53 23L51 28Q32 20 15 29Z', '#4d463e'),
    yan: P('M14 28C12 12 22 8 34 8C46 8 52 16 50 28L46 20Q34 21 22 14Q17 19 14 28Z', h),
    bant: P('M15 22C15 10 24 7 32 7C40 7 49 10 49 22Z', h) + P('M14 19Q32 13 50 19V25Q32 19 14 25Z', '#fff') + S('M15 22Q32 16 49 22', '#d42a63', 1.6)
  }[t.st];
  const ks = t.biyik || t.kravat ? 2.6 : 1.7;
  return `<svg viewBox="0 0 64 64" role="img" aria-label="${t.name}"><rect width="64" height="64" fill="${t.bg}"/>${arka}` + P('M8 66Q10 53 25 52H39Q54 53 56 66Z', t.top) + (t.kravat ? P('M24 52L32 60L40 52Z', '#fff') + P('M30 56H34L36 66H28Z', '#c42b34') : '') + P('M26 44H38V53Q32 58 26 53Z', dark(t.skin, .12)) +
    E(14.500, 33, 3.500, 5, dark(t.skin, .08)) + E(49.500, 33, 3.500, 5, dark(t.skin, .08)) + P('M15 28C15 14 23 10 32 10C41 10 49 14 49 28C49 42 41 50 32 50C23 50 15 42 15 28Z', t.skin) + E(20, 37, 4, 2.600, '#f0697e', 'opacity=".35"') + E(44, 37, 4, 2.600, '#f0697e', 'opacity=".35"') +
    [25, 39].map(x => E(x, 30, 3.800, 4.400, '#fff') + C(x + .6, 30.500, 2.300, '#2a1620') + C(x + 1.300, 29.600, .8, '#fff')).join('') + S(t.kizgin ? 'M19.500 21L29.500 26M34.500 26L44.500 21' : 'M20.500 24.500Q25 21.500 28.500 24M35.500 24Q39 21.500 43.500 24.500', t.st === 'esarp' ? '#4a2b22' : dark(h, .3), ks) + S('M31 33Q28.500 38 33 38', d, 1.800) +
    (t.goz ? [25, 39].map(x => C(x, 30, 6, 'none', 'stroke="#3a1226" stroke-width="1.700"')).join('') + S('M31 30H33', '#3a1226', 1.700) : '') +
    (t.kizgin ? S('M26 45.500Q32 40.500 38 45.500', '#8a2a38', 2.6) : P('M25 41.500Q32 44 39 41.500Q37 47.500 32 47.500Q27 47.500 25 41.500Z', '#a8323f') + P('M27 42.400Q32 44 37 42.400L36 44.200H28Z', '#fff')) +
    (t.sakal ? P('M15 32C15 44 23 51 32 51C41 51 49 44 49 32Q47 38 42 38.500Q37 36.500 32 38Q27 36.500 22 38.500Q17 38 15 32Z', h, 'opacity=".55"') + (t.kizgin ? '' : P('M25 41.500Q32 44 39 41.500Q37 47.500 32 47.500Q27 47.500 25 41.500Z', '#a8323f') + P('M27 42.400Q32 44 37 42.400L36 44.200H28Z', '#fff')) : '') +
    (t.biyik ? P(t.biyik > 1 ? 'M32 38.500C27 36 21 39 16 37Q18 44 26 43Q30 43 32 41Q34 43 38 43Q46 44 48 37C43 39 37 36 32 38.500Z' : 'M32 38.500C28 37 25 39 22 42Q28 43.500 32 41.500Q36 43.500 42 42C39 39 36 37 32 38.500Z', h) : '') + on + '</svg>';
}

/* t: sipariş notu | q: kuryeye denecekler (ilki doğru) | ok / no: teslimattan sonra olan */
const NOTLAR = {
  hasan: [
    { t: 'Bugün hile günüm. Dün de hile günümdü. Yarın da öyle görünüyor.' },
    { t: 'Spor salonundayım. Hoca görürse 200 şınav! Paketi dambıl gibi taşıyın.', q: ['Paketi ağır bir dambıl gibi taşı', 'Hocaya “Hasan yemek söyledi” de', 'Koşu bandına koy'], ok: 'Hoca “Maşallah, ağırlığı artırmışsın” dedi.', no: 'Hoca düdüğü çaldı. Hasan 187. şınavda.' },
    { t: 'Merdivenden mi çıkar kurye? Çıksın çıksın, kardiyo olur.' }
  ],
  huseyin: [
    { t: 'Abla annemlerden gizli yemek söylüyorum, binanın önündeyim. Sakın zile basmayın, babam canıma okur!', q: ['Zile basma, kapının önünde ver', 'Zile uzun uzun bas', '“Hüseyin’in yemeği geldi!” diye bağır'], ok: 'Paketi montunun içine sakladı. Görev tamam!', no: 'Üst kattan bir cam açıldı. “Hüseyiiin! O ne o?”' },
    { t: 'Evde ıspanak var abla, durum acil. Kurye “ders notu getirdim” desin.', q: ['“Ders notu getirdim” de', '“Ispanaktan kurtarmaya geldim” de', 'Ispanağı da paketle'], ok: '“Aferin, çok çalışıyor” dediler. Hüseyin iki porsiyon çalıştı.', no: 'Paket sofraya kondu, Hüseyin ıspanağı yedi.' },
    { t: 'Diyetteyim abla. O yüzden bunu ayakta yiyeceğim, ayakta yenen sayılmıyor.' }
  ],
  dogan: [
    { t: 'Kanka oyundayım, kapıya kalkamam. Kurye camdan atsa tutarım bence.', q: ['Camdan atma, kapıya bırak', 'Camdan fırlat', 'Oyuna katıl'], ok: 'Üç saat sonra kapıyı açtı. Yemek buz, Doğan mutlu.', no: 'Paket ağaca takıldı. Kargalar 5 yıldız verdi.' },
    { t: 'Kanka hemen yapalım mı bunu? Hatta şimdi. Hatta hazır mı? Kapıdayım.' },
    { t: 'Kanka param tam 11 lira 35 kuruş. Kalanı için çok güzel bir şarkı söyleyebilirim. Bodrum falan.' },
    { t: 'Kanka bir şey daha ekleyelim mi? Yok, bu sefer son. Bir de tatlı. Bu gerçekten son.' }
  ],
  ugur: [
    { t: 'Toplantıdayım. Kurye “önemli evrak” desin, ciddi dursun.', q: ['Ciddi bir yüzle “Önemli evrak” de', '“Uğur Bey, sos ister misiniz?” de', 'Toplantıya sunum yap'], ok: 'Uğur evrakı çatalla inceledi.', no: 'Bütün toplantı durdu. Herkes sipariş verdi.' },
    { t: 'Sayın yetkili, işbu yazıyla karnımın aç olduğunu bilgilerinize arz ederim.' },
    { t: 'Diyetisyenim görmesin. Kendisi karşı masada oturuyor, menüyle yüzümü kapattım.' }
  ],
  derya: [
    { t: 'Misafire “ben yaptım” diyeceğim. Kurye ağzını sıkı tutsun!', q: ['Paketi arka kapıdan gizlice ver', '“Lokantadan geldi!” diye bağır', 'Misafire fatura kes'], ok: 'Misafirler tarifi istedi. Derya “büyük sır” dedi.', no: 'Misafirler artık doğrudan bizi arıyor. Derya biraz küstü.' },
    { t: 'Tenceremin dibi tuttu, duman alarmı şarkı söylüyor. Bir porsiyon umut lütfen.' },
    { t: 'Adım Derya ama yüzme bilmem. Çorba söylersem can simidiyle yollayın.' },
    { t: 'Falımda bugün “kapına kısmet gelecek” çıktı. Kısmet bu yemekse biraz büyük olsun.' }
  ],
  halil: [
    { t: 'Hello Gamze, how are you? Yani nasılsın? Bana bir takeaway, yani gel al, yani siz getir!' },
    { t: 'Amerika’da buna “small” derler, tekerlekle taşırlar. Bana “extra large” olsun, please.' },
    { t: 'Kuryeye bahşişi dolarla mı vereyim, sarılarak mı?', q: ['Teşekkür et, sarıl', 'Dolar kurunu tartış', '“No English” deyip kaç'], ok: 'Halil kuryeye sarıldı, ikisi de duygulandı. Bayrak bile dalgalandı.', no: 'Kur tartışması uzadı, yemek soğudu. Halil “it’s okay bro” dedi.' },
    { t: 'New York’ta bir şef buna “amazing” dedi. O şef bendim. Bir tane gönder, dear.' }
  ],
  mucahit: [
    { t: 'Apartmana yemek kokusu yayılmasın. Geçen sefer 6 kat kapıma dizildi.', q: ['Paketi sıkıca kapat, hızlı götür', 'Kapağını açıp her katta dolaş', 'Asansöre bırak'], ok: 'Kimse duymadı. Yalnız kedi şüphelendi.', no: 'Altıncı kata kadar herkes tabağıyla kuyrukta.' },
    { t: 'Kapıda “aidat” diye bağırın, kimse kapısını açmaz. Rahat rahat yerim.', q: ['“Aidat!” diye bağır', '“Bedava yemek!” diye bağır', 'Hiç bağırma, herkese sor'], ok: 'Apartman bir anda sessizliğe gömüldü. Afiyet olsun!', no: 'Bütün bina kapıya indi. Mücahit’e bir lokma kaldı.' },
    { t: 'Asansör bozuk, ben sekizinci kattayım. Kuryeye şimdiden kolay gelsin.' }
  ],
  cigdem: [
    { t: 'Ben sepet sarkıtacağım. Kurye içine koysun, sonra ipi çeksin.', q: ['Sepete koy, ipi iki kere çek', 'Sepete kendin bin', 'Sepeti alıp götür'], ok: 'Sepet yukarı çıktı, aşağıya bir avuç şeker indi.', no: 'Çiğdem ipi çekti, “Bu yemek niye bağırıyor?” dedi.' },
    { t: 'Az tuzlu, az yağlı, az pişmiş, az çiğ olsun. Ama çok olsun.' },
    { t: 'Kurye zayıf mı? Zayıfsa bir tabak dolma hazırladım, yemeden göndermem.', q: ['Dolmayı ye, teşekkür et', '“Tokum” de', 'Dolmayı paketle, sat'], ok: 'Kurye üç tabak yedi, dönüşte motora sığmadı.', no: '“Benim evimde tok olunur mu!” Kurye hâlâ sofrada.' }
  ],
  savas: [
    { t: 'Adım Savaş ama niyetim barış. Tek savaşım buzdolabının ışığıyla.' },
    { t: 'Parktaki üçüncü banktayım, resmî olarak yürüyüşteyim. Çaktırmayın.', q: ['Üçüncü bankta sessizce ver', 'Parkta anons yap', 'Yanına oturup yarısını ye'], ok: 'Savaş gazetenin arkasında bir güzel yedi. Adımsayar: 12.', no: 'Bütün park “Afiyet olsun Savaş!” diye bağırdı.' },
    { t: 'Mangalı ben yakacaktım ama mangal beni yaktı. Yemek sizden olsun.' },
    { t: 'Kırk yılda bir yemek söylüyorum. Bu hafta altıncı kırk yılım.' }
  ],
  banu: [{ t: 'Gamzeciğim, ojem kurumadı. Kurye kapıyı da çatalı da açsa olur mu?' }, { t: 'Yemek fotoğrafta güzel çıksın, tadına sonra bakarız!' }, { t: 'Bu yemek hangi çantama gider? Pembe pakete koyarsan hepsine gider.' }],
  miray: [{ t: 'Yemeğin yanında güzel bir haber de gönderir misin?' }, { t: 'Kedim “iki porsiyon” dedi, ben sadece aracıyım.' }, { t: 'Kapıyı dans ederek açacağım. Kurye de iki figür bilsin, ayıp olmasın.' }],
  lutfiye: [{ t: 'Çorba sıcaksa üfleyin, soğuksa ısıtın, ılıksa hiç getirmeyin!' }, { t: 'Geçen seferki peçete çok peçeteydi. Bu sefer dikkat edin!' }, { t: 'Saat tuttum. Kaç dakika bilmiyorum ama geç kaldınız!' }, { t: 'Yemeği beğenirsem de söylemem, bilin istedim.' }, { t: 'Kurye gülümsemesin. Ben sinirliyken kimse gülümseyemez!' }],
  mervek: [{ t: 'Saat 3’te söyledim, saat 2’de gelmeliydi! Neredesiniz?' }, { t: 'Acıktığımı söylediğimde zaten çok geçti. KOŞ GAMZE!' }, { t: 'Bu mesajı büyük harfle yazdım sayın. Çünkü öyle yazdım!' }, { t: 'Patatesleri boy sırasına dizin. Yoksa ben dizerim, o da kötü olur!' }, { t: 'Sinirli değilim! SİNİRLİ DEĞİLİM DEDİM! Yemek nerede?' }]
};
/* Asılsız şikâyetler. t: iddia, ev: kuryenin notu */
const YALAN_YEMEK = {
  corba: ['Çorba ıslak geldi! Kuru istiyordum. Paramı iade edin.', 'Kâse geri geldi, dibi sıyrılmış.'],
  pizza: ['Pizza yuvarlak, kutusu kare. Bu ne çelişki? İade istiyorum!', 'Kutudan sadece kenarlar çıktı.'],
  limonata: ['Limonata ekşiydi. İçine limon koymuşsunuz, kandırıldım!', 'Bardağın dibini pipetle çekiyordu, sesi sokağa geldi.'],
  menemen: ['Soğanlı mı soğansız mı derken evde kavga çıktı. Paramı geri verin!', 'Tava ekmekle parlatılmış.'],
  makarna: ['Makarnalar birbirine dolanmış, çözmem iki saat sürdü. İade!', 'Yanağında domates sosu vardı.'],
  burger: ['Hamburgerin içinden köfte çıktı! Şok oldum, paramı isterim.', 'Konuşurken ağzı doluydu.'],
  kofte: ['Patatesleri saydım, 41 tane. Ben çift sayı severim. İade edin!', 'Tabakta patates kalmamış, sayacak bir şey yok.'],
  pasta: ['Pastanın yarısı yok! Evet, yarısını ben yedim ama konumuz bu değil.', 'Burnunda krema vardı.'],
  sufle: ['Suflenin içi akıyor, bozuk bu! Tamirci mi çağırayım? Paramı verin.', 'Kaşığı hâlâ yalıyordu.'],
  salata: ['Salatanın içinden ot çıktı! Resmen yeşillik! İade istiyorum.', 'Dişinin arasında maydanoz vardı.']
};
const YALAN_KISI = {
  hasan: ['Üç porsiyon yedim, kilo aldım. Suç sizde, iade edin!', 'Dördüncü porsiyonu sordu.'],
  huseyin: ['Abla yemek hatalı geldi… Param da bitti… Yani hatalı geldi. İade etsen de bir tane daha söylesem?', '“Çok güzeldi” diye arkadaşına mesaj attı, gördüm.'],
  dogan: ['Kanka paket hiç gelmedi yaa. (Arkadan: “Doğan, ketçabı uzat!”)', 'Teslim ettim, kapıda parmağını yaladı.'],
  ugur: ['Yemek fazla güzeldi, artık evdekini beğenmiyorum. Hukuki süreç başlatıp iade istiyorum!', 'Tabağı imzalayıp çerçeveletmiş.'],
  derya: ['Misafir “tarifini ver” dedi, veremedim, rezil oldum. Manevi iade istiyorum!', 'Misafir de o da ikinci tabaktaydı.'],
  halil: ['Oh my God, bu yemek bitti! Amerika’da böyle bir şey yok. Refund please!', '“Delicious” diye bağırıyordu, sokaktan duydum.'],
  mucahit: ['Yemeği kedi yedi. Kedi de beğenmedi. İkimize ayrı ayrı iade lütfen.', 'Kedi masumdu. Bıyığında sos olan Mücahit’ti.'],
  cigdem: ['Yemek çok doyurdu, akşam yemeğimi yiyemedim. Zararımı karşılayın!', 'Tencereyi de istedi.'],
  savas: ['Yemek bitti, tabak bomboş. Bu nasıl hizmet? Paramı isterim!', 'Tabağı doluyken teslim ettim.'],
  lutfiye: ['Yemekte hata bulamadım! Bütün akşam aradım, yoruldum. İade istiyorum!', 'Kapıda “kusursuz” dedi, sonra ağzını kapattı.'],
  mervek: ['Yemek güzeldi, sinirim geçti! Bütün günlük sinirimi bozdunuz. PARAMI VERİN!', 'Gülüyordu, beni görünce kaşlarını çattı.']
};
const YAKALANDI = ['“Yakalandım mı? Şey… 5 yıldız verdim, konu kapansın.”', '“Alo? Alo? Tünele girdim, ses gelmiyor!” Evinden arıyordu.', '“Şaka yaptım canım, kamera nerede?”', '“Ben aslında yan komşuyum.” Sesi aynıydı.', '“Tamam ya, bari tarifini verin.”'];
const KANDIRDI = ['“Hihi… yani, ehem, çok teşekkürler.” O paketi son lokmasına kadar yemişti.', 'Parayı alır almaz aynı yemekten bir tane daha söyledi.', 'Telefonu kapatmayı unuttu: “İnandılar, yaşasın!”'];
