export type OnlineResonance = {
  title: string;
  image: string;
  alt: string;
  eyebrow: string;
  intro: string;
  sections: { title: string; body?: string; points?: string[] }[];
  prices: { name: string; price: string; note: string; message: string }[];
  note: string;
  format: string;
};

export const onlineResonance: Record<"kendilik" | "ask" | "iliski", OnlineResonance> = {
  kendilik: {
    title: "Kendilik Rezonansı",
    image: "/images/online-rezonans-v1/kendilik.webp",
    alt: "Antika bir aynada kendi yansımasına bakan, altın ışıkla aydınlanan kadın",
    eyebrow: "ANA BİREBİR ÇALIŞMA · 5 GÜN",
    intro: "Kendilik Rezonansı, kendinle ilişkine odaklanan ana çalışmamızdır. Aşk Rezonansı ve bolluk çalışmasını seçen kişilerin programına da Kendilik Rezonansı dahildir.",
    sections: [
      { title: "Kendinle ilgili neleri ele alıyoruz?", body: "Önce seni dinler, yaşamında tekrar eden ve seni zorlayan konuları birlikte belirleriz. Çalışmanın odağını ihtiyaçlarına göre şekillendiririz.", points: ["Özdeğer, özgüven ve kendini yeterli hissetme", "Sınır koymak, hayır diyebilmek ve ihtiyaçlarını ifade etmek", "Kendini geri plana atma, onay arama ve suçluluk hisleri", "Kendinle kurduğun ilişki ve tekrar eden içsel kalıplar"] },
      { title: "Çalışma nasıl ilerler?", body: "Yoğun program beş gün sürer. Her gün 80 dakikalık online birebir görüşme WhatsApp üzerinden görüntülü gerçekleşir. Beş günlük program toplam 400 dakikadır." },
    ],
    prices: [
      { name: "Tanışma seansı", price: "1.800 TL", note: "60 dakika · WhatsApp görüntülü", message: "Kendilik Rezonansı tanışma seansı, 60 dk, 1.800 TL" },
      { name: "5 Günlük Yoğun Çalışma", price: "7.500 TL", note: "5 gün × 80 dakika · toplam 400 dakika", message: "Kendilik Rezonansı 5 günlük yoğun çalışma, 7.500 TL" },
    ],
    note: "Gizliliğe önem verilir. Görüşmelerde kesinlikle ekran kaydı alınmaz. Spiritüel farkındalık çalışmasıdır ve sağlık hizmetinin yerine geçmez.",
    format: "5 gün · WhatsApp görüntülü",
  },
  ask: {
    title: "Aşk Rezonansı",
    image: "/images/online-rezonans-v1/ask.webp",
    alt: "Kalbine yönelen, altın ışıkla aydınlanan kadın",
    eyebrow: "BİREBİR ÇALIŞMA · AŞK VE İLİŞKİLER",
    intro: "Ayrılık sonrası yas, güven, özdeğer ve tekrar eden ilişki döngülerini hikâyene göre ele alırız. Ana çalışma olan Kendilik Rezonansı bu programa dahildir.",
    sections: [
      { title: "Bu çalışmada neleri ele alıyoruz?", body: "Önce seni ve ilişki deneyimini dinler, çalışmanın odağını ihtiyacına göre belirleriz.", points: ["Ayrılık sonrası yas, bırakamadığın kişiler ve aklına tekrar gelen bağlar", "Aldatılma sonrası güven sorunları, kıskançlık ve kontrol ihtiyacı", "Mevcut ilişkide değer görmeme, sevilmeme veya duyulmama hissi", "Yakınlaşma ve uzaklaşma döngüleri, sınırlar ve dişil-eril denge"] },
      { title: "Ayrılık şifası ve geçmiş bağlar", body: "Bitmiş bir ilişkinin ardından kalan özlem, kırgınlık ve yarım kalmışlık hissine alan açarız. Geçmiş deneyimlerin bugünkü seçimlerini nasıl etkilediğini birlikte fark ederiz." },
      { title: "Kalbini aşka açmak", body: "Kendini korumak için geliştirdiğin tepkileri, ihtiyaçlarını ve sınırlarını tanımana eşlik ederiz. Sevmeye ve sevgi alışverişine daha açık yaklaşmanın yollarını araştırırız." },
      { title: "Dişil-eril denge ve sevgi alışverişi", body: "Kozmik enerji çalışmasıyla alma-verme, duygusal açıklık ve ilişkide denge temalarına odaklanırız. İhtiyaçlarını ifade etme, sağlıklı sınırlar kurma ve karşılıklı bir bağ sürdürme yollarını ele alırız." },
      { title: "Çalışma süreci", body: "Beş günlük yoğun programda her gün 80 dakika WhatsApp üzerinden görüntülü görüşürüz. Toplam süre 400 dakikadır." },
    ],
    prices: [
      { name: "Tanışma seansı", price: "1.800 TL", note: "60 dakika · WhatsApp görüntülü", message: "Aşk Rezonansı tanışma seansı, 60 dk, 1.800 TL" },
      { name: "5 Günlük Yoğun Çalışma", price: "7.500 TL", note: "5 gün × 80 dakika · toplam 400 dakika", message: "Aşk Rezonansı 5 günlük yoğun çalışma, 7.500 TL" },
    ],
    note: "Görüşmelerde gizliliğe önem verilir ve ekran kaydı alınmaz. Partner, evlilik veya kalıcı ilişki garantisi verilmez. Spiritüel farkındalık çalışmasıdır ve tıbbi ya da psikolojik tedavinin yerine geçmez.",
    format: "5 gün · WhatsApp görüntülü",
  },
  iliski: {
    title: "İlişki Rezonansı",
    image: "/images/online-rezonans-v1/iliski.webp",
    alt: "Karşılıklı duran iki kişinin kalp alanlarını birleştiren altın ışık",
    eyebrow: "ÇİFT ÇALIŞMASI · ENERJİ ODAKLI",
    intro: "İlişki Rezonansı, çiftlerin birlikte katıldığı, ilişki alanına ve enerji uyumuna odaklanan online spiritüel çalışmadır. Her iki kişinin katılımı zorunludur.",
    sections: [
      { title: "Çift olarak hangi alanları ele alıyoruz?", body: "İki kişinin niyeti ve katılımıyla ilişki alanınızı spiritüel enerji yaklaşımı üzerinden ele alırız.", points: ["Geçmişten taşındığı hissedilen karmik bağlar ve tekrar eden örüntüler", "Mevcut negatif enerji ve nazar olarak yorumlanan etkiler üzerine farkındalık", "Korunma alanı ve kişisel sınırlar", "Frekans uyumu, dişil-eril enerji ve alma verme dengesi"] },
      { title: "Katılım ve gizlilik", body: "Tanışma seansına ve paket çalışmasına çift olarak katılmanız gerekir. Görüşmeler WhatsApp üzerinden görüntülü gerçekleşir. Gizliliğe önem verilir ve ekran kaydı alınmaz." },
    ],
    prices: [
      { name: "Çift tanışma seansı", price: "2.800 TL", note: "İki kişi birlikte · WhatsApp görüntülü", message: "İlişki Rezonansı çift tanışma seansı, 2.800 TL" },
      { name: "Çift çalışma paketi", price: "10.000 TL", note: "Çift olarak katılım zorunlu", message: "İlişki Rezonansı çift çalışma paketi, 10.000 TL" },
    ],
    note: "Paketin görüşme takvimi randevu sırasında birlikte belirlenir. Spiritüel farkındalık çalışmasıdır ve sağlık hizmetinin yerine geçmez.",
    format: "Çift çalışma · WhatsApp görüntülü",
  },
};
export const onlineResonanceOrder = ["kendilik", "ask", "iliski"] as const;
export const onlineResonanceSlug = { kendilik: "kendilik-rezonansi", ask: "ask-rezonansi", iliski: "iliski-rezonansi" } as const;
export type OnlineResonanceId = typeof onlineResonanceOrder[number];
export function onlineResonanceBooking(message: string) {
  return "https://wa.me/905054722153?text=" + encodeURIComponent("Merhaba Özge Hanım, " + message + " için bilgi ve randevu almak istiyorum. Uygun gün ve saati birlikte belirleyebilir miyiz?");
}
