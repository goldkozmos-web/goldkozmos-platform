"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { resonances } from "../../app/calismalar/resonance-options";
import { goldlinkLoveStory } from "../goldlink/goldlink-love-content";
import s from "./home-resonance-feature.module.css";

type WorkId = "ask" | "tarot" | "numeroloji" | "sarkac";
type WorkSection = { title: string; body?: string; points?: string[] };
type PriceOption = { name: string; price: string; regularPrice?: string; note?: string; message: string; href?: string };
type WorkDetail = { title: string; image: string; alt: string; eyebrow: string; intro?: string; sections: WorkSection[]; prices: PriceOption[]; note?: string };

const workDetails: Record<WorkId, WorkDetail> = {
  ask: {
    title: "Aşk Rezonansı",
    image: "/images/calismalar-rezonans/v2/ask-rezonansi-kalp.webp",
    alt: "Kalbine odaklanmış bir kadın ve göğsünde parlayan altın ışık halkaları.",
    eyebrow: "BİREBİR KOZMİK ENERJİ ÇALIŞMASI · AŞK VE İLİŞKİLER",
    intro: "",
    sections: [
      { title: "Bu çalışmada neleri ele alıyoruz?", body: "Önce seni ve yaşadığın ilişki deneyimini dinlerim. Bugün en çok hangi konunun ağır geldiğini birlikte netleştirir, çalışmanın odağını buna göre belirleriz. Görüşme boyunca seni zorlayan örüntüleri konuşur; ardından seçtiğimiz niyet doğrultusunda kozmik enerji çalışmasına geçeriz.", points: [
        "Ayrılık sonrası yas ve geçmiş bağlar: özlem, öfke, kırgınlık ve tamamlanmamışlık hissi",
        "Özdeğer, ihtiyaçlar ve sınırlar: kendi isteklerini dile getirmek ve ilişkide kendine yer açmak",
        "Güven, yakınlık ve sevgi alışverişi: incinme korkusu, güven ve karşılıklılık",
        "Dişil-eril denge ve kalp alanı: alma-verme, kabul etme ve duygusal açıklık",
      ] },
    ],
    prices: [
      { name: "5 Günlük Yoğun Çalışma", price: "7.000 TL", regularPrice: "10.000 TL", note: "5 gün × 80 dakika · toplam 400 dakika · indirimli fiyat", message: "Aşk Rezonansı 5 Günlük Yoğun Çalışma, 5 gün x 80 dakika, indirimli fiyat 7.000 TL", href: "https://www.shopier.com/goldkozmos/51495859" },
    ],
    note: "Tek görüşme, uzun süredir tekrar eden her konuyu ele almak için yeterli olmayabilir. Beş gün boyunca her günün deneyimini değerlendirir, odağı ihtiyacına göre birlikte belirleriz.",
  },
  tarot: {
    title: "Aşk Tarotu",
    image: "/images/services/tarot-yazisiz-altin.webp",
    alt: "Ay ve yıldız sembollü tarot kartlarını tutan eller, altın ışıklı bir fonda",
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
      { name: "25 dk sesli aşk görüşmesi", price: "1.000 TL", message: "Aşk Tarotu 25 dakika sesli danışmanlık, 1.000 TL" },
      { name: "50 dk sesli aşk görüşmesi", price: "1.600 TL", message: "Aşk Tarotu 50 dakika sesli danışmanlık, 1.600 TL" },
      { name: "25 dk görüntülü aşk görüşmesi", price: "1.400 TL", message: "Aşk Tarotu 25 dakika görüntülü danışmanlık, 1.400 TL" },
      { name: "50 dk görüntülü aşk görüşmesi", price: "2.000 TL", message: "Aşk Tarotu 50 dakika görüntülü danışmanlık, 2.000 TL" },
      { name: "Aşk açılımı · 5 soru", price: "600 TL", note: "İlişki dinamiği, partnerinin duyguları, ayrılık sonrası yolun veya aşk döngülerin", message: "Aşk Tarotu 5 soruluk açılım, 600 TL" },
      { name: "Mini aşk açılımı · 3 soru", price: "400 TL", message: "Aşk Tarotu mini açılım, 3 soru, 400 TL" },
      { name: "Mini aşk açılımı · 2 soru", price: "250 TL", message: "Aşk Tarotu mini açılım, 2 soru, 250 TL" },
      { name: "Hızlı aşk bakımı", price: "1.300 TL", message: "Aşk Tarotu hızlı bakım, 1.300 TL" },
    ],
    note: "Yorum, kartların sembolik dili ve paylaştığın sorular üzerinden kişiye özel hazırlanır.",
  },
  numeroloji: {
    title: "Aşk Numerolojisi",
    image: "/images/services/numeroloji-yazisiz-altin.webp",
    alt: "Işıyan kalbin çevresinde 1’den 9’a uzanan numeroloji çarkı",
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
    image: "/images/services/ask-sarkac-gold.webp",
    alt: "Altın ışıklı aşk niyeti çemberinin üzerinde tutulan gül kuvars sarkaç",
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

const carouselWorks: WorkId[] = ["ask", "tarot", "numeroloji", "sarkac"];

function bookingHref(message: string) {
  return `https://wa.me/905054722153?text=${encodeURIComponent(`Merhaba Özge Hanım, ${message} için bilgi ve randevu almak istiyorum. Uygun gün ve saati birlikte belirleyebilir miyiz?`)}`;
}

export default function HomeResonanceCarousel() {
  const [activeWork, setActiveWork] = useState<WorkId | null>(null);
  const [featuredWorkIndex, setFeaturedWorkIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [shopierOpen, setShopierOpen] = useState(false);
  const [shopierProduct, setShopierProduct] = useState<{ title: string; href: string } | null>(null);
  const love = resonances.find((item) => item.id === "ask");

  useEffect(() => {
    if (carouselPaused || activeWork || envelopeOpen || shopierOpen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setFeaturedWorkIndex((current) => (current + 1) % carouselWorks.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [carouselPaused, activeWork, envelopeOpen, shopierOpen]);

  useEffect(() => {
    if (!activeWork && !envelopeOpen && !shopierOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousModalFlag = document.body.dataset.homeWorkModalOpen;
    document.body.dataset.homeWorkModalOpen = "true";
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (shopierOpen) setShopierOpen(false);
        else if (activeWork) setActiveWork(null);
        else setEnvelopeOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousModalFlag === undefined) delete document.body.dataset.homeWorkModalOpen;
      else document.body.dataset.homeWorkModalOpen = previousModalFlag;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeWork, envelopeOpen, shopierOpen]);

  if (!love) return null;

  return (
    <section className={s.section} id="birebir-calismalar" aria-labelledby="home-love-title">
      <article className={s.card}>
        <p className={s.eyebrow}>BİREBİR ÇALIŞMA</p>
        <div className={s.art} role="region" aria-label="Çalışmaları görsellerle keşfet" onMouseEnter={() => setCarouselPaused(true)} onMouseLeave={() => setCarouselPaused(false)} onFocusCapture={() => setCarouselPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setCarouselPaused(false); }}>
          {([-1, 0, 1] as const).map((offset) => {
            const index = (featuredWorkIndex + offset + carouselWorks.length) % carouselWorks.length;
            const id = carouselWorks[index];
            const work = workDetails[id];
            const position = offset === 0 ? s.artCardCenter : offset < 0 ? s.artCardLeft : s.artCardRight;
            return (
              <button key={id} type="button" className={`${s.artCard} ${position}`} onClick={() => { if (id === "ask") setEnvelopeOpen(true); else setActiveWork(id); }} aria-label={`${work.title} çalışmasının ayrıntılarını aç`}>
                <Image src={work.image} alt={work.alt} fill sizes="(max-width: 650px) 46vw, 260px" />
                <span className={s.artTitle}>{work.title}</span>
              </button>
            );
          })}
          <div className={s.artControls} role="group" aria-label="Çalışma görselini seç">
            {carouselWorks.map((id, index) => (
              <button key={id} type="button" className={featuredWorkIndex === index ? s.artControlActive : s.artControl} onClick={() => setFeaturedWorkIndex(index)} aria-label={`${workDetails[id].title} görselini göster`} aria-pressed={featuredWorkIndex === index} />
            ))}
          </div>
        </div>
        <div className={s.content}>
          <h2 id="home-love-title">Aşk Rezonansı</h2>
          <p className={s.subtitle}>{goldlinkLoveStory.subtitle}</p>
          <p className={s.intro}>Aşkın içinde yaşadığın döngülere, ilişkinde taşıdığın duygulara ve yeniden kendine yaklaşma ihtiyacına birlikte alan açalım.</p>
          <button className={s.cta} type="button" onClick={() => setEnvelopeOpen(true)} aria-haspopup="dialog">
            <span className={s.inviteSeal} aria-hidden="true">✦</span>
            <span>Aşk Rezonansı çalışmasını incele</span>
            <span className={s.inviteArrow} aria-hidden="true">↗</span>
          </button>
        </div>
      </article>
      <section className={s.loveReadings} aria-labelledby="home-love-readings-title">
        <header>
          <p>AŞK VE İLİŞKİ ODAĞINDA</p>
          <h3 id="home-love-readings-title">Aşk ve ilişki için diğer çalışmalar</h3>
          <span>Tarot, numeroloji ve sarkaç uyumlaması; hepsi aşk ve ilişkiler odağında.</span>
        </header>
        <div className={s.readingCards}>
          <button type="button" onClick={() => setActiveWork("tarot")} className={s.readingCard}>
            <span className={s.readingArt} aria-hidden="true">
              <Image src="/images/services/tarot-yazisiz-altin.webp" alt="" fill sizes="(max-width: 600px) 76px, 84px" />
              <span className={s.readingNumber}>01</span>
            </span>
            <span className={s.readingCopy}><strong>Aşk Tarotu</strong><small>Kartların sembolleriyle ilişki dinamiklerine, duygularına ve aklındaki soruya bak.</small></span>
            <b aria-hidden="true">↗</b>
          </button>
          <button type="button" onClick={() => setActiveWork("numeroloji")} className={s.readingCard}>
            <span className={s.readingArt} aria-hidden="true">
              <Image src="/images/services/numeroloji-yazisiz-altin.webp" alt="" fill sizes="(max-width: 600px) 76px, 84px" />
              <span className={s.readingNumber}>02</span>
            </span>
            <span className={s.readingCopy}><strong>Aşk Numerolojisi</strong><small>Sayı haritandan yola çıkarak ilişkideki ihtiyaçlarını ve tekrar eden eğilimlerini keşfet.</small></span>
            <b aria-hidden="true">↗</b>
          </button>
          <button type="button" onClick={() => setActiveWork("sarkac")} className={s.readingCard}>
            <span className={s.readingArt} aria-hidden="true">
              <Image src="/images/services/ask-sarkac-gold.webp" alt="" fill sizes="(max-width: 600px) 76px, 84px" />
              <span className={s.readingNumber}>03</span>
            </span>
            <span className={s.readingCopy}><strong>Aşk Sarkaç Uyumlaması</strong><small>Kalp çakrasına odaklanarak aşk alanındaki niyetini sarkaçla uyumla.</small></span>
            <b aria-hidden="true">↗</b>
          </button>
        </div>
      </section>
      {envelopeOpen && createPortal((
        <div className={s.modalBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) setEnvelopeOpen(false); }}>
          <section className={s.modal} role="dialog" aria-modal="true" aria-labelledby="love-envelope-title">
            <button type="button" className={s.modalClose} onClick={() => setEnvelopeOpen(false)} aria-label="Pencereyi kapat">×</button>
            <div className={s.modalArt}>
              <Image src={love.image} alt="Kalbine odaklanmış bir kadın ve göğsünde parlayan altın ışık halkaları." fill sizes="(max-width: 700px) 100vw, 920px" />
              <span>BİREBİR KOZMİK ENERJİ ÇALIŞMASI · AŞK VE İLİŞKİLER</span>
            </div>
            <div className={s.modalContent}>
              <p className={s.eyebrow}>GOLDKOZMOS · 5 GÜNLÜK YOĞUN ÇALIŞMA</p>
              <h2 id="love-envelope-title">Aşkta kendine yeni bir alan aç.</h2>
              <p className={s.modalDescription}>İlişki hikâyeni ve bugün en çok ihtiyaç duyduğun alanı birlikte ele alıyoruz. Beş gün boyunca her gün 80 dakikalık birebir görüşmeyle adım adım ilerliyoruz.</p>
              <section className={s.detailSection}>
                <h3>Beş günde ele aldıklarımız</h3>
                <ol className={s.envelopeTopics}>
                  <li><b>01</b><span><strong>Ayrılık yası ve geçmiş bağlar</strong><small>Özlem, kırgınlık ve tamamlanmamışlık hissi.</small></span></li>
                  <li><b>02</b><span><strong>Özdeğer, ihtiyaçlar ve sınırlar</strong><small>İlişkide kendine yer açmak ve ihtiyaçlarını ifade etmek.</small></span></li>
                  <li><b>03</b><span><strong>Güven, yakınlık ve sevgi alışverişi</strong><small>İlişkide karşılıklılık ve güven ihtiyacı.</small></span></li>
                  <li><b>04</b><span><strong>Dişil-eril denge ve kalp alanı</strong><small>Alma-verme, kabul ve duygusal açıklık.</small></span></li>
                  <li><b>05</b><span><strong>Enerjisel arınma ve koruma</strong><small>Kalp alanını zorlayan yükleri ve niyetleri ele almak.</small></span></li>
                  <li><b>06</b><span><strong>Aileden gelen ilişki örüntüleri</strong><small>Tekrarlayan bağ ve ilişki döngülerini fark etmek.</small></span></li>
                  <li><b>07</b><span><strong>Aşk alanında yeni bir başlangıç</strong><small>Arınan alanda sevgiye ve yeni ihtimallere yer açmak.</small></span></li>
                </ol>
              </section>
              <div className={s.envelopeMetrics}>
                <span>Program<strong>5 gün × 80 dakika</strong></span>
                <span>Toplam süre<strong>400 dakika</strong></span>
              </div>
              <div className={s.envelopePrice}>
                <span><s>10.000 TL</s><small>İNDİRİMLİ PROGRAM ÜCRETİ</small></span>
                <strong>7.000 TL</strong>
              </div>
              <button type="button" className={s.envelopePurchase} onClick={() => { setShopierProduct({ title: "Aşk Rezonansı", href: "https://www.shopier.com/goldkozmos/51495859" }); setShopierOpen(true); }}>
                Shopier’de satın al <span aria-hidden="true">↗</span>
              </button>
              <a className={s.envelopeWhatsapp} href={bookingHref("Aşk Rezonansı 5 günlük yoğun çalışma")} target="_blank" rel="noopener noreferrer">
                WhatsApp’ta bilgi al <span aria-hidden="true">↗</span>
              </a>
              <p className={s.envelopeDisclaimer}>Spiritüel enerji çalışmasıdır; tıbbi veya psikolojik tedavinin yerine geçmez.</p>
            </div>
          </section>
        </div>
      ), document.body)}
      {activeWork && (() => {
        const detail = workDetails[activeWork];
        return createPortal((
          <div className={s.modalBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveWork(null); }}>
            <section className={s.modal} role="dialog" aria-modal="true" aria-labelledby="home-work-dialog-title">
              <button type="button" className={s.modalClose} onClick={() => setActiveWork(null)} aria-label="Pencereyi kapat">×</button>
              <div className={s.modalArt}>
                <Image src={detail.image} alt={detail.alt} fill sizes="(max-width: 700px) 100vw, 920px" />
                <span>{detail.eyebrow}</span>
              </div>
              <div className={s.modalContent}>
                <p className={s.eyebrow}>GOLDKOZMOS · ONLINE BİREBİR ÇALIŞMALAR</p>
                <h2 id="home-work-dialog-title">{detail.title}</h2>
                {detail.intro && <p className={s.modalDescription}>{detail.intro}</p>}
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
                    <p>İhtiyacına uygun seçeneği belirle; WhatsApp mesajın seçtiğin çalışmayla hazır açılsın.</p>
                  </header>
                  <div className={s.priceOptions}>
                    {detail.prices.map((price) => (
                      <a className={s.priceOption} href={price.href || bookingHref(price.message)} key={price.name} target="_blank" rel="noopener noreferrer">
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
      {shopierOpen && createPortal((
        <div className={s.shopierBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) setShopierOpen(false); }}>
          <section className={s.shopierDialog} role="dialog" aria-modal="true" aria-labelledby="shopier-dialog-title">
            <header className={s.shopierHeader}>
              <div><p>GÜVENLİ ÖDEME · SHOPIER</p><h2 id="shopier-dialog-title">{shopierProduct?.title ?? "Shopier"}</h2></div>
              <button type="button" className={s.modalClose} onClick={() => setShopierOpen(false)} aria-label="Shopier penceresini kapat">×</button>
            </header>
            <iframe className={s.shopierFrame} src={shopierProduct?.href ?? "https://www.shopier.com/goldkozmos/51495859"} title={`${shopierProduct?.title ?? "Shopier"} için ödeme sayfası`} loading="eager" referrerPolicy="strict-origin-when-cross-origin" allow="payment *" />
            <p className={s.shopierFallback}>Shopier penceresi yüklenmezse <a href={shopierProduct?.href ?? "https://www.shopier.com/goldkozmos/51495859"} target="_blank" rel="noopener noreferrer">ödeme sayfasını yeni sekmede aç</a>.</p>
          </section>
        </div>
      ), document.body)}
    </section>
  );
}
