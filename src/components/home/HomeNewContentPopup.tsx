"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatGroupEventDate, formatGroupEventTime, groupEvents } from "../../data/groupEvents";
import styles from "./HomeNewContentPopup.module.css";

const recentContent = [
  {
    id: "goldblog",
    eyebrow: "GOLDBLOG · YENİ YAZILAR",
    title: "Blog yazıları",
    description: "Aşk, ilişkiler ve kendine dönüş üzerine yeni yazıları keşfet.",
    image: "/images/home-spotlight/goldblog-modern.webp",
    alt: "GoldBlog yazılarını temsil eden editoryal görsel",
    href: "/goldblog",
  },
  {
    id: "new-works",
    eyebrow: "GOLDKOZMOS · YENİ ÇALIŞMALAR",
    title: "Yeni çalışmalar",
    description: "Sana uygun birebir ve enerji çalışmalarına göz at.",
    image: "/images/calismalar-rezonans/v2/ask-rezonansi-kalp.webp",
    alt: "Aşk Rezonansı çalışmasını temsil eden görsel",
    href: "/calismalar",
  },
  {
    id: "goldfrekans",
    eyebrow: "GOLDFREKANS · YENİ MÜZİKLER",
    title: "Müzikler",
    description: "Meditasyon ve doğa sesleriyle dinleme alanını keşfet.",
    image: "/images/platform/goldfrekans-premium.webp",
    alt: "GoldFrekans dinleme alanı görseli",
    href: "/goldfrekans",
  },
] as const;

const seenSignatureKey = "goldkozmos-home-new-content-seen-v2";

export default function HomeNewContentPopup() {
  const dialog = useRef<HTMLDialogElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [now, setNow] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => setNow(Date.now()), []);

  const activeGroups = groupEvents
    .filter(event => now > 0 && Date.parse(event.startsAt) > now)
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const cards = [
    ...activeGroups.map(event => ({
      id: `group-${event.id}`,
      eyebrow: "AKTİF GRUP ÇALIŞMASI",
      title: event.title,
      description: event.purpose,
      image: event.cover?.src ?? "/images/group-events/collective-work-update-v1.webp",
      alt: event.cover?.alt ?? `${event.title} grup çalışması görseli`,
      href: "/etkinlikler",
      date: `${formatGroupEventDate(event.startsAt)} · ${formatGroupEventTime(event.startsAt)}`,
    })),
    ...recentContent,
  ];
  const signature = cards.map(card => card.id).join("|");
  const currentIndex = activeIndex % cards.length;

  useEffect(() => {
    try {
      if (window.localStorage.getItem(seenSignatureKey) === signature) return;
    } catch { /* The dialog can still be dismissed when storage is unavailable. */ }
    const timer = window.setTimeout(() => dialog.current?.showModal(), 1800);
    return () => window.clearTimeout(timer);
  }, [signature]);

  useEffect(() => {
    if (paused || cards.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActiveIndex(index => (index + 1) % cards.length), 4500);
    return () => window.clearInterval(timer);
  }, [cards.length, paused]);

  function dismiss() {
    try { window.localStorage.setItem(seenSignatureKey, signature); } catch { /* Keep the close action available without storage. */ }
    dialog.current?.close();
  }

  function changeSlide(direction: -1 | 1) {
    setActiveIndex(index => (index + direction + cards.length) % cards.length);
  }

  function handleSwipe(endX: number) {
    const startX = touchStartX.current;
    touchStartX.current = null;
    if (startX == null || Math.abs(endX - startX) < 38) return;
    changeSlide(endX < startX ? 1 : -1);
  }

  const visibleCards = [-1, 0, 1].map(offset => {
    const index = (currentIndex + offset + cards.length) % cards.length;
    return { offset, card: cards[index], index };
  });

  return <dialog ref={dialog} className={styles.dialog} aria-labelledby="home-new-content-title" onClose={() => {
    try { window.localStorage.setItem(seenSignatureKey, signature); } catch { /* Optional persistence. */ }
  }}>
    <div className={styles.panel}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>GOLDKOZMOS · KEŞFET</p>
          <h2 id="home-new-content-title">Yeni eklenenler</h2>
          <p className={styles.lead}>Blog, yeni çalışmalar ve müzikler.</p>
        </div>
        <button className={styles.close} type="button" onClick={dismiss} aria-label="Yeni eklenenler penceresini kapat">×</button>
      </header>

      <div className={styles.railWrap} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }} onTouchStart={event => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; setPaused(true); }} onTouchEnd={event => { handleSwipe(event.changedTouches[0]?.clientX ?? 0); setPaused(false); }}>
        <button className={`${styles.arrow} ${styles.previous}`} type="button" onClick={() => changeSlide(-1)} aria-label="Önceki içeriği göster">‹</button>
        <div className={styles.rail} ref={rail} aria-roledescription="carousel" aria-label="Yeni içerikler ve aktif grup çalışmaları">
          {visibleCards.map(({ offset, card, index }) => <article className={`${styles.card} ${offset === 0 ? styles.center : offset < 0 ? styles.left : styles.right}`} key={`${card.id}-${offset}`} aria-hidden={offset !== 0}>
            <Link href={card.href} className={styles.cardLink} tabIndex={offset === 0 ? 0 : -1} onClick={dismiss}>
              <Image src={card.image} alt={card.alt} fill sizes="(max-width: 700px) 58vw, 390px" priority={offset === 0} />
              <div className={styles.cardShade} />
              <div className={styles.cardCopy}>
                <p>{card.eyebrow}</p>
                <h3>{card.title}</h3>
                <span>{card.description}</span>
                <b>{"date" in card ? card.date : "İncele"} <i aria-hidden="true">↗</i></b>
              </div>
            </Link>
          </article>)}
        </div>
        <button className={`${styles.arrow} ${styles.next}`} type="button" onClick={() => changeSlide(1)} aria-label="Sonraki içeriği göster">›</button>
      </div>

      <nav className={styles.dots} aria-label="İçerik seçimi">{cards.map((card, index) => <button type="button" key={card.id} onClick={() => setActiveIndex(index)} className={index === currentIndex ? styles.activeDot : ""} aria-label={`${index + 1}. içerik: ${card.title}`} aria-current={index === currentIndex ? "true" : undefined} />)}</nav>
      <footer className={styles.footer}><span>{currentIndex + 1} / {cards.length}</span><button type="button" onClick={dismiss}>Keşfetmeye devam et</button></footer>
    </div>
  </dialog>;
}
