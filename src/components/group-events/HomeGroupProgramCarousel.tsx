"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { GOLDKOZMOS_WHATSAPP_CHAT } from "../../lib/appointments";
import { groupEventAmountKurus, groupEventPrice, groupEvents, formatGroupEventDate, formatGroupEventTime } from "../../data/groupEvents";
import { recurringGroupPrograms } from "./RecurringGroupProgramCatalog";
import s from "./HomeGroupProgramCarousel.module.css";

export default function HomeGroupProgramCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeProgram, setActiveProgram] = useState<(typeof recurringGroupPrograms)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const ignoreClick = useRef(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % recurringGroupPrograms.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused, activeProgram]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!activeProgram || !dialog) return;
    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [activeProgram]);

  function joinHref(title: string) {
    const url = new URL(GOLDKOZMOS_WHATSAPP_CHAT);
    url.searchParams.set("text", `Merhaba, ${title} grup çalışmasına katılmak istiyorum. Bu ayın tarihini ve kayıt adımlarını paylaşır mısınız?`);
    return url.toString();
  }

  return <>
  <div className={s.carousel} role="region" aria-label="Her ay tekrarlanan grup çalışmaları" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }} onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => { if (touchStartX.current === null) return; const delta = event.changedTouches[0].clientX - touchStartX.current; touchStartX.current = null; if (Math.abs(delta) > 38) { setActiveIndex((current) => (current + (delta < 0 ? 1 : -1) + recurringGroupPrograms.length) % recurringGroupPrograms.length); ignoreClick.current = true; window.setTimeout(() => { ignoreClick.current = false; }, 450); } }}>
    {([-1, 0, 1] as const).map((offset) => {
      const index = (activeIndex + offset + recurringGroupPrograms.length) % recurringGroupPrograms.length;
      const program = recurringGroupPrograms[index];
      const position = offset === 0 ? s.center : offset < 0 ? s.left : s.right;
      const scheduledEvent = groupEvents.filter((event) => Date.parse(event.startsAt) > Date.now()).find((event) => event.title === program.title);
      const cardPriceKurus = scheduledEvent ? groupEventAmountKurus(scheduledEvent) : groupEventPrice(1).totalKurus;
      return <button key={program.title} type="button" ref={offset === 0 ? openerRef : undefined} className={`${s.card} ${position}`} aria-label={`${program.title} grup çalışması hakkında bilgi al`} onClick={(event) => { if (!ignoreClick.current) { openerRef.current = event.currentTarget; setActiveProgram(program); } }}>
        <span className={s.cardVisual}><Image src={program.image} alt={program.alt} fill sizes="(max-width: 650px) 44vw, 260px" /><span>{program.title}</span></span>
        <span className={s.cardInfo}><span>{program.description}</span><small className={s.cardMeta}>{scheduledEvent ? `${formatGroupEventDate(scheduledEvent.startsAt)} · ${formatGroupEventTime(scheduledEvent.startsAt)} · Google Meet` : "Google Meet · canlı grup buluşması"}</small><span><strong>{new Intl.NumberFormat("tr-TR").format(cardPriceKurus / 100)} TL</strong><b>Devamını gör <i aria-hidden="true">↗</i></b></span></span>
      </button>;
    })}
    <div className={s.controls} role="group" aria-label="Grup çalışması görselini seç">
      {recurringGroupPrograms.map((program, index) => <button key={program.title} type="button" className={activeIndex === index ? s.activeDot : s.dot} onClick={() => setActiveIndex(index)} aria-label={`${program.title} görselini göster`} aria-pressed={activeIndex === index} />)}
    </div>
  </div>
  {activeProgram && createPortal(<dialog className={s.dialog} ref={dialogRef} aria-labelledby="home-group-program-title" onCancel={(event) => { event.preventDefault(); setActiveProgram(null); }} onClose={() => setActiveProgram(null)} onClick={(event) => { if (event.target === event.currentTarget) setActiveProgram(null); }}>
    <article className={s.dialogContent}>
      <header className={s.dialogHeader}><Image className={s.dialogAvatar} src={activeProgram.image} alt={activeProgram.alt} width={72} height={72} sizes="72px" /><div className={s.dialogTitle}><p>AYLIK GRUP BULUŞMASI</p><h2 id="home-group-program-title">{activeProgram.title}</h2></div><button type="button" aria-label="Bilgi penceresini kapat" onClick={() => setActiveProgram(null)}>×</button></header>
      <div className={s.dialogBody}><p>{activeProgram.intro}</p><p>{activeProgram.approach}</p><h3>Çalışmanın içeriği</h3><ul>{activeProgram.content.map((item) => <li key={item}>{item}</li>)}</ul><h3>Çalışmanın amacı</h3><ul>{activeProgram.purpose.map((item) => <li key={item}>{item}</li>)}</ul></div>
      <a className={s.dialogJoin} href={joinHref(activeProgram.title)} target="_blank" rel="noopener noreferrer">Çalışmaya katıl <span aria-hidden="true">↗</span></a>
    </article>
  </dialog>, document.body)}
  </>;
}
