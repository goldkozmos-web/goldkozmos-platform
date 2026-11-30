"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { groupEventSelection, groupEventPrice, groupEvents, formatGroupEventDate, formatGroupEventTime, formatGroupEventDuration, groupEventAmountKurus, formatGroupPrice } from "../../data/groupEvents";
import BankTransferInstructions, { type BankInstructions } from "../group-events/BankTransferInstructions";
import GroupInviteButtons from "../group-events/GroupInviteButtons";
import GroupWhatsAppRequest from "../group-events/GroupWhatsAppRequest";
import HomeGroupProgramCarousel from "../group-events/HomeGroupProgramCarousel";
import { GROUP_REGISTRATION_PENDING, GROUP_TRACKING_STORAGE, type GroupTrackingStatus } from "../../lib/group-events/tracking";
import { GOLDKOZMOS_WHATSAPP_CHAT } from "../../lib/appointments";
import styles from "../../app/goldlink/page.module.css";
import registrationStyles from "../group-events/GroupEvents.module.css";

type Registration = { registrationId: string; checkoutUrl: string | null; bank: BankInstructions | null; amountKurus: number; eventTitle: string };
type RegistrationStatus = Pick<GroupTrackingStatus, "paymentStatus" | "approved" | "invites" | "whatsappRequest">;

export default function UpcomingGoldlinkEvents({ manualCheckout, whatsappEnabled, bankEnabled, enabledSelections }: { manualCheckout: boolean; whatsappEnabled: boolean; bankEnabled: boolean; enabledSelections: string[] }) {
  const [now, setNow] = useState(() => Date.now());
  const [registering, setRegistering] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"bank_transfer" | "shopier">("bank_transfer");
  const [application, setApplication] = useState<Registration | null>(null);
  const [status, setStatus] = useState<RegistrationStatus | null>(null);
  const infoDialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  useEffect(() => { const timer = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer); }, []);
  const upcoming = groupEvents.filter(event => Date.parse(event.startsAt) > now).sort((a,b) => Date.parse(a.startsAt)-Date.parse(b.startsAt));
  const next = upcoming[0];
  const selection = next ? groupEventSelection([next.id]) : null;
  const price = selection ?? groupEventPrice(0);
  const shopierEnabled = !!selection && enabledSelections.includes(selection.key);
  const registrationAvailable = !!selection && (manualCheckout ? whatsappEnabled : paymentMethod === "bank_transfer" ? bankEnabled : shopierEnabled);
  const approved = status?.paymentStatus === "paid" && status.approved;

  useEffect(() => { if (infoDialog.current?.open) infoDialog.current.scrollTop = 0; }, [registering, application]);

  useEffect(() => {
    if (!application) return;
    let active = true, checking = false;
    const check = async () => {
      if (checking) return;
      checking = true;
      try {
        const response = await fetch("/api/group-events/registrations/" + application.registrationId, { cache: "no-store", credentials: "same-origin", signal: AbortSignal.timeout(8000) });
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
    return () => { active = false; clearInterval(interval); document.removeEventListener("visibilitychange", checkIfVisible); };
  }, [application]);

  if (!next) return <section aria-label="Etkinlik takvimi: yaklaşan grup çalışmaları" className={`${styles.upcomingGroup} ${styles.homeCollective}`}>
    <header className={styles.homeCollectiveHeading}><p>GOLDKOZMOS · ETKİNLİK TAKVİMİ</p><h2>Yaklaşan grup çalışmaları</h2></header>
    <HomeGroupProgramCarousel />
    <button type="button" className={styles.homeCollectiveEmpty} aria-haspopup="dialog" onClick={event => { opener.current = event.currentTarget; infoDialog.current?.showModal(); }}>Takvimi ve kayıt bilgisini aç <span>Yeni tarihleri gör ↗</span></button>
    <dialog ref={infoDialog} className={styles.homeCollectiveDialog} aria-labelledby="home-collective-empty-title" onClose={() => opener.current?.focus({ preventScroll: true })}>
      <header className={styles.homeCollectiveDialogHeader}><p>ETKİNLİK TAKVİMİ</p><button type="button" aria-label="Takvim penceresini kapat" onClick={() => infoDialog.current?.close()}>×</button></header>
      <div className={styles.homeCollectiveDialogBody}>
        <h2 id="home-collective-empty-title">Yeni grup çalışmaları yakında.</h2>
        <p className={styles.homeCollectiveDialogLead}>Yeni tarihleri ilk öğrenmek ve kayıt hakkında hızlıca bilgi almak için WhatsApp’tan yaz.</p>
        <a className={styles.homeCollectiveRegister} href="/etkinlikler#aylik-grup-calismalari">Aylık grup çalışmalarını incele <span aria-hidden="true">↗</span></a>
        <a className={styles.homeCollectiveWhatsApp} href={`${GOLDKOZMOS_WHATSAPP_CHAT}?text=${encodeURIComponent("Merhaba, yaklaşan Goldkozmos grup çalışmaları ve kayıt tarihleri hakkında bilgi almak istiyorum.")}`} target="_blank" rel="noopener noreferrer">WhatsApp’tan hızlı bilgi al <span aria-hidden="true">↗</span></a>
      </div>
    </dialog>
  </section>;

  function openRegistration() {
    setPaymentMethod(manualCheckout ? "bank_transfer" : bankEnabled ? "bank_transfer" : "shopier");
    setRegistering(true);
    setBusy(false);
    setError("");
    setTermsAccepted(false);
    setApplication(null);
    setStatus(null);
  }

  function closeDialog() {
    if (busy) return;
    infoDialog.current?.close();
    setRegistering(false);
    setApplication(null);
    setStatus(null);
    setError("");
  }

  async function submitRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !registrationAvailable || !selection || !next) return;
    const data = new FormData(event.currentTarget);
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/group-events/registrations", {
        method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", signal: AbortSignal.timeout(15000),
        body: JSON.stringify({ eventIds: [next.id], checkoutChannel: manualCheckout ? "whatsapp" : "online", paymentMethod, fullName: data.get("fullName"), email: data.get("email"), phone: data.get("phone"), whatsappOptIn: data.get("whatsappOptIn") === "on", privacyAcknowledged: data.get("privacy") === "on", termsAccepted: data.get("terms") === "on", website: data.get("website") }),
      });
      const pack = await response.json();
      if (!response.ok) throw new Error(pack.error ?? "Başvuru kaydedilemedi.");
      if (pack.paymentMethod !== paymentMethod) throw new Error("Ödeme yöntemi doğrulanamadı.");
      if (paymentMethod === "shopier" && !/^https:\/\/www\.shopier\.com\/(?:[0-9]+|goldkozmos\/[0-9]+)\/?$/.test(pack.checkoutUrl)) throw new Error("Ödeme bağlantısı doğrulanamadı.");
      if (manualCheckout && !pack.whatsappRequest?.code) throw new Error("Başvuru kodu alınamadı.");
      if (!manualCheckout && paymentMethod === "bank_transfer" && (!pack.bank?.iban || !pack.bank?.description)) throw new Error("Banka bilgileri doğrulanamadı.");
      if (pack.amountKurus !== price.totalKurus) throw new Error("Katılım ücreti değişti. Lütfen yeniden kontrol et.");
      setApplication({ registrationId: pack.registrationId, bank: pack.bank, checkoutUrl: pack.checkoutUrl, amountKurus: pack.amountKurus, eventTitle: pack.eventTitle });
      setStatus({ paymentStatus: "pending", approved: false, invites: [], whatsappRequest: pack.whatsappRequest });
      try { localStorage.setItem(GROUP_TRACKING_STORAGE, pack.registrationId); } catch { /* Keep the registration result visible if browser storage is unavailable. */ }
      if (paymentMethod === "shopier") window.dispatchEvent(new CustomEvent("goldkozmos:shopier-checkout", { detail: { href: pack.checkoutUrl, title: pack.eventTitle, price: formatGroupPrice(pack.amountKurus) } }));
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Başvuru kaydedilemedi."); }
    finally { setBusy(false); }
  }
  return <section aria-label="Etkinlik takvimi: yaklaşan grup çalışmaları" className={`${styles.upcomingGroup} ${styles.homeCollective}`}>
    <header className={styles.homeCollectiveHeading}><p>GOLDKOZMOS · ETKİNLİK TAKVİMİ</p><h2>Yaklaşan grup çalışmaları</h2></header>
    <HomeGroupProgramCarousel />
    <article data-goldlink-id="grup-calismalari" className={`${styles.november} ${styles.homeCollectiveCard}`}>
      <span className={styles.novemberArtwork} aria-hidden="true">{next.cover && <Image src={next.cover.src} alt="" fill sizes="510px" />}</span>
      <span className={styles.novemberLabel}>✦ YAKLAŞAN KOLEKTİF ÇALIŞMA</span>
      <h2>{next.title}</h2>
      <p>{formatGroupEventDate(next.startsAt)} · {formatGroupEventTime(next.startsAt)}<br />Online grup çalışması</p>
      <button type="button" className={styles.novemberButton} aria-haspopup="dialog" aria-controls="home-collective-info" onClick={event => { opener.current = event.currentTarget; infoDialog.current?.showModal(); }}>
        Kayıt ve bilgiyi incele <span aria-hidden="true">↗</span>
      </button>
    </article>
    <dialog ref={infoDialog} id="home-collective-info" className={styles.homeCollectiveDialog} aria-labelledby={registering ? "home-collective-registration-title" : "home-collective-title"} onCancel={event => { if (busy) event.preventDefault(); }} onClose={() => { setRegistering(false); opener.current?.focus({ preventScroll: true }); }}>
      <header className={styles.homeCollectiveDialogHeader}>
        <p>{registering ? "KOLEKTİF ÇALIŞMA · KAYIT" : "YAKLAŞAN KOLEKTİF ÇALIŞMA"}</p>
        <div className={styles.homeCollectiveDialogHeaderActions}>
          {registering && !application ? <button type="button" className={styles.homeCollectiveBack} onClick={() => { setRegistering(false); setError(""); }}>Çalışma bilgisine dön</button> : null}
          <button type="button" aria-label="Bilgi penceresini kapat" disabled={busy} onClick={closeDialog}>×</button>
        </div>
      </header>
      {!registering ? <>
        {next.cover ? <Image className={styles.homeCollectiveDialogImage} src={next.cover.src} alt={next.cover.alt} width={900} height={650} /> : null}
        <div className={styles.homeCollectiveDialogBody}>
          <h2 id="home-collective-title">{next.title}</h2>
          <p className={styles.homeCollectiveDialogLead}>{next.purpose}</p>
          <a className={styles.homeCollectiveRegister} href="/etkinlikler#aylik-grup-calismalari">Aylık grup çalışmalarını incele <span aria-hidden="true">↗</span></a>
          <dl className={styles.homeCollectiveDetails}>
            <div><dt>Tarih ve saat</dt><dd>{formatGroupEventDate(next.startsAt)} · {formatGroupEventTime(next.startsAt)} · Türkiye saati</dd></div>
            <div><dt>Süre ve katılım</dt><dd>{formatGroupEventDuration(next)} · Google Meet üzerinden canlı grup çalışması</dd></div>
            <div><dt>Katılım ücreti</dt><dd>{formatGroupPrice(groupEventAmountKurus(next))}</dd></div>
          </dl>
          {next.shopierUrl
            ? <a className={styles.homeCollectiveRegister} href={next.shopierUrl} target="_blank" rel="noopener noreferrer">Shopier’de satın al · {formatGroupPrice(groupEventAmountKurus(next))} <span aria-hidden="true">↗</span></a>
            : <button type="button" className={styles.homeCollectiveRegister} onClick={openRegistration}>Hızlı kayıt <span aria-hidden="true">↗</span></button>}
        </div>
      </> : application ? <div className={registrationStyles.status} aria-live="polite">
        <p className={registrationStyles.eyebrow}>{application.eventTitle}</p>
        <h2 id="home-collective-registration-title">{status?.paymentStatus === "refunded" ? "Ödeme iade durumunda." : approved ? "Katılımınız onaylandı!" : status?.paymentStatus === "paid" ? "Ödeme alındı. Yönetici onayı bekleniyor." : "Başvurun alındı."}</h2>
        {approved ? (!error && status ? <GroupInviteButtons invites={status.invites} /> : null) : status?.whatsappRequest ? <GroupWhatsAppRequest title={application.eventTitle} request={status.whatsappRequest} /> : <p>{status?.paymentStatus === "refunded" ? "Katılım durumun için bizimle iletişime geç." : GROUP_REGISTRATION_PENDING}</p>}
        {status?.paymentStatus === "pending" && application.bank ? <BankTransferInstructions bank={application.bank} amountKurus={application.amountKurus} /> : null}
        {status?.paymentStatus === "pending" && application.checkoutUrl ? <a className={registrationStyles.button} href={application.checkoutUrl} target="_blank" rel="noopener noreferrer">Shopier’de {formatGroupPrice(application.amountKurus)} öde ↗</a> : null}
        {error ? <p className={registrationStyles.error} role="alert">{error}</p> : null}
      </div> : <form className={`${registrationStyles.form} ${styles.homeCollectiveForm}`} onSubmit={submitRegistration}>
        <h2 id="home-collective-registration-title">{next.title} için kayıt</h2>
        <p className={registrationStyles.notice}>{formatGroupEventDate(next.startsAt)} · {formatGroupEventTime(next.startsAt)} · {formatGroupEventDuration(next)} · {formatGroupPrice(price.totalKurus)}</p>
        {!manualCheckout ? <fieldset className={registrationStyles.paymentMethods} disabled={busy}><legend>Ödeme yöntemi</legend>
          {bankEnabled ? <label><input type="radio" name="paymentMethod" value="bank_transfer" checked={paymentMethod === "bank_transfer"} onChange={() => setPaymentMethod("bank_transfer")} /><span><strong>IBAN ile ödeme</strong><small>Havale / EFT / FAST · Yönetici onaylı kayıt</small></span></label> : null}
          {shopierEnabled ? <label><input type="radio" name="paymentMethod" value="shopier" checked={paymentMethod === "shopier"} onChange={() => setPaymentMethod("shopier")} /><span><strong>Kartla ödeme · Shopier</strong><small>Kredi veya banka kartıyla güvenli ödeme</small></span></label> : null}
        </fieldset> : null}
        <label>Ad ve soyad<input name="fullName" autoComplete="name" required minLength={3} maxLength={120} /></label>
        <label>E-posta adresi<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>WhatsApp / telefon numarası<input name="phone" type="tel" autoComplete="tel" inputMode="tel" required minLength={10} maxLength={24} placeholder="+90 5xx xxx xx xx" /></label>
        <label className={registrationStyles.check}><input name="whatsappOptIn" type="checkbox" /><span>Kayıt onayımın WhatsApp üzerinden bildirilmesini istiyorum.</span></label>
        <div className={registrationStyles.honeypot} aria-hidden="true"><label>Web sitesi<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <label className={registrationStyles.check}><input name="privacy" type="checkbox" required /><span><a href="/kvkk-aydinlatma-metni" target="_blank" rel="noopener noreferrer">KVKK aydınlatma metnini</a> okudum. İletişim bilgilerimin başvuru ve katılım bilgilendirmeleri için kullanılacağı konusunda bilgilendirildim.</span></label>
        <label className={registrationStyles.check}><input name="terms" type="checkbox" required checked={termsAccepted} onChange={event => setTermsAccepted(event.target.checked)} /><span>{formatGroupPrice(price.totalKurus)} katılım ücretini, <a href="/mesafeli-satis-sozlesmesi" target="_blank" rel="noopener noreferrer">satış koşullarını</a> ve <a href="/iptal-ve-iade-politikasi" target="_blank" rel="noopener noreferrer">iptal/iade politikasını</a> okudum ve kabul ediyorum.</span></label>
        {!registrationAvailable ? <p className={registrationStyles.notice}>Bu çalışma için çevrim içi kayıt şu anda kapalı. Lütfen bizimle iletişime geç.</p> : null}
        {error ? <p className={registrationStyles.error} role="alert">{error}</p> : null}
        <button className={registrationStyles.button} type="submit" disabled={busy || !registrationAvailable}>{busy ? "Başvurun kaydediliyor…" : manualCheckout ? "Başvuruyu Kaydet" : paymentMethod === "bank_transfer" ? "Başvur ve IBAN bilgilerini gör" : "Başvur ve kartla ödemeye geç"}</button>
        <p className={registrationStyles.note}>{manualCheckout ? "Başvurunu kaydettikten sonra hazır mesajı WhatsApp’tan gönderebilirsin." : "Kayıt bilgilerin bu pencerede alınır. Kartla ödeme adımında Shopier açılır."}</p>
      </form>}
    </dialog>
  </section>;
}
