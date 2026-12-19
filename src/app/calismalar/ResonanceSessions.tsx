"use client";

import Image from "next/image";
import { APPOINTMENT_WHATSAPP_URL } from "../../lib/appointments";
import type { Resonance } from "./resonance-options";
import s from "./resonance.module.css";

function bookingLink(service: string, session: string) {
  const url = new URL(APPOINTMENT_WHATSAPP_URL);
  url.searchParams.set("text", `Merhaba Özge Hanım, ${service} · ${session} için randevu talep etmek istiyorum. Uygun gün ve saatleri birlikte belirleyebilir miyiz?`);
  return url.toString();
}

export default function ResonanceSessions({ item, compact = false }: { item: Resonance; compact?: boolean }) {
  return <section className={s.service} id={item.id} aria-labelledby={compact ? undefined : "resonance-detail-title"}>
    {!compact && <div className={s.serviceHead}>
      <div className={s.art}><Image src={item.image} alt="" width={680} height={680} sizes="(max-width:700px) 100vw, 440px" /></div>
      <div className={s.intro}><p className={s.eyebrow}>{item.audience}</p><h2 id="resonance-detail-title">{item.name}</h2><p>{item.intro}</p><p className={s.notice}>{item.note}</p></div>
    </div>}
    {!compact && <div className={s.explanation}>
      <div><h3>Bunları yaşıyor musun?</h3><ul className={s.topics}>{item.topics.map(topic => <li key={topic}>{topic}</li>)}</ul></div>
      <div><h3>Çalışmanın içeriği</h3><p>{item.process}</p></div>
    </div>}
    <div className={s.sessions}>{item.sessions.map(session => <article className={s.session} key={session.name}>
      <p className={s.eyebrow}>ONLINE BİREBİR ÇALIŞMA</p><h3>{session.name}</h3><p className={s.duration}>{session.duration}</p>{session.regularPrice ? <div className={s.priceWrap}><s>{session.regularPrice}</s><span>İndirimli fiyat</span><strong className={s.price}>{session.price}</strong></div> : <strong className={s.price}>{session.price}</strong>}<p className={s.detail}>{session.detail}</p>
      <a className={s.cta} href={session.shopierUrl || bookingLink(item.name, `${session.name} (${session.duration} · ${session.price})`)} target="_blank" rel="noopener noreferrer" data-shopier-context={session.shopierUrl ? "appointment" : undefined}>{session.shopierUrl ? `Shopier’de öde · ${session.price}` : "WhatsApp’tan randevu al"} <span aria-hidden="true">↗</span></a>
    </article>)}</div>
  </section>;
}
