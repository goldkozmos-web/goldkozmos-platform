import type { Metadata } from "next";

import Navbar from "../../../components/Navbar";
import FooterSection from "../../../components/FooterSection";
import "../../../styles/home.css";

const pageUrl = "https://goldkozmos.com/calismalar/numeroloji";
const price = "700 TL";
const shopierUrl = "https://www.shopier.com/goldkozmos/49869585";

export const metadata: Metadata = {
  title: { absolute: "Aşk Numerolojisi | Goldkozmos®" },
  description:
    "İsim ve doğum tarihinden hazırlanan aşk numerolojisi haritanla ilişkideki ihtiyaçlarını, iletişim biçimini ve tekrar eden temaları keşfet.",
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: pageUrl,
    siteName: "Goldkozmos",
    title: "Aşk Numerolojisi | Goldkozmos®",
    description:
      "Aşk ve ilişkiler odağında kişiye özel numeroloji yorumu.",
    images: [
      {
        url: "/images/services/numeroloji-yazisiz-altin.webp",
        width: 1254,
        height: 1254,
        alt: "Işıyan kalp ve 1’den 9’a numeroloji çarkı",
      },
    ],
  },
};

export default function NumerologyAnalysisPage() {
  return (
    <main className="homePage tarotReadPage numerologyReadPage" id="top">
      <Navbar />

      <header className="tarotReadHero">
        <div className="tarotReadHeroArt">
          <img
            src="/images/services/numeroloji-yazisiz-altin.webp"
            alt="Işıyan kalbin çevresinde 1’den 9’a uzanan numeroloji çarkı"
          />
        </div>
        <div className="tarotReadHeroCopy">
          <p>GOLDKOZMOS · AŞK NUMEROLOJİSİ</p>
          <h1>Aşk hikâyeni <span>sayı haritanda keşfet.</span></h1>
          <div>İsim ve doğum tarihinden hazırlanan kişisel haritanla ilişkideki eğilimlerine bak.</div>
          <a href="#numeroloji-detay">İçeriği ve ücreti gör <span aria-hidden="true">↓</span></a>
        </div>
      </header>

      <section className="tarotReadIntro" id="numeroloji-detay" aria-labelledby="numeroloji-baslik">
        <div className="tarotReadIntroInner">
          <p className="tarotReadEyebrow">AŞK VE İLİŞKİ ODAĞINDA KİŞİSEL HARİTA</p>
          <h2 id="numeroloji-baslik">Sayılarının ilişkilerindeki <span>izini gör.</span></h2>
          <p className="tarotReadLead">
            İsim ve doğum tarihinden hesaplanan sayı haritanı aşk ve ilişkiler üzerinden yorumluyoruz. Yakınlık ve iletişim biçimin, duygusal ihtiyaçların, partnerinle arandaki uyum ve tekrar eden ilişki temaları bu çalışmanın odağında.
          </p>
          <div className="tarotReadQuestion">
            <h3>Aşk numerolojisi analizinde</h3>
            <ul>
              <li>İlişkide nasıl bağ kurduğunu ve kendini nasıl ifade ettiğini</li>
              <li>Aşkta önem verdiğin ihtiyaçları ve ilişki eğilimlerini</li>
              <li>Partnerinle arandaki sayısal uyum ve farklılıkları</li>
              <li>Tekrarlayan ilişki döngülerinin haritandaki karşılığını</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="tarotReadPrices numerologyReadPrices" aria-labelledby="numeroloji-ucret">
        <div className="tarotReadPricesInner numerologyReadPriceInner">
          <header>
            <p className="tarotReadEyebrow">KİŞİYE ÖZEL DİJİTAL ANALİZ</p>
            <h2 id="numeroloji-ucret">Tek analiz. <span>Sabit ücret.</span></h2>
            <p>Bilgilerini paylaştıktan sonra aşk ve ilişki sayı haritan kişiye özel hazırlanır.</p>
          </header>
          <article className="numerologySinglePrice">
            <div>
              <span>AŞK NUMEROLOJİSİ ANALİZİ</span>
              <strong>{price}</strong>
            </div>
            <a href={shopierUrl}>
              Shopier’den numeroloji analizini satın al <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
