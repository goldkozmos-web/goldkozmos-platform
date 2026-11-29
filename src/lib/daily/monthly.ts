import { istanbulMessageDay } from './visual';

const LOVE_MESSAGES = [
 'Sevgi verirken kendi ihtiyaçlarını da duy. Kalbinin yanında kendine de şefkat göster.',
 'Aşk, yanında kendin gibi hissedebildiğin küçük anlarda büyür. Sana huzur veren yakınlığı fark et.',
 'Geçmiş deneyimlerini şefkatle uğurla; kalbinde yeni bir başlangıca yer aç.',
 'Bir ilişkide hem yakınlığa hem kendi alanına yer açabilirsin. Güven, bu dengeyle güçlenir.',
 'Kalbinin sesini acele etmeden dinle. Sana iyi gelen sevgi, kendin olarak kalabildiğin yerde filizlenir.',
 'Karşılıklı sevgi, iki kişinin de ihtiyaçlarına özen gösterdiği yerde kök salar.',
 'Bugün sevdiğin kişiye yakınlık gösterirken kendine de nazik bir söz söyle.',
 'Aşkın içinde küçük bir anlayış, iki kalp arasında kocaman bir güven alanı açabilir.',
 'Kalbinin ritmini dinle. Yakınlık kurarken sınırların ve isteklerin de sana yol göstersin.',
 'Sana iyi gelen bağ, huzurla konuşabildiğin ve kendini duyurabildiğin yerde güçlenir.',
 'Birlikte geçirilen sade bir an, sevginin gündelik hayatta nasıl büyüdüğünü hatırlatabilir.',
 'İhtiyacını açıkça dile getirmek, kalbine ve ilişkine yer açan kıymetli bir adımdır.',
 'Sevgi alıp vermenin dengesi, kendine gösterdiğin özenle birlikte güzelleşir.',
 'Bugün kalbinde taşıdığın kırgınlığı yumuşakça fark et; iyileşmeye kendi hızında yaklaş.',
 'Aşk, birbirini değiştirmekten çok, iki kişinin birbirini merakla tanıdığı yerde derinleşir.',
 'Güven bazen büyük sözlerle, bazen de her gün tekrar eden küçük bir özenle kurulur.',
 'Yakınlık için acele etme. Kalbin, güvende hissettiği yerde kendi zamanında açılır.',
 'Kendine verdiğin değer, ilişkilerinde neye alan açtığını daha net görmene yardım eder.',
 'Birlikte gülebilmek, sevginin gündelik anlarda kurduğu sıcak bağlardan biridir.',
 'İlişkinde duyulmaya ihtiyaç duyduğun konuyu, bugün sakin ve açık bir dille paylaşabilirsin.',
 'Geçmişin izlerini fark etmek, bugünkü sevgine daha bilinçli bir yerden yaklaşmanı sağlar.',
 'Kalbinin istediği yakınlıkla kendi ihtiyaçların arasında şefkatli bir denge kurabilirsin.',
 'Sevgi, karşındakini olduğu gibi merak ettiğinde ve kendini de saklamadan paylaştığında çoğalır.',
 'Küçük bir teşekkür, sevdiğin kişiyle arandaki bağı bugün daha sıcak hissettirebilir.',
 'Aşkta sana iyi gelen şeyleri fark et; kalbinin güven ve huzur arayışına kulak ver.',
 'Kendini ifade ettiğin her dürüst an, ilişkinde daha gerçek bir yakınlığa kapı açar.',
 'Sevdiğin kişiyle yan yana yürürken kendi yoluna da özen göstermeyi hatırla.',
 'Kalbin yeni bir başlangıca hazır olduğunda, geçmişten öğrendiklerin sana eşlik edebilir.',
 'Bugün sevginin yanında huzuru da seç. İkisi bir arada büyüyebilir.',
 'Bir bağın içinde kendin olarak kalmak, yakınlığı daha içten ve güvenli kılar.',
 'Duygularını paylaşırken kalbine zaman tanı. Her şey kendi ritminde güzelleşebilir.',
 'Sevgi, özenle dinlenen ve karşılık bulan duygularda kendine sıcak bir yuva kurar.',
 'Kalbine iyi gelen ilişkiyi düşün: orada hangi ihtiyaçların görülüyor, hangi yanların özgürce parlıyor?',
] as const;

const LOVE_IMAGES = Array.from({ length: 33 }, (_, index) =>
 `/images/daily/love/day-${String(index + 1).padStart(2, '0')}.webp`,
);
const DAY_MS = 86_400_000;

export function monthlyDailyMessage(day = istanbulMessageDay()) {
 const stamp = Date.parse(`${day}T00:00:00Z`);
 const dayIndex = Number.isFinite(stamp) ? Math.floor(stamp / DAY_MS) : 0;
 const index = ((dayIndex % LOVE_MESSAGES.length) + LOVE_MESSAGES.length) % LOVE_MESSAGES.length;
 return { body: LOVE_MESSAGES[index], assignedOn: day, image: LOVE_IMAGES[index] };
}
