import type { Metadata } from "next";

import Navbar from "../../../components/Navbar";
import FooterSection from "../../../components/FooterSection";
import "../../../styles/home.css";

const whatsappUrl =
  "https://wa.me/905054722153?text=Merhaba%2C%20A%C5%9Fk%20Sarka%C3%A7%20Uyumlamas%C4%B1%20i%C3%A7in%2030%20dakika%20ve%20800%20TL%20olan%20seans%20hakk%C4%B1nda%20bilgi%20ve%20randevu%20almak%20istiyorum.";

export const metadata: Metadata = {
  title: { absolute: "Aşk Sarkaç Uyumlaması | Goldkozmos®" },
  description:
    "Aşk ve ilişki sorularıyla başlayan, kalp çakrasına odaklı sarkaç uyumlaması ve niyet çalışması.",
  alternates: { canonical: "https://goldkozmos.com/calismalar/sarkac" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://goldkozmos.com/calismalar/sarkac",
    siteName: "Goldkozmos",
    title: "Aşk Sarkaç Uyumlaması | Goldkozmos®",
    description:
      "Aşk ve ilişki sorularıyla başlayan, kalp çakrasına odaklı sarkaç uyumlaması ve niyet çalışması.",
    images: [
      {
        url: "/images/services/ask-sarkac-gold.webp",
        width: 1536,
        height: 1024,
        alt: "Aşk ve ilişki sarkaç uyumlamasını simgeleyen altın kuvars sarkaç",
      },
    ],
  },
};

export default function LovePendulumPage() {
  return (
    <main className="homePage tarotReadPage pendulumReadPage" id="top">
      <Navbar />

      <header className="tarotReadHero">
        <div className="tarotReadHeroArt">
          <img
            src="/images/services/ask-sarkac-gold.webp"
            alt="Koyu kahve zemin üzerinde asılı altın kuvars sarkaç ve dairesel desen"
          />
        </div>
        <div className="tarotReadHeroCopy">
          <p>GOLDKOZMOS · AŞK VE İLİŞKİLER</p>
          <h1>Aşk alanında <span>sarkaç uyumlaması.</span></h1>
          <div>Aşk ve ilişki sorularınla başlayan, kalp çakrasına odaklanarak sarkacını aşk alanındaki niyetinle uyumladığımız çalışma.</div>
          <a href="#sarkac-detay">Çalışma ve ücreti gör <span aria-hidden="true">↓</span></a>
        </div>
      </header>

      <section className="tarotReadIntro" id="sarkac-detay" aria-labelledby="sarkac-baslik">
        <div className="tarotReadIntroInner">
          <p className="tarotReadEyebrow">KALP ÇAKRASI ODAKLI · 30 DAKİKA</p>
          <h2 id="sarkac-baslik">Aşk alanın için niyetini <span>sarkaçla uyumla.</span></h2>
          <p className="tarotReadLead">
            Önce aşk ve ilişkine dair sorularını dinliyor, kalp çakrasına odaklanıyoruz. Ardından sarkacını aşk alanındaki ihtiyacına göre uyumluyoruz. Sen niyetini kurduğunda sarkaç kendi ekseninde dönmeye başlıyor; bu dönüş, ilişkinde biriken blokajların ve negatiflerin iptali çalışmasına eşlik ediyor.
          </p>
          <div className="tarotReadQuestion">
            <h3>Çalışma nasıl ilerliyor?</h3>
            <ul>
              <li>Aşk ve ilişkinle ilgili sorularını konuşur, odaklanacağın ihtiyacı belirleriz</li>
              <li>Kalp çakrasına odaklanarak sarkacını aşk alanın için uyumlarız</li>
              <li>Sen, aşk alanında bırakmak istediğin konuya yönelik niyetini kendi sözlerinle ifade edersin</li>
              <li>Niyetinle birlikte sarkaç kendi ekseninde dönmeye başlar ve iptal çalışması tamamlanır</li>
            </ul>
            <p className="tarotReadNote">Niyetine örnek: “İlişkimde biriken tüm blokajları iptal ediyorum. Sevgili sarkacım, ilişkimde biriken tüm negatifleri iptal et.”</p>
          </div>
        </div>
      </section>

      <section className="tarotReadPrices numerologyReadPrices" aria-labelledby="sarkac-ucret">
        <div className="tarotReadPricesInner numerologyReadPriceInner">
          <header>
            <p className="tarotReadEyebrow">AŞK SARKAÇ UYUMLAMASI</p>
            <h2 id="sarkac-ucret">Tek seans. <span>Sabit ücret.</span></h2>
            <p>Aşk ve ilişkiler odağında, niyetine göre şekillenen 30 dakikalık uygulama.</p>
          </header>
          <article className="numerologySinglePrice">
            <div>
              <span>30 DAKİKA · KİŞİSEL SARKAÇ UYUMLAMASI</span>
              <strong>800 TL</strong>
            </div>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp’tan randevu al <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
