import type { Metadata } from "next";

import Navbar from "../../../components/Navbar";
import FooterSection from "../../../components/FooterSection";
import "../../../styles/home.css";

const shopierUrl = "https://www.shopier.com/goldkozmos/50313534";

export const metadata: Metadata = {
  title: { absolute: "Sarkaç Uyumlaması | Goldkozmos®" },
  description:
    "Kendilik, bolluk, ilişkiler ve ruhsal denge alanlarında niyetine odaklanan 30 dakikalık kişisel sarkaç uyumlaması.",
  alternates: { canonical: "https://goldkozmos.com/calismalar/sarkac" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://goldkozmos.com/calismalar/sarkac",
    siteName: "Goldkozmos",
    title: "Sarkaç Uyumlaması | Goldkozmos®",
    description:
      "Kendilik, bolluk, ilişkiler ve ruhsal denge alanlarında niyetine odaklanan 30 dakikalık kişisel sarkaç uyumlaması.",
    images: [
      {
        url: "/images/services/ask-sarkac-gold.webp",
        width: 1254,
        height: 1254,
        alt: "Altın ışıkla aydınlanan bir çemberin üzerinde tutulan gül kuvars sarkaç",
      },
    ],
  },
};

export default function PendulumPage() {
  return (
    <main className="homePage tarotReadPage pendulumReadPage" id="top">
      <Navbar />

      <header className="tarotReadHero">
        <div className="tarotReadHeroArt">
          <img
            src="/images/services/ask-sarkac-gold.webp"
            alt="Altın ışıkla aydınlanan bir çemberin üzerinde tutulan gül kuvars sarkaç"
          />
        </div>
        <div className="tarotReadHeroCopy">
          <p>GOLDKOZMOS · ENERJİ VE FARKINDALIK</p>
          <h1>Niyetine özel <span>sarkaç uyumlaması.</span></h1>
          <div>Kendilik, ilişkiler, bolluk veya ruhsal denge alanındaki niyetine göre şekillenen kişisel sarkaç çalışması.</div>
          <a href="#sarkac-detay">Çalışma ve ücreti gör <span aria-hidden="true">↓</span></a>
        </div>
      </header>

      <section className="tarotReadIntro" id="sarkac-detay" aria-labelledby="sarkac-baslik">
        <div className="tarotReadIntroInner">
          <p className="tarotReadEyebrow">KİŞİSEL NİYET · 30 DAKİKA</p>
          <h2 id="sarkac-baslik">Niyetini <span>sarkaçla uyumla.</span></h2>
          <p className="tarotReadLead">
            Önce seni meşgul eden konuyu ve çalışma niyetini dinliyoruz. Kendilik ve özdeğer, ilişkiler, bolluk, sınırlar veya ruhsal denge gibi alanlardan ihtiyacına uygun bir odak belirliyoruz. Sarkaç eşliğinde niyetine ve içsel farkındalığına odaklanan spiritüel bir çalışma yürütüyoruz.
          </p>
          <div className="tarotReadQuestion">
            <h3>Çalışma nasıl ilerliyor?</h3>
            <ul>
              <li>Sorularını konuşur, çalışmak istediğin alanı ve ihtiyacını belirleriz</li>
              <li>Seçtiğin alana uygun niyete odaklanarak sarkaçla uyumlama çalışmasını yürütürüz</li>
              <li>Bırakmak veya güçlendirmek istediğin konuyu kendi sözlerinle ifade edersin</li>
              <li>Niyetine eşlik eden duyumlarını gözlemler, çalışmayı birlikte tamamlarız</li>
            </ul>
            <p className="tarotReadNote">Niyetine örnek: “Kendimi sınırlayan eski inançları fark etmeye ve özdeğerimi destekleyen seçimlere alan açmaya niyet ediyorum.”</p>
          </div>
        </div>
      </section>

      <section className="tarotReadPrices numerologyReadPrices" aria-labelledby="sarkac-ucret">
        <div className="tarotReadPricesInner numerologyReadPriceInner">
          <header>
            <p className="tarotReadEyebrow">SARKAÇ UYUMLAMASI</p>
            <h2 id="sarkac-ucret">Tek seans. <span>Sabit ücret.</span></h2>
            <p>Seçtiğin çalışma alanına ve niyetine göre şekillenen 30 dakikalık kişisel uygulama.</p>
          </header>
          <article className="numerologySinglePrice">
            <div>
              <span>30 DAKİKA · KİŞİSEL SARKAÇ UYUMLAMASI</span>
              <strong>1.000 TL</strong>
            </div>
            <a href={shopierUrl}>
              Shopier’den sarkaç çalışmasını satın al <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
