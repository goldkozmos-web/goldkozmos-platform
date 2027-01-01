import Image from "next/image";
import s from "./LoveResonanceDetail.module.css";

import { onlineResonanceBooking } from "../../data/onlineResonance";

const focus = [
  {
    title: "Ayrılık şifası ve geçmiş bağlar",
    text: "Bitmiş bir ilişkinin ardından kalan özlem, kırgınlık ve yarım kalmışlık hissine alan açarız. Geçmiş deneyimlerin bugünkü seçimlerini nasıl etkilediğini birlikte fark ederiz.",
  },
  {
    title: "Kalbini aşka açmak",
    text: "Kendini korumak için geliştirdiğin tepkileri, ihtiyaçlarını ve sınırlarını tanımana eşlik ederiz. Sevmeye ve sevgi alışverişine daha açık yaklaşmanın yollarını araştırırız.",
  },
  {
    title: "Dişil-eril denge ve sevgi alışverişi",
    text: "Kozmik enerji çalışmasıyla alma-verme, duygusal açıklık ve ilişkide denge temalarına odaklanırız. İhtiyaçlarını ifade etme, sağlıklı sınırlar kurma ve karşılıklı bir bağ sürdürme yollarını ele alırız.",
  },
];

export default function LoveResonanceDetail() {
  return (
    <article className={s.page}>
      <header className={s.hero}>
        <div className={s.heroImage}>
          <Image
            src="/images/online-rezonans-v1/ask.webp"
            alt="Kalbine yönelen, altın ışıkla aydınlanan kadın."
            fill
            priority
            sizes="(max-width: 700px) 100vw, 1200px"
          />
          <div className={s.heroCopy}>
            <p className={s.eyebrow}>BİREBİR KOZMİK ENERJİ ÇALIŞMASI · AŞK VE İLİŞKİLER</p>
            <h1>Aşk Rezonansı</h1>
            <a className={s.heroExplore} href="#love-work-title">Çalışmanın içeriğini incele <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </header>

      <div className={s.content}>
        <section className={s.work} aria-labelledby="love-work-title">
          <p className={s.eyebrow}>AŞKTA REHBER ARIYORSAN, AŞK REZONANSI SENİN İÇİN</p>
          <h2 id="love-work-title">Bu çalışmada neleri ele alıyoruz?</h2>
          <p className={s.workLead}>
            Ana çalışma olan Kendilik Rezonansı bu programa dahildir. Aşk Rezonansı; aşk ve ilişkiler alanında kendini tanımaya, tekrar eden deneyimlerini fark etmeye ve sevgiye yaklaşırken ihtiyaçlarını duymaya odaklanan, sana özel birebir spiritüel farkındalık ve enerji çalışmasıdır. Yalnız olman, ayrılık yaşamış olman ya da bir ilişkinin içinde bulunman fark etmez; önce seni dinler, çalışmanın odağını hikâyene göre belirleriz.
          </p>
          <ol className={s.focusList}>
            {focus.map((item, index) => (
              <li className={s.focusItem} key={item.title}>
                <span className={s.focusNumber}>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <h3 className={s.whyFiveDaysTitle}>Beş günlük yoğun çalışma</h3>
          <p className={s.workLead}>Yoğun program beş gün sürer. Her gün 80 dakika WhatsApp üzerinden görüntülü görüşürüz. Gizliliğe önem verilir ve ekran kaydı alınmaz.</p>
        </section>

        <section className={s.sessions} aria-label="Aşk Rezonansı çalışma programı">
          <div className={s.sessionGrid}>
            <article className={s.session}>
              <h3>Tanışma seansı</h3>
              <div className={s.priceTag}><strong>1.800 <span>TL</span></strong></div>
              <p className={s.sessionDescription}>60 dakika · WhatsApp üzerinden görüntülü</p>
              <a className={s.cta} href={onlineResonanceBooking("Aşk Rezonansı tanışma seansı, 60 dk, 1.800 TL")} target="_blank" rel="noopener noreferrer">WhatsApp ile randevu <span aria-hidden="true">↗</span></a>
            </article>
            <article className={`${s.session} ${s.intensiveSession}`}>
              <div className={s.sessionTopline}>
                <p className={s.sessionLabel}><span className={s.sessionLabelMark} aria-hidden="true">✦</span> 5 GÜN · AŞK VE İLİŞKİ ODAĞINDA</p>
                <div className={s.priceTag}><strong>7.500 <span>TL</span></strong></div>
              </div>
              <h3>5 Günlük Yoğun Çalışma</h3>
              <dl className={s.facts}>
                <div><dt>Günlük çalışma</dt><dd>80 dakika</dd></div>
                <div><dt>Toplam süre</dt><dd>400 dakika</dd></div>
              </dl>
              <a href={onlineResonanceBooking("Aşk Rezonansı 5 günlük yoğun çalışma, 7.500 TL")} target="_blank" rel="noopener noreferrer" className={s.cta}>
                WhatsApp ile randevu <span aria-hidden="true">↗</span>
              </a>
              <p className={s.sessionDescription}>Partner, evlilik veya kalıcı ilişki garantisi verilmez. Spiritüel farkındalık çalışmasıdır; tıbbi ya da psikolojik tedavinin yerine geçmez.</p>
            </article>
          </div>
        </section>
      </div>
    </article>
  );
}
