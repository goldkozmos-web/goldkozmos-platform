"use client";
import { useEffect } from "react";
import "./goldlink-motion.css";

export default function GoldlinkMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".goldlinkMotionRoot");
    if (!root || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = Array.from(root.querySelectorAll<HTMLElement>("[data-goldlink-reveal]"));
    if (preference.matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { (entry.target as HTMLElement).dataset.motionState = "shown"; observer?.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -22px 0px" });
    const revealAll = () => { observer.disconnect(); elements.forEach(element => { element.dataset.motionState = "shown"; }); };
    elements.forEach((element, index) => {
      element.style.setProperty("--reveal-delay", Math.min(index % 4 * 65, 195) + "ms");
      element.dataset.motionState = "waiting";
      observer?.observe(element);
    });
    const focus = (event: FocusEvent) => { if (event.target instanceof Element) { const target = event.target.closest<HTMLElement>("[data-goldlink-reveal]"); if (target) target.dataset.motionState = "shown"; } };
    root.addEventListener("focusin", focus);
    preference.addEventListener("change", revealAll);
    return () => { revealAll(); root.removeEventListener("focusin", focus); preference.removeEventListener("change", revealAll); };
  }, []);
  return null;
}
