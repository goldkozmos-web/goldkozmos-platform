"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./TarotPriceCarousel.module.css";

const priceGroups = [
  {
    title: "Sesli aşk danışmanlığı",
    description: "Aşk ve ilişki açılımını sesli görüşmede birlikte yorumlayalım.",
    offers: [
      ["25 dk sesli aşk görüşmesi", "1.000 TL"],
      ["50 dk sesli aşk görüşmesi", "1.600 TL"],
    ],
  },
  {
    title: "Görüntülü aşk danışmanlığı",
    description: "Aşk hayatındaki sorularına kartları birlikte açarak bakalım.",
    offers: [
      ["25 dk görüntülü aşk görüşmesi", "1.400 TL"],
      ["50 dk görüntülü aşk görüşmesi", "2.000 TL"],
    ],
  },
  {
    title: "Aşk açılımları · 5 soru",
    description: "İlişkinin dinamiği, duygular ve ayrılık sonrası sürece odaklan.",
    offers: [
      ["İlişki dinamiği", "600 TL"],
      ["Partnerinin duyguları", "600 TL"],
      ["Ayrılık sonrası yolun", "600 TL"],
      ["Aşk döngülerin", "600 TL"],
    ],
  },
  {
    title: "Mini aşk açılımı",
    description: "Aşk hayatındaki tek bir soruya kısa ve doğrudan bakış.",
    offers: [
      ["3 aşk sorusu", "400 TL"],
      ["2 aşk sorusu", "250 TL"],
    ],
  },
  {
    title: "Hızlı aşk açılımı",
    description: "Aşk ve ilişkilerle ilgili aklındaki konuya hızlı bir tarot yorumu.",
    offers: [["Hızlı aşk bakımı", "1.300 TL"]],
  },
];

type TarotPriceCarouselProps = {
  whatsappNumber: string;
};

function whatsappHref(whatsappNumber: string, group: string, item: string, price: string) {
  const message = `Merhaba, Aşk Tarotu için ${group} başlığındaki “${item}” seçeneğini seçiyorum (${price}). Bu açılım için randevu oluşturmak ve uygun gün/saat ile ödeme bilgilerini öğrenmek istiyorum.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function TarotPriceCarousel({ whatsappNumber }: TarotPriceCarouselProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const getNearestIndex = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return 0;

    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-tarot-slide]"));
    if (!cards.length) return 0;
    const railStart = rail.getBoundingClientRect().left + rail.clientLeft;
    return cards.reduce((closest, card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - railStart);
      return distance < closest.distance ? { index, distance } : closest;
    }, { index: 0, distance: Number.POSITIVE_INFINITY }).index;
  }, []);

  const goTo = useCallback((index: number, smooth = true) => {
    const rail = railRef.current;
    const card = rail?.querySelectorAll<HTMLElement>("[data-tarot-slide]")[index];
    if (!rail || !card) return;
    rail.scrollTo({ left: card.offsetLeft, behavior: smooth ? "smooth" : "auto" });
  }, []);

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const handleScroll = () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => {
      const nearest = getNearestIndex();
      if (nearest === priceGroups.length) {
        setActiveIndex(0);
        goTo(0, false);
        return;
      }
      setActiveIndex(Math.min(nearest, priceGroups.length - 1));
    }, 90);
  };

  const next = () => goTo(activeIndex === priceGroups.length - 1 ? priceGroups.length : activeIndex + 1);
  const previous = () => goTo(activeIndex === 0 ? priceGroups.length - 1 : activeIndex - 1);

  const renderCard = (group: (typeof priceGroups)[number], index: number, isClone = false) => (
    <article
      className={`${styles.card} ${!isClone && index === activeIndex ? styles.cardActive : ""}`}
      key={`${group.title}-${isClone ? "loop" : index}`}
      data-tarot-slide
      aria-label={`${index + 1}. seçenek: ${group.title}`}
      aria-hidden={isClone || undefined}
      role="group"
    >
      <div className={styles.cardTopline}>
        <span className={styles.number}>{String((index % priceGroups.length) + 1).padStart(2, "0")}</span>
        <span className={styles.category}>AŞK TAROTU · KİŞİYE ÖZEL</span>
      </div>
      <h3>{group.title}</h3>
      <p className={styles.description}>{group.description}</p>
      <ul>
        {group.offers.map(([name, price]) => (
          <li key={name}>
            <span><strong>{name}</strong><b>{price}</b></span>
            <a
              href={whatsappHref(whatsappNumber, group.title, name, price)}
              target="_blank"
              rel="noreferrer"
              aria-label={`${group.title}: ${name}, ${price} seçeneği için WhatsApp'tan çalışmaya katıl`}
              tabIndex={isClone ? -1 : undefined}
            >
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.cardFoot}>
        <span>WhatsApp’tan çalışmaya katıl</span>
        <span className={styles.footSpark} aria-hidden="true">✦</span>
      </div>
    </article>
  );

  return (
    <div className={styles.carousel}>
      <button ref={openerRef} className={styles.openDialog} type="button" onClick={() => setIsOpen(true)}>
        <span><small>AŞK TAROTU · KİŞİYE ÖZEL</small><strong>Tüm açılımları incele</strong><i>İhtiyacına uygun seçeneği bul, seçtiğin açılımla WhatsApp’tan devam et.</i></span>
        <b aria-hidden="true">↗</b>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="tarot-options-dialog-title"
        onCancel={(event) => { event.preventDefault(); setIsOpen(false); }}
        onClose={() => { setIsOpen(false); openerRef.current?.focus({ preventScroll: true }); }}
        onClick={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}
      >
        <div className={styles.dialogInner}>
          <header className={styles.dialogHeader}>
            <div><p>KİŞİYE ÖZEL TAROT</p><h2 id="tarot-options-dialog-title">Tüm açılımlar</h2><span>Seçtiğin seçeneğe dokun; WhatsApp mesajın hazır açılsın.</span></div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Açılımlar penceresini kapat">×</button>
          </header>
          <div className={styles.dialogCarousel}>
            <div className={styles.controls}>
              <p><span className={styles.liveDot} /> Ekran ekran keşfet</p>
              <div className={styles.navigation}>
                <span className={styles.counter} aria-live="polite">{activeIndex + 1} <i>/</i> {priceGroups.length}</span>
                <button type="button" onClick={previous} aria-label="Önceki tarot seçeneği">←</button>
                <button type="button" onClick={next} aria-label="Sonraki tarot seçeneği">→</button>
              </div>
            </div>

            <div
              className={styles.rail}
              ref={railRef}
              onScroll={handleScroll}
              role="region"
              aria-label="Tarot açılım ve ücret seçenekleri"
              aria-roledescription="carousel"
              tabIndex={0}
            >
              {priceGroups.map((group, index) => renderCard(group, index))}
              {renderCard(priceGroups[0], priceGroups.length, true)}
            </div>

            <div className={styles.progress} aria-hidden="true">
              {priceGroups.map((group, index) => (
                <span key={group.title} className={index === activeIndex ? styles.progressActive : undefined} />
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
