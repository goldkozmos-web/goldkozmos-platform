"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { groupEventAmountKurus, groupEvents, formatGroupEventDate, formatGroupEventTime, formatGroupEventDuration, formatGroupPrice } from "../../data/groupEvents";
import { recurringGroupPrograms } from "./RecurringGroupProgramCatalog";
import s from "./HomeGroupProgramCarousel.module.css";

const now = () => Date.now();

const eventTitleAliases: Record<string, string> = {
  "Karma ve Nazar Arınması": "Karmalarından Arın",
  "Mekân Enerji Arınması": "Mekân Enerjisi Arınması",
  "Dişil Eril Dengesi": "Dişil–Eril Enerji Dengeleme",
  "Enerji Okuma": "Enerji Okuması",
};

function matchesProgram(title: string, eventTitle: string) {
  return title === eventTitle || eventTitleAliases[title] === eventTitle;
}

export default function HomeGroupProgramCarousel({ embedded = false, preview = false }: { embedded?: boolean; preview?: boolean }) {
  const [activeProgram, setActiveProgram] = useState<(typeof recurringGroupPrograms)[number] | null>(null);
  const [currentTime, setCurrentTime] = useState(now);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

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

  const upcomingEvents = groupEvents
    .filter((event) => Date.parse(event.startsAt) > currentTime)
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const activeItems = recurringGroupPrograms.flatMap((program) => {
    const event = upcomingEvents.find((item) => matchesProgram(program.title, item.title));
    return event ? [{ program, event }] : [];
  }).sort((a, b) => Date.parse(a.event.startsAt) - Date.parse(b.event.startsAt));
  const soonPrograms = recurringGroupPrograms.filter(
    (program) => !activeItems.some(({ program: active }) => active.title === program.title),
  );

  function openDetails(program: (typeof recurringGroupPrograms)[number], opener: HTMLButtonElement) {
    openerRef.current = opener;
    setActiveProgram(program);
  }

  return <>
    <section className={s.programSections} aria-label="Enerji Rezonansı Grup Çalışmaları">
      {!embedded && <header className={s.sectionHeading}>
        <p>GOLDKOZMOS · ETKİNLİK TAKVİMİ</p>
        <h2>Enerji Rezonansı Grup Çalışmaları</h2>
        <span>Katılımı açık buluşmalar ve yakında başlayacak çalışmalar</span>
      </header>}

      {activeItems.length > 0 ? <section className={s.activeSection} aria-labelledby="active-group-heading">
        <div className={s.subheading}>
          <span className={s.liveDot} aria-hidden="true" />
          <h3 id="active-group-heading">Katılım açık</h3>
        </div>
        <div className={s.activeGrid}>
          {activeItems.map(({ program, event }) => <article className={s.eventCard} key={event.id}>
            <div className={s.eventMedia}>
              <Image src={program.image} alt={program.alt} fill sizes="(max-width: 700px) 88vw, 420px" />
              <span className={s.openBadge}>Kayıt açık</span>
            </div>
            <div className={s.eventContent}>
              <p className={s.eventEyebrow}>GRUP ÇALIŞMASI</p>
              <h3>{program.title}</h3>
              <p className={s.eventDescription}>{program.description}</p>
              <dl className={s.eventFacts}>
                <div><dt>Tarih</dt><dd>{formatGroupEventDate(event.startsAt)}</dd></div>
                <div><dt>Saat</dt><dd>{formatGroupEventTime(event.startsAt)} · Türkiye saati</dd></div>
                <div><dt>Yer ve süre</dt><dd>Google Meet · {formatGroupEventDuration(event)}</dd></div>
                <div><dt>Katılım</dt><dd>{formatGroupPrice(groupEventAmountKurus(event))}</dd></div>
              </dl>
              <div className={s.eventActions}>
                <button className={s.detailsButton} type="button" onClick={(e) => openDetails(program, e.currentTarget)}>Çalışma detayları</button>
                {event.shopierUrl
                  ? <a className={s.shopierButton} href={event.shopierUrl} target="_blank" rel="noopener noreferrer" data-shopier-context="group">Shopier’den katıl <span aria-hidden="true">↗</span></a>
                  : <span className={s.shopierMissing} aria-label="Bu etkinlik için Shopier ödeme bağlantısı henüz eklenmedi">Shopier bağlantısı hazırlanıyor</span>}
              </div>
            </div>
          </article>)}
        </div>
      </section> : <p className={s.noActive}>Şu anda kayıt alınan bir grup çalışması bulunmuyor. Yeni tarihleri yakında burada duyuracağız.</p>}

      {soonPrograms.length > 0 && <section className={s.soonSection} aria-labelledby="soon-group-heading">
        <div className={s.subheading}>
          <h3 id="soon-group-heading">Yakında açılacak</h3>
          <span>Yeni tarihleri duyuracağız</span>
        </div>
        <div className={s.soonGrid}>
          {(preview ? soonPrograms.slice(0, 3) : soonPrograms).map((program) => <article className={s.soonCard} key={program.title}>
            <Image src={program.image} alt={program.alt} width={76} height={76} sizes="76px" />
            <div className={s.soonCopy}>
              <span className={s.soonBadge}>YAKINDA AÇILACAK</span>
              <h4>{program.title}</h4>
              <p>{program.description}</p>
              <button type="button" className={s.soonDetails} onClick={(e) => openDetails(program, e.currentTarget)}>Çalışmayı tanı <span aria-hidden="true">↗</span></button>
            </div>
          </article>)}
        </div>
      </section>}
    </section>

    {activeProgram && createPortal(<dialog className={s.dialog} ref={dialogRef} aria-labelledby="home-group-program-title" onCancel={(event) => { event.preventDefault(); setActiveProgram(null); }} onClose={() => setActiveProgram(null)} onClick={(event) => { if (event.target === event.currentTarget) setActiveProgram(null); }}>
      <article className={s.dialogContent}>
        <header className={s.dialogHeader}><Image className={s.dialogAvatar} src={activeProgram.image} alt={activeProgram.alt} width={72} height={72} sizes="72px" /><div className={s.dialogTitle}><p>GRUP ÇALIŞMASI</p><h2 id="home-group-program-title">{activeProgram.title}</h2></div><button type="button" aria-label="Bilgi penceresini kapat" onClick={() => setActiveProgram(null)}>×</button></header>
        <div className={s.dialogBody}><p>{activeProgram.intro}</p><p>{activeProgram.approach}</p><h3>Çalışmanın içeriği</h3><ul>{activeProgram.content.map((item) => <li key={item}>{item}</li>)}</ul><h3>Çalışmanın amacı</h3><ul>{activeProgram.purpose.map((item) => <li key={item}>{item}</li>)}</ul></div>
        {(() => {
          const event = upcomingEvents.find((item) => matchesProgram(activeProgram.title, item.title));
          return event?.shopierUrl
            ? <a className={s.dialogJoin} href={event.shopierUrl} target="_blank" rel="noopener noreferrer" data-shopier-context="group">Shopier’den katıl <span aria-hidden="true">↗</span></a>
            : <div className={s.dialogStatus}>{event ? "Shopier ödeme bağlantısı yakında eklenecek." : "Yeni buluşma tarihi yakında duyurulacak."}</div>;
        })()}
      </article>
    </dialog>, document.body)}
  </>;
}
