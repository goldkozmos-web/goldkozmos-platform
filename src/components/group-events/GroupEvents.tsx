"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { groupEvents, formatGroupEventDate, formatGroupEventTime, formatGroupEventDuration, groupEventAmountKurus, groupEventSelection, groupEventPrice, formatGroupPrice } from "../../data/groupEvents";
import GroupEventSelection from "./GroupEventSelection";
import BankTransferInstructions, { type BankInstructions } from "./BankTransferInstructions";
import GroupInviteButtons from "./GroupInviteButtons";
import GroupWhatsAppRequest from "./GroupWhatsAppRequest";
import { GROUP_REGISTRATION_PENDING, GROUP_TRACKING_PAGE, GROUP_TRACKING_STORAGE, type GroupTrackingStatus } from "../../lib/group-events/tracking";
import s from "./GroupEvents.module.css";

type Application = { registrationId: string; checkoutUrl: string | null; bank: BankInstructions | null; eventIds: string[]; amountKurus: number; eventTitle: string };
type Status = Pick<GroupTrackingStatus, "paymentStatus" | "approved" | "invites" | "whatsappRequest">;

export default function GroupEvents({ enabledSelections, bankEnabled, manualCheckout, whatsappEnabled, carousel = false, goldlink = false }: { enabledSelections: string[]; bankEnabled: boolean; manualCheckout: boolean; whatsappEnabled: boolean; carousel?: boolean; goldlink?: boolean }) {
  const [selectedIds, setSelectedIds] = useState<string[]>(() => groupEvents.filter(event => Date.parse(event.startsAt) > Date.now()).slice(0,1).map(event => event.id));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"bank_transfer" | "shopier">("bank_transfer");
  const [application, setApplication] = useState<Application | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const dialog = useRef<HTMLDialogElement>(null);
  const salesDialog = useRef<HTMLDialogElement>(null), salesOpener = useRef<HTMLElement | null>(null);
  const infoDialog = useRef<HTMLDialogElement>(null);
  const infoOpener = useRef<HTMLElement | null>(null);
  const [infoId, setInfoId] = useState<string | null>(null);
  const infoEvent = groupEvents.find(item => item.id === infoId);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const selectedEvents = groupEvents.filter(item => selectedIds.includes(item.id));
  const selection = selectedEvents.length ? groupEventSelection(selectedIds) : null;
  const price = selection ?? groupEventPrice(0);
  const calendarAnchor = groupEvents.find(event => Date.parse(event.startsAt) > now)?.startsAt ?? groupEvents[0].startsAt;
  const calendarMonth = new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", month: "long", year: "numeric" }).format(new Date(calendarAnchor));
  const upcomingEvents = groupEvents.filter(event => Date.parse(event.startsAt) > now).sort((a,b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const displayedEvents = goldlink ? upcomingEvents : groupEvents;
  const approved = status?.paymentStatus === "paid" && status.approved;
  const available = !!selection &&
    (manualCheckout ? whatsappEnabled : paymentMethod === "bank_transfer" ? bankEnabled : enabledSelections.includes(selection.key)) &&
    selectedEvents.every(item => Date.parse(item.startsAt) > now);

  useEffect(() => { const timer = setInterval(() => setNow(Date.now()), 30_000); return () => clearInterval(timer); }, []);

  useEffect(() => { if (infoDialog.current?.open) infoDialog.current.scrollTop = 0; }, [infoId]);

  useEffect(() => {
    if (application && dialog.current?.open) {
      dialog.current.scrollTop = 0;
      resultHeading.current?.focus({ preventScroll: true });
    }
  }, [application]);

  useEffect(() => {
    if (!application) return;
    let active = true, checking = false;
    const check = async () => {
      if (checking) return;
      checking = true;
      try {
        const response = await fetch(`/api/group-events/registrations/${application.registrationId}`, { cache: "no-store", credentials: "same-origin", signal: AbortSignal.timeout(8000) });
        const pack = await response.json();
        if (!response.ok) throw new Error(pack.error ?? "Kayıt durumu kontrol edilemedi.");
        if (active) { setStatus(pack); setError(""); }
      } catch { if (active) setError("Kayıt durumu şu an kontrol edilemiyor. Ödeme yaptıysan yeniden ödeme yapmadan bizimle iletişime geç."); }
      finally { checking = false; }
    };
    const checkIfVisible = () => { if (document.visibilityState === "visible") void check(); };
    void check();
    const interval = setInterval(checkIfVisible, 10000);
    document.addEventListener("visibilitychange", checkIfVisible);
    return () => {
      active = false;
      clearInterval(interval);
      document.removeEventListener("visibilitychange", checkIfVisible);
    };
  }, [application]);

  useEffect(() => {
    if (!busy && !application && selectedEvents.some(event => Date.parse(event.startsAt) <= now)) dialog.current?.close();
    if (infoEvent && Date.parse(infoEvent.startsAt) <= now) infoDialog.current?.close();
  }, [now, busy, application, selectedEvents, infoEvent]);
  function open(id: string | string[], target: HTMLElement) {
    const ids = Array.isArray(id) ? id : [id];
    if (!ids.length || ids.some(key => !groupEvents.some(event => event.id === key && Date.parse(event.startsAt) > Date.now()))) return;
    opener.current = target; setSelectedIds(ids); setError(""); setTermsAccepted(false);
    if (!application || application.eventIds.join() !== ids.join()) { setApplication(null); setStatus(null); }
    dialog.current?.showModal();
  }
  function close() { if (!busy) dialog.current?.close(); }
  function showInfo(id: string, target: HTMLElement) {
    infoOpener.current = target;
    setInfoId(id);
    if (infoDialog.current) { infoDialog.current.showModal(); infoDialog.current.scrollTop = 0; }
  }
  function registerFromInfo() {
    if (!infoEvent || !infoOpener.current) return;
    infoDialog.current?.close();
    open(infoEvent.id, infoOpener.current);
  }
  function showEvent(id: string) {
    const card = document.getElementById(`etkinlik-${id}`);
    card?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest", inline: "start" });
    card?.focus({ preventScroll: true });
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy || !available) return;
    const data = new FormData(e.currentTarget); setBusy(true); setError("");
    try {
      const response = await fetch("/api/group-events/registrations", {
        method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", signal: AbortSignal.timeout(15000),
        body: JSON.stringify({ eventIds: selectedIds, checkoutChannel: manualCheckout ? "whatsapp" : "online", paymentMethod, fullName: data.get("fullName"), email: data.get("email"), phone: data.get("phone"), whatsappOptIn: data.get("whatsappOptIn") === "on", privacyAcknowledged: data.get("privacy") === "on", termsAccepted: data.get("terms") === "on", website: data.get("website") }),
      });
      const pack = await response.json();
      if (!response.ok) throw new Error(pack.error ?? "Başvuru kaydedilemedi.");
      if (pack.paymentMethod !== paymentMethod) throw new Error("Ödeme yöntemi doğrulanamadı.");
      if (paymentMethod === "shopier" && !/^https:\/\/www\.shopier\.com\/(?:[0-9]+|goldkozmos\/[0-9]+)\/?$/.test(pack.checkoutUrl)) throw new Error("Ödeme bağlantısı doğrulanamadı.");
      if (manualCheckout && !pack.whatsappRequest?.code) throw new Error("Başvuru kodu alınamadı.");
      if (!manualCheckout && paymentMethod === "bank_transfer" && (!pack.bank?.iban || !pack.bank?.description)) throw new Error("Banka bilgileri doğrulanamadı.");
      if (pack.amountKurus !== price.totalKurus) throw new Error("Paket tutarı değişti. Lütfen seçimini kontrol et.");
      setApplication({ registrationId: pack.registrationId, bank: pack.bank, checkoutUrl: pack.checkoutUrl, eventIds: [...selectedIds], amountKurus: pack.amountKurus, eventTitle: pack.eventTitle });
      setStatus({ paymentStatus: "pending", approved: false, invites: [], whatsappRequest: pack.whatsappRequest });
      try { localStorage.setItem(GROUP_TRACKING_STORAGE, pack.registrationId); }
      catch { return; } // Keep the current registration result visible if browser storage is unavailable.
      if (paymentMethod === "shopier") window.dispatchEvent(new CustomEvent("goldkozmos:shopier-checkout", { detail: { href: pack.checkoutUrl, title: pack.eventTitle, price: formatGroupPrice(pack.amountKurus), context: "group" } }));
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Başvuru kaydedilemedi."); }
    finally { setBusy(false); }
  }

  const eventList = <>    <div className={s.grid} role={carousel ? "region" : undefined} aria-label={carousel ? "Kaydırılabilir yaklaşan etkinlikler" : undefined} tabIndex={carousel ? 0 : undefined}>{displayedEvents.map((item, index) => <article style={goldlink && index === 0 && item.cover ? { backgroundImage: `linear-gradient(90deg, #20140eed, #20140e8a), url("${item.cover.src}")` } : undefined} className={`${s.card} ${goldlink && index === 0 ? s.salesFeatured : ""} ${Date.parse(item.startsAt) <= now ? s.expired : ""}`} key={item.id} id={`etkinlik-${item.id}`} tabIndex={-1} aria-labelledby={`event-title-${item.id}`}>
      {goldlink && index === 0 && <p className={s.liveLabel}><span aria-hidden="true" />{item.id === "ayrilik-sifasi-20261128" ? "28 KASIM · AYRILIK ŞİFASI CANLI BULUŞMASI" : "SIRADAKİ CANLI GRUP ÇALIŞMASI"}</p>}
      <div className={s.schedule}>
        <div>
          <span>Buluşma tarihi</span>
          <time className={s.scheduleDate} dateTime={item.startsAt}>{formatGroupEventDate(item.startsAt)}</time>
        </div>
        <div className={s.scheduleTime}>
          <span>Buluşma saati</span>
          <time dateTime={item.startsAt}>{formatGroupEventTime(item.startsAt)}</time>
          <small>Türkiye saati</small>
        </div>
      </div>
      {Date.parse(item.startsAt) <= now ? <span className={s.expiredBadge}>Bu çalışma tamamlandı · Kayıt kapalı</span> : null}
      {item.cover ? <Image className={s.poster} src={item.cover.src} alt={item.cover.alt} width={1254} height={1254} sizes={carousel ? "(max-width:400px) 250px, 290px" : "(max-width:650px) 100vw, (max-width:1200px) 50vw, 550px"} /> : null}
      <h3 id={`event-title-${item.id}`}>{item.title}</h3>
      <div className={s.eventFacts}>
        <span>Google Meet · {formatGroupEventDuration(item)}</span>
        <strong>{formatGroupPrice(groupEventAmountKurus(item))}</strong>
      </div>
      <div className={s.registrationAction}>
        <button type="button" className={`${s.eventInfo} ${s.infoSummary}`} aria-haspopup="dialog" aria-label={`${item.title} — çalışma hakkında`} onClick={e => showInfo(item.id, e.currentTarget)}>{goldlink ? "Çalışmayı incele" : "Çalışma hakkında"} <span className={s.infoToggle} aria-hidden="true">+</span></button>
        {goldlink && item.shopierUrl && Date.parse(item.startsAt) > now
          ? <a className={`${s.button} ${s.registerButton}`} href={item.shopierUrl} target="_blank" rel="noopener noreferrer" data-shopier-context="group">{item.id === "ayrilik-sifasi-20261128" ? "Hemen kayıt ol" : "Shopier’de satın al"} <span aria-hidden="true">↗</span></a>
          : <button type="button" className={`${s.button} ${s.registerButton}`} onClick={e => open(item.id, e.currentTarget)} disabled={Date.parse(item.startsAt) <= now}>{Date.parse(item.startsAt) <= now ? "Kayıt kapandı" : (carousel || goldlink) ? "Kayıt Ol" : "Çalışmaya Kayıt Ol"} <span aria-hidden="true">↗</span></button>}
      </div>
    </article>)}</div>
    {goldlink && upcomingEvents.length > 1 && <section className={s.salesPackages} aria-labelledby="group-package-title"><p className={s.eyebrow}>BİRLİKTE SEÇ, İNDİRİMLİ KATIL</p><h3 id="group-package-title">Birlikte katıl, indirim fırsatını kaçırma.</h3><p>Yaşam alanına, içsel dengene ve ilişkilerine zaman ayır. Katılmak istediğin buluşmaları birlikte seç; tek tek katılım toplamına göre daha az öde.</p><div>{Array.from({length: upcomingEvents.length-1},(_,i)=>upcomingEvents.length-i).map(count=>{const pack=groupEventPrice(count);return <button key={count} type="button" onClick={e=>open(upcomingEvents.slice(0,count).map(event=>event.id),e.currentTarget)}><span>{count} çalışma birlikte</span><strong>{formatGroupPrice(pack.totalKurus)}</strong><small><s>{formatGroupPrice(pack.subtotalKurus)}</s> · {formatGroupPrice(pack.discountKurus)} indirim</small><b>İndirimli paketi seç ↗</b></button>})}</div><details className={s.discountDetails}><summary>İndirimli çalışmaları incele <span aria-hidden="true">＋</span></summary><p>Hep veren taraf olmak ya da yakınlık isterken geri çekilmek sana tanıdık mı? Sana yakın gelen buluşmayı keşfet, bu ay kendine zaman ayır.</p>{upcomingEvents.slice(1).map(event=><article key={event.id}><h4>{event.title}</h4><p>{event.purpose}</p><button type="button" onClick={e=>showInfo(event.id,e.currentTarget)}>Çalışma bilgisini oku ↗</button></article>)}</details><p className={s.packageFootnote}>Kayıtlar her çalışma başladığında kapanır. Katılacağın etkinlikleri kayıt formunda değiştirebilirsin; indirim seçimine göre hesaplanır.</p></section>}
</>;
  return <section className={`${s.section} ${goldlink ? s.goldlinkSales : ""}`} id="yaklasan-etkinlikler" aria-labelledby="group-events-title">
    {!goldlink && <header className={s.heading}>
      <div className={s.calendarHeading}>
        <div className={s.calendarMonth}>
          <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="5" y="7" width="22" height="22" rx="4" /><path d="M10 3v8M22 3v8M5 15h22M11 21h3M18 21h3" /></svg>
          <span>{calendarMonth}</span>
          <small>Enerji buluşmaları</small>
        </div>
        <div className={s.calendarCopy}>
          <p className={s.eyebrow}>GOLDKOZMOS · CANLI GRUP ÇALIŞMALARI</p>
          <h2 id="group-events-title">Yaklaşan <em>Etkinlikler</em></h2>
          <p className={s.intro}>Birlikte kendine alan aç. Sana yakın gelen çalışmayı keşfet, bu ayki buluşmalarda yerini al.</p>
        </div>
      </div>
      <nav className={s.calendarDates} aria-label="Etkinlik takvimindeki tarihler">
        {groupEvents.map(item => <button key={item.id} type="button" onClick={() => showEvent(item.id)}
          disabled={Date.parse(item.startsAt) <= now} aria-label={`${formatGroupEventDate(item.startsAt)} · ${item.title} etkinliğine git`}>
          <span>{new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", day: "2-digit" }).format(new Date(item.startsAt))}</span>
          <small>{new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", month: "short" }).format(new Date(item.startsAt))}</small>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
        </button>)}
      </nav>
    </header>}

    {goldlink ? null : carousel ? <p className={s.scrollHint}>Etkinlikleri kaydırarak keşfet →</p> : <p className={s.note}><a href={GROUP_TRACKING_PAGE}>Mevcut kaydını takip et</a></p>}
    {goldlink ? upcomingEvents[0] ? <>
      <button type="button" className={`${s.salesEntry} ${s.goldlinkSalesEntry}`} onClick={e=>{salesOpener.current=e.currentTarget;salesDialog.current?.showModal();}} aria-haspopup="dialog" aria-label={`Yaklaşan grup çalışması: ${upcomingEvents[0].title}, ${formatGroupEventDate(upcomingEvents[0].startsAt)}. Detayları aç`}>
        {upcomingEvents[0].cover ? <Image className={s.salesEntryArt} src={upcomingEvents[0].cover.src} alt="" width={84} height={84} /> : null}
        <span className={s.salesEntryCopy}><span className={s.salesEntryEyebrow}>{upcomingEvents[0].id === "ayrilik-sifasi-20261128" ? "28 KASIM · CANLI GRUP ÇALIŞMASI" : "YAKLAŞAN GRUP ÇALIŞMASI"}</span><strong id="group-events-title">{upcomingEvents[0].title}</strong><span className={s.salesEntryDate}>{formatGroupEventDate(upcomingEvents[0].startsAt)} · {formatGroupEventTime(upcomingEvents[0].startsAt)}</span><span className={s.salesEntryMeta}><span>{formatGroupEventDuration(upcomingEvents[0])} · Online</span><strong>{formatGroupPrice(groupEventAmountKurus(upcomingEvents[0]))}</strong></span></span>
        <b aria-hidden="true">Hemen kayıt ol <span>↗</span></b>
      </button>
      <dialog ref={salesDialog} className={s.salesPanel} aria-labelledby="sales-panel-title" onClose={()=>salesOpener.current?.focus({preventScroll:true})}><header className={s.dialogHeader}><h2 id="sales-panel-title">{upcomingEvents.length === 1 ? `${upcomingEvents[0].title} · ${formatGroupEventDate(upcomingEvents[0].startsAt)}` : "Yaklaşan grup çalışmaları"}</h2><button type="button" className={s.close} onClick={()=>salesDialog.current?.close()} aria-label="Grup çalışmaları panelini kapat" autoFocus>×</button></header><div className={s.salesPanelBody}>{eventList}</div></dialog>
    </> : <article className={s.salesArchive} aria-labelledby="group-events-title">
      <Image className={s.salesArchiveArt} src="/images/group-events/collective-work-update-v1.webp" alt="Altın ışıkla aydınlanan, grup çalışması için hazırlanmış dairesel buluşma alanı" fill sizes="(max-width: 600px) 92vw, 560px" />
      <div className={s.salesArchiveShade} aria-hidden="true" />
      <div className={s.salesArchiveContent}>
        <span className={s.salesArchiveEyebrow}>YENİ GRUP ÇALIŞMALARI</span>
        <h2 id="group-events-title">Aralık ayı çalışmaları güncelleniyor</h2>
        <p>Yeni grup çalışmaları ve buluşma tarihleri yakında burada.</p>
      </div>
      <span className={s.salesArchiveSeal} aria-hidden="true"><span>✦</span></span>
    </article> : eventList}
    {!goldlink && <p className={s.note}>Çalışmalar kişisel gelişim ve spiritüel farkındalık amaçlıdır; tıbbi tedavi veya psikoterapi yerine geçmez. Sonuç garantisi verilmez.</p>}
    <dialog ref={infoDialog} className={`${s.dialog} ${s.infoDialog} ${infoEvent?.id === "ayrilik-sifasi-20261128" ? s.breakupDialog : ""}`} aria-labelledby="group-info-title" onClose={() => { if (!dialog.current?.open) infoOpener.current?.focus({ preventScroll: true }); }}>
      <header className={s.dialogHeader}>{infoEvent?.id === "ayrilik-sifasi-20261128" ? <p className={s.breakupHeaderLabel}>GOLDKOZMOS <span>·</span> CANLI GRUP ÇALIŞMASI</p> : <h2 id="group-info-title">{infoEvent?.title}</h2>}<button type="button" className={s.close} aria-label="Çalışma bilgilerini kapat" onClick={() => infoDialog.current?.close()} autoFocus>×</button></header>
      {infoEvent ? <div className={s.infoBody}>
        {infoEvent.id === "ayrilik-sifasi-20261128" && infoEvent.cover ? <div className={s.breakupHero}>
          <Image src={infoEvent.cover.src} alt={infoEvent.cover.alt} fill priority sizes="(max-width:650px) 92vw, 580px" />
          <span className={s.breakupHeroShade} aria-hidden="true" />
          <div className={s.breakupHeroCopy}><span>KALBİNE ALAN AÇ · KENDİNE DÖN</span><h2 id="group-info-title">{infoEvent.title}</h2><p>Ayrılık sonrasında, kendi duygularına şefkatle yaklaşacağın canlı buluşma.</p></div>
          <span className={s.breakupHeroSeal} aria-hidden="true">✦</span>
        </div> : null}
        <p className={s.eyebrow}>CANLI GRUP ÇALIŞMASI · {formatGroupEventDuration(infoEvent)}</p>
        <div className={s.spiritualCopy}>{infoEvent.spiritualPurpose.split("\n\n").map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        {infoEvent.scope.length > 0 ? <><h3>Çalışmanın akışı</h3><ul className={s.flow}>{infoEvent.scope.map(step => <li key={step}>{step}</li>)}</ul></> : null}
        <div className={s.participationBox}>
          <h3>Katılım bilgileri</h3>
          <dl className={s.participation}>
            <div><dt>Tarih</dt><dd><time dateTime={infoEvent.startsAt}>{formatGroupEventDate(infoEvent.startsAt)} {new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", year: "numeric" }).format(new Date(infoEvent.startsAt))}</time></dd></div>
            <div><dt>Buluşma saati</dt><dd>{formatGroupEventTime(infoEvent.startsAt)} · Türkiye saati</dd></div>
            <div><dt>Süre</dt><dd>{formatGroupEventDuration(infoEvent)}</dd></div>
            <div><dt>Yer</dt><dd>Google Meet · Online, canlı grup çalışması</dd></div>
            <div><dt>Katılım ücreti</dt><dd>{formatGroupPrice(groupEventAmountKurus(infoEvent))}</dd></div>
          </dl>
        </div>
        {goldlink && infoEvent.shopierUrl && Date.parse(infoEvent.startsAt) > now
          ? <a className={`${s.button} ${s.registerButton} ${s.infoRegister}`} href={infoEvent.shopierUrl} target="_blank" rel="noopener noreferrer" data-shopier-context="group">{infoEvent.id === "ayrilik-sifasi-20261128" ? "Hemen kayıt ol" : "Shopier’de yerini ayır"} · {formatGroupPrice(groupEventAmountKurus(infoEvent))} <span aria-hidden="true">↗</span></a>
          : <button type="button" className={`${s.button} ${s.registerButton} ${s.infoRegister}`} onClick={registerFromInfo} disabled={Date.parse(infoEvent.startsAt) <= now}>Kayıt Ol <span aria-hidden="true">↗</span></button>}
      </div> : null}
    </dialog>
    <dialog ref={dialog} className={s.dialog} aria-labelledby="group-register-title" onCancel={e => { if (busy) e.preventDefault(); }} onClose={() => opener.current?.focus()}>
      <header className={s.dialogHeader}><h2 id="group-register-title">Çalışmaya kayıt ol</h2><button type="button" className={s.close} aria-label="Kayıt formunu kapat" disabled={busy} onClick={close}>×</button></header>
      {application ? <div className={s.status} aria-live="polite"><p className={s.eyebrow}>{application.eventTitle}</p>
        <h3 ref={resultHeading} tabIndex={-1}>{status?.paymentStatus === "refunded" ? "Ödeme iade durumunda." : approved ? "Katılımınız Onaylandı!" : status?.paymentStatus === "paid" ? "Ödeme alındı. Yönetici onayı bekleniyor." : "Başvurun alındı."}</h3>
        {approved ? (!error && <GroupInviteButtons invites={status.invites} />) : status?.whatsappRequest
          ? <GroupWhatsAppRequest title={application.eventTitle} request={status.whatsappRequest} />
          : <p>{status?.paymentStatus === "refunded" ? "Katılım durumun için bizimle iletişime geç." : GROUP_REGISTRATION_PENDING}</p>}
        {status?.paymentStatus === "pending" && application.bank ? <BankTransferInstructions bank={application.bank} amountKurus={application.amountKurus} /> : null}
        {status?.paymentStatus === "pending" && application.checkoutUrl ? <div className={s.actions}><a className={s.button} href={application.checkoutUrl} target="_blank" rel="noopener noreferrer">Shopier’de {formatGroupPrice(application.amountKurus)} öde ↗</a><button type="button" className={`${s.button} ${s.secondary}`} onClick={close}>Daha sonra devam et</button></div> : null}
        {error ? <p className={s.error} role="alert">{error}</p> : null}
      </div> : <form className={s.form} onSubmit={submit}>
        <GroupEventSelection selectedIds={selectedIds} now={now} disabled={busy} onChange={ids => { setSelectedIds(ids); setError(""); setTermsAccepted(false); }} />
        <div className={s.priceSummary} aria-live="polite" aria-atomic="true">
          <p><span>{selectedEvents.length} etkinlik · Normal toplam</span><span>{formatGroupPrice(price.subtotalKurus)}</span></p>
          {price.discountKurus > 0 ? <p><span>Paket indirimi</span><span>−{formatGroupPrice(price.discountKurus)}</span></p> : null}
          <p className={s.priceTotal}><strong>Ödenecek toplam</strong><strong>{formatGroupPrice(price.totalKurus)}</strong></p>
          <small>2 etkinlik 850 TL · 3 etkinlik 1.550 TL · 4 etkinlik 2.000 TL</small>
        </div>
        {!manualCheckout ? <fieldset className={s.paymentMethods} disabled={busy}><legend>Ödeme yöntemi</legend>
          <label><input type="radio" name="paymentMethod" value="bank_transfer" checked={paymentMethod === "bank_transfer"} onChange={() => { setPaymentMethod("bank_transfer"); setTermsAccepted(false); }} /><span><strong>IBAN ile ödeme</strong><small>Havale / EFT / FAST · Yönetici onaylı kayıt</small></span></label>
          <label><input type="radio" name="paymentMethod" value="shopier" checked={paymentMethod === "shopier"} onChange={() => { setPaymentMethod("shopier"); setTermsAccepted(false); }} /><span><strong>Kartla ödeme · Shopier</strong><small>Kredi veya banka kartıyla ödeme alternatifi</small></span></label>
        </fieldset> : null}
        <label>Ad ve soyad<input name="fullName" autoComplete="name" required minLength={3} maxLength={120} /></label>
        <label>E-posta adresi<input name="email" type="email" autoComplete="email" required maxLength={254} />{!manualCheckout ? <span className={s.note}>Kartla ödemede Shopier üzerinde de aynı e-postayı kullan.</span> : null}</label>
        <label>WhatsApp / telefon numarası<input name="phone" type="tel" autoComplete="tel" inputMode="tel" required minLength={10} maxLength={24} placeholder="+90 5xx xxx xx xx" /></label>
        <label className={s.check}><input name="whatsappOptIn" type="checkbox" /><span>GoldKozmos tarafından kayıt onayımın bu numaraya WhatsApp üzerinden bildirilmesini istiyorum.</span></label>
        <div className={s.honeypot} aria-hidden="true"><label>Web sitesi<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <label className={s.check}><input name="privacy" type="checkbox" required /><span><a href="/kvkk-aydinlatma-metni" target="_blank" rel="noopener noreferrer">KVKK aydınlatma metnini</a> okudum. İletişim bilgilerimin başvuru, ödeme takibi ve katılım bilgilendirmeleri için kullanılacağı konusunda bilgilendirildim.</span></label>
        <label className={s.check}><input name="terms" type="checkbox" required checked={termsAccepted} onChange={e => setTermsAccepted(e.target.checked)} /><span>Seçtiğim çalışmaların tarihlerini, toplam {formatGroupPrice(price.totalKurus)} ücretini, <a href="/mesafeli-satis-sozlesmesi" target="_blank" rel="noopener noreferrer">satış koşullarını</a> ve <a href="/iptal-ve-iade-politikasi" target="_blank" rel="noopener noreferrer">iptal/iade politikasını</a> okudum ve kabul ediyorum. Kaydımın ödeme kontrolü ve yönetici onayından sonra kesinleşeceğini biliyorum.</span></label>
        {selection && !available ? <p className={s.notice}>Seçtiğin paket için kayıt henüz açılmadı. Lütfen daha sonra tekrar kontrol et.</p> : null}
        {error ? <p className={s.error} role="alert">{error}</p> : null}
        <button className={s.button} type="submit" disabled={busy || !available}>{busy ? "Başvurun kaydediliyor…" : manualCheckout ? "Başvuruyu Kaydet" : `${paymentMethod === "bank_transfer" ? "Başvur ve IBAN bilgilerini gör" : "Başvur ve kartla ödemeye geç"} · ${formatGroupPrice(price.totalKurus)}`}</button>
        <p className={s.note}>{manualCheckout ? "Başvurunu kaydettikten sonra seçtiğin çalışmalar için hazır mesajı WhatsApp’tan gönderebilirsin." : "Bu form kart bilgisi istemez. Formun gönderilmesi veya ödeme sayfasından geri dönmek tek başına kesin kayıt oluşturmaz."}</p>
      </form>}
    </dialog>
  </section>;
}
