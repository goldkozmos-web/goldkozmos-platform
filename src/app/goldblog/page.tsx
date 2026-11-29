import type { Metadata } from "next";

import Navbar from "../../components/Navbar";
import GoldBlogEditorial from "../../components/GoldBlogEditorial";
import FooterSection from "../../components/FooterSection";
import ContinueGlance from "../../components/platform/ContinueGlance";
import "../../styles/home.css";
import "../../styles/blog-article.css";
import "../../styles/goldblog-editorial.css";
import "../../styles/goldblog-compact-guides.css";

const pageUrl = "https://goldkozmos.com/goldblog";

export const metadata: Metadata = {
  title: "GoldBlog | Aşk ve İlişkiler Üzerine Goldkozmos®",

  description:
    "Aşk, ilişkilerde güven, yakınlık ve kendine alan açmak üzerine Goldkozmos® yazılarını GoldBlog’da oku.",

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: pageUrl,
    siteName: "Goldkozmos",

    title:
      "GoldBlog | Aşk ve İlişkiler Üzerine Goldkozmos®",

    description:
      "Aşk, ilişkilerde yakınlık ve güven, tekrar eden bağ dinamikleri ve kendine dönüş üzerine Goldkozmos® yazıları.",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "GoldBlog | Aşk ve İlişkiler Üzerine Goldkozmos®",

    description:
      "Aşk ve ilişkilerde yaşadıklarını anlamana, kendine yeniden yaklaşmana eşlik eden Goldkozmos® yazılarını keşfet.",
  },
};

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${pageUrl}/#blog`,
  url: pageUrl,
  name: "GoldBlog",
  description:
    "Aşk, ilişkilerde güven ve yakınlık, tekrarlayan duygusal örüntüler ve kendine dönüş üzerine Goldkozmos® yazıları.",
  inLanguage: "tr-TR",

  publisher: {
    "@id": "https://goldkozmos.com/#organization",
  },

  isPartOf: {
    "@id": "https://goldkozmos.com/#website",
  },

  about: [
    { "@type": "Thing", name: "Aşk" },
    { "@type": "Thing", name: "İlişkiler" },
    { "@type": "Thing", name: "İlişkilerde Güven ve Yakınlık" },
    { "@type": "Thing", name: "Kendine Dönüş" },
  ],
};

export default function GoldBlogPage() {
  return (
    <main
      className="homePage goldblogPage"
      id="top"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogJsonLd),
        }}
      />

      <Navbar />

      <ContinueGlance platformId="goldblog" variant="page" />

      <GoldBlogEditorial />

      <FooterSection />
    </main>
  );
}
