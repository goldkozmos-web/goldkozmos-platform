"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { recurringGroupPrograms } from "./RecurringGroupProgramCatalog";
import s from "./HomeGroupProgramCarousel.module.css";

export default function HomeGroupProgramCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % recurringGroupPrograms.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused]);

  return <div className={s.carousel} role="region" aria-label="Her ay tekrarlanan grup çalışmaları" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}>
    {([-1, 0, 1] as const).map((offset) => {
      const index = (activeIndex + offset + recurringGroupPrograms.length) % recurringGroupPrograms.length;
      const program = recurringGroupPrograms[index];
      const position = offset === 0 ? s.center : offset < 0 ? s.left : s.right;
      return <Link key={program.title} href={`/etkinlikler#aylik-grup-${index + 1}`} className={`${s.card} ${position}`} aria-label={`${program.title} grup çalışmasını incele`}>
        <Image src={program.image} alt={program.alt} fill sizes="(max-width: 650px) 44vw, 260px" />
        <span>{program.title}</span>
      </Link>;
    })}
    <div className={s.controls} role="group" aria-label="Grup çalışması görselini seç">
      {recurringGroupPrograms.map((program, index) => <button key={program.title} type="button" className={activeIndex === index ? s.activeDot : s.dot} onClick={() => setActiveIndex(index)} aria-label={`${program.title} görselini göster`} aria-pressed={activeIndex === index} />)}
    </div>
  </div>;
}
