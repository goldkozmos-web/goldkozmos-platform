"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import s from "./home-resonance-feature.module.css";
import { onlineResonance } from "../../data/onlineResonance";

type WorkId = "kendilik" | "ask" | "iliski" | "tarot" | "numeroloji" | "sarkac";
type WorkSection = { title: string; body?: string; points?: string[] };
type PriceOption = { name: string; price: string; regularPrice?: string; note?: string; message: string; href?: string };
type WorkDetail = { title: string; image: string; alt: string; eyebrow: string; intro?: string; sections: WorkSection[]; prices: PriceOption[]; note?: string };

const workDetails: Record<WorkId, WorkDetail> = {
  kendilik: onlineResonance.kendilik,
  iliski: onlineResonance.iliski,
  ask: {
    title: "Aşk Rezonansı",
    image: onlineResonance.ask.image,
    alt: "Kalp alanında sıcak ışıkla aydınlanan kadın",
    eyebrow: "BİREBİR KOZMİK ENERJİ ÇALIŞMASI · AŞK VE İLİŞKİLER",
    intro: "Ana çalışma olan Kendilik Rezonansı bu programa dahildir. Görüşmeler WhatsApp üzerinden görüntülü gerçekleşir.",
    sections: [
      { title: "Bu çalışmada neleri ele alıyoruz?", body: "Önce seni ve yaşadığın ilişki deneyimini dinlerim. Bugün en çok hangi konunun ağır geldiğini birlikte netleştirir, çalışmanın odağını buna göre belirleriz. Görüşme boyunca seni zorlayan örüntüleri konuşur; ardından seçtiğimiz niyet doğrultusunda kozmik enerji çalışmasına geçeriz.", points: [
        "Ayrılık sonrası yas ve geçmiş bağlar: özlem, öfke, kırgınlık ve tamamlanmamışlık hissi",
        "Özdeğer, ihtiyaçlar ve sınırlar: kendi isteklerini dile getirmek ve ilişkide kendine yer açmak",
        "Aldatılma, geçmiş ilişkilerden kalan güven yaraları ve tamamlanmamış yasın bugünkü ilişkide kıskançlık, kontrol etme ihtiyacı veya güven kurmakta zorlanma olarak nasıl yansıyabildiğini fark etme",
        "Dişil-eril denge ve kalp alanı: alma-verme, kabul etme ve duygusal açıklık",
      ] },
    ],
    prices: onlineResonance.ask.prices,
    note: "Yoğun program beş gün sürer, her gün 80 dakikadır. Kendilik Rezonansı programa dahildir. Görüşmelerde ekran kaydı alınmaz.",
  },
  tarot: {
    title: "Aşk Tarotu",
    image: "/images/work-art/cinematic-v1/ask-tarotu.webp",
    alt: "Koyu kahve kadife üzerinde altın detaylı tarot kartları",
    eyebrow: "AŞK VE İLİŞKİLER ODAĞINDA KİŞİSEL TAROT YORUMU",
    intro: "Partnerinin bilinçaltındaki eğilimlere ve ilişkinizde görünmeyen dinamiklere kartların sembolleriyle bakalım; aranızdaki mevcut durumu, fark etmediğin noktaları ve önündeki olası gelişmeleri birlikte yorumlayalım. Aşk hayatında tekrarlayan döngüler, güven ve yakınlık, ayrılık sonrası duygular ya da yeni bir ilişkiye alan açamama üzerine aklındaki soruları açılıma taşı.",
    sections: [{ title: "Tarot açılımında neler konuşabiliriz?", points: [
      "Partnerinle arandaki bağ ve ilişkinin şu anki dinamiği",
      "Karşılıklı duygular, iletişim ve görünmeyen etkenler",
      "İlişkinin önündeki olası gelişmeler ve seçenekler",
      "Hayatına yeni bir partnerin girmesiyle ilgili beklentilerin ve bunu etkileyen örüntüler",
      "Aşk, ilişki, ayrılık ve yeniden yakınlaşma hakkında aklındaki sorular",
    ] }],
    prices: [
      { name: "Mini aşk açılımı · 2 soru", price: "250 TL", message: "Aşk Tarotu mini açılım, 2 soru, 250 TL" },
      { name: "Mini aşk açılımı · 3 soru", price: "400 TL", message: "Aşk Tarotu mini açılım, 3 soru, 400 TL" },
      { name: "Aşk açılımı · 5 soru", price: "600 TL", note: "İlişki dinamiği, partnerinin duyguları, ayrılık sonrası yolun veya aşk döngülerin", message: "Aşk Tarotu 5 soruluk açılım, 600 TL" },
      { name: "25 dk sesli aşk görüşmesi", price: "1.000 TL", message: "Aşk Tarotu 25 dakika sesli danışmanlık, 1.000 TL" },
      { name: "Hızlı aşk bakımı", price: "1.300 TL", message: "Aşk Tarotu hızlı bakım, 1.300 TL" },
      { name: "25 dk görüntülü aşk görüşmesi", price: "1.400 TL", message: "Aşk Tarotu 25 dakika görüntülü danışmanlık, 1.400 TL" },
      { name: "50 dk sesli aşk görüşmesi", price: "1.600 TL", message: "Aşk Tarotu 50 dakika sesli danışmanlık, 1.600 TL" },
      { name: "50 dk görüntülü aşk görüşmesi", price: "2.000 TL", message: "Aşk Tarotu 50 dakika görüntülü danışmanlık, 2.000 TL" },
    ],
    note: "Yorum, kartların sembolik dili ve paylaştığın sorular üzerinden kişiye özel hazırlanır.",
  },
  numeroloji: {
    title: "Aşk Numerolojisi",
    image: "/images/work-art/cinematic-v1/ask-numerolojisi.webp",
    alt: "Altın sayı çarkı ve pembe kuvars kalp",
    eyebrow: "İSİM VE DOĞUM TARİHİNDEN KİŞİSEL HARİTA",
    intro: "İsim ve doğum tarihinden hesaplanan sayı haritanı aşk ve ilişkiler üzerinden yorumluyoruz. Yakınlık ve iletişim biçimin, duygusal ihtiyaçların, partnerinle arandaki uyum ve tekrar eden ilişki temaları bu çalışmanın odağında.",
    sections: [{ title: "Aşk numerolojisi analizinde", points: [
      "İlişkide nasıl bağ kurduğunu ve kendini nasıl ifade ettiğini",
      "Aşkta önem verdiğin ihtiyaçları ve ilişki eğilimlerini",
      "Partnerinle arandaki sayısal uyum ve farklılıkları",
      "Tekrarlayan ilişki döngülerinin haritandaki karşılığını",
    ] }],
    prices: [{ name: "Aşk Numerolojisi Analizi", price: "700 TL", note: "Tek kişisel analiz · isim ve doğum tarihiyle hazırlanır", message: "Aşk Numerolojisi Analizi, 700 TL", href: "https://www.shopier.com/goldkozmos/49869585" }],
    note: "Bilgilerini paylaştıktan sonra aşk ve ilişki sayı haritan kişiye özel hazırlanır.",
  },
  sarkac: {
    title: "Aşk Sarkaç Uyumlaması",
    image: "/images/work-art/cinematic-v1/ask-sarkac.webp",
    alt: "Altın zincirden sarkan gül kuvars sarkaç",
    eyebrow: "KALP ÇAKRASI ODAKLI · 30 DAKİKA",
    intro: "Aşk ve ilişkine dair sorularını dinliyor, kalp çakrasına odaklanıyoruz. Sarkacı aşk alanındaki ihtiyacına göre uyumluyoruz. Sen niyetini kurduğunda sarkaç kendi ekseninde dönmeye başlıyor; bu dönüş, ilişkinde biriken blokaj ve negatifleri iptal etme çalışmasına eşlik ediyor.",
    sections: [{ title: "Çalışma nasıl ilerliyor?", points: [
      "Aşk ve ilişkinle ilgili sorularını konuşur, odaklanacağın ihtiyacı belirleriz",
      "Kalp çakrasına odaklanarak sarkacını aşk alanın için uyumlarız",
      "Aşk alanında bırakmak istediğin konuya yönelik niyetini kendi sözlerinle ifade edersin",
      "Niyetinle birlikte sarkaç kendi ekseninde dönmeye başlar ve iptal çalışması tamamlanır",
    ] }],
    prices: [{ name: "Kişisel sarkaç uyumlaması", price: "1.000 TL", note: "30 dakika · aşk ve ilişkiler odağında", message: "Aşk Sarkaç Uyumlaması, 30 dakika, 1.000 TL", href: "https://www.shopier.com/goldkozmos/50313534" }],
    note: "Niyetine örnek: “İlişkimde biriken tüm blokajları iptal ediyorum. Sevgili sarkacım, ilişkimde biriken tüm negatifleri iptal et.”",
  },
};

const carouselWorks: WorkId[] = ["kendilik", "ask", "iliski", "tarot", "numeroloji", "sarkac"];
const homeWorkChoices: Record<WorkId, { meta: string; description: string; price: string; format: string }> = {
  kendilik: { meta: onlineResonance.kendilik.eyebrow, description: onlineResonance.kendilik.intro, price: "1.800 TL’den başlayan", format: onlineResonance.kendilik.format },
  iliski: { meta: onlineResonance.iliski.eyebrow, description: onlineResonance.iliski.intro, price: "2.800 TL’den başlayan", format: onlineResonance.iliski.format },
  ask: { meta: "BİREBİR ÇALIŞMA · 5 GÜN × 80 DK · WHATSAPP ÜZERİNDEN GÖRÜNTÜLÜ", description: "Ayrılık sonrası yas ve aklından çıkmayan bağlardan mevcut ilişkide değer görmeme, duyulmama ve güven ihtiyacına kadar; tekrar eden yakınlaşma ve uzaklaşma döngülerini hikâyene göre ele alırız.", price: "7.500 TL", format: "5 gün · WhatsApp üzerinden görüntülü" },
  tarot: { meta: "KİŞİYE ÖZEL YORUM · ONLINE SESLİ / GÖRÜNTÜLÜ", description: "İlişkinin bugünkü dinamiğini, karşılıklı duyguları ve iletişimi merak ediyorsan sorularını birlikte açarız. Ayrılık, yeniden yakınlaşma veya yeni bir ilişkiye dair konular tarot sembolleri üzerinden yorumlanır.", price: "250 TL’den başlayan", format: "Online · sesli veya görüntülü" },
  numeroloji: { meta: "İSİM VE DOĞUM TARİHİ · DİJİTAL ANALİZ", description: "İsim ve doğum tarihinden hazırlanan aşk haritasında ilişki ihtiyaçlarını, iletişim biçimini ve yakınlık beklentilerini keşfet. Tekrar eden ilişki temalarını ve partnerinle sayısal uyum başlıklarını incele.", price: "700 TL", format: "Kişiye özel dijital analiz" },
  sarkac: { meta: "ONLINE BİREBİR · 30 DAKİKA", description: "Gül kuvars sarkaç eşliğinde aşk alanındaki niyetlerini, beklentilerini ve tereddütlerini ele alırız. İlişki enerjine odaklanıp kalp alanında denge ve farkındalık üzerine çalışırız.", price: "1.000 TL", format: "Online birebir · 30 dakika" },
};

function bookingHref(message: string) {
  return `https://wa.me/905054722153?text=${encodeURIComponent(`Merhaba Özge Hanım, ${message} için bilgi ve randevu almak istiyorum. Uygun gün ve saati birlikte belirleyebilir miyiz?`)}`;
}

export default function HomeResonanceCarousel() {
  const [featuredWorkIndex, setFeaturedWorkIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [activeWork, setActiveWork] = useState<WorkId | null>(null);
  const touchStartX = useRef<number | null>(null);
  const ignoreClick = useRef(false);

  useEffect(() => {
    if (carouselPaused || activeWork || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setFeaturedWorkIndex((current) => (current + 1) % carouselWorks.length), 4200);
    return () => window.clearInterval(timer);
  }, [carouselPaused, activeWork]);

  useEffect(() => {
    if (!activeWork) return;
    const previousOverflow = document.body.style.overflow;
    const previousModalFlag = document.body.dataset.homeWorkModalOpen;
    document.body.dataset.homeWorkModalOpen = "true";
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveWork(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousModalFlag === undefined) delete document.body.dataset.homeWorkModalOpen;
      else document.body.dataset.homeWorkModalOpen = previousModalFlag;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeWork]);

  return (
    <section className={s.section} id="birebir-calismalar" aria-labelledby="home-love-title">
      <header className={s.catalogHeading}>
        <p className={s.eyebrow}>ONLINE BİREBİR ÇALIŞMA ALANI</p>
        <h2 id="home-love-title">Birebir online çalışmalar</h2>
        <a href="/calismalar#rezonans-calismalari">Rezonans çalışmalarını keşfet →</a>
      </header>
      <div className={s.art} role="region" aria-label="Birebir çalışma kartlarını kaydırarak keşfet" onMouseEnter={() => setCarouselPaused(true)} onMouseLeave={() => setCarouselPaused(false)} onFocusCapture={() => setCarouselPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setCarouselPaused(false); }} onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => { if (touchStartX.current === null) return; const delta = event.changedTouches[0].clientX - touchStartX.current; touchStartX.current = null; if (Math.abs(delta) > 38) { setFeaturedWorkIndex((current) => (current + (delta < 0 ? 1 : -1) + carouselWorks.length) % carouselWorks.length); ignoreClick.current = true; window.setTimeout(() => { ignoreClick.current = false; }, 450); } }}>
        {([-1, 0, 1] as const).map((offset) => {
          const index = (featuredWorkIndex + offset + carouselWorks.length) % carouselWorks.length;
          const id = carouselWorks[index];
          const work = workDetails[id];
          const position = offset === 0 ? s.artCardCenter : offset < 0 ? s.artCardLeft : s.artCardRight;
          return <button key={id} type="button" className={`${s.artCard} ${position}`} onClick={() => { if (!ignoreClick.current) setActiveWork(id); }} aria-label={`${work.title}, ${homeWorkChoices[id].price}; detaylı incele`}>
            <span className={s.artCardVisual}><Image src={work.image} alt={work.alt} fill sizes="(max-width: 650px) 48vw, 300px" /><span className={s.artTitle}>{work.title}</span></span>
            <span className={s.artCardInfo}><span>{homeWorkChoices[id].description}</span><small className={s.artCardMeta}>{homeWorkChoices[id].format}</small><span><strong>{homeWorkChoices[id].price}</strong><b>Detaylı incele <i aria-hidden="true">↗</i></b></span></span>
          </button>;
        })}
        <div className={s.artControls} role="group" aria-label="Birebir çalışma kartı seç">
          {carouselWorks.map((id, index) => <button key={id} type="button" className={featuredWorkIndex === index ? s.artControlActive : s.artControl} onClick={() => setFeaturedWorkIndex(index)} aria-label={`${workDetails[id].title} görselini göster`} aria-pressed={featuredWorkIndex === index} />)}
        </div>
      </div>
      {activeWork && (() => {
        const detail = workDetails[activeWork];
        return createPortal((
          <div className={s.modalBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveWork(null); }}>
            <section className={s.modal} role="dialog" aria-modal="true" aria-labelledby="home-work-dialog-title">
              <button type="button" className={s.modalClose} onClick={() => setActiveWork(null)} aria-label="Pencereyi kapat">×</button>
              <div className={s.modalContent}>
                <header className={s.workDialogHeader}>
                  <Image className={s.workDialogAvatar} src={detail.image} alt={detail.alt} width={88} height={88} sizes="88px" />
                  <div><p className={s.eyebrow}>{homeWorkChoices[activeWork].meta}</p><h2 id="home-work-dialog-title">{detail.title}</h2></div>
                </header>
                <hr className={s.workDialogDivider} />
                <p className={s.modalDescription}>{detail.intro || homeWorkChoices[activeWork].description}</p>
                <div className={s.detailSections}>
                  {detail.sections.map((section) => (
                    <section className={s.detailSection} key={section.title}>
                      <h3>{section.title}</h3>
                      {section.body && <p>{section.body}</p>}
                      {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
                    </section>
                  ))}
                </div>
                <section className={s.detailPricing} aria-labelledby="home-work-prices-title">
                  <header>
                    <p className={s.eyebrow}>BİREBİR SEÇENEKLER</p>
                    <h3 id="home-work-prices-title">Ücret ve randevu</h3>
                  </header>
                  <div className={s.priceOptions}>
                    {detail.prices.map((price) => (
                      <a className={s.priceOption} href={price.href || bookingHref(price.message)} key={price.name} target="_blank" rel="noopener noreferrer" data-shopier-context={price.href ? "appointment" : undefined}>
                        <span><strong>{price.name}</strong>{price.note && <small>{price.note}</small>}</span>
                        <b>{price.regularPrice && <><s>{price.regularPrice}</s><small>İNDİRİMLİ FİYAT</small></>}<strong>{price.price}</strong><i aria-hidden="true">↗</i></b>
                      </a>
                    ))}
                  </div>
                </section>
                {detail.note && <p className={s.detailNote}>{detail.note}</p>}
              </div>
            </section>
          </div>
        ), document.body);
      })()}
    </section>
  );
}
