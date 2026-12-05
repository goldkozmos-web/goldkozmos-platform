"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import { ADMIN_NAV, type AdminActor } from "../../lib/admin/access";
import { AdminLiveProvider, useAdminLive } from "./AdminLiveProvider";
import { AdminNavIcon } from "./AdminIcons";

function todayLabel() {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  }).format(new Date());
}

function initialFrom(name: string) {
  return (name.trim().charAt(0) || "G").toUpperCase();
}

const PRIMARY_ADMIN_HREFS = ["/admin", "/admin/aktivite", "/admin/kullanicilar", "/admin/sohbet"];

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
};

function AdminChrome({
  actor,
  children,
}: {
  actor: AdminActor;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { toast, notifyReady, notifyBusy, notifyMessage, testNotify, toggleNotify, loading, error, refresh } = useAdminLive();
  const [install, setInstall] = useState<BeforeInstallPromptEvent | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const moreCloseRef = useRef<HTMLButtonElement>(null);
  const moreMenuRef = useRef<HTMLElement>(null);
  const moreActive = ADMIN_NAV.some((item) => !PRIMARY_ADMIN_HREFS.includes(item.href) && pathname.startsWith(item.href));

  useEffect(() => {
    function onPrompt(event: Event) {
      event.preventDefault();
      setInstall(event as BeforeInstallPromptEvent);
    }
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  useEffect(() => {
    if (!moreOpen) return;
    moreCloseRef.current?.focus();
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMoreOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = moreMenuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      moreButtonRef.current?.focus();
    };
  }, [moreOpen]);

  return (
    <div className="adminShell">
      <header className="adminTop">
        <div className="adminHeroPerson">
          {actor.avatarUrl ? (
            <img className="adminAvatar" src={actor.avatarUrl} alt="" />
          ) : (
            <span className="adminAvatar">{initialFrom(actor.displayName)}</span>
          )}
          <div>
            <h1>{actor.displayName}</h1>
            <span className="adminLevel">Yönetici</span>
          </div>
        </div>
        <p className="adminLead">
          GoldKozmos masa · {todayLabel()}
        </p>
        <div className="adminExitRow">
          <Link className="adminSiteJump" href="/">
            Siteye dön
          </Link>
          <Link className="adminSiteJump" href="/admin/sohbet">Canlı sohbet</Link>
          <Link className="adminSiteJump" href="/panel">
            Kontrol merkezi
          </Link>
          <button
            type="button"
            className={`adminNotifyBtn${notifyReady ? " isOn" : " isOff"}`}
            aria-pressed={notifyReady}
            disabled={notifyBusy}
            onClick={toggleNotify}
          >
            {notifyBusy ? "İşlem yapılıyor…" : notifyReady ? "Telefon bildirimleri açık" : "Telefon bildirimlerini aç"}
          </button>
          {notifyReady ? <button type="button" className="adminNotifyBtn" disabled={notifyBusy} onClick={testNotify}>Deneme bildirimi gönder</button> : null}
          {install ? (
            <button
              type="button"
              className="adminNotifyBtn"
              onClick={() => {
                void install.prompt();
                setInstall(null);
              }}
            >
              Ana ekrana ekle
            </button>
          ) : null}
        </div>
        {notifyMessage ? <p className="adminPushHelp" role="status">{notifyMessage}</p> : null}
      </header>

      {toast ? (
        <div className="adminToast" role="status">
          <strong>{toast.title}</strong>
          <span>{toast.body}</span>
        </div>
      ) : null}

      <div className="adminBody">
        {loading ? <p role="status">Üyeler ve etkinlikler yükleniyor…</p> : null}
        {error ? <div className="adminConnectionError" role="alert"><p>{error}</p><button type="button" className="adminNotifyBtn" onClick={() => void refresh()}>Yeniden dene</button></div> : null}
        {!loading && !error ? children : null}
      </div>

      {moreOpen ? (
        <div className="adminMoreBackdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setMoreOpen(false); }}>
          <section ref={moreMenuRef} className="adminMoreMenu" role="dialog" aria-modal="true" aria-label="Diğer yönetim bölümleri">
            <header><strong>Diğer bölümler</strong><button ref={moreCloseRef} type="button" onClick={() => setMoreOpen(false)} aria-label="Menüyü kapat">×</button></header>
            <nav aria-label="Diğer yönetim sayfaları">
              {ADMIN_NAV.filter((item) => !PRIMARY_ADMIN_HREFS.includes(item.href)).map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMoreOpen(false)} className={pathname.startsWith(item.href) ? "isOn" : undefined}>
                  <AdminNavIcon href={item.href} /><span>{item.label}</span><b aria-hidden="true">↗</b>
                </Link>
              ))}
            </nav>
          </section>
        </div>
      ) : null}

      <nav className="adminNav" aria-label="Yönetim">
        {ADMIN_NAV.filter((item) => PRIMARY_ADMIN_HREFS.includes(item.href)).map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin" || pathname === "/profilim"
              : pathname.startsWith(item.href);

          return (
            <a
              key={item.href}
              href={item.href}
              className={active ? "isOn" : undefined}
            >
              <span className="adminNavIcon">
                <AdminNavIcon href={item.href} />
              </span>
              {item.label}
            </a>
          );
        })}
        <button ref={moreButtonRef} type="button" className={`adminNavMore${moreActive || moreOpen ? " isOn" : ""}`} aria-expanded={moreOpen} aria-haspopup="dialog" onClick={() => setMoreOpen((open) => !open)}>
          <span className="adminNavIcon adminNavMoreDots" aria-hidden="true">•••</span>
          Diğer
        </button>
      </nav>
    </div>
  );
}

export default function AdminShell({
  actor,
  children,
}: {
  actor: AdminActor;
  children: React.ReactNode;
}) {
  return (
    <AdminLiveProvider>
      <AdminChrome actor={actor}>{children}</AdminChrome>
    </AdminLiveProvider>
  );
}
