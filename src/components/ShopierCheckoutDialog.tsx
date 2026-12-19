"use client";

import { useEffect, useRef, useState } from "react";
import "../styles/shopier-checkout.css";

type CheckoutItem = { href: string; title: string; price: string | null; context: "appointment" | "group" | "generic" };

function getCheckoutItem(anchor: HTMLAnchorElement): CheckoutItem | null {
  try {
    const url = new URL(anchor.href, window.location.href);
    if (url.protocol !== "https:" || !/(^|\.)shopier\.com$/i.test(url.hostname)) return null;

    const container = anchor.closest<HTMLElement>("article, li, [role='article']");
    const title = url.pathname.includes("/47631093")
      ? "Aşk Manifestosu · Dijital PDF"
      : anchor.getAttribute("aria-label")?.replace(/\s*[·|—-].*$/, "").trim() ||
      container?.querySelector("h1, h2, h3, h4")?.textContent?.trim() ||
      anchor.textContent?.trim() ||
      "Goldkozmos çalışması";
    const price = `${anchor.textContent || ""} ${container?.textContent || ""}`.match(/\b\d{1,3}(?:\.\d{3})*(?:,\d{2})?\s*TL\b/i)?.[0] ?? null;

    const context = anchor.dataset.shopierContext === "appointment" ? "appointment" : anchor.dataset.shopierContext === "group" ? "group" : "generic";
    return { href: url.toString(), title, price, context };
  } catch {
    return null;
  }
}

export default function ShopierCheckoutDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [item, setItem] = useState<CheckoutItem | null>(null);
  const [checkoutStarted, setCheckoutStarted] = useState(false);
  const isDigitalBook = item ? (/goldbook|kitap|pdf|manifestosu/i.test(item.title) || item.href.includes("/47631093")) : false;

  useEffect(() => {
    function openCheckout(href: string, opener: HTMLElement | null, details?: { title?: string; price?: string; context?: "appointment" | "group" | "generic" }) {
      const anchor = document.createElement("a");
      anchor.href = href;
      const checkout = getCheckoutItem(anchor);
      if (!checkout || window.location.pathname.startsWith("/admin")) return;

      const title = details?.title?.trim() || checkout.title;
      const context = details?.context || checkout.context;
      const digitalBook = /goldbook|kitap|pdf|manifestosu/i.test(title) || href.includes("/47631093");
      openerRef.current = opener;
      setCheckoutStarted(context !== "appointment" && !digitalBook);
      setItem({
        ...checkout,
        context,
        title,
        price: details?.price?.trim() || checkout.price,
      });
    }

    function handleShopierClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.hasAttribute("data-shopier-external")) return;
      const checkout = getCheckoutItem(anchor);
      if (!checkout || window.location.pathname.startsWith("/admin")) return;
      event.preventDefault();
      const context = anchor.dataset.shopierContext === "appointment" ? "appointment" : anchor.dataset.shopierContext === "group" ? "group" : "generic";
      openCheckout(checkout.href, anchor, { context });
    }

    function handleProgrammaticCheckout(event: Event) {
      const detail = (event as CustomEvent<{ href?: string; title?: string; price?: string; context?: "appointment" | "group" | "generic" }>).detail;
      if (typeof detail?.href === "string") {
        void openCheckout(detail.href, document.activeElement instanceof HTMLElement ? document.activeElement : null, detail);
      }
    }

    document.addEventListener("click", handleShopierClick, true);
    window.addEventListener("goldkozmos:shopier-checkout", handleProgrammaticCheckout);
    return () => {
      document.removeEventListener("click", handleShopierClick, true);
      window.removeEventListener("goldkozmos:shopier-checkout", handleProgrammaticCheckout);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (item && dialog && !dialog.open) dialog.showModal();
  }, [item]);

  function close() {
    dialogRef.current?.close();
    setItem(null);
    requestAnimationFrame(() => openerRef.current?.focus({ preventScroll: true }));
  }

  return (
    <dialog
      ref={dialogRef}
      className="shopierCheckoutDialog"
      aria-labelledby="shopier-checkout-title"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClose={() => setItem(null)}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
    >
      {item ? (
        <>
          <header className="shopierCheckoutHeader">
            <div>
              <p>GOLDKOZMOS · SHOPIER GÜVENLİ ÖDEME</p>
              <h2 id="shopier-checkout-title">Ödemeni tamamla</h2>
            </div>
            <button type="button" onClick={close} aria-label="Ödeme penceresini kapat">×</button>
          </header>

          <div className="shopierCheckoutSummary">
            <span>{item.title}</span>
            {item.price ? <strong>{item.price}</strong> : null}
          </div>

          {checkoutStarted ? (
            <>
              <div className="shopierCheckoutFrameWrap">
                <iframe
                  key={item.href}
                  src={item.href}
                  title={`${item.title} · Shopier ödeme ekranı`}
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="payment *; clipboard-write"
                />
              </div>

              <footer className="shopierCheckoutFooter">
                <p>{isDigitalBook ? <>PDF, satın alımda kullandığın e-posta adresine gönderilir. E-posta ulaşmazsa <a href="https://wa.me/905054722153?text=Merhaba%2C%20A%C5%9Fk%20Manifestosu%20PDF%27si%20e-postama%20ula%C5%9Fmad%C4%B1." target="_blank" rel="noopener noreferrer">WhatsApp’tan bana ulaş</a>; kitabı hemen göndereceğim.</> : item.context === "group" ? "Grup çalışmasına katılım ve bağlantı bilgileri ödeme sonrası kayıt sürecinde paylaşılır." : item.context === "appointment" ? "Ödeme Shopier ekranında tamamlanır. Sonrasındaki randevu ve çalışma ayrıntılarını WhatsApp üzerinden seninle manuel olarak netleştiririz." : "Ödeme Shopier ekranında tamamlanır. Satın alma ve teslimat ayrıntıları Shopier ödeme adımında yer alır."}</p>
                <a href={item.href} target="_blank" rel="noopener noreferrer" data-shopier-external>
                  Ekran açılmazsa Shopier’i yeni sekmede aç
                </a>
              </footer>
            </>
          ) : (
            <section className="shopierCheckoutNotice" aria-labelledby="shopier-checkout-notice-title">
              <div className="shopierCheckoutNoticeMark" aria-hidden="true">✦</div>
              <p className="shopierCheckoutNoticeEyebrow">ÖDEME ÖNCESİ KISA BİLGİ</p>
              <h3 id="shopier-checkout-notice-title">{isDigitalBook ? "Dijital kitabını Shopier’den al." : "Gün ve saati birlikte planlayalım."}</h3>
              <p className="shopierCheckoutNoticeCopy">
                {isDigitalBook ? "PDF, satın alım sırasında kullandığın e-posta adresine gönderilecek. E-posta ulaşmazsa WhatsApp’tan bana yaz; kitabı hemen göndereceğim." : "Satın alımın tamamlandıktan sonra uygun gün ve saati netleştirmek için WhatsApp üzerinden seninle iletişime geçeceğim. Takvimimin yoğun olduğu dönemlerde dönüşüm biraz gecikebilir; mesajının gözden kaçtığı anlamına gelmez. Anlayışın için teşekkür ederim."}
              </p>
              <p className="shopierCheckoutNoticeFootnote">{isDigitalBook ? "Dijital PDF teslimatı · randevu veya gün-saat planlaması yoktur." : "Ödeme sonrasında randevu zamanını WhatsApp üzerinden birlikte belirleyeceğiz."}</p>
              <button className="shopierCheckoutContinue" type="button" onClick={() => setCheckoutStarted(true)}>
                {isDigitalBook ? "Bilgilendim, PDF satın alımına geç" : "Bilgilendim, Shopier ödemesine geç"} <span aria-hidden="true">↗</span>
              </button>
            </section>
          )}
        </>
      ) : null}
    </dialog>
  );
}
