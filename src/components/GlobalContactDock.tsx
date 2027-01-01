"use client";
import SocialIcon from "./SocialIcon";
import "../styles/contact-sales.css";


import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

import {
  BIREBIR_SERVICE_CARDS,
  ENERJI_SERVICE_CARDS,
  canSubmitRandevuRequest,
  formatRandevuDate,
  randevuRequestSummary,
  randevuWhatsappHref,
} from "../lib/randevu-al/booking";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/channel/ty946PWiqmkUZns-/",
    platform: "instagram" as const,
  },
  {
    name: "WhatsApp Kanalı",
    href: "https://whatsapp.com/channel/0029Vb8BNoHHwXbBIssG2k1s",
    platform: "whatsapp" as const,
  },
  {
    name: "Threads",
    href: "https://www.threads.com/@goldkozmos",
    platform: "threads" as const,
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@goldkozmos",
    platform: "youtube" as const,
  },
];

const whatsappActions = [
  { title: "Aşk ve ilişki arketipin", description: "Ücretsiz testle ilişkideki arketipini keşfet.", href: "/arketip-testi", image: "/images/home-spotlight/arketip-testi-modern.webp", featured: true },
  { title: "Çalışmaları ve fiyatları gör", description: "Aşk Rezonansı, Tarot ve Numeroloji seçeneklerini incele.", href: "/calismalar", image: "/images/calismalar-rezonans/v2/ask-rezonansi-kalp.webp", featured: false },
  { title: "Enerji Rezonansı Grup Çalışmaları", description: "Grup çalışmalarını, buluşma tarihlerini ve katılım seçeneklerini incele.", href: "/grup-calismalari", image: "/images/work-art/cinematic-v1/ayrilik-sifasi.webp", featured: false },
  { title: "Hızlıca çalışma seç", description: "Aşk Rezonansı, Tarot veya Numeroloji için WhatsApp’tan yaz.", href: "#hizli-calisma-sec", image: "/images/services/tarot-yazisiz-altin.webp", featured: false, quickSelect: true },
];

const quickWorkOptions = [
  { title: "Aşk Rezonansı", description: "Birebir kozmik enerji çalışması", message: "Merhaba, Aşk Rezonansı birebir çalışması hakkında bilgi ve randevu almak istiyorum." },
  { title: "Aşk Numerolojisi", description: "İlişkilere özel sayı haritası analizi", message: "Merhaba, Aşk Numerolojisi analizi hakkında bilgi almak istiyorum." },
  { title: "Aşk Tarotu", description: "Aşk ve ilişkiler üzerine kişisel yorum", message: "Merhaba, Aşk Tarotu yorumu hakkında bilgi almak istiyorum." },
];

const whatsappNumber = "905054722153";
const WEEKDAYS = ["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pz"];

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function toIsoDate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function startOfDay(date: Date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

function minSelectableIso(now = new Date()) {
  const next = startOfDay(now);
  next.setDate(next.getDate() + 1);
  return toIsoDate(next);
}

function whatsappHref(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function monthLabel(year: number, month: number) {
  return new Date(year, month, 1).toLocaleDateString("tr-TR", {
    month: "long",
    year: "numeric",
  });
}

function calendarCells(year: number, month: number) {
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<{ iso: string | null; day: number | null }> = [];

  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push({ iso: null, day: null });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({
      iso: `${year}-${pad(month + 1)}-${pad(day)}`,
      day,
    });
  }

  return cells;
}

const dockStyles = `
  .goldkozmosGlobalContactDock,
  .goldkozmosGlobalContactPanel,
  .goldkozmosGlobalContactBackdrop {
    display: none;
  }

  @media (max-width: 700px) {
    .homeV3FloatingWhatsapp,
    .goldcastFloatingWhatsapp {
      display: none !important;
    }

    .siteGlobalBackToTop {
      display: none !important;
    }

    .goldkozmosGlobalContactButton,
    .goldkozmosGlobalContactButton img {
      display: none !important;
    }

    .goldkozmosGlobalBackToTop {
      position: absolute;
      right: 0;
      bottom: 0;
      z-index: 3;
      width: 44px;
      height: 44px;
      margin: 0;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 0;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
      cursor: pointer;
      pointer-events: auto;
      appearance: none;
      -webkit-appearance: none;
    }

    .goldkozmosGlobalBackToTop::before,
    .goldkozmosGlobalBackToTop::after {
      content: none;
      display: none;
    }

    .goldkozmosGlobalBackToTop svg {
      width: 24px;
      height: 24px;
      display: block;
      overflow: visible;
    }

    .goldkozmosGlobalContactDock {
      position: fixed;
      right: 16px;
      bottom: calc(102px + env(safe-area-inset-bottom, 0px));
      z-index: 99998;
      display: flex;
      align-items: center;
      pointer-events: none;
    }

    .goldkozmosGlobalContactBackdrop {
      position: fixed;
      inset: 0;
      z-index: 100020;
      display: block;
      margin: 0;
      padding: 0;
      border: 0;
      background: rgba(16, 10, 6, 0.52);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 180ms ease, visibility 180ms ease;
    }

    .goldkozmosGlobalContactBackdrop.isOpen {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }

    .goldkozmosGlobalContactPanel {
      position: fixed;
      left: 50%;
      top: 50%;
      right: auto;
      bottom: auto;
      z-index: 100021;
      box-sizing: border-box;
      width: 90vw;
      max-width: 420px;
      max-height: min(82dvh, 720px);
      padding: 0;
      display: flex;
      flex-direction: column;
      border: 1px solid rgba(213, 168, 82, 0.38);
      border-radius: 28px;
      background:
        radial-gradient(circle at 100% 0%, rgba(205, 158, 73, 0.13), transparent 34%),
        linear-gradient(145deg, rgba(36, 24, 16, 0.99), rgba(20, 14, 10, 0.99));
      box-shadow:
        0 24px 64px rgba(0, 0, 0, 0.38),
        inset 0 1px 0 rgba(255, 255, 255, 0.035);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transform: translate(-50%, -46%) scale(0.96);
      transform-origin: center center;
      transition: opacity 180ms ease, visibility 180ms ease, transform 220ms ease;
    }

    .goldkozmosGlobalContactPanel.isOpen {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translate(-50%, -50%) scale(1);
    }

    .goldkozmosGlobalContactTop {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      padding: 18px 18px 10px;
    }

    .goldkozmosGlobalContactIntro {
      padding: 0;
      min-width: 0;
    }

    .goldkozmosGlobalContactIntro small {
      display: block;
      margin-bottom: 5px;
      color: #c99a47;
      font-size: 7px;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }

    .goldkozmosGlobalContactIntro strong {
      display: block;
      color: #fffaf1;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 22px;
      line-height: 1.05;
      font-weight: 400;
    }

    .goldkozmosGlobalContactClose {
      flex: 0 0 36px;
      width: 36px;
      height: 36px;
      margin: 0;
      padding: 0;
      border: 1px solid rgba(215, 171, 91, 0.28);
      border-radius: 50%;
      background: rgba(255, 250, 241, 0.06);
      color: #f3e6cc;
      font-size: 18px;
      line-height: 1;
      cursor: pointer;
    }

    .goldkozmosGlobalContactBody {
      min-height: 0;
      padding: 0 18px 18px;
      overflow-y: auto;
      overscroll-behavior: contain;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .goldkozmosGlobalWhatsappActions {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
    }

    .goldkozmosGlobalWhatsappAction {
      min-height: 56px;
      padding: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      border: 1px solid rgba(215, 171, 91, 0.16);
      border-radius: 14px;
      background: rgba(255, 250, 241, 0.035);
      color: #fff8ec;
      text-decoration: none;
      cursor: pointer;
      appearance: none;
      font: inherit;
      text-align: left;
      transition: transform 160ms ease, border-color 160ms ease, background 160ms ease;
    }

    .goldkozmosGlobalWhatsappAction:first-child,
    .goldkozmosGlobalWhatsappAction.isFeatured {
      border-color: rgba(215, 171, 91, 0.42);
      background: linear-gradient(135deg, rgba(195, 145, 58, 0.16), rgba(255, 250, 241, 0.035));
    }

    .goldkozmosGlobalWhatsappAction span:first-child {
      max-width: 118px;
      font-size: 9.5px;
      line-height: 1.25;
      font-weight: 600;
    }

    .goldkozmosGlobalWhatsappAction span:last-child {
      flex: 0 0 auto;
      color: #d6a54d;
      font-size: 12px;
    }

    .goldkozmosGlobalWhatsappAction:nth-child(5) {
      grid-column: 1 / -1;
    }

    .goldkozmosGlobalWhatsappAction:nth-child(5) span:first-child {
      max-width: none;
    }

    .goldkozmosGlobalContactBack {
      align-self: flex-start;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: #d4a552;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      cursor: pointer;
    }

    .goldkozmosGlobalCalendar {
      display: grid;
      gap: 10px;
    }

    .goldkozmosGlobalCalendarNav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .goldkozmosGlobalCalendarNav strong {
      color: #fffaf1;
      font-size: 13px;
      font-weight: 600;
      text-transform: capitalize;
    }

    .goldkozmosGlobalCalendarNav button {
      width: 32px;
      height: 32px;
      border: 1px solid rgba(215, 171, 91, 0.22);
      border-radius: 50%;
      background: rgba(255, 250, 241, 0.05);
      color: #f3e6cc;
      cursor: pointer;
    }

    .goldkozmosGlobalCalendarNav button:disabled {
      opacity: 0.35;
      cursor: default;
    }

    .goldkozmosGlobalCalendarWeek {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 4px;
      color: rgba(255, 250, 241, 0.42);
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-align: center;
    }

    .goldkozmosGlobalCalendarGrid {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 4px;
    }

    .goldkozmosGlobalCalendarDay {
      min-height: 36px;
      border: 0;
      border-radius: 10px;
      background: rgba(255, 250, 241, 0.04);
      color: #fff8ec;
      font-size: 12px;
      cursor: pointer;
    }

    .goldkozmosGlobalCalendarDay.isMuted {
      visibility: hidden;
      pointer-events: none;
    }

    .goldkozmosGlobalCalendarDay:disabled {
      color: rgba(255, 250, 241, 0.28);
      background: transparent;
      cursor: default;
    }

    .goldkozmosGlobalCalendarDay.isOn {
      background: linear-gradient(180deg, #f0d48a, #c9a24a);
      color: #211812;
      font-weight: 700;
    }

    .goldkozmosGlobalServiceHead {
      margin: 4px 0 0;
      color: rgba(255, 250, 241, 0.72);
      font-size: 12px;
      line-height: 1.45;
    }

    .goldkozmosGlobalServiceHead strong {
      color: #f0d48a;
      text-transform: capitalize;
    }

    .goldkozmosGlobalServiceLabel {
      margin: 8px 0 0;
      color: #c99a47;
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .goldkozmosGlobalServiceGrid {
      display: grid;
      gap: 6px;
    }

    .goldkozmosGlobalServiceCard {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      min-height: 52px;
      padding: 10px 12px;
      border: 1px solid rgba(215, 171, 91, 0.18);
      border-radius: 14px;
      background: rgba(255, 250, 241, 0.04);
      color: #fff8ec;
      font: inherit;
      text-align: left;
      cursor: pointer;
      appearance: none;
    }

    .goldkozmosGlobalServiceCard b {
      display: block;
      font-size: 12px;
      font-weight: 700;
    }

    .goldkozmosGlobalServiceCard small {
      display: block;
      margin-top: 3px;
      color: rgba(240, 212, 138, 0.82);
      font-size: 10px;
      font-weight: 600;
    }

    .goldkozmosGlobalServiceCard.isOn {
      border-color: #c9a24a;
      background: linear-gradient(180deg, rgba(240, 212, 138, 0.22), rgba(201, 162, 74, 0.16));
      box-shadow: 0 0 0 1px #c9a24a inset;
    }

    .goldkozmosGlobalWhatsappCta,
    .goldkozmosGlobalWhatsappCta.isOff {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 48px;
      padding: 0 16px;
      border: 0;
      border-radius: 999px;
      font: inherit;
      font-size: 13px;
      font-weight: 800;
      text-align: center;
      text-decoration: none;
    }

    .goldkozmosGlobalWhatsappCta {
      background: linear-gradient(180deg, #f0d48a, #c9a24a);
      color: #211812;
    }

    .goldkozmosGlobalWhatsappCta.isOff {
      background: rgba(255, 250, 241, 0.08);
      color: rgba(255, 250, 241, 0.42);
      cursor: not-allowed;
    }

    .goldkozmosGlobalContactDivider {
      height: 1px;
      background: rgba(215, 171, 91, 0.12);
    }

    .goldkozmosGlobalChannelsHead {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .goldkozmosGlobalChannelsHead span {
      color: #d4a552;
      font-size: 7.5px;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
    }

    .goldkozmosGlobalChannelsHead small {
      color: rgba(255, 250, 241, 0.48);
      font-size: 7px;
    }

    .goldkozmosGlobalChannels {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      flex-wrap: wrap;
    }

    .goldkozmosGlobalChannelLink {
      flex: 0 0 28px;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(215, 171, 91, 0.20);
      border-radius: 50%;
      background: rgba(255, 250, 241, 0.045);
      text-decoration: none;
      overflow: hidden;
    }

    .goldkozmosGlobalChannelLink img {
      width: 22px;
      height: 22px;
      display: block;
      object-fit: cover;
      border-radius: 50%;
    }

    .goldkozmosGlobalContactButton {
      position: relative;
      z-index: 2;
      flex: 0 0 54px;
      width: 54px;
      height: 54px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(215, 171, 91, 0.68);
      border-radius: 50%;
      background:
        radial-gradient(circle at 35% 28%, rgba(214, 169, 82, 0.18), transparent 38%),
        #1f1510;
      box-shadow:
        0 13px 34px rgba(0, 0, 0, 0.30),
        inset 0 0 0 4px rgba(225, 179, 92, 0.035);
      cursor: pointer;
      pointer-events: auto;
    }

    .goldkozmosGlobalContactButton img {
      width: 42px;
      height: 42px;
      display: block;
      object-fit: cover;
      border-radius: 50%;
    }
  }
`;

export default function GlobalContactDock() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"menu" | "calendar" | "quick-select">("menu");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [cursor, setCursor] = useState(() => {
    const min = minSelectableIso();
    const [year, month] = min.split("-").map(Number);
    return { year, month: month - 1 };
  });

  const minIso = minSelectableIso();
  const cells = useMemo(
    () => calendarCells(cursor.year, cursor.month),
    [cursor.month, cursor.year],
  );

  const ready = canSubmitRandevuRequest(selectedDate, selectedService);

  function resetPanel() {
    setOpen(false);
    setStep("menu");
    setSelectedDate(null);
    setSelectedService(null);
  }

  useEffect(() => {
    resetPanel();
  }, [pathname]);

  useEffect(() => {
    const toggleWhatsApp = () => {
      setOpen((current) => {
        if (current) {
          setStep("menu");
          setSelectedDate(null);
          setSelectedService(null);
        }
        return !current;
      });
    };
    const closeWhatsApp = () => resetPanel();

    window.addEventListener("goldkozmos:toggle-whatsapp", toggleWhatsApp);
    window.addEventListener("goldkozmos:close-whatsapp", closeWhatsApp);

    return () => {
      window.removeEventListener(
        "goldkozmos:toggle-whatsapp",
        toggleWhatsApp,
      );
      window.removeEventListener(
        "goldkozmos:close-whatsapp",
        closeWhatsApp,
      );
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        resetPanel();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const prevMonthDisabled =
    cursor.year < Number(minIso.slice(0, 4)) ||
    (cursor.year === Number(minIso.slice(0, 4)) &&
      cursor.month <= Number(minIso.slice(5, 7)) - 1);

  /*
    Mobilde bottom bar WhatsApp paneli bu dock’tan açılır.
    Yuvarlak WhatsApp butonu yok; yalnızca yukarı-ok durur.
  */

  if (isAdmin) {
    return null;
  }

  return (
    <>
      <style>{dockStyles}</style>

      <button
        type="button"
        className={`goldkozmosGlobalContactBackdrop${open ? " isOpen" : ""}`}
        aria-label="WhatsApp yardımını kapat"
        tabIndex={open ? 0 : -1}
        onClick={resetPanel}
      />

      <div
        className={`goldkozmosGlobalContactPanel ${open ? "isOpen" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="goldkozmosWhatsappHelpTitle"
        aria-hidden={!open}
      >
        <div className="goldkozmosGlobalContactTop">
          <div className="goldkozmosGlobalContactIntro">
            <small>HIZLI ERİŞİM</small>
            <strong id="goldkozmosWhatsappHelpTitle">
              {step === "calendar"
                ? selectedService
                  ? "Talebi ilet"
                  : selectedDate
                    ? "Çalışmayı seç"
                    : "Randevu günü seç"
                : step === "quick-select"
                  ? "Çalışmanı seç, hemen yaz."
                : "Kendin için ilk adımı seç."}
            </strong>
          </div>
          <button
            type="button"
            className="goldkozmosGlobalContactClose"
            aria-label="Kapat"
            onClick={resetPanel}
          >
            ×
          </button>
        </div>

        <div className="goldkozmosGlobalContactBody">
          {step === "menu" ? (
            <div className="contactSalesMenu">
              <p className="contactSalesLead">Çalışmanı keşfet, seçenekleri karşılaştır veya randevunu planla.</p>
              <div className="goldkozmosGlobalWhatsappActions">
                {whatsappActions.map((action) => action.quickSelect ? <button key={action.title} type="button" className={`goldkozmosGlobalWhatsappAction contactSalesAction ${action.featured ? "isFeatured" : ""}`} onClick={() => setStep("quick-select")}>
                  <span className="contactSalesImage" style={{backgroundImage:`url(${action.image})`}} aria-hidden="true" />
                  <span className="contactSalesCopy"><strong>{action.title}</strong><small>{action.description}</small></span>
                  <span className="contactSalesArrow" aria-hidden="true">→</span>
                </button> : <a key={action.title} className={`goldkozmosGlobalWhatsappAction contactSalesAction ${action.featured ? "isFeatured" : ""}`} href={action.href} onClick={resetPanel}>
                  <span className="contactSalesImage" style={{backgroundImage:`url(${action.image})`}} aria-hidden="true" />
                  <span className="contactSalesCopy"><strong>{action.title}</strong><small>{action.description}</small></span>
                  <span className="contactSalesArrow" aria-hidden="true">→</span>
                </a>)}
              </div>
              <div className="contactSalesSupport"><span>Bir sorunda destek al</span><a href={whatsappHref("Merhaba, bir çalışma seçmeden önce kısa bir sorum var.")} target="_blank" rel="noreferrer" onClick={resetPanel}>WhatsApp’tan sor <b aria-hidden="true">↗</b></a><a href={whatsappHref("Merhaba, Aşk Rezonansı için hızlı bir ön görüşme talep ediyorum. WhatsApp üzerinden sesli olarak görüşmek için beni arayabilirsiniz. Bana ulaşabileceğiniz numara bu WhatsApp hesabıdır.")} target="_blank" rel="noreferrer" onClick={resetPanel}>Hızlı ön görüşme talep et <b aria-hidden="true">↗</b></a></div>
            </div>
          ) : step === "quick-select" ? (
            <div className="contactSalesQuickSelect" id="hizli-calisma-sec">
              <button type="button" className="goldkozmosGlobalContactBack" onClick={() => setStep("menu")}>← Hızlı erişime dön</button>
              <p className="contactSalesLead">İlgilendiğin çalışmayı seç; WhatsApp’ta sana özel hazır mesaj açılsın.</p>
              <div className="contactSalesQuickOptions">
                {quickWorkOptions.map((option) => <a key={option.title} href={whatsappHref(option.message)} target="_blank" rel="noreferrer" onClick={resetPanel}>
                  <span><strong>{option.title}</strong><small>{option.description}</small></span><b aria-hidden="true">↗</b>
                </a>)}
              </div>
            </div>
          ) : (
            <div className="goldkozmosGlobalCalendar">
              <button
                type="button"
                className="goldkozmosGlobalContactBack"
                onClick={() => {
                  setSelectedDate(null);
                  setSelectedService(null);
                  setStep("menu");
                }}
              >
                ← Seçeneklere dön
              </button>

              <div className="goldkozmosGlobalCalendarNav">
                <button
                  type="button"
                  aria-label="Önceki ay"
                  disabled={prevMonthDisabled}
                  onClick={() =>
                    setCursor((current) => {
                      const date = new Date(current.year, current.month - 1, 1);
                      return {
                        year: date.getFullYear(),
                        month: date.getMonth(),
                      };
                    })
                  }
                >
                  ‹
                </button>
                <strong>{monthLabel(cursor.year, cursor.month)}</strong>
                <button
                  type="button"
                  aria-label="Sonraki ay"
                  onClick={() =>
                    setCursor((current) => {
                      const date = new Date(current.year, current.month + 1, 1);
                      return {
                        year: date.getFullYear(),
                        month: date.getMonth(),
                      };
                    })
                  }
                >
                  ›
                </button>
              </div>

              <div className="goldkozmosGlobalCalendarWeek">
                {WEEKDAYS.map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>

              <div className="goldkozmosGlobalCalendarGrid">
                {cells.map((cell, index) => {
                  if (!cell.iso || !cell.day) {
                    return (
                      <span
                        key={`empty-${index}`}
                        className="goldkozmosGlobalCalendarDay isMuted"
                      />
                    );
                  }

                  const disabled = cell.iso < minIso;

                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      className={`goldkozmosGlobalCalendarDay${
                        selectedDate === cell.iso ? " isOn" : ""
                      }`}
                      disabled={disabled}
                      onClick={() => {
                        setSelectedDate(cell.iso);
                        setSelectedService(null);
                      }}
                    >
                      {cell.day}
                    </button>
                  );
                })}
              </div>

              {selectedDate ? (
                <div className="goldkozmosGlobalServices">
                  <p className="goldkozmosGlobalServiceHead">
                    <strong>{formatRandevuDate(selectedDate)}</strong>
                    <br />
                    {randevuRequestSummary(selectedDate, selectedService)}
                  </p>

                  <p className="goldkozmosGlobalServiceLabel">Birebir</p>
                  <div className="goldkozmosGlobalServiceGrid">
                    {BIREBIR_SERVICE_CARDS.map((service) => (
                      <button
                        key={service.name}
                        type="button"
                        className={`goldkozmosGlobalServiceCard${
                          selectedService === service.name ? " isOn" : ""
                        }`}
                        onClick={() => setSelectedService(service.name)}
                      >
                        <span>
                          <b>{service.name}</b>
                          <small>
                            {service.duration} · {service.format}
                          </small>
                        </span>
                        {selectedService === service.name ? (
                          <span aria-hidden="true">✓</span>
                        ) : null}
                      </button>
                    ))}
                  </div>

                  <p className="goldkozmosGlobalServiceLabel">
                    Enerji çalışmaları
                  </p>
                  <div className="goldkozmosGlobalServiceGrid">
                    {ENERJI_SERVICE_CARDS.map((service) => (
                      <button
                        key={service.name}
                        type="button"
                        className={`goldkozmosGlobalServiceCard${
                          selectedService === service.name ? " isOn" : ""
                        }`}
                        onClick={() => setSelectedService(service.name)}
                      >
                        <span>
                          <b>{service.name}</b>
                          <small>
                            {service.duration} · {service.format}
                          </small>
                        </span>
                        {selectedService === service.name ? (
                          <span aria-hidden="true">✓</span>
                        ) : null}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {ready && selectedDate && selectedService ? (
                <a
                  className="goldkozmosGlobalWhatsappCta"
                  href={randevuWhatsappHref(selectedDate, selectedService)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={resetPanel}
                >
                  WhatsApp’tan talep ilet
                </a>
              ) : (
                <button
                  type="button"
                  className="goldkozmosGlobalWhatsappCta isOff"
                  disabled
                >
                  {selectedDate
                    ? "Çalışmayı seçince açılır"
                    : "Önce günü seç"}
                </button>
              )}
            </div>
          )}

          <div className="goldkozmosGlobalContactDivider" aria-hidden="true" />

          <div className="goldkozmosGlobalChannelsHead">
            <span>Kanallarım</span>
            <small>Goldkozmos’u takip et</small>
          </div>

          <div className="goldkozmosGlobalChannels">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                className={`goldkozmosGlobalChannelLink is-${social.platform}`}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                title={social.name}
                onClick={resetPanel}
              >
                <SocialIcon platform={social.platform} filled />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="goldkozmosGlobalContactDock">
        <button
          type="button"
          className="goldkozmosGlobalBackToTop"
          aria-label="Sayfanın başına dön"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient
                id="goldkozmosBackToTopArrowFill"
                x1="12"
                y1="4"
                x2="12"
                y2="21"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#fff8e4" />
                <stop offset="36%" stopColor="#f0d08a" />
                <stop offset="72%" stopColor="#d4a24a" />
                <stop offset="100%" stopColor="#9a6d24" />
              </linearGradient>
            </defs>
            <path
              fill="url(#goldkozmosBackToTopArrowFill)"
              d="M12 4.6 5.35 11.25a1.15 1.15 0 0 0 1.63 1.62L10.85 9v9.25a1.15 1.15 0 0 0 2.3 0V9l3.87 3.87a1.15 1.15 0 1 0 1.63-1.62L12 4.6z"
            />
          </svg>
        </button>
      </div>
    </>
  );
}
