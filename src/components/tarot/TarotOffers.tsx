"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./TarotOffers.module.css";

import { tarotOffers as offers } from "../../data/tarot/offers";

const priceLabel = (price: number) => `${new Intl.NumberFormat("tr-TR").format(price)} TL`;

export default function TarotOffers() {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function nearest() {
    const track = rail.current;
    if (!track) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let index = 0;
    let distance = Infinity;
    track.querySelectorAll<HTMLElement>("[data-offer]").forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const d = Math.abs(rect.left + rect.width / 2 - center);
      if (d < distance) { distance = d; index = i; }
    });
    setActive(index);
  }

  function goTo(index: number) {
    const track = rail.current;
    const card = track?.querySelectorAll<HTMLElement>("[data-offer]")[index];
    if (!track || !card) return;
    const rect = card.getBoundingClientRect();
    const bounds = track.getBoundingClientRect();
    track.scrollBy({ left: rect.left + rect.width / 2 - bounds.left - track.clientWidth / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  return (
    <section className={styles.section} id="tarot-ucretleri" aria-labelledby="tarot-ucret-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div><p className={styles.eyebrow}>GOLDKOZMOS · KİŞİYE ÖZEL TAROT</p>
            <h2 id="tarot-ucret-title">Tarot bakımı <em>ve ücretleri</em></h2>
            <p>Sorularına ve ayırmak istediğin süreye uygun açılımı seç. Ücretler küçükten büyüğe sıralanır.</p>
          </div>
          <div className={styles.controls}>
            <span aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(offers.length).padStart(2, "0")}</span>
            <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Önceki açılım">←</button>
            <button type="button" onClick={() => goTo(active + 1)} disabled={active === offers.length - 1} aria-label="Sonraki açılım">→</button>
          </div>
        </header>
        <div className={styles.rail} ref={rail} onScroll={nearest} tabIndex={0} role="region" aria-label="Tarot ücret seçenekleri" onKeyDown={(event) => {
          if (event.key === "ArrowRight" && active < offers.length - 1) { event.preventDefault(); goTo(active + 1); }
          if (event.key === "ArrowLeft" && active > 0) { event.preventDefault(); goTo(active - 1); }
        }}>
          {offers.map((offer, index) => {
            const message = `Merhaba, ${offer.name} (${offer.format}, ${priceLabel(offer.price)}) için bilgi ve randevu almak istiyorum.`;
            const meetingMinutes = offer.format.match(/^(\d+) dakika/);
            const duration = meetingMinutes ? `${meetingMinutes[1]} dk` : offer.price <= 600 ? "8–10 dk" : null;
            return <article data-offer key={`${offer.name}-${offer.price}`} className={`${styles.card} ${index === active ? styles.active : ""}`}>
              <div className={styles.art}>
                <span className={styles.orbit} aria-hidden="true" />
                <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div className={styles.cardArt}><Image src={`/images/tarot/${offer.card}.webp`} alt="" width={180} height={260} sizes="140px" /></div>
                <span className={styles.spark} aria-hidden="true">✦</span>
              </div>
              <div className={styles.copy}>
                {duration && <div className={styles.duration}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>
                  <strong>{duration}</strong><span>{meetingMinutes ? "Görüşme süresi" : "Sesli yorum süresi"}</span>
                </div>}
                <p className={styles.format}>{offer.format}</p>
                <h3>{offer.name}</h3>
                <p className={styles.description}>{offer.description}</p>
                <div className={styles.bottom}><strong>{priceLabel(offer.price)}</strong>
                  <a href={`https://wa.me/905054722153?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" aria-label={`${offer.name}, ${priceLabel(offer.price)} için WhatsApp’tan yaz`}>WhatsApp’tan yaz <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </article>;
          })}
        </div>
        <div className={styles.dots} aria-label="Açılım seçimi">
          {offers.map((offer, index) => <button key={`${offer.name}-${offer.price}`} type="button" onClick={() => goTo(index)} aria-label={`${offer.name}, ${offer.format}, ${priceLabel(offer.price)}`} aria-current={index === active ? "true" : undefined} />)}
        </div>
        <p className={styles.note}>Tarot yorumları kişisel farkındalık içindir. Açılımın kapsamını ve randevu zamanını WhatsApp üzerinden netleştirebilirsin.</p>
      </div>
    </section>
  );
}

