"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import type { GoldBlogArticle } from "../data/goldblogArticles";

export default function GoldBlogRelatedCarousel({ items }: { items: GoldBlogArticle[] }) {
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || items.length < 2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden || rail.matches(":hover") || rail.contains(document.activeElement)) return;

      const isAtEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
      if (isAtEnd) {
        rail.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }

      const firstCard = rail.querySelector<HTMLElement>("a");
      if (!firstCard) return;
      const gap = Number.parseFloat(window.getComputedStyle(rail).gap) || 16;
      rail.scrollBy({ left: firstCard.getBoundingClientRect().width + gap, behavior: "smooth" });
    }, 4500);

    return () => window.clearInterval(timer);
  }, [items.length]);

  return (
    <div className="blogRelatedRail" ref={railRef} role="region" aria-label="Okumaya devam et" aria-roledescription="carousel" tabIndex={0}>
      {items.map((item) => (
        <Link href={`/goldblog/${item.slug}`} key={item.slug}>
          <span>{item.category}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <b>Yazıyı oku ↗</b>
        </Link>
      ))}
    </div>
  );
}
