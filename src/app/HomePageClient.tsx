"use client";
import SocialIcon from "../components/SocialIcon";
import { APPOINTMENT_WHATSAPP_URL } from "../lib/appointments";


import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import FooterSection from "../components/FooterSection";
import HomeNavbar from "../components/HomeNavbar";
import DailyActionCard from "../components/daily/DailyActionCard";
import DailyMessageExperience from "../components/daily/DailyMessageExperience";
import HomeResonanceCarousel from "../components/home/HomeResonanceCarousel";
import HomeGoldBookPreview from "../components/HomeGoldBookPreview";
import "../styles/home-hero-actions.css";
import "../styles/home-connect.css";
import "../styles/energy-discovery.css";
import "../styles/topic-hub.css";
import "../styles/home-hero-refined.css";
import "../styles/home-discovery-refined.css";
type SocialPlatform =
  | "instagram"
  | "whatsapp"
  | "x"
  | "tiktok"
  | "youtube"
  | "spotify"
  | "threads";

const books = [
  {
    title: "Aşk Manifestosu",
    text: "İlişkiler, seçimler ve sevgiyle kurduğumuz bağ üzerine bir GoldBook çalışması.",
    image: "/goldbook/ask-manifestosu-gold.webp",
    price: "300 TL",
    href: "https://www.shopier.com/goldkozmos/47631093",
  },
];


const faqs = [
  {
    question: "Aşk Rezonansı nedir?",
    answer:
      "Aşkın ve ilişkilerin içinde yaşadığın deneyimlerden yola çıkarak kendine dönmene alan açan online birebir kozmik enerji çalışmasıdır.",
  },
  {
    question: "Aşk Rezonansı kimler için?",
    answer:
      "Sevilmek için sürekli veren taraf oluyorsan; kendi ihtiyaçlarını ve sınırlarını geri plana atıyor, hayır dediğinde suçluluk duyuyor ya da değerini partnerinin ilgisiyle ölçüyorsan bu çalışma sana hitap edebilir. Benzer ilişki döngülerini tekrarlamak, yakınlık isterken incinme korkusuyla geri çekilmek ve ayrılık sonrası yası taşımakta zorlanmak da burada ele aldığımız konular arasında.",
  },
  {
    question: "Çalışmada hangi konulara odaklanıyoruz?",
    answer:
      "Ayrılık sonrası yas ve geçmiş ilişkilerden taşınan kırgınlıklar; özdeğer ve sınırlar; güven ve tekrarlayan ilişki döngüleri; sevgiyi alma-verme dengesi ve dişil-eril enerji. Bu başlıkları senin ihtiyacına göre birlikte ele alırız.",
  },
  {
    question: "Aşk Rezonansı için bir ilişki içinde olmam gerekiyor mu?",
    answer:
      "Hayır. Bekârken, bir ilişki içindeyken ya da ayrılık sonrasında katılabilirsin. Çalışmanın odağı partnerinin durumundan çok senin aşk ve ilişki deneyiminde yaşadığın konu ve ihtiyacındır.",
  },
  {
    question: "5 Günlük Yoğun Çalışma neleri kapsıyor?",
    answer:
      "Aşk Rezonansı beş gün üst üste, her gün 80 dakikalık online birebir çalışma olarak ilerler. Toplam süre 400 dakikadır. Günlük 2.000 TL üzerinden 10.000 TL olan programın indirimli fiyatı 7.000 TL’dir. Her günün odağını birlikte belirleriz.",
  },
  {
    question: "Aşk Rezonansı neden 5 günlük?",
    answer:
      "Tek bir görüşme, uzun süredir tekrar eden ilişki örüntülerini ve farklı ihtiyaçları ele almak için yeterli olmayabilir. Bu nedenle Aşk Rezonansı yalnızca beş günlük program olarak sunulur: art arda 5 gün, günde 80 dakika.",
  },
  {
    question: "Daha önce çalışma almış olmam gerekiyor mu?",
    answer:
      "Hayır. Aşk Rezonansı’na ilk kez katılanlar da başvurabilir; daha önce seans almış olma şartı yoktur.",
  },
  {
    question: "Randevuyu nasıl oluşturabilirim?",
    answer:
      "İstediğin seçeneğin WhatsApp randevu düğmesine dokun. Mesajda Aşk Rezonansı, seçtiğin çalışma ve ücreti hazır görünür; uygun gün ve saati Özge ile birlikte netleştirirsin.",
  },
  {
    question: "Birebir çalışma online mı yapılıyor?",
    answer:
      "Evet. Aşk Rezonansı online ve birebir gerçekleşir. Randevu oluştururken uygun gün ve saat birlikte belirlenir; katılım ayrıntıları WhatsApp üzerinden paylaşılır.",
  },
  {
    question: "Kolektif grup çalışması ile Aşk Rezonansı arasındaki fark nedir?",
    answer:
      "Aşk Rezonansı, senin ilişki hikâyene ve ihtiyacına göre şekillenen birebir çalışmadır. Kolektif grup çalışmaları ise duyurulan tarihte, belirli bir ortak tema etrafında çevrim içi olarak birlikte yapılır. Yaklaşan grup çalışmasının konusu, tarihi ve kayıt bilgisi ana sayfadaki kartta yer alır.",
  },
  {
    question: "Ücretsiz rehberlere nasıl ulaşabilirim?",
    answer:
      "GoldLink’teki “İlişkide Kendini Gör” rehberi ve “Duygu Rehberi” ücretsizdir. İlgili kartı açıp kitapçığı indirebilirsin.",
  },
  {
    question: "GoldBook’ta Aşk Manifestosu kitabı var mı?",
    answer:
      "Evet. Aşk Manifestosu, ilişkiler, seçimler ve sevgiyle kurduğumuz bağ üzerine dijital bir GoldBook çalışmasıdır. Kitapların güncel içeriğini GoldBook sayfasında inceleyebilirsin.",
  },
];

const socials: {
  name: string;
  platform: SocialPlatform;
  href: string;
}[] = [
  { name: "Instagram", platform: "instagram", href: "https://www.instagram.com/goldkozmos/" },
  {
    name: "YouTube",
    platform: "youtube",
    href: "https://youtube.com/@goldkozmos?si=CoqJse_HYvVsiYEG",
  },
  { name: "Threads", platform: "threads", href: "https://www.threads.com/@goldkozmos" },
];
const homepageArchiveStyles = `
  /* SABİT WHATSAPP BUTONU */
  .homeV3FloatingWhatsapp {
    position: fixed;
    right: 24px;
    bottom: 92px;
    z-index: 99998;
    width: 56px;
    height: 56px;
    display: grid;
    place-items: center;
    border: 1.5px solid rgba(211, 168, 84, 0.70);
    border-radius: 50%;
    color: #d9ad58;
    background:
      linear-gradient(
        145deg,
        #21150f 0%,
        #120c09 100%
      );
    box-shadow:
      0 16px 34px rgba(18, 11, 7, 0.30),
      0 0 0 6px rgba(211, 168, 84, 0.07);
    text-decoration: none;
    transition:
      transform 180ms ease,
      box-shadow 180ms ease,
      border-color 180ms ease;
  }

  .homeV3FloatingWhatsapp:hover {
    transform: translateY(-3px) scale(1.03);
    border-color: rgba(224, 187, 105, 0.95);
    box-shadow:
      0 20px 40px rgba(18, 11, 7, 0.36),
      0 0 0 8px rgba(211, 168, 84, 0.09);
  }

  .homeV3FloatingWhatsapp svg {
    width: 26px;
    height: 26px;
    fill: currentColor;
  }

  .homeV3Page .siteGlobalBackToTop {
    border: 1.5px solid rgba(211, 168, 84, 0.70) !important;
    background:
      linear-gradient(
        145deg,
        #21150f 0%,
        #120c09 100%
      ) !important;
    color: #d9ad58 !important;
    box-shadow:
      0 16px 34px rgba(18, 11, 7, 0.30),
      0 0 0 6px rgba(211, 168, 84, 0.07) !important;
    transition:
      transform 180ms ease,
      box-shadow 180ms ease,
      border-color 180ms ease !important;
  }

  .homeV3Page .siteGlobalBackToTop:hover {
    transform: translateY(-3px) scale(1.03) !important;
    border-color: rgba(224, 187, 105, 0.95) !important;
    box-shadow:
      0 20px 40px rgba(18, 11, 7, 0.36),
      0 0 0 8px rgba(211, 168, 84, 0.09) !important;
  }

  .homeV3Page .siteGlobalBackToTop svg {
    width: 22px !important;
    height: 22px !important;
    display: block !important;
    fill: currentColor !important;
    stroke: none !important;
    transform: none !important;
  }

  .homeV3FloatingWhatsappLabel {
    position: absolute;
    right: 68px;
    top: 50%;
    transform: translateY(-50%);
    min-width: max-content;
    padding: 8px 11px;
    border: 1px solid rgba(211, 168, 84, 0.24);
    border-radius: 10px;
    color: #fffaf1;
    background: rgba(18, 12, 9, 0.94);
    box-shadow: 0 10px 24px rgba(18, 11, 7, 0.20);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.03em;
    opacity: 0;
    pointer-events: none;
    transition: opacity 160ms ease, transform 160ms ease;
  }

  .homeV3FloatingWhatsapp:hover .homeV3FloatingWhatsappLabel {
    opacity: 1;
    transform: translateY(-50%) translateX(-2px);
  }

  @media (max-width: 700px) {
    .homeV3Page .homeV3FloatingWhatsapp,
    .homeV3FloatingWhatsapp {
      display: none !important;
      opacity: 0 !important;
      visibility: hidden !important;
      pointer-events: none !important;
    }

    .homeV3FloatingWhatsappLabel {
      display: none;
    }
  }


  /* NAVBAR · EKRANIN ÜSTÜNDE SABİT */
  @media (min-width: 901px) {
    .homeV3Page {
      padding-top: 58px !important;
    }

    .homeV3Page .homeV3Nav {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      z-index: 99999 !important;
      width: 100% !important;
      margin: 0 !important;
      box-shadow: 0 8px 24px rgba(21, 13, 8, 0.16) !important;
    }
  }



  /* HERO TANITIM VİDEOSU */
  .homeV3HeroVideoPortrait {
    position: relative;
    overflow: hidden;
    aspect-ratio: 496 / 368;
    background: #1b120d;
  }

  .homeV3HeroVideoCover {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    border: 0;
    cursor: pointer;
    overflow: hidden;
    background: #1b120d;
  }

  .homeV3HeroVideoCover img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 260ms ease, filter 260ms ease;
  }

  .homeV3HeroVideoCover::after {
    content: "";
    position: absolute;
    inset: 0;
    background:
      linear-gradient(
        180deg,
        rgba(25, 16, 10, 0.03) 35%,
        rgba(25, 16, 10, 0.22) 100%
      );
    pointer-events: none;
  }

  .homeV3HeroVideoCover:hover img {
    transform: scale(1.012);
    filter: brightness(0.96);
  }

  .homeV3HeroPlayButton {
    position: absolute;
    z-index: 3;
    top: 16px;
    right: 16px;
    width: 46px;
    height: 46px;
    display: grid;
    place-items: center;
    padding-left: 3px;
    border: 1px solid rgba(211, 168, 84, 0.46);
    border-radius: 12px;
    color: #d9ad58;
    background: rgba(10, 8, 7, 0.96);
    box-shadow:
      0 12px 28px rgba(0, 0, 0, 0.34),
      inset 0 0 0 1px rgba(255, 255, 255, 0.02);
    font-size: 14px;
    transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
  }

  .homeV3HeroVideoCover:hover .homeV3HeroPlayButton {
    transform: translateY(-1px);
    border-color: rgba(211, 168, 84, 0.72);
    box-shadow:
      0 16px 34px rgba(0, 0, 0, 0.40),
      inset 0 0 0 1px rgba(255, 255, 255, 0.03);
  }

  .homeV3HeroPlayLabel {
    position: absolute;
    z-index: 3;
    top: 16px;
    right: 70px;
    min-height: 46px;
    padding: 0 13px;
    border: 1px solid rgba(211, 168, 84, 0.28);
    border-radius: 12px;
    display: flex;
    align-items: center;
    color: #fffaf1;
    background: rgba(10, 8, 7, 0.96);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28);
    white-space: nowrap;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.04em;
  }

  .homeV3HeroVideoPortrait .homeV3HeroVideo {
    display: block;
    width: 100%;
    height: 100%;
    min-height: 100%;
    object-fit: cover;
    object-position: center;
    background: #1b120d;
  }

  .homeV3HeroVideoPortrait .homeV3HeroIdentityBar {
    z-index: 4;
  }

  .homeV3HeroVideoPortrait .homeV3HeroIdentityBar > span {
    font-size: 10px !important;
    line-height: 1.2 !important;
    letter-spacing: 0.02em !important;
    color: rgba(255, 250, 241, 0.92) !important;
    font-weight: 600 !important;
  }

  .homeV3HeroVideoPortrait .homeV3HeroIdentityBar > strong {
    font-size: 12px !important;
  }

  .homeV3HeroVideoModal {
    position: fixed;
    inset: 0;
    z-index: 100100;
    display: grid;
    place-items: center;
    padding: 22px;
    background: rgba(12, 8, 6, 0.82);
    backdrop-filter: blur(10px);
  }

  .homeV3HeroVideoModalInner {
    position: relative;
    width: min(440px, 100%, 43.875dvh);
  }

  .homeV3HeroVideoModalInner video {
    display: block;
    width: 100%;
    height: auto;
    max-height: 78dvh;
    object-fit: contain;
    border-radius: 16px;
    background: #000;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
  }

  .homeV3HeroVideoModalClose {
    position: absolute;
    top: -42px;
    right: 0;
    width: 36px;
    height: 36px;
    border: 1px solid rgba(232, 196, 118, 0.4);
    border-radius: 50%;
    color: #f6e6c8;
    background: rgba(28, 18, 12, 0.9);
    cursor: pointer;
    font-size: 22px;
    line-height: 1;
  }

  /* 3 ANA REZONANS · ORTALI BAŞLIK */
  .homeV3Page .homeV3Resonance .homeV3SectionHeading {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    gap: 10px !important;
    margin-bottom: 28px !important;
  }

  .homeV3Page .homeV3Resonance .homeV3SectionHeading h2 {
    font-size: clamp(34px, 3.6vw, 50px) !important;
  }

  .homeV3Page .homeV3Resonance .homeV3SectionHeading > p {
    max-width: 420px !important;
    margin: 0 auto !important;
  }

  .homeV3Page .homeV3ResonanceCard {
    box-shadow:
      0 6px 16px rgba(63, 42, 20, 0.06) !important;
    transition:
      transform 180ms ease,
      box-shadow 180ms ease !important;
  }

  .homeV3Page .homeV3ResonanceCard:hover {
    transform: translateY(-2px);
    box-shadow:
      0 8px 18px rgba(63, 42, 20, 0.08) !important;
  }

  .homeV3Page .homeV3Resonance {
    padding-bottom: 16px !important;
  }

  .homeV3Page .homeV3Resonance .homeV3ResonanceGrid {
    padding-bottom: 0 !important;
  }

  .homeV3Page .homeV3Other {
    padding-top: 20px !important;
    padding-bottom: 40px !important;
    border-top: none !important;
    background: #211812 !important;
  }

  .homeV3Page .homeV3PersonalHub {
    grid-template-columns: minmax(0, 1fr) !important;
  }

  .homeV3Page .homeV3PersonalLeft {
    width: 100% !important;
    min-width: 0;
    transform: none !important;
  }

  .homeV3Page .homeV3PersonalLeft::before {
    display: none !important;
  }

  .homeV3Page .homeV3Other .homeV3PersonalHeading {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    width: 100% !important;
    text-align: center !important;
    gap: 10px !important;
    margin: 0 auto 28px !important;
  }

  .homeV3Page .homeV3Other .homeV3PersonalHeading .homeV3Eyebrow,
  .homeV3Page .homeV3Other .homeV3PersonalHeading h2,
  .homeV3Page .homeV3Other .homeV3PersonalDescription {
    text-align: center !important;
    margin-left: auto !important;
    margin-right: auto !important;
  }

  .homeV3Page .homeV3Other .homeV3PersonalHeading .homeV3Eyebrow {
    color: #cda354 !important;
  }

  .homeV3Page .homeV3PersonalHeading h2 {
    color: #fff8ed !important;
    font-size: clamp(34px, 3.6vw, 50px) !important;
  }

  .homeV3Page .homeV3PersonalHeading h2 span {
    color: #d2a654 !important;
  }

  .homeV3Page .homeV3PersonalDescription {
    max-width: 420px !important;
    color: rgba(255, 246, 230, 0.62) !important;
  }

  .homeV3Page .homeV3Other .homeV3OtherSlider {
    display: flex !important;
    flex-wrap: nowrap !important;
    grid-template-columns: none !important;
    grid-auto-flow: column !important;
    grid-auto-columns: unset !important;
    gap: 12px !important;
    overflow-x: auto !important;
    overflow-y: hidden !important;
    width: 100% !important;
    max-width: 100% !important;
    margin: 0 !important;
    padding: 0 16px 12px !important;
    scroll-snap-type: x mandatory !important;
    -webkit-overflow-scrolling: touch !important;
    scrollbar-width: none !important;
  }

  .homeV3Page .homeV3Other .homeV3OtherSlider::-webkit-scrollbar {
    display: none !important;
  }

  .homeV3Page .homeV3Other .homeV3OtherSlider .homeV3OtherCard {
    flex: 0 0 min(70vw, 260px) !important;
    min-width: min(70vw, 260px) !important;
    width: min(70vw, 260px) !important;
    max-width: min(70vw, 260px) !important;
    scroll-snap-align: start !important;
    display: flex !important;
    flex-direction: column !important;
    background: #fff !important;
    border: 1px solid rgba(151, 113, 49, 0.14) !important;
    border-radius: 20px !important;
    overflow: hidden !important;
    box-shadow: 0 4px 12px rgba(63, 42, 20, 0.05) !important;
  }

  .homeV3Page .homeV3Other .homeV3OtherVisual {
    aspect-ratio: 1 / 1 !important;
    height: auto !important;
    min-height: 0 !important;
    border-radius: 0 !important;
    background: #17130f !important;
  }

  .homeV3Page .homeV3Other .homeV3OtherVisual img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    border-radius: 0 !important;
  }

  .homeV3Page .homeV3OtherContent {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    padding: 18px 19px 17px !important;
  }

  .homeV3Page .homeV3OtherCardBottom {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    margin-top: auto !important;
    padding-top: 17px !important;
    border-top: 1px solid rgba(151, 113, 49, 0.11) !important;
  }

  .homeV3Page .homeV3OtherCardBottom strong {
    color: #2d251e !important;
    font-family: Georgia, "Times New Roman", serif !important;
    font-size: 20px !important;
    font-weight: 400 !important;
  }

  .homeV3Page .homeV3OtherCardCta {
    display: inline-flex !important;
    align-items: center !important;
    gap: 9px !important;
    color: #98732f !important;
    font-size: 11px !important;
    font-weight: 700 !important;
  }

  .homeV3Page .homeV3OtherSliderControls,
  .homeV3Page .homeV3OtherScrollHint {
    display: none !important;
  }

  @media (max-width: 700px) {
    .homeV3Page .homeV3ResonanceGrid {
      padding-bottom: 0 !important;
    }

    .homeV3Page .homeV3Resonance {
      padding-bottom: 16px !important;
    }

    .homeV3Page .homeV3OtherSlider {
      display: flex !important;
      grid-template-columns: none !important;
      width: 100% !important;
      max-width: 100% !important;
      padding: 0 16px 12px !important;
      box-sizing: border-box !important;
    }

    .homeV3Page .homeV3ResonanceCard,
    .homeV3Page .homeV3Other .homeV3OtherSlider .homeV3OtherCard,
    .homeV3Page .homeV3LiveArchiveGrid .homeV3LiveArchiveCard {
      flex: 0 0 min(70vw, 260px) !important;
      width: min(70vw, 260px) !important;
      max-width: 260px !important;
      box-shadow: 0 4px 12px rgba(63, 42, 20, 0.05) !important;
      border: 1px solid rgba(151, 113, 49, 0.14) !important;
      border-radius: 20px !important;
      background: #fff !important;
    }

    .homeV3Page .homeV3Other .homeV3OtherVisual,
    .homeV3Page .homeV3LiveArchiveImage {
      aspect-ratio: 1 / 1 !important;
    }

    .homeV3Page .homeV3LibraryHub .homeV3LibraryBooksGrid .homeV3BookCard {
      flex: 0 0 min(70vw, 240px) !important;
      width: min(70vw, 240px) !important;
      max-width: 240px !important;
    }

    .homeV3Page .homeV3Resonance .homeV3SectionHeading,
    .homeV3Page .homeV3Other .homeV3PersonalHeading,
    .homeV3Page .homeV3LiveArchiveHeading,
    .homeV3Page .homeV3AudioEnergyHeading {
      padding: 0 16px !important;
      box-sizing: border-box !important;
      max-width: 100% !important;
      min-width: 0 !important;
      margin-left: auto !important;
      margin-right: auto !important;
    }

    .homeV3Page .homeV3Resonance .homeV3SectionHeading h2,
    .homeV3Page .homeV3PersonalHeading h2,
    .homeV3Page .homeV3LiveArchiveHeading h2,
    .homeV3Page .homeV3AudioEnergyHeading h2 {
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      font-size: 28px !important;
      line-height: 1.12 !important;
      letter-spacing: -0.6px !important;
      white-space: normal !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }

    .homeV3Page .homeV3Resonance .homeV3SectionHeading > p,
    .homeV3Page .homeV3PersonalDescription,
    .homeV3Page .homeV3LiveArchiveHeading > p,
    .homeV3Page .homeV3AudioEnergyHeading > p {
      width: 100% !important;
      max-width: 100% !important;
      font-size: 12px !important;
      line-height: 1.5 !important;
      padding: 0 !important;
    }

    .homeV3Page .homeV3LiveArchiveInner {
      width: 100% !important;
      max-width: 100% !important;
      padding: 0 !important;
    }

    .homeV3Page .homeV3LiveArchiveHeading > div {
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
    }

    .homeV3Page .homeV3LiveArchive {
      padding: 36px 0 40px !important;
    }

    .homeV3Page .homeV3OtherContent,
    .homeV3Page .homeV3LiveArchiveBody {
      min-width: 0 !important;
      padding: 14px 12px 12px !important;
    }

    .homeV3Page .homeV3OtherContent h3,
    .homeV3Page .homeV3LiveArchiveBody h3 {
      font-size: 16px !important;
      line-height: 1.2 !important;
      white-space: normal !important;
      overflow-wrap: anywhere !important;
    }

    .homeV3Page .homeV3OtherContent p,
    .homeV3Page .homeV3LiveArchiveText {
      min-height: 0 !important;
      font-size: 11px !important;
      white-space: normal !important;
    }

    .homeV3Page .homeV3OtherCardBottom,
    .homeV3Page .homeV3LiveArchiveBottom {
      gap: 8px !important;
      flex-wrap: wrap !important;
      justify-content: space-between !important;
    }

    .homeV3Page .homeV3OtherCardBottom strong,
    .homeV3Page .homeV3LiveArchiveBottom strong {
      font-size: 16px !important;
    }

    .homeV3Page .homeV3OtherCardCta,
    .homeV3Page .homeV3LiveArchiveBottom a {
      font-size: 11px !important;
    }
  }

  /* CANLI KAYITLAR */
  .homeV3LiveArchive {
    padding: 82px 0 88px;
    background:
      radial-gradient(circle at 90% 8%, rgba(177, 128, 43, 0.09), transparent 27%),
      linear-gradient(180deg, #fbf8f1 0%, #f5eee3 100%);
  }

  .homeV3LiveArchiveInner {
    width: min(1180px, calc(100% - 32px));
    margin: 0 auto;
    min-width: 0;
  }

  .homeV3LiveArchiveHeading {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    gap: 10px !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    margin: 0 auto 24px !important;
    box-sizing: border-box;
  }

  .homeV3LiveArchiveHeading > div {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }

  .homeV3LiveArchiveHeading .homeV3Eyebrow {
    margin-bottom: 0 !important;
  }

  .homeV3LiveArchiveHeading h2 {
    margin: 0 auto !important;
    color: #211811;
    font-family: Georgia, "Times New Roman", serif;
    font-size: clamp(32px, 3.4vw, 48px) !important;
    font-weight: 400;
    line-height: 1.12;
    letter-spacing: -0.04em;
    text-align: center !important;
    white-space: normal !important;
    overflow-wrap: break-word;
    max-width: 100%;
    min-width: 0;
  }

  .homeV3LiveArchiveHeading h2 span {
    display: inline;
    color: #a8792a;
  }

  .homeV3LiveArchiveHeading > p {
    margin: 0 auto !important;
    max-width: 420px !important;
    color: #75695e;
    font-size: 13px;
    line-height: 1.7;
    text-align: center !important;
  }

  .homeV3Page .homeV3LiveArchiveGrid {
    display: flex !important;
    grid-template-columns: none !important;
    flex-wrap: nowrap !important;
    gap: 12px !important;
    overflow-x: auto !important;
    overflow-y: hidden !important;
    padding: 10px 20px 16px !important;
    scroll-snap-type: x mandatory !important;
    -webkit-overflow-scrolling: touch !important;
    scrollbar-width: none !important;
  }

  .homeV3Page .homeV3LiveArchiveGrid::-webkit-scrollbar {
    display: none !important;
  }

  .homeV3Page .homeV3LiveArchiveCard {
    flex: 0 0 min(70vw, 260px) !important;
    width: min(70vw, 260px) !important;
    max-width: 260px !important;
    overflow: hidden !important;
    border: 1px solid rgba(151, 113, 49, 0.14) !important;
    border-radius: 20px !important;
    background: #fff !important;
    scroll-snap-align: start !important;
    box-shadow: 0 4px 12px rgba(63, 42, 20, 0.05) !important;
    transition:
      transform 180ms ease,
      box-shadow 180ms ease !important;
  }

  .homeV3Page .homeV3LiveArchiveCard:hover {
    transform: translateY(-2px) !important;
    box-shadow: 0 8px 18px rgba(63, 42, 20, 0.08) !important;
  }

  .homeV3LiveArchiveImage {
    position: relative;
    display: block;
    aspect-ratio: 1 / 1 !important;
    overflow: hidden;
    background: #17130f;
  }

  .homeV3LiveArchiveImage img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .homeV3LiveArchivePlay {
    position: absolute;
    right: 16px;
    bottom: 16px;
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    color: #23170f;
    background: linear-gradient(135deg, #b98631, #dfba66);
    box-shadow: 0 10px 24px rgba(29, 18, 8, 0.22);
    font-size: 11px;
  }

  .homeV3LiveArchiveBody {
    padding: 20px 20px 18px;
  }

  .homeV3LiveArchiveBody > p {
    margin: 0 0 8px;
    color: #9e742c;
    letter-spacing: 0.15em;
    font-size: 8px;
    font-weight: 700;
  }

  .homeV3LiveArchiveBody h3 {
    margin: 0;
    color: #251a12;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 18px;
    font-weight: 400;
    line-height: 1.04;
  }

  .homeV3LiveArchiveText {
    min-height: 58px;
    margin-top: 11px;
    color: #766b60;
    font-size: 11.5px;
    line-height: 1.55;
  }

  .homeV3LiveArchiveBottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    margin-top: 18px;
    padding-top: 15px;
    border-top: 1px solid rgba(151, 113, 49, 0.11);
  }

  .homeV3LiveArchiveBottom strong {
    color: #2d251e;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 18px;
    font-weight: 400;
  }

  .homeV3LiveArchiveBottom a {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    color: #8d6526;
    text-decoration: none;
    font-size: 10px;
    font-weight: 700;
  }

  .homeV3LiveArchiveFuture {
    min-height: 100%;
    padding: 26px;
    border: 1px dashed rgba(157, 114, 42, 0.25);
    border-radius: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    color: #8c6a36;
    background: rgba(255, 253, 249, 0.48);
    text-align: center;
    font-size: 12px;
    line-height: 1.55;
  }

  .homeV3LiveArchiveFuture span {
    color: #b58231;
  }

  /* SES KAYDI / ENERJİ ÇALIŞMALARI */
  .homeV3AudioEnergy {
    padding: 78px 0 16px;
    overflow: hidden;
    background: #211812;
  }

  .homeV3AudioEnergyInner {
    width: min(1180px, calc(100% - 72px));
    margin: 0 auto;
  }

  .homeV3AudioEnergyHeading {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    gap: 10px !important;
    width: 100% !important;
    max-width: 100% !important;
    margin: 0 auto 24px !important;
  }

  .homeV3AudioEnergyHeading > div {
    width: 100%;
    max-width: 100%;
    text-align: center;
  }

  .homeV3AudioEnergyHeading .homeV3Eyebrow {
    color: #cda354;
    margin-bottom: 0 !important;
    text-align: center !important;
  }

  .homeV3AudioEnergyHeading h2 {
    margin: 0 auto !important;
    color: #fff8ed;
    font-family: Georgia, "Times New Roman", serif;
    font-size: clamp(32px, 3.4vw, 48px);
    font-weight: 400;
    line-height: 1.12;
    letter-spacing: -0.04em;
    text-align: center !important;
    max-width: 100%;
    white-space: normal;
  }

  .homeV3AudioEnergyHeading h2 span {
    color: #d2a654;
  }

  .homeV3AudioEnergyHeading > p {
    margin: 0 auto !important;
    max-width: 440px;
    color: rgba(255, 246, 230, 0.62);
    font-size: 13px;
    line-height: 1.7;
    text-align: center !important;
  }

  .homeV3AudioEnergyGrid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
    padding-top: 8px;
  }

  .homeV3AudioEnergyProduct {
    min-width: 0;
    overflow: hidden;
    border: 0;
    border-radius: 20px;
    background: #fff;
    box-shadow: 0 4px 12px rgba(63, 42, 20, 0.05);
    transition: transform 180ms ease, box-shadow 180ms ease;
  }

  .homeV3Page .homeV3AudioEnergyProduct {
    flex: 0 0 min(70vw, 240px) !important;
    width: min(70vw, 240px) !important;
    max-width: 240px !important;
    border: 0 !important;
    background: #fff !important;
    box-shadow: 0 4px 12px rgba(63, 42, 20, 0.05) !important;
    transition: transform 180ms ease, box-shadow 180ms ease !important;
  }

  .homeV3Page .homeV3AudioEnergyProduct:hover {
    transform: translateY(-2px) !important;
    box-shadow: 0 8px 18px rgba(63, 42, 20, 0.08) !important;
  }

  .homeV3Page .homeV3LibraryHeading {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    gap: 10px !important;
    min-height: 0 !important;
    margin: 0 auto 16px !important;
    padding: 0 16px !important;
    box-sizing: border-box !important;
  }

  .homeV3Page .homeV3LibraryHeading .homeV3Eyebrow,
  .homeV3Page .homeV3LibraryShowcase .homeV3LibraryHeading .homeV3Eyebrow {
    color: #6b4a1e !important;
  }

  .homeV3Page .homeV3LibraryShowcase {
    display: block !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    padding: 0 !important;
  }

  .homeV3Page .homeV3LibraryShowcase::before {
    display: none !important;
  }

  .homeV3Page .homeV3LibraryHub {
    background: #fffdf8 !important;
    padding: 8px 0 36px !important;
  }

  .homeV3Page .homeV3LibraryHeading h2 {
    max-width: 100% !important;
    color: #211811 !important;
    font-size: clamp(30px, 6.4vw, 44px) !important;
    font-weight: 400 !important;
    line-height: 1.12 !important;
    letter-spacing: -0.03em !important;
    text-align: center !important;
    -webkit-font-smoothing: antialiased !important;
    text-rendering: geometricPrecision !important;
  }

  .homeV3Page .homeV3LibraryHeading h2 span {
    color: #a8792a !important;
  }

  .homeV3Page .homeV3LibraryAll,
  .homeV3Page .homeV3LibraryShowcase .homeV3LibraryAll {
    margin: 0 auto !important;
    font-size: 12px !important;
    color: #6b4a1e !important;
  }

  .homeV3Page .homeV3LibraryBooksGrid {
    display: flex !important;
    grid-template-columns: none !important;
    flex-wrap: nowrap !important;
    gap: 14px !important;
    overflow-x: auto !important;
    padding: 0 20px 20px !important;
    scroll-snap-type: x mandatory !important;
    scrollbar-width: none !important;
  }

  .homeV3Page .homeV3LibraryBooksGrid::-webkit-scrollbar {
    display: none !important;
  }

  .homeV3Page .homeV3BookCard,
  .homeV3Page .homeV3LibraryHub .homeV3BookCard,
  .homeV3Page .homeV3LibraryHub .homeV3LibraryBooksGrid .homeV3BookCard {
    flex: 0 0 min(70vw, 240px) !important;
    width: min(70vw, 240px) !important;
    max-width: 240px !important;
    min-height: 0 !important;
    display: flex !important;
    flex-direction: column !important;
    grid-template-columns: none !important;
    gap: 0 !important;
    padding: 0 !important;
    overflow: hidden !important;
    border-radius: 18px !important;
    background: #ffffff !important;
    box-shadow: none !important;
    scroll-snap-align: start !important;
    transition: transform 0.28s ease !important;
  }

  .homeV3Page .homeV3LibraryShowcase .homeV3BookCard {
    background: #ffffff !important;
    box-shadow: none !important;
  }

  .homeV3Page .homeV3BookCard:hover,
  .homeV3Page .homeV3LibraryHub .homeV3BookCard:hover,
  .homeV3Page .homeV3LibraryShowcase .homeV3BookCard:hover {
    transform: translateY(-6px) !important;
  }

  .homeV3Page .homeV3BookImage,
  .homeV3Page .homeV3LibraryHub .homeV3BookImage {
    width: 100% !important;
    min-height: 0 !important;
    max-height: none !important;
    aspect-ratio: 1 / 1 !important;
    height: auto !important;
  }

  .homeV3Page .homeV3BookImage img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
  }

  .homeV3Page .homeV3BookContent {
    padding: 12px 13px 13px !important;
  }

  .homeV3Page .homeV3BookContent h3 {
    font-size: 16px !important;
    font-weight: 400 !important;
    line-height: 1.2 !important;
    -webkit-font-smoothing: antialiased !important;
    text-rendering: geometricPrecision !important;
  }

  .homeV3Page .homeV3BookContent p {
    font-size: 12px !important;
    line-height: 1.45 !important;
    color: #5c534a !important;
  }

  .homeV3Page .homeV3BookBottom strong {
    font-size: 16px !important;
  }

  .homeV3Page .homeV3BookBottom a {
    font-size: 11px !important;
  }

  .homeV3AudioEnergyImage {
    position: relative;
    display: block;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    background: #17130f;
    border-bottom: 0;
  }

  .homeV3AudioEnergyImage img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  .homeV3AudioEnergyPlay {
    position: absolute;
    right: 14px;
    bottom: 14px;
    width: 42px;
    height: 42px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    color: #25170e;
    background: linear-gradient(135deg, #b98531, #dfba68);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);
    font-size: 10px;
  }

  .homeV3AudioEnergyBody {
    padding: 18px 17px 17px;
  }

  .homeV3AudioEnergyCategory {
    margin: 0 0 8px;
    color: #9e742c;
    letter-spacing: 0.14em;
    font-size: 7.5px;
    font-weight: 700;
    line-height: 1.35;
  }

  .homeV3AudioEnergyProduct h3 {
    min-height: 52px;
    margin: 0;
    color: #2b241d;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 22px;
    font-weight: 400;
    line-height: 1.04;
    letter-spacing: -0.45px;
  }

  .homeV3AudioEnergyText {
    min-height: 90px;
    margin-top: 11px;
    color: #74695e;
    font-size: 10.5px;
    line-height: 1.55;
  }

  .homeV3AudioEnergyBottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    margin-top: 16px;
    padding-top: 14px;
    border-top: 1px solid rgba(151, 113, 49, 0.11);
  }

  .homeV3AudioEnergyBottom strong {
    color: #2d251e;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 18px;
    font-weight: 400;
  }

  .homeV3AudioEnergyBottom a {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: #98732f;
    text-decoration: none;
    font-size: 9.5px;
    font-weight: 700;
  }



  /* BAĞLANTIDA KAL · GOLD BOOK'TAN BAĞIMSIZ */
  .homeV3Page .homeV3Connect {
    background: #211812 !important;
    padding: 48px 0 64px !important;
    overflow: hidden !important;
  }

  .homeV3Page .homeV3Connect .homeV3Container {
    width: min(1180px, calc(100% - 48px)) !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhoneZoneHeading {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    max-width: 520px !important;
    margin: 0 auto 32px !important;
    padding: 0 !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhoneZoneHeading .homeV3Eyebrow {
    color: #cda354 !important;
    font-size: 11px !important;
    letter-spacing: 0.18em !important;
    margin: 0 0 10px !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhoneZoneHeading h2 {
    max-width: none !important;
    margin: 0 !important;
    color: #fff8ed !important;
    font-family: Georgia, "Times New Roman", serif !important;
    font-size: clamp(32px, 6vw, 46px) !important;
    font-weight: 400 !important;
    line-height: 1.12 !important;
    letter-spacing: -0.03em !important;
    text-align: center !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhoneZoneHeading h2 span {
    color: #d2a654 !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhoneZoneHeading > p:last-child {
    max-width: 420px !important;
    margin: 12px auto 0 !important;
    color: rgba(255, 246, 230, 0.62) !important;
    font-size: 14px !important;
    line-height: 1.65 !important;
    text-align: center !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhonePair {
    display: flex !important;
    grid-template-columns: none !important;
    flex-wrap: nowrap !important;
    gap: 16px !important;
    align-items: stretch !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 8px 4px 18px !important;
    overflow-x: auto !important;
    overflow-y: hidden !important;
    scroll-snap-type: x mandatory !important;
    scrollbar-width: none !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhonePair::-webkit-scrollbar {
    display: none !important;
  }

  .homeV3Page .homeV3Connect .homeV3SocialPhone {
    flex: 0 0 min(72vw, 280px) !important;
    width: min(72vw, 280px) !important;
    max-width: min(72vw, 280px) !important;
    min-width: min(72vw, 280px) !important;
    display: flex !important;
    flex-direction: column !important;
    scroll-snap-align: start !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhoneFrame {
    width: 100% !important;
    max-width: none !important;
    height: 430px !important;
    min-height: 430px !important;
    max-height: 430px !important;
    padding: 8px !important;
    display: flex !important;
    flex-direction: column !important;
    border: 1px solid rgba(222, 180, 93, 0.24) !important;
    border-radius: 34px !important;
    background: linear-gradient(160deg, #1a1410 0%, #0d0a08 100%) !important;
    box-shadow: none !important;
    box-sizing: border-box !important;
    transition: transform 0.28s ease !important;
  }

  .homeV3Page .homeV3Connect .homeV3SocialPhone:hover .homeV3PhoneFrame {
    transform: translateY(-6px) !important;
    box-shadow: none !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhoneScreen,
  .homeV3Page .homeV3Connect .homeV3InstagramPhone .homeV3PhoneScreen,
  .homeV3Page .homeV3Connect .homeV3WhatsappPhone .homeV3PhoneScreen {
    flex: 1 !important;
    min-height: 0 !important;
    height: 100% !important;
    padding: 16px 14px 14px !important;
    border-radius: 26px !important;
    display: flex !important;
    flex-direction: column !important;
    color: #211811 !important;
    background: #fffdf8 !important;
    box-sizing: border-box !important;
    overflow: hidden !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhoneAppIcon {
    width: 28px !important;
    height: 28px !important;
    padding: 0 !important;
    border: none !important;
    border-radius: 7px !important;
    overflow: hidden !important;
    color: inherit !important;
    background: transparent !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhoneAppIcon svg {
    width: 28px !important;
    height: 28px !important;
    display: block !important;
    fill: unset !important;
    stroke: unset !important;
    stroke-width: unset !important;
  }

  .homeV3Page .homeV3Connect .homeV3WhatsappPhoneHero {
    border-color: rgba(107, 74, 30, 0.12) !important;
  }

  .homeV3Page .homeV3Connect .homeV3WhatsappPhoneHero > span {
    color: #a8792a !important;
  }

  .homeV3Page .homeV3Connect .homeV3WhatsappPhoneHero h3 {
    color: #211811 !important;
  }

  .homeV3Page .homeV3Connect .homeV3WhatsappPhoneHero h3 strong {
    color: #a8792a !important;
  }

  .homeV3Page .homeV3Connect .homeV3WhatsappPhoneHero p {
    color: rgba(33, 24, 17, 0.58) !important;
  }

  .homeV3Page .homeV3Connect .homeV3WhatsappPhoneItems > div {
    border-bottom-color: rgba(107, 74, 30, 0.10) !important;
  }

  .homeV3Page .homeV3Connect .homeV3WhatsappPhoneItems > div > span {
    color: #a8792a !important;
    border-color: rgba(168, 121, 42, 0.28) !important;
  }

  .homeV3Page .homeV3Connect .homeV3WhatsappPhoneItems p {
    color: rgba(33, 24, 17, 0.72) !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhoneCta {
    margin-top: auto !important;
    min-height: 36px !important;
    padding: 0 14px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    border: none !important;
    border-radius: 999px !important;
    background: linear-gradient(120deg, #c8953d 0%, #e0bb69 100%) !important;
    color: #211811 !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    letter-spacing: 0.02em !important;
  }

  .homeV3Page .homeV3Connect .homeV3PhoneLabel {
    margin-top: 14px !important;
    color: #d4a753 !important;
    font-size: 12px !important;
    letter-spacing: 0.12em !important;
    text-transform: uppercase !important;
    text-align: center !important;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannels {
    width: 100% !important;
    max-width: none !important;
    margin: 28px auto 0 !important;
    padding-top: 28px !important;
    border-top: 1px solid rgba(210, 166, 82, 0.16) !important;
    overflow: hidden !important;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannelsTitle {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    gap: 6px !important;
    margin: 0 0 16px !important;
    text-align: center !important;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannelsTitle span {
    color: #c99a47 !important;
    letter-spacing: 0.18em !important;
    font-size: 11px !important;
    font-weight: 700 !important;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannelsTitle p {
    margin: 0 !important;
    color: rgba(255, 250, 241, 0.52) !important;
    font-size: 13px !important;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannelsGrid {
    display: flex !important;
    grid-template-columns: none !important;
    flex-wrap: nowrap !important;
    gap: 10px !important;
    overflow-x: auto !important;
    overflow-y: hidden !important;
    padding: 8px 4px 6px !important;
    scroll-snap-type: x mandatory !important;
    scrollbar-width: none !important;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannelsGrid::-webkit-scrollbar {
    display: none !important;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannel {
    flex: 0 0 220px !important;
    width: 220px !important;
    min-width: 220px !important;
    min-height: 64px !important;
    padding: 0 14px !important;
    border: 1px solid rgba(151, 104, 28, 0.34) !important;
    border-radius: 16px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 12px !important;
    color: #2a1b12 !important;
    background: linear-gradient(120deg, #c8953d 0%, #e0bb69 100%) !important;
    box-shadow: none !important;
    text-decoration: none !important;
    scroll-snap-align: start !important;
    transition: transform 0.28s ease !important;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannel:hover {
    transform: translateY(-5px) !important;
    filter: none !important;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannelIcon {
    flex: 0 0 auto;
    width: 34px;
    height: 34px;
    padding: 0;
    display: block;
    overflow: hidden;
    border-radius: 8px;
    color: inherit;
    background: transparent;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannelIcon svg {
    width: 34px;
    height: 34px;
    display: block;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannelCopy {
    min-width: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannelCopy strong {
    color: #211811 !important;
    font-family: Georgia, "Times New Roman", serif !important;
    font-size: 16px !important;
    font-weight: 400 !important;
    -webkit-font-smoothing: antialiased;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannelCopy span {
    overflow: hidden;
    color: rgba(42, 27, 18, 0.68) !important;
    font-size: 11px !important;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .homeV3Page .homeV3Connect .homeV3FollowChannelArrow {
    flex: 0 0 auto;
    color: #2a1b12 !important;
    font-size: 13px !important;
  }

  @media (max-width: 700px) {
    .homeV3Page .homeV3Connect {
      padding: 36px 0 48px !important;
    }

    .homeV3Page .homeV3Connect .homeV3Container {
      width: 100% !important;
    }

    .homeV3Page .homeV3Connect .homeV3PhoneZoneHeading {
      margin: 0 20px 24px !important;
    }

    .homeV3Page .homeV3Connect .homeV3PhonePair {
      padding: 8px 20px 18px !important;
    }

    .homeV3Page .homeV3Connect .homeV3SocialPhone {
      flex: 0 0 min(72vw, 280px) !important;
      width: min(72vw, 280px) !important;
      max-width: min(72vw, 280px) !important;
      min-width: min(72vw, 280px) !important;
    }

    .homeV3Page .homeV3Connect .homeV3FollowChannelsTitle {
      margin-left: 20px !important;
      margin-right: 20px !important;
    }

    .homeV3Page .homeV3Connect .homeV3FollowChannelsGrid {
      padding: 8px 20px 6px !important;
    }

  }


  /* SSS */
  .homeV3Page .homeV3Faq {
    padding: 40px 0 46px !important;
    overflow: visible !important;
    background: #fffdf8 !important;
    border-top: none !important;
  }

  .homeV3Page .homeV3Faq .homeV3Container {
    width: min(640px, calc(100% - 40px)) !important;
  }

  .homeV3Page .homeV3Faq .homeV3FaqHeading {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    gap: 10px !important;
    margin: 0 !important;
    padding: 0 !important;
    grid-template-columns: none !important;
  }

  .homeV3Page .homeV3Faq .homeV3FaqHeading .homeV3Eyebrow {
    color: #6b4a1e !important;
    margin: 0 !important;
  }

  .homeV3Page .homeV3Faq .homeV3FaqHeading h2 {
    max-width: none !important;
    color: #211811 !important;
    font-size: clamp(30px, 6vw, 44px) !important;
    font-weight: 400 !important;
    line-height: 1.12 !important;
    letter-spacing: -0.03em !important;
    text-align: center !important;
  }

  .homeV3Page .homeV3Faq .homeV3FaqHeading h2 span {
    color: #a8792a !important;
  }

  .homeV3Page .homeV3Faq .homeV3FaqHeading > p:last-of-type {
    max-width: 400px !important;
    margin: 0 !important;
    color: rgba(33, 24, 17, 0.58) !important;
    font-size: 14px !important;
    line-height: 1.65 !important;
  }

  .homeV3Page .homeV3FaqOpen {
    margin-top: 16px;
    min-height: 46px;
    padding: 0 22px;
    border: none;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #211811;
    background: linear-gradient(120deg, #c8953d 0%, #e0bb69 100%);
    cursor: pointer;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.02em;
    transition: transform 0.22s ease;
  }

  .homeV3Page .homeV3FaqOpen:hover {
    transform: translateY(-2px);
  }

  .homeV3FaqModal {
    position: fixed;
    inset: 0;
    z-index: 100000;
    display: grid;
    place-items: center;
    padding: 18px;
    background: rgba(12, 8, 6, 0.82);
    backdrop-filter: blur(10px);
  }

  .homeV3FaqModalPanel {
    position: relative;
    width: min(640px, 100%);
    max-height: min(86vh, 760px);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 22px;
    background: #fffdf8;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  }

  .homeV3FaqModalHead {
    flex: 0 0 auto;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    padding: 22px 22px 16px;
    border-bottom: 1px solid rgba(107, 74, 30, 0.10);
  }

  .homeV3FaqModalHead p {
    margin: 0 0 6px;
    color: #6b4a1e;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.16em;
  }

  .homeV3FaqModalHead h3 {
    margin: 0;
    color: #211811;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 26px;
    font-weight: 400;
    line-height: 1.15;
    letter-spacing: -0.03em;
  }

  .homeV3FaqModalHead h3 span {
    color: #a8792a;
  }

  .homeV3FaqModalClose {
    flex: 0 0 auto;
    width: 36px;
    height: 36px;
    border: 1px solid rgba(107, 74, 30, 0.16);
    border-radius: 50%;
    color: #6b4a1e;
    background: #ffffff;
    cursor: pointer;
    font-size: 22px;
    line-height: 1;
  }

  .homeV3FaqModalList {
    flex: 1 1 auto;
    overflow-y: auto;
    padding: 10px 14px 18px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    scrollbar-width: thin;
  }

  .homeV3FaqModal .homeV3FaqItem,
  .homeV3FaqModalList .homeV3FaqItem {
    flex: 0 0 auto !important;
    width: 100% !important;
    max-width: none !important;
    min-width: 0 !important;
    min-height: 0 !important;
    height: auto !important;
    margin: 0 !important;
    overflow: hidden !important;
    border: 1px solid rgba(107, 74, 30, 0.10) !important;
    border-radius: 12px !important;
    background: #ffffff !important;
    box-shadow: none !important;
    scroll-snap-align: none !important;
  }

  .homeV3FaqModal .homeV3FaqItem summary {
    min-height: 0 !important;
    height: auto !important;
    padding: 10px 12px !important;
    display: grid !important;
    grid-template-columns: 24px minmax(0, 1fr) 24px !important;
    gap: 8px !important;
    align-items: center !important;
    cursor: pointer !important;
    list-style: none !important;
  }

  .homeV3FaqModal .homeV3FaqItem summary::-webkit-details-marker {
    display: none !important;
  }

  .homeV3FaqModal .homeV3FaqNumber {
    color: #a8792a !important;
    font-size: 10px !important;
    letter-spacing: 0.08em !important;
  }

  .homeV3FaqModal .homeV3FaqItem summary strong {
    color: #211811 !important;
    font-family: Georgia, "Times New Roman", serif !important;
    font-size: 13px !important;
    font-weight: 400 !important;
    line-height: 1.3 !important;
  }

  .homeV3FaqModal .homeV3FaqPlus {
    width: 22px !important;
    height: 22px !important;
    display: grid !important;
    place-items: center !important;
    border: 1px solid rgba(107, 74, 30, 0.18) !important;
    border-radius: 50% !important;
    color: #6b4a1e !important;
    background: #fffdf8 !important;
    font-size: 16px !important;
    line-height: 1 !important;
    transition: transform 180ms ease !important;
  }

  .homeV3FaqModal .homeV3FaqItem[open] .homeV3FaqPlus {
    transform: rotate(45deg) !important;
  }

  .homeV3FaqModal .homeV3FaqAnswer {
    padding: 0 12px 12px 44px !important;
    font-size: 13px !important;
  }

  .homeV3FaqModal .homeV3FaqAnswer p {
    margin: 0 !important;
    color: rgba(33, 24, 17, 0.68) !important;
    font-size: 13px !important;
    line-height: 1.55 !important;
  }

  @media (max-width: 900px) {
    .homeV3LiveArchive {
      padding: 58px 0 64px;
    }

    .homeV3AudioEnergy {
      padding: 58px 0 8px;
    }

    .homeV3LiveArchiveInner,
    .homeV3AudioEnergyInner {
      width: min(100% - 34px, 760px);
    }

    .homeV3LiveArchiveHeading,
    .homeV3AudioEnergyHeading {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      text-align: center !important;
      gap: 10px !important;
    }

    .homeV3LiveArchiveGrid {
      grid-template-columns: 1fr;
    }

    .homeV3AudioEnergyGrid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .homeV3AudioEnergyProduct h3,
    .homeV3AudioEnergyText {
      min-height: 0;
    }
  }

  @media (max-width: 620px) {
    .homeV3AudioEnergyGrid {
      grid-template-columns: 1fr;
    }

    .homeV3FollowChannelsGrid {
      grid-template-columns: 1fr;
    }
  }

  /* =========================================================
     MASAÜSTÜ WEB · SADECE 3 DÜZELTME
     1) Mobil menü masaüstünde gizli
     2) Fotoğraf kimlik bandı görünür
     3) Sabit yukarı ok görünür
  ========================================================= */

  @media (min-width: 901px) {

    /* MASAÜSTÜNDE MOBİL MENÜYÜ KESİNLİKLE GİZLE */
    .homeV3Page .homeV3MobileMenuButton,
    .homeV3Page .homeV3MobileMenu,
    .homeV3Page .homeV3MobileMenuBackdrop {
      display: none !important;
      visibility: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
    }

    /* FOTOĞRAF ALTINDAKİ ÖZGE BATIGÜN KİMLİK BANDI */
    .homeV3Page .homeV3HeroVideoPortrait {
      position: relative !important;
    }

    .homeV3Page .homeV3HeroVideoPortrait .homeV3HeroIdentityBar {
      position: absolute !important;

      left: 12px !important;
      right: 12px !important;
      bottom: 12px !important;

      width: auto !important;
      min-height: 52px !important;

      margin: 0 !important;
      padding: 0 14px !important;

      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 12px !important;

      border-radius: 16px !important;

      background: rgba(48, 38, 31, 0.94) !important;

      box-sizing: border-box !important;

      opacity: 1 !important;
      visibility: visible !important;
      pointer-events: none !important;

      z-index: 50 !important;
    }

    .homeV3Page .homeV3HeroVideoPortrait .homeV3HeroIdentityBar > strong {
      position: static !important;

      display: block !important;

      margin: 0 !important;
      padding: 0 !important;

      color: #fffaf0 !important;

      font-size: 12px !important;
      font-weight: 500 !important;
      line-height: 1 !important;

      white-space: nowrap !important;

      opacity: 1 !important;
      visibility: visible !important;

      transform: none !important;
    }

    .homeV3Page .homeV3HeroVideoPortrait .homeV3HeroIdentityBar > span {
      position: static !important;

      display: block !important;

      margin: 0 !important;
      padding: 0 !important;

      color: rgba(255, 250, 241, 0.92) !important;

      font-size: 10px !important;
      font-weight: 600 !important;
      line-height: 1.2 !important;
      letter-spacing: 0.02em !important;

      text-align: right !important;
      white-space: nowrap !important;

      opacity: 1 !important;
      visibility: visible !important;

      transform: none !important;
    }

    /* Mobilde eski yuvarlak WhatsApp / yukarı-ok balonlarını kapat.
       Yukarı çık butonu GlobalContactDock içindeki tek oktur. */
    .homeV3Page .siteGlobalBackToTop,
    .siteGlobalBackToTop,
    .homeV3Page .homeV3FloatingWhatsapp,
    .homeV3FloatingWhatsapp {
      display: none !important;
      opacity: 0 !important;
      visibility: hidden !important;
      pointer-events: none !important;
    }
  }

  .homeV3Page .homeV3Hero {
    background: #211812 !important;
  }

  .homeV3Page .homeV3HeroCard {
    background: #ffffff !important;
    border: 0 !important;
    box-shadow: 0 10px 28px rgba(48, 32, 18, 0.08) !important;
  }

  .homeV3Page .homeV3HeroCard .homeHeroActionRow {
    grid-column: 1 / -1 !important;
    width: 100% !important;
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    align-items: stretch !important;
    gap: 8px !important;
    margin-top: 0 !important;
    padding-top: 28px !important;
    overflow: visible !important;
  }

  .homeV3Page .homeV3HeroCard .homeHeroActionRow .homeHeroMiniTest {
    grid-column: auto !important;
    flex: 1 1 0 !important;
    width: auto !important;
    max-width: none !important;
    min-width: 0 !important;
    justify-self: stretch !important;
    margin-top: 0 !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 8px !important;
    min-height: 0 !important;
    height: auto !important;
    padding: 12px 11px 11px !important;
    border-radius: 12px !important;
    box-sizing: border-box !important;
    grid-template-columns: none !important;
    -webkit-font-smoothing: antialiased !important;
    -moz-osx-font-smoothing: grayscale !important;
    background: #ffffff !important;
    border: 0 !important;
    box-shadow:
      0 -2px 3px rgba(48, 32, 18, 0.05),
      0 -8px 18px rgba(48, 32, 18, 0.12),
      0 -16px 32px rgba(48, 32, 18, 0.08) !important;
  }

  .homeV3Page .homeV3HeroCard .homeHeroActionRow .homeHeroMiniTestIcon {
    display: none !important;
  }

  .homeV3Page .homeV3HeroCard .homeHeroActionRow .homeHeroMiniTestCopy {
    width: 100% !important;
    min-width: 0 !important;
  }

  .homeV3Page .homeV3HeroCard .homeHeroActionRow .homeHeroMiniTestCopy h2 {
    white-space: normal !important;
    font-size: 15px !important;
    font-weight: 400 !important;
    line-height: 1.22 !important;
    letter-spacing: -0.02em !important;
    color: #1c1410 !important;
    text-rendering: geometricPrecision !important;
    -webkit-font-smoothing: antialiased !important;
  }

  .homeV3Page .homeV3HeroCard .homeHeroActionRow .homeHeroMiniTestCopy h2 span {
    color: inherit !important;
  }

  .homeHeroActionCard {
    text-decoration: none;
    color: inherit;
  }

  .homeV3Page .homeV3HeroCard .homeHeroActionRow .homeHeroMiniTest > a,
  .homeV3Page .homeV3HeroCard .homeHeroActionRow .homeHeroActionCta {
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    gap: 5px;
    margin-top: auto !important;
    margin-left: 0 !important;
    width: auto !important;
    min-height: 0 !important;
    padding: 6px 10px !important;
    border-radius: 999px;
    background: #f4f0e4;
    color: #1c1410;
    text-decoration: none;
    font-size: 9px !important;
    font-weight: 700;
    white-space: nowrap;
    grid-column: auto !important;
  }

  .homeV3Page .homeV3HeroCard .homeHeroActionRow .homeHeroMiniTest > a span,
  .homeV3Page .homeV3HeroCard .homeHeroActionRow .homeHeroActionCta span {
    color: #a5782d;
  }

  .homeV3Page .homeV3HeroSocials {
    gap: 12px !important;
    margin-top: 14px !important;
  }

  .homeV3Page .homeV3HeroSocials a.homeHeroSocialLink {
    width: 38px !important;
    height: 38px !important;
    border: 0 !important;
    border-radius: 50% !important;
    background: #fff !important;
    box-shadow: 0 8px 18px rgba(40, 28, 16, 0.14);
    color: #111 !important;
  }

  .homeV3Page .homeV3HeroSocials a.homeHeroSocialLink svg {
    width: 18px !important;
    height: 18px !important;
    fill: currentColor !important;
    stroke: none !important;
    overflow: visible !important;
  }

  .homeV3Page .homeV3HeroSocials a.homeHeroSocial-instagram {
    background: linear-gradient(135deg, #f9ce34, #ee2a7b, #6228d7) !important;
    color: #fff !important;
  }

  .homeV3Page .homeV3HeroSocials a.homeHeroSocial-whatsapp {
    background: #25d366 !important;
    color: #fff !important;
  }

  .homeV3Page .homeV3HeroSocials a.homeHeroSocial-x {
    background: #111 !important;
    color: #fff !important;
  }

  .homeV3Page .homeV3HeroSocials a.homeHeroSocial-tiktok {
    background: #111 !important;
    color: #fff !important;
  }

  .homeV3Page .homeV3HeroSocials a.homeHeroSocial-youtube {
    background: #ff0000 !important;
    color: #fff !important;
  }

  .homeV3Page .homeV3HeroSocials {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    width: min(100%, 420px);
    margin: 14px auto 0 !important;
    gap: 11px !important;
  }
  .homeV3Page .homeV3HeroSocials a.homeHeroSocialLink {
    width: 100% !important;
    min-height: 62px;
    height: auto !important;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    border: 1px solid transparent !important;
    border-radius: 15px !important;
    padding: 11px 15px;
    background: #111 !important;
    color: #fff !important;
    text-decoration: none;
    box-shadow: 0 9px 24px #28190f24;
  }
  .homeV3Page .homeV3HeroSocials a.homeHeroSocialLink svg { width: 22px !important; height: 22px !important; flex: 0 0 22px; }
  .homeV3Page .homeV3HeroSocials a.homeHeroSocial-youtube {
    background: #ff0033 !important;
    border-color: #ff0033 !important;
    color: #fff !important;
    box-shadow: 0 9px 24px #ff003344;
  }
  .homeV3Page .homeV3HeroSocials a.homeHeroSocial-threads {
    background: #000 !important;
    border-color: #000 !important;
    color: #fff !important;
    box-shadow: 0 9px 24px #0003;
  }
  .homeV3Page .homeV3HeroSocials a.homeHeroSocial-youtube:hover { background: #e6002e !important; border-color: #e6002e !important; }
  .homeV3Page .homeV3HeroSocials a.homeHeroSocial-threads:hover { background: #242424 !important; border-color: #242424 !important; }
  .homeV3Page .homeV3HeroSocials a.homeHeroSocialLink strong { font: 600 13px/1.3 Arial, sans-serif; }

  .homeBelowHeroLinks {
    width: min(100% - 36px, 960px);
    margin: 28px auto 34px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  .homeBelowHeroLinks .homeHeroGraphicCard { min-height: 132px; }
  @media(max-width:520px) {
    .homeV3Page .homeV3HeroSocials { max-width: 350px; gap:8px !important; }
    .homeV3Page .homeV3HeroSocials a.homeHeroSocialLink { min-height:58px; padding:10px 9px; }
    .homeBelowHeroLinks { width:calc(100% - 28px); gap:9px; margin:22px auto 28px; }
    .homeBelowHeroLinks .homeHeroGraphicCard { min-height:120px; padding:15px 12px; }
  }

  .homeV3Page .homeV3HeroSocials a.homeHeroSocial-spotify {
    background: #1db954 !important;
    color: #fff !important;
  }

  .homeV3Page .homeV3HeroCard .homeV3HeroCopy h1 .homeHeroLoveTitle { color: #a8792a !important; }
  .homeV3Page .homeV3HeroCard .homeV3HeroCopy h1 > span:not(.homeHeroLoveTitle) { color: #382619 !important; }
  .homeV3Page .homeV3HeroCard .homeV3HeroCopy .homeV3HeroLead { color: #493322 !important; }
  .homeV3Page .homeV3HeroCard .homeEnergyActions > a:first-child {
    border-color: #c69a55 !important;
    background: linear-gradient(135deg, #e5c77e, #b98b43) !important;
    color: #302217 !important;
    box-shadow: inset 0 1px 0 #ffffff55, 0 9px 22px #6a4b1c30 !important;
  }
  .homeV3Page .homeV3HeroCard .homeEnergyActions > a:first-child > span { color: #5b3f1d !important; }
  .homeV3Page .homeV3HeroCard .homeEnergyActions > a:nth-child(2) {
    border-color: #d6bd91 !important;
    background: linear-gradient(135deg, #fffaf0, #f1e3c9) !important;
    color: #382619 !important;
    box-shadow: inset 0 1px 0 #ffffff80, 0 7px 18px #6a4b1c18 !important;
  }
  .homeV3Page .homeV3HeroCard .homeEnergyActions > a:nth-child(2) > span { color: #a8792a !important; }
  .homeV3Page .homeV3HeroCard .homeEnergyGuide { color: #825d2d !important; }
  .homeV3Page .homeV3HeroCard .homeEnergyGuide > span { color: #a8792a !important; }
  .homeV3Page .homeV3HeroCopy > .homeV3HeroSocials {
    display: flex !important; align-items: center !important; justify-content: center !important;
    gap: 14px !important; width: 100% !important; max-width: none !important; margin: 14px 0 0 !important;
  }
  .homeV3Page .homeV3HeroCopy > .homeV3HeroSocials > a.homeHeroSocialLink {
    display: grid !important; place-items: center !important; flex: 0 0 44px !important;
    width: 44px !important; min-width: 44px !important; height: 44px !important; min-height: 44px !important;
    padding: 0 !important; border: 1px solid #b9956266 !important; border-radius: 50% !important;
    background: #fffaf0 !important; color: #39251d !important; box-shadow: 0 7px 18px #3721171c !important;
    text-decoration: none !important; transition: transform .2s ease, box-shadow .2s ease !important;
  }
  .homeV3Page .homeV3HeroCopy > .homeV3HeroSocials > a.homeHeroSocialLink:hover { transform: translateY(-3px); box-shadow: 0 11px 20px #3721172e !important; }
  .homeV3Page .homeV3HeroCopy > .homeV3HeroSocials > a.homeHeroSocialLink svg { display:block !important; width:20px !important; height:20px !important; fill:currentColor !important; }
  .homeV3Page .homeV3HeroCopy > .homeV3HeroSocials > .homeHeroSocial-instagram { background:linear-gradient(135deg,#f9ce34,#ee2a7b 55%,#6228d7) !important; color:white !important; border-color:#e96a8a !important; }
  .homeV3Page .homeV3HeroCopy > .homeV3HeroSocials > .homeHeroSocial-youtube { background:#ff0033 !important; color:white !important; border-color:#ed244b !important; }
  .homeV3Page .homeV3HeroCopy > .homeV3HeroSocials > .homeHeroSocial-threads { background:#111 !important; color:white !important; border-color:#111 !important; }
  .homeV3Page .homeV3HeroCard .homeV3HeroVideoPortrait {
    box-sizing:border-box !important; border:4px solid #3b241e !important; border-radius:25px !important;
    background:#3b241e !important; box-shadow:0 18px 42px #27140f38, 0 0 0 1px #ba955e66 !important;
  }
  .homeV3Page .homeV3HeroCard .homeHeroVideoAction { animation:homeHeroVideoNudge 2.8s ease-in-out infinite; transform-origin:left center; }
  @keyframes homeHeroVideoNudge {
    0%,74%,100% { transform:translateY(0) scale(1); }
    80% { transform:translateY(-4px) scale(1.035); }
    86% { transform:translateY(0) scale(1); }
    91% { transform:translateY(-2px) scale(1.015); }
    96% { transform:translateY(0) scale(1); }
  }
  @media(prefers-reduced-motion:reduce) {
    .homeV3Page .homeV3HeroCard .homeHeroVideoAction { animation:none !important; }
    .homeV3Page .homeV3HeroCopy > .homeV3HeroSocials > a.homeHeroSocialLink { transition:none !important; }
  }

`;

export default function HomePageClient({ upcomingEvents }: { upcomingEvents?: ReactNode }) {
  const [heroVideoOpen, setHeroVideoOpen] =
    useState(false);
  const [faqOpen, setFaqOpen] = useState(false);

  useEffect(() => {
    if (!heroVideoOpen && !faqOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setHeroVideoOpen(false);
        setFaqOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [heroVideoOpen, faqOpen]);

return (
    <main className="homeV3Page" id="top">
      <style>{homepageArchiveStyles}</style>
      {/* NAVBAR */}

      <HomeNavbar />

      {/* HERO */}

      <section className="homeV3Hero homeHeroRefined">
        <div className="homeV3Container">
          <div className="homeV3HeroCard">
            <div className="homeV3HeroCopy">
              <p className="homeV3Eyebrow">
                GOLDKOZMOS<sup>®</sup> REZONANS EKOLÜ
              </p>

              <h1>
                <span className="homeHeroLoveTitle">Aşkın her hâlinde,</span>
                <span> kendine dönüş.</span>
              </h1>

              <p className="homeV3HeroLead">
                Aşk Rezonansı’nı keşfet. Önce kendinle bağ kur.
              </p>

              <div className="energyDiscoveryActions homeEnergyActions">
                <a href="/calismalar#birebir-calismalar">Aşk Rezonansı’nı incele <span aria-hidden="true">→</span></a>
                <a href={APPOINTMENT_WHATSAPP_URL}>Tanışma seansı için yaz <span aria-hidden="true">↗</span></a>
              </div>
              <a className="homeEnergyGuide" href="/kozmik-enerji">Yaklaşımımızı tanı <span aria-hidden="true">→</span></a>
              <div className="homeV3HeroSocials" aria-label="Sosyal medya hesapları">
                {socials.map((social) => (
                  <a key={social.name} className={`homeHeroSocialLink homeHeroSocial-${social.platform}`} href={social.href} target="_blank" rel="noreferrer" aria-label={social.name} title={social.name}>
                    <SocialIcon platform={social.platform} filled />
                  </a>
                ))}
              </div>
            </div>

            <div className="homeV3HeroProfileWrap">
              <div className="homeV3HeroVisual homeV3HeroPortrait homeV3HeroVideoPortrait">
                <button
                  type="button"
                  className="homeV3HeroVideoCover"
                  onClick={() => setHeroVideoOpen(true)}
                  aria-label="Goldkozmos tanıtım videosunu oynat"
                >
                  <Image
                    width={900}
                    height={900}
                    sizes="(max-width: 700px) 88vw, 460px"
                    loading="eager"
                    fetchPriority="high"
                    src="/images/ozge-batigun-home-portrait.webp"
                    alt="Özge Batıgün"
                  />

                  <span className="homeHeroVideoAction"><span className="homeHeroVideoGlyph" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M7 4.5 15 10l-8 5.5Z" /></svg></span><span>Tanıtım filmini izle</span></span>
                </button>

                <div className="homeV3HeroIdentityBar">
                  <strong>Özge Batıgün</strong>
                  <span>Kozmik enerji · Kişisel gelişim</span>
                </div>
              </div>

            </div>

            <section className="homeBelowHeroLinks homeHeroDiscoveryLinks" aria-label="GoldKozmos'u keşfet">
              <a className="homeHeroGraphicCard isAbout" href="/hakkimda">
                <span className="homeHeroGraphicSymbol" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="11" r="5" /><path d="M7 27v-3a9 9 0 0 1 18 0v3M4 16a12 12 0 0 1 24 0" /></svg></span>
                <div className="homeHeroGraphicCopy"><h2>Hakkımda</h2></div>
                <span className="homeHeroGraphicCta">Yaklaşımımı tanı <span aria-hidden="true">↗</span></span>
              </a>
              <a className="homeHeroGraphicCard isArchetype" href="/arketip-testi">
                <span className="homeHeroGraphicSymbol" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 4 27 16 16 28 5 16 16 4ZM16 4v24M5 16h22" /><circle cx="16" cy="16" r="5" /></svg></span>
                <div className="homeHeroGraphicCopy"><h2>Aşk ve ilişki arketipin</h2></div>
                <span className="homeHeroGraphicCta">Ücretsiz testi başlat <span aria-hidden="true">↗</span></span>
              </a>
            </section>

          </div>
        </div>
      </section>

      <DailyActionCard />
      <DailyMessageExperience />
      {upcomingEvents}
      <HomeResonanceCarousel />
      {/* GOLDBOOK */}

      <section
        className="homeV3LibraryHub"
        id="goldbook"
      >
        <div className="homeV3Container">
          <div className="homeV3LibraryShowcase">
            {/* SOL: GOLDBOOK */}

            <div className="homeV3LibraryBooks">
              <div className="homeV3LibraryHeading">
                <p className="homeV3Eyebrow">
                  GOLDBOOK
                </p>

                <h2>
                  Okumak için değil,
                  <span> kendine dönmek için.</span>
                </h2>

                <a
                  href="/goldbook"
                  className="homeV3LibraryAll"
                >
                  Tüm GoldBook’lar
                </a>
              </div>

              <div className="homeV3LibraryBooksGrid">
                {books.map((book) => (
                  <article
                    className="homeV3BookCard"
                    key={book.title}
                  >
                    <div className="homeV3BookImage">
                      <HomeGoldBookPreview>
                        <Image src={book.image} alt={book.title} width={320} height={450} sizes="(max-width:700px) 32vw, 180px" />
                      </HomeGoldBookPreview>
                    </div>

                    <div className="homeV3BookContent">
                      <p className="homeV3CardEyebrow">
                        DİJİTAL GOLDBOOK
                      </p>

                      <h3>{book.title}</h3>

                      <p>{book.text}</p>

                      <div className="homeV3BookBottom">
                        <strong>
                          {book.price}
                        </strong>

                        <a
                          href={book.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Shopier’den Al
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>



      <section className="homeTopicAuthority" aria-labelledby="home-topic-authority-title">
        <div className="homeTopicAuthorityInner">
          <p className="topicHubEyebrow">GOLDKOZMOS · KEŞİF ALANLARI</p>
          <h2 id="home-topic-authority-title">Kendi alanına <em>bir adım yaklaş.</em></h2>
          <p>Enerji çalışmalarını tanı. Merak ettiğin yerden başla, kendi ihtiyacına uygun yolu keşfet.</p>
          <nav className="homeTopicAuthorityLinks" aria-label="GoldKozmos konu rehberleri">
            {[
              ["/kozmik-enerji", "01", "Kozmik enerji", "Yaklaşımımızı ve birebir çalışmaları tanı.", "/images/basla/enerji.webp"],
              ["/calismalar#birebir-calismalar", "02", "Aşk Rezonansı", "Aşkın her hâlinde kendine dönüş için online birebir kozmik enerji çalışması.", "/images/calismalar-rezonans/v2/ask-rezonansi-kalp.webp"],
              ["/cakralar", "03", "7 çakra", "Enerji merkezlerini sade bir rehberle keşfet.", "/images/page-heroes/cakralar.webp"],
              ["/ruhsal-arinma", "04", "Ruhsal arınma", "Kendine alan açmak için bir başlangıç.", "/images/page-heroes/ruhsal-arinma.webp"],
              ["/enerji-temizligi", "05", "Enerji temizliği", "Günlük farkındalık pratiklerini incele.", "/images/page-heroes/enerji-temizligi.webp"],
            ].map(([href, number, title, description, image]) => (
              <a key={href} href={href}><span className="discoveryVisual"><Image src={image} alt="" width={104} height={104} sizes="(max-width: 650px) 84px, 104px" style={{objectPosition: href === "/cakralar" || href === "/enerji-temizligi" ? "78% center" : "center"}} /><span className="discoveryNumber" aria-hidden="true">{number}</span></span><div className="discoveryCopy"><h3>{title}</h3><p>{description}</p></div><span className="discoveryArrow" aria-hidden="true">↗</span></a>
            ))}
          </nav>
          <a className="discoveryWorkLink" href="/calismalar">Birebir çalışmalarımı keşfet <span aria-hidden="true">→</span></a>
        </div>
      </section>


      {/* SSS */}

      <section className="homeV3Faq" id="sss">
        <div className="homeV3Container">
          <div className="homeV3FaqHeading">
            <p className="homeV3Eyebrow">
              SIK SORULAN SORULAR
            </p>

            <h2>
              Aşk Rezonansı,
              <span> aklındaki sorular.</span>
            </h2>

            <p>
              Aşk Rezonansı, birebir seans seçenekleri ve yaklaşan grup
              çalışmaları hakkında merak ettiklerin.
            </p>

            <button
              type="button"
              className="homeV3FaqOpen"
              onClick={() => setFaqOpen(true)}
            >
              Tüm soruları gör
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <FooterSection />

      {/* SABİT WHATSAPP */}

      <a
        href="https://wa.me/905054722153"
        className="homeV3FloatingWhatsapp"
        target="_blank"
        rel="noreferrer"
        aria-label="Goldkozmos WhatsApp mesajını aç"
      >
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
        >
          <path d="M16.02 3.2C8.93 3.2 3.2 8.86 3.2 15.84c0 2.45.71 4.84 2.06 6.9L3 29l6.46-2.12a12.93 12.93 0 0 0 6.55 1.8h.01c7.08 0 12.83-5.67 12.83-12.64 0-3.38-1.34-6.55-3.77-8.94A12.83 12.83 0 0 0 16.02 3.2Zm0 23.34a10.78 10.78 0 0 1-5.5-1.51l-.39-.23-3.83 1.26 1.28-3.71-.25-.4a10.47 10.47 0 0 1-1.65-5.61c0-5.83 4.82-10.57 10.75-10.57 2.87 0 5.57 1.1 7.6 3.09a10.42 10.42 0 0 1 3.15 7.48c0 5.83-4.83 10.57-10.76 10.57Zm5.9-7.92c-.32-.16-1.91-.93-2.2-1.04-.3-.11-.51-.16-.73.16-.22.32-.84 1.04-1.03 1.25-.19.21-.38.24-.7.08-.33-.16-1.38-.5-2.63-1.6a9.75 9.75 0 0 1-1.82-2.23c-.19-.32-.02-.49.14-.65.15-.14.33-.37.49-.56.16-.19.22-.32.33-.53.11-.21.05-.4-.03-.56-.08-.16-.73-1.73-1-2.37-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.1-1.14 2.68s1.17 3.11 1.33 3.32c.16.21 2.3 3.46 5.57 4.85.78.33 1.39.53 1.86.68.78.24 1.49.21 2.05.13.63-.09 1.91-.77 2.18-1.51.27-.74.27-1.37.19-1.51-.08-.13-.3-.21-.62-.37Z" />
        </svg>

        <span className="homeV3FloatingWhatsappLabel">
          WhatsApp’tan Mesaj Gönder
        </span>
      </a>

      {/* SABİT YUKARI OK */}

      <a
        href="#top"
        className="siteGlobalBackToTop"
        aria-label="Sayfanın başına dön"
        onClick={(event) => {
          event.preventDefault();

          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        }}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 4.6 5.35 11.25a1.15 1.15 0 0 0 1.63 1.62L10.85 9v9.25a1.15 1.15 0 0 0 2.3 0V9l3.87 3.87a1.15 1.15 0 1 0 1.63-1.62L12 4.6z" />
        </svg>
      </a>

      {faqOpen ? createPortal(
        <div
          className="homeV3FaqModal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="homeV3FaqModalTitle"
          onClick={() => setFaqOpen(false)}
        >
          <div
            className="homeV3FaqModalPanel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="homeV3FaqModalHead">
              <div>
                <p>SIK SORULAN SORULAR</p>
                <h3 id="homeV3FaqModalTitle">
                  Aşk Rezonansı
                  <span> hakkında.</span>
                </h3>
              </div>

              <button
                type="button"
                className="homeV3FaqModalClose"
                onClick={() => setFaqOpen(false)}
                aria-label="SSS penceresini kapat"
              >
                ×
              </button>
            </div>

            <div className="homeV3FaqModalList">
              {faqs.map((faq, index) => (
                <details
                  className="homeV3FaqItem"
                  key={faq.question}
                >
                  <summary>
                    <span className="homeV3FaqNumber">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <strong>{faq.question}</strong>

                    <span
                      className="homeV3FaqPlus"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>

                  <div className="homeV3FaqAnswer">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>,
        document.body,
      ) : null}

      {heroVideoOpen ? createPortal(
        <div
          className="homeV3HeroVideoModal"
          role="dialog"
          aria-modal="true"
          aria-label="Goldkozmos tanıtım videosu"
          onClick={() => setHeroVideoOpen(false)}
        >
          <div
            className="homeV3HeroVideoModalInner"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="homeV3HeroVideoModalClose"
              onClick={() => setHeroVideoOpen(false)}
              aria-label="Videoyu kapat"
            >
              ×
            </button>

            <video
              poster="/videos/goldkozmos-tanitim-20261011-poster.jpg"
              autoPlay
              playsInline
              controls
              preload="metadata"
              onEnded={() => setHeroVideoOpen(false)}
              aria-label="Özge Batıgün Goldkozmos tanıtım videosu"
            >
              <source
                src="/videos/goldkozmos-tanitim-20261011.mp4"
                type="video/mp4"
              />
              Tarayıcınız video etiketini desteklemiyor.
            </video>
          </div>
        </div>,
        document.body,
      ) : null}
    </main>
  );
}
