import Image from "next/image";
import Link from "next/link";
import HomeNavbar from "../../components/HomeNavbar";
import FooterSection from "../../components/FooterSection";
import OnlineResonanceCatalog from "../../components/resonance/OnlineResonanceCatalog";
import s from "./resonance-page.module.css";

const offers = [
  {
    number: "01",
    title: "Aşk Rezonansı",
    label: "BİREBİR KOZMİK ENERJİ ÇALIŞMASI",
    image: "/images/calismalar-rezonans/v2/ask-rezonansi-kalp.webp",
    alt: "Kalbine odaklanmış bir kadın ve göğsünde parlayan altın ışık halkaları.",
    description:
      "Ayrılık sonrası yas, güven, özdeğer ve tekrar eden ilişki döngülerinde kendi ihtiyacına yeniden yaklaşmak için kişiye özel online çalışma.",
    details: ["Ayrılık ve ilişki döngüleri", "Özdeğer, sınırlar ve güven", "Sana göre planlanan birebir seans"],
    href: "/calismalar/rezonans/ask-rezonansi",
    action: "Çalışma içeriğini ve seansları incele",
    theme: "love",
  },
  {
    number: "02",
    title: "Tarot Bakımı",
    label: "KİŞİYE ÖZEL SEMBOLİK YORUM",
    image: "/images/services/tarot-yazisiz-altin.webp",
    alt: "Ay ve yıldız sembollü tarot kartlarını tutan eller, altın ışıklı bir fonda",
    description:
      "Aklındaki soruları tarot kartlarının sembolik diliyle incele. Aşk, ilişkiler ve kişisel gündemine yönelik açılım seçeneklerini keşfet.",
    details: ["Kişiye özel tarot açılımları", "Sesli ve görüntülü görüşme seçenekleri", "Semboller üzerinden farkındalık"],
    href: "/tarot-bakimi",
    action: "Tarot bakımlarını incele",
    theme: "tarot",
  },
  {
    number: "03",
    title: "Numeroloji Analizi",
    label: "KİŞİYE ÖZEL DİJİTAL ANALİZ",
    image: "/images/services/numeroloji-yazisiz-altin.webp",
    alt: "Işıyan kalbin çevresinde 1’den 9’a uzanan numeroloji çarkı",
    description:
      "İsim ve doğum tarihinden hazırlanan kişisel sayı haritanı incele. Sunulan aşk numerolojisi analizi, ilişki eğilimlerine ve iletişim biçimine odaklanır.",
    details: ["İsim ve doğum tarihine göre analiz", "Aşk ve ilişki odaklı kişisel yorum", "Dijital olarak teslim edilir"],
    href: "/calismalar/numeroloji",
    action: "Aşk numerolojisi analizini incele",
    theme: "numerology",
  },
  {
    number: "04",
    title: "Sarkaç Uyumlaması",
    label: "30 DAKİKALIK ENERJİSEL UYUMLAMA",
    image: "/images/services/ask-sarkac-gold.webp",
    alt: "Altın ışıklı aşk niyeti çemberinin üzerinde tutulan gül kuvars sarkaç",
    description:
      "Sarkaç ile niyet ve enerji uyumlaması üzerine birebir çalışma. Mevcut Aşk Sarkaç Uyumlaması kalp ve ilişki alanına odaklanır.",
    details: ["Kalp çakrası odağı", "Aşk alanına niyet ve blokaj iptali", "30 dakika · 1.000 TL"],
    href: "/calismalar/sarkac",
    action: "Aşk sarkaç uyumlamasını incele",
    theme: "pendulum",
  },
];

export default function ResonancePage() {
  return (
    <main className={`homeV3Page ${s.page}`} id="top">
      <HomeNavbar />
      <section className={s.showcase} aria-labelledby="calismalar-title">
        <header className={s.header}>
          <p className={s.eyebrow}>GOLDKOZMOS® · ONLINE BİREBİR</p>
          <h1 id="calismalar-title">Birebir online <em>çalışmalar.</em></h1>
          <p className={s.lead}>
            Kendilik, aşk ve ilişki alanlarında kişiye özel rezonans çalışmalarını keşfet. Tarot, numeroloji ve sarkaç seçeneklerini de aşağıda inceleyebilirsin.
          </p>
        </header>

        <OnlineResonanceCatalog />
        <h2>Tarot, numeroloji ve sarkaç</h2>
        <div className={s.offers} role="region" aria-label="Çalışma kartları, yana kaydırarak keşfet" tabIndex={0}>
          {offers.filter(offer => offer.number !== "01").map((offer) => (
            <article className={`${s.offer} ${s[offer.theme]}`} key={offer.number}>
              <Link className={s.art} href={offer.href} aria-label={`${offer.title} ayrıntılarını incele`}>
                <Image src={offer.image} alt={offer.alt} fill sizes="(max-width: 700px) 100vw, 420px" />
                <span>{offer.number}</span>
              </Link>
              <div className={s.copy}>
                <p className={s.cardLabel}>{offer.label}</p>
                <h2><Link href={offer.href}>{offer.title}</Link></h2>
                <p className={s.description}>{offer.description}</p>
                <ul>
                  {offer.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <Link className={s.action} href={offer.href}>
                  {offer.action}<span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className={s.note}>Her hizmetin kapsamı, süreci ve ücreti kendi ayrıntı sayfasında açıkça yer alır.</p>
      </section>
      <FooterSection />
    </main>
  );
}
