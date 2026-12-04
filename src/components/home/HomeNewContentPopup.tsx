"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatGroupEventDate, formatGroupEventTime, groupEvents } from "../../data/groupEvents";
import styles from "./HomeNewContentPopup.module.css";

const recentContent = [
  {
    id: "burc-uyumu",
    eyebrow: "YENİ REHBER",
    title: "Burç Uyumu",
    description: "İki burcun ilişki dinamiklerini birlikte keşfet.",
    image: "/images/home/shortcuts/v2/burc-uyumu.jpeg",
    alt: "Burç uyumunu simgeleyen altın zodyak çarkı",
    href: "/burclar",
    action: "Burç uyumunu keşfet",
  },
  {
    id: "notlarim",
    eyebrow: "KENDİ ALANIN",
    title: "Notlarım",
    description: "Düşüncelerini ve kendine ayırdığın notları bir arada tut.",
    image: "/images/home/shortcuts/v2/notlarim.jpeg",
    alt: "Not almak için açık duran bir defter ve kalem",
    href: "/profilim?open=journal",
    action: "Notlarını aç",
  },
  {
    id: "ruya-tabirleri",
    eyebrow: "YENİ REHBER",
    title: "Rüya Tabirleri",
    description: "Rüyandaki sembolleri ve çağrışımlarını keşfet.",
    image: "/images/home/shortcuts/v2/ruya-tabirleri.jpeg",
    alt: "Ay ışığı altında rüya tabirleri kitabı ve kristal küre",
    href: "/ruya-tabirleri",
    action: "Rüya tabirlerine göz at",
  },
] as const;

const seenSignatureKey = "goldkozmos-home-new-content-seen";

export default function HomeNewContentPopup() {
  const dialog = useRef<HTMLDialogElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);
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
      action: "Grup çalışmasını incele",
      date: `${formatGroupEventDate(event.startsAt)} · ${formatGroupEventTime(event.startsAt)}`,
    })),
    ...recentContent,
  ];
  const signature = cards.map(card => card.id).join("|");

  useEffect(() => {
    try {
      if (window.localStorage.getItem(seenSignatureKey) === signature) return;
    } catch { /* The dialog can still be dismissed for this visit if storage is unavailable. */ }

    const timer = window.setTimeout(() => dialog.current?.showModal(), 1800);
    return () => window.clearTimeout(timer);
  }, [signature]);

  function dismiss() {
    try { window.localStorage.setItem(seenSignatureKey, signature); } catch { /* Keep the close action available without storage. */ }
    dialog.current?.close();
  }

  function moveRail(direction: -1 | 1) {
    const firstCard = rail.current?.querySelector<HTMLElement>("[data-discovery-card]");
    rail.current?.scrollBy({ left: direction * ((firstCard?.offsetWidth ?? 280) + 16), behavior: "smooth" });
  }

  return <dialog ref={dialog} className={styles.dialog} aria-labelledby="home-new-content-title" onClose={() => {
    try { window.localStorage.setItem(seenSignatureKey, signature); } catch { /* Optional persistence. */ }
  }}>
    <div className={styles.panel}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>GOLDKOZMOS · KEŞFET</p>
          <h2 id="home-new-content-title">Yeni eklenenler</h2>
          <p className={styles.lead}>Yeni içeriklere göz at, ilgini çekenden başla.</p>
        </div>
        <button className={styles.close} type="button" onClick={dismiss} aria-label="Yeni eklenenler penceresini kapat">×</button>
      </header>

      <div className={styles.railWrap}>
        <button className={`${styles.arrow} ${styles.previous}`} type="button" onClick={() => moveRail(-1)} aria-label="Önceki içeriği göster">‹</button>
        <div className={styles.rail} ref={rail} tabIndex={0} aria-label="Yeni içerikler ve aktif grup çalışmaları">
          {cards.map(card => <article className={styles.card} key={card.id} data-discovery-card>
            <Link href={card.href} className={styles.cardLink} onClick={dismiss}>
              <div className={styles.art}>
                <Image src={card.image} alt={card.alt} fill sizes="(max-width: 650px) 72vw, 300px" />
                {"date" in card ? <time className={styles.date}>{card.date}</time> : null}
              </div>
              <div className={styles.cardCopy}>
                <p className={styles.cardEyebrow}>{card.eyebrow}</p>
                <h3>{card.title}</h3>
                <p className={styles.description}>{card.description}</p>
                <span className={styles.action}>{card.action}<span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          </article>)}
        </div>
        <button className={`${styles.arrow} ${styles.next}`} type="button" onClick={() => moveRail(1)} aria-label="Sonraki içeriği göster">›</button>
      </div>

      <footer className={styles.footer}>
        <span>{cards.length} içerik</span>
        <button type="button" onClick={dismiss}>Keşfetmeye devam et</button>
      </footer>
    </div>
  </dialog>;
}
