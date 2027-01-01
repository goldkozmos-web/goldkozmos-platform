"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { onlineResonance, onlineResonanceOrder, onlineResonanceSlug } from "../../data/onlineResonance";
import s from "./OnlineResonance.module.css";

export default function OnlineResonanceCatalog() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function goTo(index: number) {
    const track = trackRef.current;
    const next = track?.children[index] as HTMLElement | undefined;
    if (!track || !next) return;
    const offset = next.getBoundingClientRect().left - track.getBoundingClientRect().left;
    track.scrollBy({ left: offset - (track.clientWidth - next.clientWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  function updateActive() {
    const track = trackRef.current;
    if (!track) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let nearest = 0;
    let distance = Infinity;
    Array.from(track.children).forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const delta = Math.abs(rect.left + rect.width / 2 - center);
      if (delta < distance) { distance = delta; nearest = index; }
    });
    setActiveIndex(nearest);
  }

  return <section className={s.catalog} id="rezonans-calismalari" aria-labelledby="online-resonance-title">
    <header className={s.heading}>
      <p className={s.eyebrow}>BİREBİR ONLINE ÇALIŞMALAR</p>
      <h2 id="online-resonance-title">Rezonans çalışmaları</h2>
      <p>Kendilik, aşk ve ilişki alanlarında sana uygun çalışmayı keşfet. Görüşmeler WhatsApp üzerinden görüntülü gerçekleşir.</p>
    </header>
    <div className={s.track} ref={trackRef} role="region" aria-label="Birebir çalışma kartları" tabIndex={0}
      onScroll={updateActive}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          goTo(Math.max(0, Math.min(onlineResonanceOrder.length - 1, activeIndex + (event.key === "ArrowRight" ? 1 : -1))));
        }
      }}>
      {onlineResonanceOrder.map((id, index) => {
        const item = onlineResonance[id];
        const href = "/calismalar/rezonans/" + onlineResonanceSlug[id];
        return <article className={s.card} key={id}>
          <Link className={s.image} href={href} aria-label={item.title + " ayrıntılarını incele"}>
            <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 86vw, (max-width: 950px) 74vw, 690px" />
            <span>{String(index + 1).padStart(2, "0")}</span>
          </Link>
          <div className={s.copy}>
            <p className={s.eyebrow}>{item.eyebrow}</p>
            <h3><Link href={href}>{item.title}</Link></h3>
            <p>{item.intro}</p>
            <div className={s.prices}>{item.prices.map(price => <span key={price.name}>{price.name} <strong>{price.price}</strong></span>)}</div>
            <Link className={s.action} href={href}>Çalışmayı incele <span aria-hidden="true">↗</span></Link>
          </div>
        </article>;
      })}
    </div>
    <div className={s.carouselControls}>
      <button type="button" aria-label="Önceki çalışma" disabled={activeIndex === 0} onClick={() => goTo(activeIndex - 1)}>←</button>
      <div className={s.dots}>
        {onlineResonanceOrder.map((id, index) => <button key={id} type="button"
          aria-label={onlineResonance[id].title} aria-current={activeIndex === index ? "true" : undefined}
          onClick={() => goTo(index)} />)}
      </div>
      <button type="button" aria-label="Sonraki çalışma" disabled={activeIndex === onlineResonanceOrder.length - 1} onClick={() => goTo(activeIndex + 1)}>→</button>
    </div>
  </section>;
}
