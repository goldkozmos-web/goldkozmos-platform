"use client";

import { useEffect, useRef, useState } from "react";
import "../styles/shopier-checkout.css";

type CheckoutItem = { href: string; title: string; price: string | null };

function getCheckoutItem(anchor: HTMLAnchorElement): CheckoutItem | null {
  try {
    const url = new URL(anchor.href, window.location.href);
    if (url.protocol !== "https:" || !/(^|\.)shopier\.com$/i.test(url.hostname)) return null;

    const container = anchor.closest<HTMLElement>("article, li, [role='article']");
    const title =
      anchor.getAttribute("aria-label")?.replace(/\s*[·|—-].*$/, "").trim() ||
      container?.querySelector("h1, h2, h3, h4")?.textContent?.trim() ||
      anchor.textContent?.trim() ||
      "Goldkozmos çalışması";
    const price = `${anchor.textContent || ""} ${container?.textContent || ""}`.match(/\b\d{1,3}(?:\.\d{3})*(?:,\d{2})?\s*TL\b/i)?.[0] ?? null;

    return { href: url.toString(), title, price };
  } catch {
    return null;
  }
}

export default function ShopierCheckoutDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [item, setItem] = useState<CheckoutItem | null>(null);

  useEffect(() => {
    function openCheckout(href: string, opener: HTMLElement | null, details?: { title?: string; price?: string }) {
      const anchor = document.createElement("a");
      anchor.href = href;
      const checkout = getCheckoutItem(anchor);
      if (!checkout || window.location.pathname.startsWith("/admin")) return;

      openerRef.current = opener;
      setItem({
        ...checkout,
        title: details?.title?.trim() || checkout.title,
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
      openCheckout(checkout.href, anchor);
    }

    function handleProgrammaticCheckout(event: Event) {
      const detail = (event as CustomEvent<{ href?: string; title?: string; price?: string }>).detail;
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
            <p>Ödeme Shopier ekranında tamamlanır. Sonrasındaki randevu ve çalışma ayrıntılarını Goldkozmos seninle manuel olarak netleştirir.</p>
            <a href={item.href} target="_blank" rel="noopener noreferrer" data-shopier-external>
              Ekran açılmazsa Shopier’i yeni sekmede aç
            </a>
          </footer>
        </>
      ) : null}
    </dialog>
  );
}
