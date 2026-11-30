"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { resonances } from "../../app/calismalar/resonance-options";
import { goldlinkLoveStory } from "./goldlink-love-content";
import { APPOINTMENT_WHATSAPP_URL } from "../../lib/appointments";
import s from "./GoldlinkResonances.module.css";

const stories: Record<string, typeof goldlinkLoveStory> = { ask: goldlinkLoveStory };
const loveReadingServices = [
  { type: "tarot", title: "Aşk Tarotu", description: "Aşk ve ilişkiler üzerine kişisel tarot açılımı.", popup: "Aşk hayatındaki sorularını ve ilişkinde merak ettiğin konuları tarot kartlarının sembolleri üzerinden birlikte ele alırız. Partnerinle arandaki dinamikleri, göremediğin noktaları ve olası eğilimleri değerlendirmek için çalışma ayrıntılarını incele.", href: "/calismalar/tarot", image: "/images/services/tarot-yazisiz-altin.webp", alt: "Ay ve yıldız sembollü tarot kartlarını tutan eller" },
  { type: "numeroloji", title: "Aşk Numerolojisi", description: "İsim ve doğum tarihinle aşk sayı haritanı keşfet.", popup: "İsim ve doğum tarihinden hazırlanan kişisel sayı haritasıyla aşk ve ilişkilerindeki eğilimlere bakarız. İlişkideki ihtiyaçlarını ve tekrar eden temaları merak ediyorsan ayrıntıları incele.", href: "/calismalar/numeroloji", image: "/images/services/numeroloji-yazisiz-altin.webp", alt: "Işıyan kalbin çevresinde 1’den 9’a uzanan numeroloji çarkı" },
  { type: "sarkac", title: "Aşk Sarkaç Uyumlaması", description: "Kalp çakrasına odaklı, niyet temelli sarkaç çalışması.", popup: "Aşk ve ilişkinle ilgili sorularını dinler, kalp çakrasına odaklanırız. Sarkaç aşk alanındaki ihtiyacına göre uyumlanır; sen niyetini kendi sözlerinle kurduğunda dönüş hareketi, belirlediğin konuya yönelik iptal çalışmasına eşlik eder.", href: "/calismalar/sarkac", image: "/images/services/ask-sarkac-gold.webp", alt: "Aşk niyeti çemberi üzerinde tutulan gül kuvars sarkaç", price: "1.000 TL", duration: "30 dakika" },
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
    <div className={s.cards}>{resonances.filter(item => stories[item.id]).map(item => <button data-goldlink-reveal data-goldlink-card type="button" className={`${s.card} ${s[item.id]} ${item.id === "ask" ? s.goldlinkFeature : ""}`} key={item.id} onClick={e=>open(item.id,e.currentTarget)} aria-haspopup="dialog">
      <span className={s.art}><Image src={item.image} alt="" width={84} height={84} sizes="84px" /></span>
      <span className={s.copy}><span className={s.featureEyebrow}>AŞK REZONANSI · ONLINE BİREBİR</span><strong className={s.name}>{item.name}</strong><span className={s.cardSubtitle}>{stories[item.id].subtitle}</span></span><span data-goldlink-arrow className={s.cardArrow} aria-hidden="true">↗</span>
    </button>)}</div>
    <div className={s.loveReadingServices} aria-label="Aşk ve ilişki odağındaki diğer birebir çalışmalar">
      {loveReadingServices.map(service => <button type="button" data-goldlink-reveal data-goldlink-card data-reading-service={service.type} onClick={e=>openReading(service.type,e.currentTarget)} className={s.readingService} key={service.href} aria-haspopup="dialog">
        <span className={s.readingServiceArt}><Image src={service.image} alt={service.alt} width={76} height={76} sizes="76px" /></span>
        <span className={s.readingServiceCopy}><strong>{service.title}</strong><span>{service.description}</span></span>
        <span className={s.readingServiceArrow} aria-hidden="true">↗</span>
      </button>)}
    </div>
    <dialog ref={readingDialog} className={s.dialog} aria-labelledby="reading-service-title" onClose={()=>{setSelectedReading(null); opener.current?.focus({preventScroll:true});}} onClick={e=>{if(e.target===e.currentTarget)readingDialog.current?.close();}}>
      {reading && <><header className={s.dialogHead}><div><p>AŞK VE İLİŞKİ ODAĞINDA</p><h2 id="reading-service-title">{reading.title}</h2></div><button className={s.close} type="button" onClick={()=>readingDialog.current?.close()} aria-label="Çalışma penceresini kapat">×</button></header>
        <div className={s.book}><p className={s.servicePopup}>{reading.popup}</p>{reading.duration && reading.price && <p className={s.servicePrice}>{reading.duration} · {reading.price}</p>}<Link className={s.serviceAction} href={reading.href}>Çalışma sayfasını incele <span aria-hidden="true">↗</span></Link></div></>}
    </dialog>
    <dialog ref={dialog} className={`${s.dialog} ${selected ? s[selected] : ""}`} aria-labelledby="personal-story-title" onClose={()=>opener.current?.focus({preventScroll:true})}>
      {item && story && pack && <><header className={s.dialogHead}><div><h2 id="personal-story-title">{item.name}</h2></div><button className={s.close} onClick={()=>dialog.current?.close()} aria-label="Çalışma detayını kapat" autoFocus>×</button></header>
      <div className={s.book}>
        <p className={s.loveIntro}>{story.intro}</p>
        <section className={s.experiences}><h3>Bunları yaşıyor musun?</h3><ul>{story.experiences?.map(text=><li key={text}>{text}</li>)}</ul></section>
        <p className={s.suitability}>Bu anlattıklarımda kendini bulduysan, sana Aşk Rezonansı çalışmasını öneriyorum.</p>
        <h3>Çalışmanın içeriği</h3><p>{story.body}</p>{story.focusAreas && <ul className={s.focusAreas}>{story.focusAreas.map(area=><li key={area.title}><strong>{area.title}</strong><span>{area.body}</span></li>)}</ul>}
        <h3>Neden 5 gün?</h3><p>Tek bir görüşme, uzun süredir tekrar eden ilişki örüntülerini ve farklı ihtiyaçları ele almak için yeterli olmayabilir. Beş gün boyunca her gün 80 dakika ayırır; her görüşmede o gün öne çıkan ihtiyacı birlikte belirleyip adım adım ilerleriz.</p>
        <p className={s.loveSlogan}>Aşkta rehber arıyorsan, Aşk Rezonansı senin için.</p>
        <p className={s.closingNote}>{story.closing}</p>
        <h3 className={s.feesTitle}>5 günlük program ve ücret</h3>
      <div className={s.offers}>
        <section className={`${s.offer} ${s.packageOffer}`}>
          <p className={s.offerEyebrow}>5 GÜNLÜK YOĞUN ÇALIŞMA · AŞK VE İLİŞKİ ODAĞINDA</p><h3>{pack?.name}</h3>
          <dl className={s.offerFacts}><div><dt>Program</dt><dd>{pack.duration}</dd><small>Art arda 5 gün · Toplam 400 dakika</small></div><div><dt>Toplam program ücreti</dt><dd className={`${s.offerAmount} ${s.offerDiscount}`}><s>{pack.regularPrice}</s><span>İNDİRİMLİ FİYAT</span><strong>{pack.price}</strong></dd><small>5 günün tamamı için</small></div></dl>
          <p>Her gün 80 dakikalık birebir görüşme ve ihtiyacına göre şekillenen çalışma.</p>
          <a href={pack.shopierUrl} aria-label="5 Günlük Yoğun Çalışma için Shopier ödeme penceresini aç">Shopier’de öde · {pack.price} <span aria-hidden="true">↗</span></a>
        </section>
      </div>
      </div></>}
    </dialog>
  </section>;
}
