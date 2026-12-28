import type { Metadata } from "next";
import Link from "next/link";

import FooterSection from "../../components/FooterSection";
import HomeNavbar from "../../components/HomeNavbar";
import TarotConvert from "../../components/tarot/TarotConvert";
import TarotReading from "../../components/tarot/TarotReading";
import TarotSeoCopy from "../../components/tarot/TarotSeoCopy";
import TarotCareHero from "../../components/tarot/TarotCareHero";
import TarotOffers from "../../components/tarot/TarotOffers";
import { SITE_ORIGIN } from "../../lib/site";
import { tarotCareUrl } from "../../lib/tarot/urls";
import { tarotOffers } from "../../data/tarot/offers";
import "../../styles/home.css";
import "../../styles/tarot-bakimi.css";
import "../../styles/symbol-library.css";
import "../../styles/tarot-premium.css";

const pageUrl = tarotCareUrl();

export const metadata: Metadata = {
  title: {
    absolute:
      "Online Tarot Bakımı ve Ücretleri | Goldkozmos",
  },
  description:
    "Online aşk tarot bakımı seçeneklerini ve 250 TL’den başlayan ücretleri incele. WhatsApp üzerinden sesli veya görüntülü görüşme için sana uygun açılımı seç.",
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: pageUrl,
    siteName: "Goldkozmos",
    title: "Online Tarot Bakımı ve Ücretleri | Goldkozmos",
    description:
      "Kişisel tarot açılımlarını, sesli ve görüntülü görüşmeleri ücretleriyle keşfet.",
    images: [{ url: "/images/services/tarot-yazisiz-altin.webp", width: 1024, height: 1024, alt: "Altın detaylı tarot kartları" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Tarot Bakımı ve Ücretleri | Goldkozmos",
    description:
      "Aşk tarot açılımlarını ve WhatsApp görüşme ücretlerini incele.",
    images: ["/images/services/tarot-yazisiz-altin.webp"],
  },
  robots: { index: true, follow: true },
};

export default function TarotBakimiPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Ana Sayfa",
          item: SITE_ORIGIN,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Tarot Bakımı",
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Tarot Bakımı",
      url: pageUrl,
      description:
        "Online aşk tarot açılımları, sesli ve görüntülü görüşmeler ve bakım ücretleri.",
      inLanguage: "tr-TR",
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Online Tarot Bakımı",
      serviceType: "Kişiye özel aşk tarot açılımı",
      url: pageUrl,
      provider: { "@type": "Organization", name: "Goldkozmos", url: SITE_ORIGIN },
      offers: tarotOffers.map((offer) => ({
        "@type": "Offer",
        name: `${offer.name} · ${offer.format}`,
        price: offer.price,
        priceCurrency: "TRY",
        url: `${pageUrl}#tarot-ucretleri`,
      })),
    },
  ];

  return (
    <main className="homeV3Page tarotPage tarotExperiencePage" id="top">
      <HomeNavbar />
      <TarotCareHero />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TarotOffers />
      <div className="tarotWrap" id="ucretsiz-acilim">
        <nav className="tarotCrumbs" aria-label="Sayfa yolu">
          <Link href="/">Ana Sayfa</Link>
          <span>/</span>
          <span>Tarot Bakımı</span>
        </nav>
        <p className="tarotEyebrow">ÜCRETSİZ TAROT AÇILIMI</p>
        <h2>Üç kartla kendi açılımını yap.</h2>
        <p className="tarotLead">
          Konunu seç, kartlarını çek ve mevcut enerjinin sana ne anlattığını
          keşfet.
        </p>
        <TarotReading />
        <TarotConvert />
        <TarotSeoCopy />
      </div>
      <FooterSection />
    </main>
  );
}

