export const GROUP_EVENT_PRICE_KURUS = 60_000;
export const GROUP_EVENT_DURATION_MINUTES = 60;
export const GROUP_EVENT_CONSENT_VERSION = "2026-11-10-v3-bank-whatsapp";

export type GroupEvent = {
  id: string;
  title: string;
  startsAt: string;
  purpose: string;
  spiritualPurpose: string;
  scope: string[];
  suitableFor: string;
  productEnv: string;
  shopierProductId?: string;
  shopierUrl?: string;
  priceKurus?: number;
  durationRangeMinutes?: { min: number; max: number };
  cover?: { src: string; alt: string };
};

export const groupEvents: readonly GroupEvent[] = [
  {
    id: "karmalarindan-arin-20261114", title: "Karmalarından Arın",
    cover: { src: "/energy/karma-temizligi.webp.jpeg", alt: "GoldKozmos Karmalarından Arın grup çalışması görseli" },
    startsAt: "2026-11-14T20:30:00+03:00", productEnv: "SHOPIER_EVENT_KARMA_PRODUCT_ID",
    purpose: "Tekrar eden yaşam örüntülerini fark etmek ve kendine yeni bir başlangıç için alan açmak.",
    spiritualPurpose: "Geçmişten bugüne taşıdığın, hayatında farklı kişiler ve olaylarla tekrar tekrar karşına çıkan döngülere odaklanan bir grup enerji çalışmasıdır.\n\nİlişkilerinde benzer deneyimleri yaşamak, para ve bolluk alanında aynı tıkanıklıkları hissetmek ya da kendinle kurduğun ilişkide değersizlik, suçluluk ve yetersizlik gibi temalara dönmek… Bu buluşmada, tekrar eden döngüleri spiritüel açıdan ele alıyor; artık taşımak istemediğin bağları ve yükleri bırakmaya niyet ediyoruz.\n\nEvrensel yaşam enerjisiyle ortak niyetlerde buluşarak bu döngüleri enerji alanımızdan arındırmaya, atasal bağları şifalandırmaya ve yeni seçimlere alan açmaya odaklanıyoruz.",
    scope: ["Yedi çakranın dengelenmesi", "Aura arınması", "Tekrar eden yaşam döngülerinin arındırılması", "Atasal bağları şifalandırmaya yönelik enerji çalışması", "Kapanış ve çalışmanın bütünlenmesi"],
    suitableFor: "Hayatında tekrar ettiğini düşündüğün konulara spiritüel farkındalık açısından bakmak istiyorsan bu çalışmayı inceleyebilirsin.",
  },
  {
    id: "mekan-enerjisi-arinmasi-20261117", title: "Mekân Enerjisi Arınması",
    cover: { src: "/energy/mekan-enerjisi-temizligi.webp.jpeg", alt: "GoldKozmos Mekân Enerjisi Temizliği grup çalışması görseli" },
    startsAt: "2026-11-17T20:30:00+03:00", productEnv: "SHOPIER_EVENT_MEKAN_PRODUCT_ID",
    purpose: "Yaşadığın alanla kurduğun ilişkiyi gözlemlemek ve mekânında daha sakin bir alan oluşturma niyetine odaklanmak.",
    spiritualPurpose: "Evinle kurduğun bağı yenilemeye, yaşam alanında huzur ve ferahlığa yer açmaya odaklanan bir grup enerji çalışmasıdır.\n\nEvde bitmek bilmeyen huzursuzluk ve tartışmalar, sık sık kırılan, bozulan veya kaybolan eşyalar, yoğun yorgunluk hissi… Bunlar farklı nedenlerle yaşanabilir. Bu buluşmada ise yaşam alanını spiritüel açıdan ele alıyor; mekânında biriktiğini hissettiğin ağırlığı bırakmaya ve evinle daha uyumlu bir bağ kurmaya niyet ediyoruz.\n\nEvrensel yaşam enerjisiyle ortak niyetlerde buluşarak, evinde birikmiş yoğun ve negatif enerjinin arındırılmasını desteklemeye; yaşam alanında huzur, denge ve yenilenmeye alan açmaya odaklanıyoruz.",
    scope: ["Yedi çakranın dengelenmesi", "Aura arınması", "Mekân enerji temizliği", "Mekânla uyumlanma"],
    suitableFor: "Evinde veya çalışma alanında yeni bir başlangıç yapmak, mekânına daha bilinçli yaklaşmak istiyorsan katılabilirsin.",
  },
  {
    id: "disil-eril-enerji-dengeleme-20261120", title: "Dişil–Eril Enerji Dengeleme",
    cover: { src: "/energy/disil-eril-altin.webp", alt: "Dişil ve eril enerjinin altın güneş ve ay formlarıyla dengelenmesini simgeleyen görsel" },
    startsAt: "2026-11-20T20:30:00+03:00", productEnv: "SHOPIER_EVENT_DENGE_PRODUCT_ID",
    purpose: "Almak ve vermek, dinlenmek ve harekete geçmek arasındaki kişisel dengeyi spiritüel bir çerçevede keşfetmek.",
    spiritualPurpose: "Dişil ve eril enerji, cinsiyetten bağımsız olarak hepimizde bulunan, birbirini tamamlayan iki yönü temsil eder. Dişil yön; almak, sezmek, dinlenmek ve akışa izin vermekle; eril yön ise harekete geçmek, sınır koymak, karar vermek ve yön belirlemekle ilişkilendirilir.\n\nSpiritüel yaklaşımda bu yönler arasındaki dengesizlik, yaşamın farklı alanlarında şu örüntüler üzerinden ele alınabilir:\n\nİlişkilerde: Sürekli veren ve ilişkiyi taşıyan taraf olmak, destek almakta zorlanmak, kontrolü bırakamamak ya da kendi ihtiyaçlarını ifade etmek yerine karşı tarafın adım atmasını beklemek.\n\nİş yaşamında: Durmadan çalışıp dinlenmeye izin verememek, her sorumluluğu tek başına üstlenmek veya fikirlerin ve isteklerin olmasına rağmen karar vermekte, harekete geçmekte ve başladığını sürdürmekte zorlanmak.\n\nKendi özel alanında: İhtiyaçlarını ertelemek, dinlenirken suçluluk hissetmek, sınırlarını koruyamamak ya da ne istediğini hissetsen bile bunu yaşamına yansıtamamak.\n\nBu çalışmada amaç, bir yönü bastırıp diğerini güçlendirmek yerine her ikisine de alan açmaktır. Evrensel yaşam enerjisiyle ortak niyetlerde buluşarak almak ve vermek, dinlenmek ve üretmek, sezmek ve harekete geçmek arasında sana uygun bir dengeye odaklanıyoruz.",
    scope: ["Yedi çakranın dengelenmesi", "Aura arınması", "Dişil–eril enerjinin dengelenmesi", "Uyumlanma ve kapanış"],
    suitableFor: "Kendi ritmini, ihtiyaçlarını ve yaşamındaki dengeyi keşfetmek isteyen herkes için hazırlanmıştır; herhangi bir cinsiyetle sınırlı değildir.",
  },
  {
    id: "iliskisel-blokajlardan-arinma-20261122", title: "İlişkisel Blokajlardan Arınma",
    cover: { src: "/energy/ask-alanini-sifalandir-premium.png", alt: "Altın kalp madalyonu, çözülen zincir, bordo güller ve mum ışığıyla ilişkisel arınma görseli" },
    startsAt: "2026-11-22T20:30:00+03:00", productEnv: "SHOPIER_EVENT_ILISKI_PRODUCT_ID",
    purpose: "İlişkilerde tekrar eden örüntüleri, kişisel sınırları ve ihtiyaçlarını daha açık görebilmek için alan oluşturmak.",
    spiritualPurpose: "Geçmiş ilişkilerden taşınan kırgınlıklara, güven sorunlarına ve sevgiyi alıp verme konusunda zorlandığın alanlara odaklanan bir grup enerji çalışmasıdır. Yalnızca romantik ilişkileri değil, arkadaşlıklarını ve diğer yakın bağlarını da kapsar.\n\nSpiritüel yaklaşımda kalp çakrası, sevgiyle bağ kurma ve sevgiyi kabul etme alanıyla ilişkilendirilir. Bu alanda hissedilen blokajlar; yakınlaşmak isterken geri çekilmek, yeni tanıştığın birine güvenmekte zorlanmak, duygularını paylaşamamak veya sana gösterilen sevgiyi kabul edememek üzerinden ele alınabilir.\n\nBirini hayatına almak istesen bile geçmiş deneyimlerin etkisiyle kendini korumaya alıyor, yakınlık isteğinle incinme korkun arasında kalıyor olabilirsin.\n\nBu çalışmada evrensel yaşam enerjisiyle ortak niyetlerde buluşarak güven alanını şifalandırmaya, geçmişten taşıdığın duygusal yükleri bırakmaya ve sevginin akışına alan açmaya odaklanıyoruz. Enerjisel alanınla uyumlu bir partnerle veya karşılıklı besleyen arkadaşlıklarla buluşma niyetini destekliyoruz. Bu niyet, belirli bir kişinin hayatına geleceği garantisi anlamına gelmez.\n\nAmaç, yeni bağlara daha açık ve kendi sınırlarının farkında olarak yaklaşabilmendir. Hayatına giren birine şans vermek, ilişkiyi sürdürmek ya da mesafeni korumak her zaman senin özgür iradene bağlıdır.",
    scope: [],
    suitableFor: "Bir ilişkide olsan da olmasan da, ilişkilerle kurduğun bağı ve kişisel örüntülerini fark etmek istiyorsan katılabilirsin.",
  },
  {
    id: "ayrilik-sifasi-20261128", title: "Ayrılık Şifası",
    cover: { src: "/images/group-events/ayrilik-sifasi-gold-v2.png", alt: "Altın damarlarla yeniden birleşen kristal kalp, açılmış zincir ve açan şampanya rengi güller; ayrılık sonrası iyileşmeyi simgeliyor" },
    startsAt: "2026-11-28T21:00:00+03:00", productEnv: "SHOPIER_EVENT_AYRILIK_PRODUCT_ID",
    shopierProductId: "53443323", shopierUrl: "https://www.shopier.com/goldkozmos/53443323",
    priceKurus: 30_000, durationRangeMinutes: { min: 60, max: 80 },
    purpose: "Ayrılık sonrasında yaşadığın duygulara alan açmak ve kendine dönme sürecini desteklemek.",
    spiritualPurpose: "Bir ilişkinin bitişinden sonra yaşanan özlem, kırgınlık ve belirsizlikle baş etmekte zorlanıyorsan, bu grup çalışması duygularına yargısızca alan açman için tasarlanmıştır. Amaç yaşadıklarını yok saymak değil; onları fark ederken kendi ihtiyaçlarını da duyabilmektir.\n\nBuluşmada kalp çakrası odağında ortak bir niyet belirliyor; geçmiş bağların sende bıraktığı duyguları, kendini koruma biçimlerini ve yeniden güvenli bir alan kurma ihtiyacını spiritüel farkındalık çerçevesinde ele alıyoruz. Duygularını paylaşmak zorunda değilsin; çalışma boyunca kendi sınırlarını gözetebilirsin.\n\nBu çalışma ayrılık acısının hemen geçeceğini veya belirli bir sonucu garanti etmez. Kendine zaman tanırken, sana iyi gelen destek ve seçimleri fark etmene eşlik eder.",
    scope: ["Kalp çakrası odağında niyet ve uyumlama", "Ayrılık sonrası duygulara alan açma", "Kendine ve kişisel sınırlarına yeniden yaklaşma", "Kapanış ve bütünlenme"],
    suitableFor: "Ayrılık sürecindeysen veya geçmiş ilişkinden kalan duygularla baş etmekte zorlanıyorsan, bu buluşmada kendine zaman ayırabilirsin.",
  },,
  {
    id: "ayrilik-sifasi-20261227", title: "Ayrılık Şifası",
    cover: { src: "/images/group-events/ayrilik-sifasi-gold-v2.png", alt: "Ayrılık sonrası iyileşmeyi simgeleyen altın ışıklı grup çalışması görseli" },
    startsAt: "2026-12-27T20:30:00+03:00", productEnv: "SHOPIER_EVENT_AYRILIK_20261227_PRODUCT_ID",
    priceKurus: 45_000, durationRangeMinutes: { min: 60, max: 80 },
    purpose: "Ayrılık sonrasında yaşadığın duygulara alan açmak ve kendine dönme sürecini desteklemek.",
    spiritualPurpose: "Bitmiş bir ilişkinin ardından özlem, kırgınlık ve yarım kalmışlık hissi devam edebilir. Bu buluşmada geçmiş ilişkiden kalan duygulara yargısızca alan açıyor, bugününü etkileyen bağları birlikte fark ediyoruz.\n\nAnlatımı dinlerken kendi hikâyenden parçalar bulabilir, benzer duyguları taşıyan kişilerle aynı alanda olmanın desteğini hissedebilirsin. Paylaşım yapmak zorunda değilsin; kendi sınırlarını gözeterek çalışmaya katılabilirsin.\n\nKalpte biriken yükleri hafifletmeye, geçmişten taşıdığın enerjiyi kendine geri çağırmaya ve kapanışı kendi içinde tamamlayarak yeni bir sayfaya hazırlanmaya niyet ediyoruz.",
    scope: ["Ayrılığın enerji bedeninde bıraktığı izleri fark etme", "Geride kalan kişiyle süren enerji bağını arındırmaya niyet etme", "Kırgınlık, özlem ve yarım kalmışlık hissine alan açma", "Kendine ait enerjiyi geri çağırmaya odaklanma", "Kozmik enerjiyle grup arınması", "Kapanış ve yeni bir sayfaya hazırlanma"],
    suitableFor: "Ayrılık sürecindeysen veya geçmiş ilişkinden kalan duygular zihninde sık sık yeniden beliriyorsa, bu buluşmada kendine zaman ayırabilirsin.",
  },
  {
    id: "kalbini-aska-ac-20270103", title: "Kalbini Aşka Aç",
    cover: { src: "/images/group-events/group-kalbini-aska-ac.webp", alt: "Kalp alanında altın ışığı hisseden kadın ve ay sembolleri" },
    startsAt: "2027-01-03T20:30:00+03:00", productEnv: "SHOPIER_EVENT_KALBINI_ASKA_AC_20270103_PRODUCT_ID",
    priceKurus: 45_000, durationRangeMinutes: { min: 60, max: 80 },
    purpose: "Kalbini korumak için geliştirdiğin tepkileri fark etmek ve sevgiye daha açık yaklaşmaya niyet etmek.",
    spiritualPurpose: "Bazen kalp, bir daha incinmemek için kendini kapatır. Dışarıdan güçlü görünsen de aşkın içeri girmekte zorlandığını hissedebilirsin. Bu grup çalışmasında kalbinin etrafına ördüğün duvarları birlikte yumuşatıyor ve sevgiye yeniden alan açmaya niyet ediyoruz.\n\nAnlatımı dinlerken kendi kalbinden parçalar bulabilir, aynı niyetle bir araya gelen kişilerin ortak alanından destek alabilirsin. Paylaşım yapmak zorunda değilsin; süreçte kendi sınırların ve ihtiyaçların gözetilir.\n\nKalp alanındaki eski kırgınlıkları ve korkuları fark etmeye, kendine duyduğun sevgiyi hatırlamaya, sevmeye ve sevilmeye izin verme hâlini güçlendirmeye odaklanıyoruz.",
    scope: ["Kalp çakrasında biriken blokajları fark etme", "Kalbi kapatan kırgınlık ve korkulara alan açma", "Kendini korumak için örülen enerji duvarlarını yumuşatmaya niyet etme", "Kendine duyulan sevgiyi hatırlama", "Kozmik enerjiyle kalp alanında arınma ve açılma", "Sevmeye ve sevilmeye izin verme hâlini destekleme"],
    suitableFor: "Yeni bir ilişkiye açık olmak, mevcut ilişkisinde daha güvende hissetmek veya kalbini koruma biçimini anlamak isteyenler katılabilir.",
  },
  {
    id: "ayrilik-sifasi-20261227", title: "Ayrılık Şifası",
    cover: { src: "/images/group-events/ayrilik-sifasi-gold-v2.png", alt: "Ayrılık sonrası iyileşmeyi simgeleyen altın ışıklı grup çalışması görseli" },
    startsAt: "2026-12-27T20:30:00+03:00", productEnv: "SHOPIER_EVENT_AYRILIK_20261227_PRODUCT_ID",
    priceKurus: 45_000, durationRangeMinutes: { min: 60, max: 80 },
    purpose: "Ayrılık sonrasında yaşadığın duygulara alan açmak ve kendine dönme sürecini desteklemek.",
    spiritualPurpose: "Bitmiş bir ilişkinin ardından özlem, kırgınlık ve yarım kalmışlık hissi devam edebilir. Bu buluşmada geçmiş ilişkiden kalan duygulara yargısızca alan açıyor, bugününü etkileyen bağları birlikte fark ediyoruz.\n\nAnlatımı dinlerken kendi hikâyenden parçalar bulabilir, benzer duyguları taşıyan kişilerle aynı alanda olmanın desteğini hissedebilirsin. Paylaşım yapmak zorunda değilsin; kendi sınırlarını gözeterek çalışmaya katılabilirsin.\n\nKalpte biriken yükleri hafifletmeye, geçmişten taşıdığın enerjiyi kendine geri çağırmaya ve kapanışı kendi içinde tamamlayarak yeni bir sayfaya hazırlanmaya niyet ediyoruz.",
    scope: ["Ayrılığın enerji bedeninde bıraktığı izleri fark etme", "Geride kalan kişiyle süren enerji bağını arındırmaya niyet etme", "Kırgınlık, özlem ve yarım kalmışlık hissine alan açma", "Kendine ait enerjiyi geri çağırmaya odaklanma", "Kozmik enerjiyle grup arınması", "Kapanış ve yeni bir sayfaya hazırlanma"],
    suitableFor: "Ayrılık sürecindeysen veya geçmiş ilişkinden kalan duygular zihninde sık sık yeniden beliriyorsa, bu buluşmada kendine zaman ayırabilirsin.",
  },
  {
    id: "kalbini-aska-ac-20270103", title: "Kalbini Aşka Aç",
    cover: { src: "/images/group-events/group-kalbini-aska-ac.webp", alt: "Kalp alanında altın ışığı hisseden kadın ve ay sembolleri" },
    startsAt: "2027-01-03T20:30:00+03:00", productEnv: "SHOPIER_EVENT_KALBINI_ASKA_AC_20270103_PRODUCT_ID",
    priceKurus: 45_000, durationRangeMinutes: { min: 60, max: 80 },
    purpose: "Kalbini korumak için geliştirdiğin tepkileri fark etmek ve sevgiye daha açık yaklaşmaya niyet etmek.",
    spiritualPurpose: "Bazen kalp, bir daha incinmemek için kendini kapatır. Dışarıdan güçlü görünsen de aşkın içeri girmekte zorlandığını hissedebilirsin. Bu grup çalışmasında kalbinin etrafına ördüğün duvarları birlikte yumuşatıyor ve sevgiye yeniden alan açmaya niyet ediyoruz.\n\nAnlatımı dinlerken kendi kalbinden parçalar bulabilir, aynı niyetle bir araya gelen kişilerin ortak alanından destek alabilirsin. Paylaşım yapmak zorunda değilsin; süreçte kendi sınırların ve ihtiyaçların gözetilir.\n\nKalp alanındaki eski kırgınlıkları ve korkuları fark etmeye, kendine duyduğun sevgiyi hatırlamaya, sevmeye ve sevilmeye izin verme hâlini güçlendirmeye odaklanıyoruz.",
    scope: ["Kalp çakrasında biriken blokajları fark etme", "Kalbi kapatan kırgınlık ve korkulara alan açma", "Kendini korumak için örülen enerji duvarlarını yumuşatmaya niyet etme", "Kendine duyulan sevgiyi hatırlama", "Kozmik enerjiyle kalp alanında arınma ve açılma", "Sevmeye ve sevilmeye izin verme hâlini destekleme"],
    suitableFor: "Yeni bir ilişkiye açık olmak, mevcut ilişkisinde daha güvende hissetmek veya kalbini koruma biçimini anlamak isteyenler katılabilir.",
  },
];

export function findGroupEvent(id: unknown) {
  return typeof id === "string" ? groupEvents.find(event => event.id === id) : undefined;
}

export function formatGroupEventDate(startsAt: string) {
  return new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long", weekday: "long" }).format(new Date(startsAt));
}

const groupTimeFormatter = new Intl.DateTimeFormat("tr-TR", {
  timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export function formatGroupEventTime(startsAt: string) {
  return groupTimeFormatter.format(new Date(startsAt)).replace(":", ".");
}

// Fixed package prices supplied by the site owner; never accept a browser total.
export function groupEventPrice(count: number) {
  const totals = [0, 60_000, 85_000, 155_000, 200_000];
  if (!Number.isInteger(count) || count < 0 || count > 4) throw new Error("Geçersiz etkinlik sayısı.");
  return { subtotalKurus: count * GROUP_EVENT_PRICE_KURUS, totalKurus: totals[count], discountKurus: count * GROUP_EVENT_PRICE_KURUS - totals[count] };
}

export function groupEventSelection(raw: unknown) {
  if (!Array.isArray(raw) || raw.length < 1 || raw.length > 4 || new Set(raw).size !== raw.length || raw.some(id => !findGroupEvent(id))) throw new Error("Katılmak istediğin çalışmaları kontrol et.");
  const events = groupEvents.filter(event => raw.includes(event.id));
  const key = events.map(event => groupEvents.indexOf(event) + 1).join("");
  const subtotalKurus = events.reduce((sum, event) => sum + (event.priceKurus ?? GROUP_EVENT_PRICE_KURUS), 0);
  const totalKurus = events.length === 1 ? subtotalKurus : groupEventPrice(events.length).totalKurus;
  return { events, key, productEnv: events.length === 1 ? events[0].productEnv : `SHOPIER_EVENT_PACKAGE_${key}_PRODUCT_ID`, subtotalKurus, totalKurus, discountKurus: subtotalKurus - totalKurus };
}

export const groupEventOffers = Array.from({ length: (1 << groupEvents.length) - 1 }, (_, index) => index + 1)
  .filter(mask => { let bits = 0; for (let value = mask; value; value &= value - 1) bits++; return bits <= 4; })
  .map(mask => groupEventSelection(groupEvents.filter((_, bit) => mask & (1 << bit)).map(event => event.id)));

export function formatGroupEventDuration(event: GroupEvent) {
  return event.durationRangeMinutes ? `${event.durationRangeMinutes.min}–${event.durationRangeMinutes.max} dakika` : `${GROUP_EVENT_DURATION_MINUTES} dakika`;
}

export function groupEventAmountKurus(event: GroupEvent) {
  return event.priceKurus ?? GROUP_EVENT_PRICE_KURUS;
}

export function formatGroupPrice(kurus: number) {
  return `${new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(kurus / 100)} TL`;
}
