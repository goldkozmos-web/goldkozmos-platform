export type Session = { name: string; duration: string; price: string; regularPrice?: string; detail: string; shopierUrl?: string };
export type Resonance = { id: string; name: string; audience: string; intro: string; topics: string[]; process: string; note: string; image: string; sessions: Session[] };

const individual: Session[] = [
  { name: "5 Günlük Yoğun Çalışma", duration: "5 gün × 80 dakika", price: "7.000 TL", regularPrice: "10.000 TL", detail: "Beş gün üst üste, her gün 80 dakikalık birebir çalışma. Günlük 2.000 TL üzerinden toplam 10.000 TL olan program, 7.000 TL indirimli fiyatla sunulur.", shopierUrl: "https://www.shopier.com/goldkozmos/51495859" },
];

export const resonances: Resonance[] = [{
  id: "ask",
  name: "Aşk Rezonansı",
  audience: "Aşk ve ilişkiler odağında birebir çalışma",
  intro: "Aşkın her hâlinde kendine dönüş için online birebir kozmik enerji çalışması.",
  topics: ["Ayrılık sonrası yas", "Özdeğer ve sınırlar", "Güven ve yakınlık", "İlişki döngüleri", "Sevgi alma-verme dengesi"],
  process: "Önce seni dinler, bugün neye ihtiyaç duyduğunu birlikte belirleriz. İlişkinde seni zorlayan noktaları, kendi ihtiyaçlarını ve değişmesini istediğin örüntüleri konuşuruz. Çalışmayı hazır bir kalıba göre değil, senin deneyimine göre planlar; görüşmeyi bu niyete yönelik kozmik enerji çalışmasıyla birleştiririz.",
  note: "Aşkta rehber arıyorsan, Aşk Rezonansı senin için.",
  image: "/images/calismalar-rezonans/v2/ask-rezonansi-kalp.webp",
  sessions: individual,
}];
