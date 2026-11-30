import Image from "next/image";
import s from "./LoveResonanceDetail.module.css";

const intensiveShopierUrl = "https://www.shopier.com/goldkozmos/51495859";

const experiences = [
  "Sevilmek için hep veren taraf olup kendi sınırlarını geri plana mı bırakıyorsun?",
  "Kendi değerini partnerinin ilgisiyle ve onayıyla mı ölçüyorsun?",
  "Farklı kişilerle olsan da hep aynı kırgınlıkları mı yaşıyorsun?",
  "Ayrılığı atlatamıyor, eski sevgilinin enerjisinden kopamıyor musun?",
  "Sevgi istiyor ama incinme korkusuyla kendini geri mi çekiyorsun?",
  "İlişkin var ama aranızda uzaklık ve tıkanmışlık mı hissediyorsun?",
  "Yeni bir aşka yer açmak istiyor ama geçmişin güvensizliğiyle duruyor musun?",
];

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
            src="/images/calismalar-rezonans/v2/ask-gold.webp"
            alt="Aşk Rezonansı çalışmasını simgeleyen, ışıklı halkalar içindeki kalp metaforu"
            fill
            priority
            sizes="(max-width: 700px) 100vw, 1200px"
          />
          <div className={s.heroCopy}>
            <p className={s.eyebrow}>BİREBİR KOZMİK ENERJİ ÇALIŞMASI · AŞK VE İLİŞKİLER</p>
            <h1>Aşk Rezonansı</h1>
            <p className={s.heroLead}>Aşkın ve ilişkilerin içinde kendini kaybettiğin yerde, yeniden kendine dönmek için.</p>
            <p className={s.heroDescription}>
              İster yalnız ol, ister eski ilişkinin ardından toparlanmaya çalış, ister mevcut ilişkinde tıkanmış hisset; aşk alanında bugün neye ihtiyaç duyuyorsan onu birlikte ele alırız.
            </p>
            <a className={s.heroExplore} href="#love-recognition-title">Bu çalışma sana uygun mu? <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </header>

      <div className={s.content}>
        <section className={s.recognition} aria-labelledby="love-recognition-title">
          <p className={s.eyebrow}>ÖNCE SENİN YAŞADIĞIN YERDEN BAŞLAYALIM</p>
          <h2 id="love-recognition-title">Bunları yaşıyor musun?</h2>
          <ul className={s.experienceList} aria-label="Aşk ve ilişkilerde yaşanabilen durumlar" tabIndex={0}>
            {experiences.map((experience) => <li key={experience}>{experience}</li>)}
          </ul>
          <p className={s.scrollHint} aria-hidden="true">Devamını görmek için kaydır <span>→</span></p>
          <p className={s.recognitionEnd}>
            Bu cümlelerden birkaçı sana tanıdık geldiyse, kendi hikâyene ve bugün en çok ihtiyaç duyduğun alana birlikte bakabiliriz.
          </p>
        </section>

        <section className={s.work} aria-labelledby="love-work-title">
          <p className={s.eyebrow}>AŞKTA REHBER ARIYORSAN, AŞK REZONANSI SENİN İÇİN</p>
          <h2 id="love-work-title">Bu çalışmada neleri ele alıyoruz?</h2>
          <p className={s.workLead}>
            Aşk Rezonansı; aşk ve ilişkiler alanında kendini tanımaya, tekrar eden deneyimlerini fark etmeye ve sevgiye yaklaşırken ihtiyaçlarını duymaya odaklanan, sana özel birebir spiritüel farkındalık ve enerji çalışmasıdır. Yalnız olman, ayrılık yaşamış olman ya da bir ilişkinin içinde bulunman fark etmez; önce seni dinler, çalışmanın odağını hikâyene göre belirleriz.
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
          <p className={s.workEnd}>
            Çalışma, aşk frekansını ve ilişki ihtiyaçlarını fark etmene; değerlerinle uyumlu partnerleri tanıyıp daha bilinçli seçimler yapmana destek olur. Bir ilişkiye alan açmayı, açık iletişim kurmayı ve bağı karşılıklı emekle sürdürmeyi birlikte ele alırız. Partner, evlilik ya da kalıcı ilişki garantisi verilmez; amaç kendi ihtiyaçlarını ve seçimlerini daha iyi tanımandır. Bu spiritüel enerji çalışması, tıbbi veya psikolojik tedavinin yerine geçmez.
          </p>
          <h3 className={s.whyFiveDaysTitle}>Neden 5–10 gün öneriliyor?</h3>
          <p className={s.workLead}>Ayrılık sonrası duyguları ele almak, eski ilişki alışkanlıklarını fark etmek ve yeni ilişki becerilerini günlük hayata taşımak kişiye göre zaman alabilir. Bu nedenle ihtiyacına göre en az 5, en fazla 10 güne yayılan bir çalışma önerilir. Sitedeki yoğun program 5 gün boyunca, günde 80 dakikalık birebir görüşmelerden oluşur; daha uzun bir sürece ihtiyaç olup olmadığını birlikte değerlendiririz.</p>
        </section>

        <section className={s.sessions} aria-labelledby="love-sessions-title">
          <p className={s.eyebrow}>AŞK REZONANSI · BİREBİR ÇALIŞMA</p>
          <h2 id="love-sessions-title">Aynı konuya birlikte odaklanalım.</h2>
          <p className={s.sessionsLead}>İhtiyacına göre şekillenen beş günlük birebir program.</p>
          <div className={s.sessionGrid}>
            <article className={`${s.session} ${s.intensiveSession}`}>
              <div className={s.sessionTopline}>
                <p className={s.sessionLabel}><span className={s.sessionLabelMark} aria-hidden="true">✦</span> 5 GÜN · AŞK VE İLİŞKİ ODAĞINDA</p>
                <div className={s.priceTag}><s>10.000 TL</s><small>İNDİRİMLİ FİYAT</small><strong>7.000 <span>TL</span></strong></div>
              </div>
              <h3>5 Günlük Yoğun Çalışma</h3>
              <dl className={s.facts}>
                <div><dt>Günlük çalışma</dt><dd>80 dakika</dd></div>
                <div><dt>Toplam süre</dt><dd>400 dakika</dd></div>
              </dl>
          <p className={s.sessionDescription}>Ayrılık sonrası yas, mevcut ilişkide tıkanmışlık, özdeğer, güven ve aşka yeniden yer açma gibi ihtiyaçları hikâyene göre ele alırız. Her günün görüşmesini o gün öne çıkan konuya göre şekillendiririz.</p>
              <a href={intensiveShopierUrl} target="_blank" rel="noopener noreferrer" className={s.cta}>
                Hemen satın al <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
          <p className={s.contactNote}>Shopier ödeme ekranı bu sayfada açılır. Ödeme sonrasında çalışma ayrıntılarını seninle manuel olarak netleştiririz.</p>
        </section>
      </div>
    </article>
  );
}
