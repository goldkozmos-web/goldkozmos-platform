import type { Metadata } from "next";

import Navbar from "../../../components/Navbar";
import FooterSection from "../../../components/FooterSection";
import TarotPriceCarousel from "./TarotPriceCarousel";
import "../../../styles/home.css";

const pageUrl = "https://goldkozmos.com/calismalar/tarot";
const whatsappNumber = "905054722153";

export const metadata: Metadata = {
  title: { absolute: "Aşk Tarotu | Goldkozmos®" },
  description:
    "Aşk ve ilişkiler üzerine kişiye özel tarot açılımları. İlişki dinamiklerini, duygusal eğilimleri ve aklındaki soruları kartların sembolik diliyle değerlendir.",
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: pageUrl,
    siteName: "Goldkozmos",
    title: "Aşk Tarotu | Goldkozmos®",
    description:
      "Aşk ve ilişkiler üzerine kişiye özel tarot açılımları.",
    images: [{ url: "/images/services/tarot-yazisiz-altin.webp", width: 1254, height: 1254, alt: "Ay ve yıldız sembollü tarot kartlarını tutan eller, altın ışıklı bir fonda" }],
  },
};

export default function TarotAnalysisPage() {
  return (
    <main className="homePage tarotReadPage" id="top">
      <Navbar />

      <header className="tarotReadHero">
        <div className="tarotReadHeroArt">
          <img
            src="/images/services/tarot-yazisiz-altin.webp"
            alt="Ay ve yıldız sembollü tarot kartlarını tutan eller, altın ışıklı bir fonda"
          />
        </div>
        <div className="tarotReadHeroCopy">
          <p>GOLDKOZMOS · TAROT KOZMOS</p>
          <h1>Aşk ve ilişkiler için <span>tarot açılımları.</span></h1>
          <div>Kartların sembolik diliyle ilişkideki dinamiklere ve aklındaki sorulara yeni bir pencereden bak.</div>
          <a href="#tarot-acilimlari">Açılımları ve fiyatları gör <span aria-hidden="true">↓</span></a>
        </div>
      </header>

      <section className="tarotReadIntro" aria-labelledby="tarot-odak">
        <div className="tarotReadIntroInner">
          <p className="tarotReadEyebrow">AŞK VE İLİŞKİ ODAĞINDA KİŞİSEL YORUM</p>
          <h2 id="tarot-odak">Aklındaki ilişki sorularına <span>sembolik bir bakış.</span></h2>
          <p className="tarotReadLead">
            Partnerinin bilinçaltındaki eğilimlere ve ilişkinizde görünmeyen dinamiklere kartların sembolleriyle bakalım; aranızdaki mevcut durumu, fark etmediğin noktaları ve önündeki olası gelişmeleri birlikte yorumlayalım. Aşk hayatında tekrarlayan döngüler, güven ve yakınlık, ayrılık sonrası duygular ya da yeni bir ilişkiye alan açamama üzerine aklındaki soruları açılıma taşı.
          </p>
          <div className="tarotReadQuestion">
            <h3>Tarot açılımında neler konuşabiliriz?</h3>
            <ul>
              <li>Partnerinle arandaki bağ ve ilişkinin şu anki dinamiği</li>
              <li>Karşılıklı duygular, iletişim ve görünmeyen etkenler</li>
              <li>İlişkinin önündeki olası gelişmeler ve seçenekler</li>
              <li>Hayatına yeni bir partnerin girmesiyle ilgili beklentilerin ve bunu etkileyen örüntüler</li>
              <li>Aşk, ilişki, ayrılık ve yeniden yakınlaşma hakkında aklındaki sorular</li>
            </ul>
          </div>
          <p className="tarotReadNote">Yorum, kartların sembolik dili ve paylaştığın sorular üzerinden kişiye özel hazırlanır.</p>
        </div>
      </section>

      <section className="tarotReadPrices" id="tarot-acilimlari" aria-labelledby="tarot-fiyatlar">
        <div className="tarotReadPricesInner">
          <header>
            <p className="tarotReadEyebrow">KİŞİYE ÖZEL TAROT</p>
            <h2 id="tarot-fiyatlar">Açılımını <span>seç.</span></h2>
            <p>İhtiyacına uygun görüşme veya açılımı seç; WhatsApp mesajında talebin hazır olsun.</p>
          </header>
          <TarotPriceCarousel whatsappNumber={whatsappNumber} />
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
