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
    title: "Ayrılık sonrası yas ve geçmiş bağlar",
    text: "Bitmiş bir ilişkinin ardından kalan özlem, öfke, kırgınlık ve tamamlanmamışlık hissini konuşur; geçmişe bağlı kaldığını düşündüğün alanlara yönelik enerji çalışması yaparız.",
  },
  {
    title: "Özdeğer, ihtiyaçlar ve sınırlar",
    text: "Sevgi görmek için kendinden ne kadar vazgeçtiğini, kendi isteklerini nasıl dile getirdiğini ve ilişkide nerede kendine yer açmak istediğini birlikte fark ederiz.",
  },
  {
    title: "Güven, yakınlık ve sevgi alışverişi",
    text: "Yakınlık kurma isteğinle incinme korkunun nasıl yan yana geldiğini; güveni, karşılıklılığı ve sevgi alıp vermeyi etkileyen ilişki deneyimlerini ele alırız.",
  },
  {
    title: "Dişil-eril denge ve kalp alanı",
    text: "Aşk ve ilişki bağlamında alma-verme, harekete geçme, kabul etme ve duygusal açıklık temalarına odaklanır; çalışmayı belirlediğimiz niyete göre şekillendiririz.",
  },
  {
    title: "Enerjisel arınma ve koruma",
    text: "Kalp alanında ağırlık hissettiren konuları, çakra dengesini ve kendini korunaklı hissetme ihtiyacını ele alırız.",
  },
  {
    title: "Aileden gelen ilişki örüntüleri",
    text: "Ailende tekrarlandığını düşündüğün ilişki temalarını kendi hikâyenden ayırmana ve sana ait seçimleri fark etmene alan açarız.",
  },
  {
    title: "Aşka yeniden yer açmak",
    text: "Geçmiş deneyimlerini gözeterek yeni bir aşka, sevgi alışverişine ve kendi ihtiyaçlarını duymaya yönelik niyetini belirleriz.",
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
            Bu cümlelerden birkaçı sana tanıdık geldiyse, Aşk Rezonansı’nda kendi hikâyene ve ihtiyacına göre beş gün boyunca çalışabiliriz.
          </p>
        </section>

        <section className={s.work} aria-labelledby="love-work-title">
          <p className={s.eyebrow}>AŞKTA REHBER ARIYORSAN, AŞK REZONANSI SENİN İÇİN</p>
          <h2 id="love-work-title">Bu çalışmada neleri ele alıyoruz?</h2>
          <p className={s.workLead}>
            Önce seni ve aşk alanında yaşadığın deneyimi dinlerim. Bugün en çok hangi konunun ağır geldiğini birlikte netleştirir, çalışmanın odağını buna göre belirleriz. Her günün görüşmesini o gün öne çıkan ihtiyaca göre şekillendirir; konuşmayı niyet temelli kozmik enerji çalışmasıyla birleştiririz.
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
            Herkesin ilişki hikâyesi ve ihtiyacı farklıdır. Bu yüzden çalışma, hazır bir kalıbı tekrarlamak yerine senin anlattıkların ve birlikte belirlediğimiz odak üzerinden ilerler. Bu çalışma spiritüel enerji çalışmasıdır; tıbbi ya da psikolojik tedavinin yerine geçmez.
          </p>
          <h3 className={s.whyFiveDaysTitle}>Neden 5 gün?</h3>
          <p className={s.workLead}>Tek bir görüşme, uzun süredir tekrar eden ilişki örüntülerini ve farklı ihtiyaçları ele almak için yeterli olmayabilir. Beş gün boyunca her gün 80 dakika ayırır; her görüşmede o gün öne çıkan ihtiyacı birlikte belirleyip adım adım ilerleriz.</p>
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
