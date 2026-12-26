/* Yeni malzemeler, pastalar, cağ kebabı, ısırgan çorbası ve saygısız müşteriler */
Object.assign(ING, {
  et: ['Kuzu eti', P('M8 36C6 20 22 10 36 14C52 16 60 28 56 40C52 54 36 54 26 52C14 52 9 46 8 36Z', '#c9484a') + P('M16 34C18 24 28 20 36 22C46 24 50 32 46 38C40 46 20 46 16 34Z', '#e07a72') + S('M22 30Q30 26 38 31M24 38Q32 36 42 36', '#ffe1d6', 3) + C(48, 28, 5, '#fff3e4') + C(48, 28, 2, '#d9c0ae')],
  yogurt: ['Yoğurt', P('M12 22H52L48 54Q32 60 16 54Z', '#fff') + P('M44 22H52L48 54Q42 57 36 57Z', '#dfe6ef') + P('M14 32H50L48 46H16Z', '#2f6fbf') + E(32, 22, 21, 7, '#eef3f8') + E(32, 21, 17, 5, '#fff') + S('M22 21q5 -5 10 0t10 0', '#cfd9ea', 2)],
  lavas: ['Lavaş', E(32, 36, 28, 18, '#d9a866') + E(32, 33, 28, 18, '#f3d9a4') + [[20, 28, 5], [36, 24, 4], [44, 36, 6], [26, 40, 5], [34, 34, 3]].map(a => E(a[0], a[1], a[2], a[2] * .6, '#c98f4e', 'opacity=".7"')).join('')],
  isirgan: ['Isırgan otu', S('M32 60Q30 36 32 10', '#2f7431', 3.500) + [[32, 14, 0], [20, 26, -35], [44, 26, 35], [17, 42, -30], [47, 42, 30]].map(a => `<g transform="translate(${a[0]} ${a[1]}) rotate(${a[2]})">` + P('M0 -12L4 -8L3 -6L8 -3L6 0L10 4L5 5L6 9L0 12L-6 9L-5 5L-10 4L-6 0L-8 -3L-3 -6L-4 -8Z', '#4ea043') + S('M0 -9V10M0 -2L6 -1M0 -2L-6 -1M0 4L5 5M0 4L-5 5', '#bfe8a8', 1) + '</g>').join('')],
  sarimsak: ['Sarımsak', P('M32 8C31 20 50 26 52 42C52 54 42 57 32 57C22 57 12 54 12 42C14 26 33 20 32 8Z', '#fbf3ea') + S('M32 22C24 30 22 44 27 56M32 22C40 30 42 44 37 56M20 34Q15 44 20 54M44 34Q49 44 44 54', '#cbb4c0', 1.800) + S('M32 20V7', '#a8c07a', 4)],
  muz: ['Muz', P('M10 14C10 44 30 58 56 50C58 48 58 44 55 43C36 46 22 34 18 12Z', '#f8d038') + P('M10 14C10 44 30 58 56 50C40 52 20 42 14 13Z', '#dba51d') + P('M9 14L18 12L17 6H11Z', '#7a5a2a') + C(56, 46.500, 3.500, '#7a5a2a')],
  fistik: ['Antep fıstığı', [[20, 40, -20], [42, 42, 25], [32, 22, 5]].map(a => `<g transform="translate(${a[0]} ${a[1]}) rotate(${a[2]})">` + E(0, 0, 14, 10, '#d9b98a') + P('M-13 -2Q0 -12 13 -2Q0 2 -13 -2Z', '#7dbb4c') + S('M-13 -1Q0 4 13 -1', '#a8844e', 2) + '</g>').join('')],
  krema: ['Krema', P('M16 26H48L44 56H20Z', '#8ec7ea') + P('M40 26H48L44 56H36Z', '#5fa3cf') + P('M12 28C10 16 22 18 24 12C28 2 38 6 36 12C46 10 54 18 52 28Q32 36 12 28Z', '#fff') + S('M20 24Q30 26 34 16', '#dfe6ef', 2.500)]
});
/* pasta: kat rengi, dolgu, krema, süs */
const CAKES = {
  pasta: { kat: '#fbe3ea', dolgu: '#e0608a', krema: '#fff', sus: (x, y) => P(`M${x} ${y + 6}C${x - 8} ${y} ${x - 5} ${y - 7} ${x} ${y - 5}C${x + 5} ${y - 7} ${x + 8} ${y} ${x} ${y + 6}Z`, '#e02f4b') + P(`M${x - 4} ${y - 5}L${x} ${y - 8}L${x + 4} ${y - 5}L${x} ${y - 3}Z`, '#4f9d4a') },
  cikopasta: { kat: '#7d4329', dolgu: '#f4e0c8', krema: '#4b2417', sus: (x, y) => `<rect x="${x - 4.500}" y="${y - 6}" width="9" height="10" rx="1.500" fill="#a86a48" transform="rotate(-14 ${x} ${y})"/>` + S(`M${x - 3} ${y - 4}l6 -1.500`, '#d9a07a', 1.300) },
  muzlu: { kat: '#ffe9a8', dolgu: '#c98a3a', krema: '#fff6d8', sus: (x, y) => E(x, y, 6, 5, '#e8bb30') + E(x, y - 1, 6, 4.600, '#fff0b8') + [[-2, -1.500], [2, -1.500], [0, 1]].map(a => C(x + a[0], y - 1 + a[1], .7, '#a8783a')).join('') },
  fistikli: { kat: '#c9dd9a', dolgu: '#fff', krema: '#7dbb4c', sus: (x, y) => E(x - 2, y, 4.600, 3, '#4f8a2e', `transform="rotate(-25 ${x} ${y})"`) + E(x + 3, y - 2, 4, 2.600, '#a5d86f', `transform="rotate(20 ${x} ${y})"`) }
};
const SUS_YER = [[17, 27], [47, 27], [27, 23], [38, 23.500], [25, 31], [39, 31]];
function cakeArt(t, n = 6) {
  const c = CAKES[t];
  return E(32, 55, 29, 7, '#fff', 'stroke="#dfd2d8" stroke-width="1"') + P('M9 30V50Q32 62 55 50V30Z', c.kat) + P('M42 34V55.500Q50 53.500 55 50V30Z', dark(c.kat, .14)) + P('M9 39V44Q32 55 55 44V39Q32 50 9 39Z', c.dolgu) + E(32, 29, 23, 9, c.krema) + P('M9 29q3 12 7 4q4 11 8 3q4 10 9 1q4 10 8 0q4 8 7 -2q4 5 7 -6Q32 44 9 29Z', c.krema) + E(30, 27, 15, 4.500, '#fff', 'opacity=".22"') + SUS_YER.slice(0, n).map(a => c.sus(...a)).join('');
}
for (const t in CAKES) DISH_ART[t] = cakeArt(t);
/* cağ: yatay şiş; k = kesilen dilim (0-6) */
function cagSis(k = 0) {
  const r = 24 - k * 1.8;
  return S('M6 40H194', '#8c94a8', 5) + C(190, 40, 7, '#6b3f28') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const h = r - Math.abs(i - 4) * 1.4; return `<rect x="${34 + i * 14}" y="${40 - h}" width="15" height="${h * 2}" rx="6" fill="${i % 2 ? '#a8553a' : '#8a3f2a'}"/>` + S(`M${37 + i * 14} ${40 - h * .5}q5 -4 9 1M${37 + i * 14} ${40 + h * .4}q5 4 9 -1`, i % 2 ? '#d98a5e' : '#5a2418', 2); }).join('') + S(`M40 ${42 - r}Q100 ${34 - r} 160 ${42 - r}`, '#ffd0a0', 2.500, 'opacity=".6"');
}
DISH_ART.cag = plate + E(30, 43, 23, 8, '#f3d9a4') + [[18, 41, -12], [27, 38, 8], [36, 42, -6], [25, 45, 14], [40, 38, 18]].map(a => `<rect x="${a[0] - 7}" y="${a[1] - 3}" width="15" height="6.500" rx="3" fill="#8a3f2a" transform="rotate(${a[2]} ${a[0]} ${a[1]})"/>` + S(`M${a[0] - 4} ${a[1]}h8`, '#d98a5e', 1.400)).join('') + S('M8 30L58 22', '#8c94a8', 2.500) + P('M46 44Q58 40 57 48Q50 52 46 44Z', '#4ea043') + S('M43 49q5 -4 9 1', '#c98ab0', 2.200);
DISH_ART.isirgancorba = bowl('#5b9a45', S('M18 32Q26 27 33 32T48 31', '#a5d86f', 2.600) + leaf(40, 29, -20, '#2f7431') + E(26, 34, 5, 2, '#fff', 'opacity=".85"')) + S('M24 18q-4 -5 0 -9M34 18q-4 -5 0 -9', '#cdb9c2', 2.400);

const DISHES_EK = {
  cag: { n: 'Cağ kebabı', ing: ['et', 'sogan', 'yogurt', 'lavas'], chop: ['sogan'], cook: ['ocak', 14], slice: 1, price: 420, day: 1 },
  muzlu: { n: 'Muzlu pasta', ing: ['un', 'yumurta', 'muz', 'krema'], chop: ['muz'], stir: 1, cook: ['firin', 12], deco: 1, price: 380, day: 1 },
  isirgancorba: { n: 'Isırgan otu çorbası', ing: ['isirgan', 'sogan', 'un', 'sarimsak'], chop: ['isirgan', 'sogan'], cook: ['ocak', 12], price: 240, day: 2 },
  cikopasta: { n: 'Çikolatalı pasta', ing: ['un', 'yumurta', 'cikolata', 'krema'], chop: ['cikolata'], stir: 1, cook: ['firin', 13], deco: 1, price: 420, day: 2 },
  fistikli: { n: 'Fıstıklı pasta', ing: ['un', 'yumurta', 'fistik', 'krema'], chop: ['fistik'], stir: 1, cook: ['firin', 14], deco: 1, price: 460, day: 3 }
};
Object.assign(YALAN_YEMEK, {
  cag: ['Kebap o kadar güzeldi ki şişi de yedim. Dişim ağrıyor, iade istiyorum!', 'Şiş masada duruyordu, sapasağlam.'],
  isirgancorba: ['Isırgan çorbası beni ısırmadı! Adı yalan, paramı verin.', 'Üç kâse içmiş, dördüncüyü sordu.'],
  muzlu: ['Muzlu pastanın muzu maymun gibi hissettirdi. İade!', 'Beni görünce ağaca çıktı, elinde pasta vardı.'],
  cikopasta: ['Pasta çok kahverengi geldi. Ben mavi çikolata severim. İade!', 'Bıyığı yoktu, çikolatadan bıyığı olmuş.'],
  fistikli: ['Fıstıkları saydım, bir tanesi bana ters baktı. Paramı isterim!', 'Tabağı parmağıyla sıyırıyordu.']
});
/* Hep sinirli müşteriler: hem telefonda söylenir hem sipariş verirler */
const KABA = {
  lutfiye: ['Alo! Ben bekleyecek insan mıyım? Yemek beş dakikada gelmezse fena bağırırım!', 'Iyy, ev mutfağı mı orası? Neyse, lütfedip yiyeceğim. Ama aşçı bana bakmasın.', 'Ben normalde böyle yerlerden yemem. Bana özel yapın, diğer siparişleri de çöpe atın.', 'Lütfen mi? O kelimeyi en son bayramda kullandım. Yemek nerede?', 'Geçen seferki yemek çok güzeldi, sinir oldum! Bu sefer kusur bulacağım.', 'Menünüzü okudum, noktalama hatası var. O yüzden bedava yollayacaksınız!'],
  mervek: ['ALO! Yemeğim nerede? Ne demek daha sipariş vermedim? Tahmin edecektiniz!', 'Kapıyı kurye çalmasın, zil sesine sinir oluyorum. Çalmazsa da sinir olurum!', 'Bütün mutfağı satın alırım, tencerelere kadar kovarım! Şimdi yemeğimi getirin.', 'Bu telefon niye iki kere çaldı? Bir kere çalacaktı! Bedava yemek isterim.', 'Sen benim karnımın ne kadar aç olduğunu biliyor musun? O zaman bağırma! Ben bağırıyorum!', 'Teşekkür falan beklemeyin! Bir de çabuk olun, dizim başlıyor.']
};
/* Bedava isteyenler: ver, kapat ya da blöfünü gör */
const BEDAVA = {
  hasan: ['Gamze, bana oradan bir tabak yolla. Para mı? Eniştemin haberi var, o halledecek!', 'Bugün ödeme yok, eniştemle konuştum. Yani konuşacağım. Yani haberi var, sayılır.', 'Sporcu indirimi yüzde yüzmüş. Eniştem öyle dedi, haberi var!'],
  huseyin: ['Abla bir şey isteyeceğim ama cüzdanım evde kalmış. Ev de cüzdanda kalmış. Eniştemin haberi var!', 'Abla bugün benden para almıyormuşsun, eniştem söyledi. Haberi var, sorma istersen. Sorma ama!', 'Abla bu seferlik deftere yaz. Defteri eniştem tutuyor, haberi var.']
};
const BEDAVA_VER = ['“Dünyanın en iyi aşçısısın!” Telefonun ucunda zafer dansı yaptı.', '“Yaşasın! Yanına bir de tatlı… Tamam tamam, sustum.”'];
const BEDAVA_KAPAT = ['Çat! Gamze telefonu kapattı. Tencereler bile “oooo” dedi.', 'Çat! Beş saniye sonra mesaj geldi: “Hat mı kesildi? Eniştemin haberi var ama…”', 'Çat! Telefon kapandı, o hâlâ anlatıyormuş.'];
const BEDAVA_BLOF = ['“Dur dur dur, arama! Şey… cüzdanımı buldum! Cebimdeymiş, tesadüfe bak.” Tam ücret ödüyor.', '“Eniştemi mi arıyorsun? Yok, onun haberi yok! Yani var ama… Tamam, ödüyorum.”'];
const BEDAVA_SON = ['Enişte haberi duydu, parasını bahşişiyle yolladı!', 'Eniştenin gerçekten haberi varmış! Hesap bahşişiyle geldi.'];
const KABA_RED = ['“Beni mi reddettin? Beni?!” Telefonu kapatamadı, kumandayla konuşuyormuş.', 'Mutfaktaki tencereler bile alkışladı. Gamze önlüğünü düzeltti.', '“Alo? Alo?!” Gamze telefonu nazikçe yerine koydu.'];
const KABA_OZUR = ['“Şey… Haklısınız. Karnım aç olunca böyle oluyorum. Lütfen bir porsiyon alabilir miyim?”', '“Annem de aynısını söylerdi. Özür dilerim, elinize sağlık şimdiden.”'];
const KABA_KAPAT = ['“Hıh!” dedi ve kapattı. Bir saniye sonra yanlışlıkla geri aradı, yine kapattı.', 'Kapattı. Karnının gurultusu buradan duyuldu.'];
