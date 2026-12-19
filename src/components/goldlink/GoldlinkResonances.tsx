"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { resonances } from "../../app/calismalar/resonance-options";
import { goldlinkLoveStory } from "./goldlink-love-content";
import { APPOINTMENT_WHATSAPP_URL } from "../../lib/appointments";
import s from "./GoldlinkResonances.module.css";

const stories: Record<string, typeof goldlinkLoveStory> = { ask: goldlinkLoveStory };
type LoveReadingService = { type: string; title: string; description: string; popup: string; href: string; image: string; alt: string; price?: string; duration?: string; offers?: { title: string; options: string[] }[]; detailsTitle?: string; details?: string[] };
const loveReadingServices: LoveReadingService[] = [
  { type: "ebook", title: "Aşk Manifestosu", description: "Aşkı bilinçli seçimlerle kurmak için 150 sayfalık dijital yol arkadaşın.", popup: "Geçmiş ilişkiler, tekrar eden senaryolar, sınırlar, flört dinamikleri ve sana iyi gelen ilişkiyi seçmek üzerine hazırlanmış dijital GoldBook. Kendi ilişki örüntülerini fark et, sınırlarını güçlendir ve aşk hayatına daha bilinçli yaklaş.", href: "https://www.shopier.com/goldkozmos/47631093", image: "/goldbook/ask-manifestosu-gold.webp", alt: "Aşk Manifestosu dijital GoldBook kapağı", duration: "Dijital GoldBook · 150 sayfa · PDF", price: "300 TL", detailsTitle: "Kitabın içinde", details: ["Aşk ihtiyacını seçime taşımak", "Tekrarlayan ilişki döngülerini görmek", "Flörtte kendi merkezini korumak", "Gerçek ilgiyi ayırt etmek"] },
  { type: "tarot", title: "Aşk Tarotu", description: "Aşk ve ilişkiler üzerine kişisel tarot açılımı.", popup: "Aşk hayatındaki sorularını ve ilişkinde merak ettiğin konuları tarot kartlarının sembolleri üzerinden birlikte ele alırız. Partnerinle arandaki dinamiklere, karşılıklı duygulara, iletişime ve ilişkinin önündeki olası gelişmelere bakarız. Yorum; paylaştığın sorular ve kartların sembolik dili üzerinden kişiye özel hazırlanır.", href: "https://www.shopier.com/goldkozmos", image: "/images/services/tarot-yazisiz-altin.webp", alt: "Ay ve yıldız sembollü tarot kartlarını tutan eller", offers: [
    { title: "Sesli aşk görüşmesi", options: ["25 dk · 1.000 TL", "50 dk · 1.600 TL"] },
    { title: "Görüntülü aşk görüşmesi", options: ["25 dk · 1.400 TL", "50 dk · 2.000 TL"] },
    { title: "Aşk açılımları · 5 soru", options: ["İlişki dinamiği · 600 TL", "Partnerinin duyguları · 600 TL", "Ayrılık sonrası yolun · 600 TL", "Aşk döngülerin · 600 TL"] },
    { title: "Mini aşk açılımı", options: ["2 soru · 250 TL", "3 soru · 400 TL"] },
    { title: "Hızlı aşk açılımı", options: ["1.300 TL"] },
  ] },
  { type: "numeroloji", title: "Aşk Numerolojisi", description: "İsim ve doğum tarihinle aşk sayı haritanı keşfet.", popup: "İsim ve doğum tarihinden hesaplanan sayı haritanı aşk ve ilişkiler üzerinden yorumluyoruz. Yakınlık ve iletişim biçimin, duygusal ihtiyaçların, partnerinle arandaki uyum ve tekrar eden ilişki temaları bu çalışmanın odağında.", href: "https://www.shopier.com/goldkozmos/49869585", image: "/images/services/numeroloji-yazisiz-altin.webp", alt: "Işıyan kalbin çevresinde 1’den 9’a uzanan numeroloji çarkı", duration: "Kişiye özel dijital analiz", price: "700 TL", detailsTitle: "Aşk numerolojisi analizinde", details: ["İlişkide nasıl bağ kurduğun ve kendini nasıl ifade ettiğin", "Aşkta önem verdiğin ihtiyaçlar ve ilişki eğilimlerin", "Partnerinle arandaki sayısal uyum ve farklılıklar", "Tekrarlayan ilişki döngülerinin haritandaki karşılığı"] },
  { type: "sarkac", title: "Aşk Sarkaç Uyumlaması", description: "Kalp çakrasına odaklı, niyet temelli sarkaç çalışması.", popup: "Önce aşk ve ilişkine dair sorularını dinliyor, kalp çakrasına odaklanıyoruz. Ardından sarkacını aşk alanındaki ihtiyacına göre uyumluyoruz. Sen niyetini kurduğunda sarkaç kendi ekseninde dönmeye başlıyor; bu dönüş, ilişkinde biriken blokajların ve negatiflerin iptali çalışmasına eşlik ediyor.", href: "https://www.shopier.com/goldkozmos/50313534", image: "/images/services/ask-sarkac-gold.webp", alt: "Aşk niyeti çemberi üzerinde tutulan gül kuvars sarkaç", price: "1.000 TL", duration: "30 dakika", detailsTitle: "Çalışma nasıl ilerliyor?", details: ["Aşk ve ilişkinle ilgili sorularını konuşur, odaklanacağın ihtiyacı belirleriz", "Kalp çakrasına odaklanarak sarkacını aşk alanın için uyumlarız", "Bırakmak istediğin konuya yönelik niyetini kendi sözlerinle ifade edersin", "Sarkaç kendi ekseninde dönmeye başlar ve iptal çalışması tamamlanır"] },
];

function whatsapp(service: string, option: string) { const url = new URL(APPOINTMENT_WHATSAPP_URL); url.searchParams.set("text", `Merhaba Özge Hanım, GoldLink üzerinden ${service} çalışmasını inceledim. ${option} için randevu almak istiyorum. Uygun gün ve katılım ayrıntılarını birlikte belirleyebilir miyiz?`); return url.toString(); }
export default function GoldlinkResonances({ home = false, standalone = false }: { home?: boolean; standalone?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null), opener = useRef<HTMLElement | null>(null);
  const readingDialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [selectedReading, setSelectedReading] = useState<string | null>(null);
  const item = resonances.find(event => event.id === selected), story = selected ? stories[selected] : null;
  const pack = item?.sessions[0];
  const reading = loveReadingServices.find(service => service.type === selectedReading);
  useEffect(() => { if (reading) readingDialog.current?.showModal(); }, [reading]);
  function open(id: string, target: HTMLElement) { opener.current = target; setSelected(id); dialog.current?.showModal(); requestAnimationFrame(() => { if(dialog.current) dialog.current.scrollTop = 0; }); }
  function openReading(type: string, target: HTMLElement) { opener.current = target; setSelectedReading(type); }
  return <section id={home || standalone ? "birebir-calismalar" : undefined} className={`${s.section} ${home || standalone ? s.homeSection : ""}`} aria-labelledby="goldlink-personal-title"><header data-goldlink-reveal><p>BİREBİR ÇALIŞMALAR</p>{standalone ? <h1 id="goldlink-personal-title">Online birebir çalışmalar</h1> : <h2 id="goldlink-personal-title">Online birebir çalışmalar</h2>}</header>
    {loveReadingServices.filter(service => service.type === "ebook").map(service => <button type="button" data-goldlink-reveal data-goldlink-card data-reading-service={service.type} onClick={e=>openReading(service.type,e.currentTarget)} className={`${s.readingService} ${s.ebookService}`} key={service.type} aria-haspopup="dialog">
      <span className={s.readingServiceArt}><Image src={service.image} alt={service.alt} width={76} height={76} sizes="76px" /></span>
      <span className={s.readingServiceCopy}><span className={s.featureEyebrow}>E-KİTABIM · DİJİTAL GOLDBOOK</span><strong>{service.title}</strong><span>{service.description}</span><small className={s.ebookPrice}>{service.price} · PDF</small></span>
      <span className={s.readingServiceArrow} aria-hidden="true">↗</span>
    </button>)}
    <div className={s.cards}>{resonances.filter(item => stories[item.id]).map(item => <button data-goldlink-reveal data-goldlink-card type="button" className={`${s.card} ${s[item.id]} ${item.id === "ask" ? s.goldlinkFeature : ""}`} key={item.id} onClick={e=>open(item.id,e.currentTarget)} aria-haspopup="dialog">
      <span className={s.art}><Image src={item.image} alt="" width={84} height={84} sizes="84px" /></span>
      <span className={s.copy}><span className={s.featureEyebrow}>AŞK REZONANSI · ONLINE BİREBİR</span><strong className={s.name}>{item.name}</strong><span className={s.cardSubtitle}>{stories[item.id].subtitle}</span></span><span data-goldlink-arrow className={s.cardArrow} aria-hidden="true">↗</span>
    </button>)}</div>
    <div className={s.loveReadingServices} aria-label="Aşk ve ilişki odağındaki diğer birebir çalışmalar">
      {loveReadingServices.filter(service => service.type !== "ebook").map(service => <button type="button" data-goldlink-reveal data-goldlink-card data-reading-service={service.type} onClick={e=>openReading(service.type,e.currentTarget)} className={s.readingService} key={service.href} aria-haspopup="dialog">
        <span className={s.readingServiceArt}><Image src={service.image} alt={service.alt} width={76} height={76} sizes="76px" /></span>
        <span className={s.readingServiceCopy}><strong>{service.title}</strong><span>{service.description}</span></span>
        <span className={s.readingServiceArrow} aria-hidden="true">↗</span>
      </button>)}
    </div>
    <dialog ref={readingDialog} className={s.dialog} aria-labelledby="reading-service-title" onClose={()=>{setSelectedReading(null); opener.current?.focus({preventScroll:true});}} onClick={e=>{if(e.target===e.currentTarget)readingDialog.current?.close();}}>
      {reading && <><header className={s.dialogHead}><div><p>{reading.type === "ebook" ? "E-KİTAP · DİJİTAL GOLDBOOK" : "AŞK VE İLİŞKİ ODAĞINDA"}</p><h2 id="reading-service-title">{reading.title}</h2></div><button className={s.close} type="button" onClick={()=>readingDialog.current?.close()} aria-label="Çalışma penceresini kapat">×</button></header>
        <div className={s.book}>
          {reading.type === "ebook" && <div className={s.readingBookCover}><Image src={reading.image} alt={reading.alt} width={150} height={190} sizes="150px" /></div>}
          <p className={s.servicePopup}>{reading.popup}</p>
          {reading.offers && <section className={s.readingDetails} aria-label="Aşk Tarotu seçenekleri">
            <h3>Çalışma seçenekleri</h3>
            {reading.offers.map((offer) => <div className={s.readingOffer} key={offer.title}>
              <strong>{offer.title}</strong><ul>{offer.options.map((option) => <li key={option}>{option}</li>)}</ul>
            </div>)}
            <p>Görüşmeler sesli veya WhatsApp üzerinden görüntülü yapılır. Açılım türünü seçtikten sonra WhatsApp’tan bilgi alabilirsin.</p>
          </section>}
          {reading.details && <section className={s.readingDetails} aria-label={reading.detailsTitle}>
            <h3>{reading.detailsTitle}</h3><ul>{reading.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          </section>}
          {reading.duration && reading.price && <p className={s.servicePrice}>{reading.duration} · {reading.price}</p>}
          {reading.type === "tarot"
            ? <a className={s.serviceAction} href={whatsapp("Aşk Tarotu", "görüşme veya açılım seçenekleri hakkında bilgi")} target="_blank" rel="noopener noreferrer">WhatsApp’tan ilet <span aria-hidden="true">↗</span></a>
            : <a className={s.serviceAction} href={reading.href} target="_blank" rel="noopener noreferrer">{reading.type === "ebook" ? "E-kitabı Shopier’den satın al · 300 TL" : "Shopier’den satın al"} <span aria-hidden="true">↗</span></a>}
        </div></>}
    </dialog>
    <dialog ref={dialog} className={`${s.dialog} ${selected ? s[selected] : ""}`} aria-labelledby="personal-story-title" onClose={()=>opener.current?.focus({preventScroll:true})}>
      {item && story && pack && <><header className={s.dialogHead}><div><h2 id="personal-story-title">{item.name}</h2></div><button className={s.close} onClick={()=>dialog.current?.close()} aria-label="Çalışma detayını kapat" autoFocus>×</button></header>
      <div className={s.book}>
        <p className={s.loveEyebrow}>AŞKTA REHBER ARIYORSAN, AŞK REZONANSI SENİN İÇİN</p>
        <h3 className={s.loveTitle}>Bu çalışmada neleri ele alıyoruz?</h3>
        <p className={s.loveIntro}>{story.intro}</p>
        {story.focusAreas && <ul className={s.focusAreas}>{story.focusAreas.map(area=><li key={area.title}><strong>{area.title}</strong><span>{area.body}</span></li>)}</ul>}
        <h3>Neden 5 gün?</h3><p>Program 5 gün sürer; her gün 80 dakika görüşürüz. Daha uzun bir çalışmaya ihtiyaç olup olmadığını birlikte değerlendiririz.</p>
        <p className={s.closingNote}>Çalışma partner, evlilik veya kalıcı ilişki garantisi vermez.</p>
        <p className={s.closingNote}>{story.closing}</p>
        <h3 className={s.feesTitle}>5 günlük program ve ücret</h3>
      <div className={s.offers}>
        <section className={`${s.offer} ${s.packageOffer}`}>
          <p className={s.offerEyebrow}>5 GÜNLÜK YOĞUN ÇALIŞMA · AŞK VE İLİŞKİ ODAĞINDA</p><h3>{pack?.name}</h3>
          <dl className={s.offerFacts}><div><dt>Program</dt><dd>{pack.duration}</dd><small>Art arda 5 gün · Toplam 400 dakika</small></div><div><dt>Toplam program ücreti</dt><dd className={`${s.offerAmount} ${s.offerDiscount}`}><s>{pack.regularPrice}</s><span>İNDİRİMLİ FİYAT</span><strong>{pack.price}</strong></dd><small>5 günün tamamı için</small></div></dl>
          <p>Her gün 80 dakikalık birebir görüşme ve ihtiyacına göre şekillenen çalışma.</p>
          <a href={pack.shopierUrl} data-shopier-context="appointment" aria-label="5 Günlük Yoğun Çalışma için Shopier ödeme penceresini aç">Shopier’de öde · {pack.price} <span aria-hidden="true">↗</span></a>
        </section>
      </div>
      </div></>}
    </dialog>
  </section>;
}
