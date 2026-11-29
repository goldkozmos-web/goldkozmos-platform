"use client";

import GoldBookLibrary from "./LibraryView";
import "../../styles/home.css";

const books = [
  {
    number: "01",
    category: "AŞK VE İLİŞKİLER",
    title: "Aşk Manifestosu",
    description:
      "Geçmiş ilişkiler, tekrar eden senaryolar, sınırlar, flört dinamikleri ve doğru ilişkiyi seçme üzerine hazırlanmış dijital GoldBook.",
    image: "/goldbook/ask-manifestosu-gold.webp",
    price: "300 TL",
    shopier:
      "https://www.shopier.com/goldkozmos/47631093",
    focus: [
      "Aşk ihtiyacını seçime taşımak",
      "Tekrarlayan ilişki döngülerini görmek",
      "Flörtte kendi merkezini korumak",
      "Gerçek ilgiyi ayırt etmek",
    ],
    info: [
      "104 sayfa · 20 bölüm",
      "6 ana kısım",
      "Dijital kitap (PDF)",
      "Özge Batıgün imzalı",
    ],
  },
];

export default function GoldBookPage() {
  return <GoldBookLibrary books={books} />;
}
