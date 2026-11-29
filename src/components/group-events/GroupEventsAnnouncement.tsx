"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { groupEvents, formatGroupEventDate, formatGroupEventTime } from "../../data/groupEvents";
import s from "./GroupEventsAnnouncement.module.css";

const visitKey = `gk-group-events-announcement-${groupEvents.map(event => event.id).join("_")}`;
let shownThisVisit = false;

export default function GroupEventsAnnouncement() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [upcoming, setUpcoming] = useState(groupEvents);
  const excludedPage = /^\/(goldlink|admin|api|auth|panel|profilim|ayarlar|giris|mesajlar|mesaj|randevu-al|calismalar\/kayit-takip)(\/|$)/.test(pathname);

  useEffect(() => {
    if (excludedPage || shownThisVisit) return;
    try { if (sessionStorage.getItem(visitKey)) return; } catch { /* Use the in-memory visit flag. */ }
    let timer: ReturnType<typeof setTimeout>;
    const invitation = dialog.current;
    function showWhenReady() {
      const events = groupEvents.filter(event => Date.parse(event.startsAt) > Date.now());
      if (!events.length || window.location.hash === "#yaklasan-etkinlikler") return;
      const anotherInvitation = Array.from(document.querySelectorAll('.memberInvite, .energyInvitationPopup, [role="dialog"], dialog[open]'))
        .some(element => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== "hidden");
      const editing = document.activeElement?.matches('input, textarea, select, [contenteditable="true"]');
      if (document.visibilityState !== "visible" || anotherInvitation || editing) {
        timer = setTimeout(showWhenReady, 3000);
        return;
      }
      if (!invitation || invitation.open) return;
      setUpcoming(events);
      invitation.showModal();
      shownThisVisit = true;
      try { sessionStorage.setItem(visitKey, "1"); } catch { /* Use the in-memory visit flag. */ }
    }
    timer = setTimeout(showWhenReady, 4000);
    return () => {
      clearTimeout(timer);
      invitation?.close();
    };
  }, [excludedPage, pathname]);

  useEffect(() => {
    const refresh = () => { const events = groupEvents.filter(event => Date.parse(event.startsAt) > Date.now()); setUpcoming(events); if (!events.length) dialog.current?.close(); };
    refresh(); const timer = setInterval(refresh, 1000); return () => clearInterval(timer);
  }, []);
  if (excludedPage || !upcoming.length) return null;
  const first = upcoming[0];
  const calendarLink = pathname === "/" || pathname === "/calismalar" ? "#yaklasan-etkinlikler" : "/#yaklasan-etkinlikler";
  const close = () => dialog.current?.close();

  return <dialog ref={dialog} className={s.announcement} data-group-events-announcement data-visit-shown={shownThisVisit || undefined}
    aria-labelledby="group-events-announcement-title" aria-describedby="group-events-announcement-description">
    <div className={s.topline}>
      <span>GOLDKOZMOS · CANLI BULUŞMALAR</span>
      <button type="button" className={s.close} aria-label="Etkinlik duyurusunu kapat" onClick={close} autoFocus>×</button>
    </div>
    <div className={s.posters} aria-hidden="true">
      {upcoming.map(event => event.cover ? <Image key={event.id} src={event.cover.src} alt="" width={160} height={160} sizes="(max-width: 480px) 75px, 112px" /> : null)}
    </div>
    <p className={s.eyebrow}>SANA AYRILAN BİR ZAMAN</p>
    <h2 id="group-events-announcement-title">Yaklaşan enerji<br /><em>grup çalışmaları</em></h2>
    <p id="group-events-announcement-description" className={s.description}>Birlikte kendine alan aç. Çalışma içeriklerini, buluşma tarihlerini ve paket seçeneklerini keşfet.</p>
    <p className={s.nextDate}><span>İlk buluşma</span><strong>{formatGroupEventDate(first.startsAt)} · {formatGroupEventTime(first.startsAt)}</strong><small>Türkiye saati · Google Meet</small></p>
    <a className={s.cta} href={calendarLink} onClick={close}>Etkinlik takvimini incele <span aria-hidden="true">↗</span></a>
    <button className={s.later} type="button" onClick={close}>Daha sonra, keşfetmeye devam et</button>
  </dialog>;
}

