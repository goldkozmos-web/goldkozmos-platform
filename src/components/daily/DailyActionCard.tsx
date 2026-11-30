import Image from "next/image";
import type { ReactNode } from "react";
import QuickNoteCard from './QuickNoteCard';
import "../../styles/daily-practice.css";

const GOLD_CHIPS = [
  { href: "/goldblog", label: "GoldBlog" },
  { href: "/goldcast", label: "GoldCast" },
  { href: "/goldfrekans", label: "GoldFrekans" },
  { href: "/goldbook", label: "GoldBook" },
  { href: "/goldmind", label: "GoldMind" },
  { href: "/goldrituel", label: "GoldRitüel" },
] as const;

const BROWN_CHIPS = [
  { href: "/guides/duygu-rehberi.pdf", label: "Duygu rehberi" },
  { href: "/arketip-testi", label: "Aşk ve ilişki arketipin" },
  { href: "/profilim?open=journal", label: "Notlarım" },
  { href: "/ruya-tabirleri", label: "Rüya Tabirleri" },
  { href: "/tarot-bakimi", label: "Tarot bak" },
  { href: "/burclar", label: "Burç Uyumu" },
] as const;

function ChipRow({
  chips,
  tone,
}: {
  chips: readonly { href: string; label: string }[];
  tone: "gold" | "brown";
}) {
  return (
    <div className={`dailyActionScroller${tone === "brown" ? " isBrown" : ""}`}>
      <div className="dailyActionRail">
        {chips.map((chip) => chip.label === "Notlarım" ? <QuickNoteCard key="quick-note"/> : (
          <a
            key={`${tone}-${chip.label}`}
            className="dailyActionShell"
            href={chip.href}
            download={chip.label === "Duygu rehberi" ? "GoldKozmos-Duygu-Rehberi.pdf" : undefined}
            aria-label={chip.label === "Duygu rehberi" ? "Duygu rehberi PDF indir" : undefined}
          >
            <span
              className={`dailyActionCard${tone === "brown" ? " isBrown" : ""}`}
            >
              <span className="dailyActionArtwork" aria-hidden="true"><Image src={SHORTCUT_ARTWORK[chip.label]} alt="" fill sizes="(max-width:700px) 150px, 190px" /></span>
              <span className="dailyActionLabel">{chip.label}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

const SHORTCUT_ARTWORK: Record<string, string> = {
  GoldBlog: "/images/platform/goldblog-premium.webp",
  GoldCast: "/images/platform/goldcast-premium.webp",
  GoldFrekans: "/images/platform/goldfrekans-premium.webp",
  GoldBook: "/images/platform/goldbook-premium.webp",
  GoldMind: "/images/platform/goldmind-premium.webp",
  GoldRitüel: "/images/home/shortcuts/goldrituel.webp",
  "Duygu rehberi": "/images/home/shortcuts/v2/duygu-rehberi.webp",
  "Aşk ve ilişki arketipin": "/images/home-spotlight/arketip-testi-modern.webp",
  "Notlarım": "/images/home/shortcuts/v2/notlarim.jpeg",
  "Rüya Tabirleri": "/images/home/shortcuts/v2/ruya-tabirleri.jpeg",
  "Tarot bak": "/images/services/tarot-yazisiz-altin.webp",
  "Burç Uyumu": "/images/home/shortcuts/v2/burc-uyumu.jpeg",
};

export default function DailyActionCard({ beforeBrown }: { beforeBrown?: ReactNode }) {
  return (
    <section className="dailyActionBand" aria-label="GoldKozmos kısayolları">
      <ChipRow chips={GOLD_CHIPS} tone="gold" />
      {beforeBrown}
      <ChipRow chips={BROWN_CHIPS} tone="brown" />
    </section>
  );
}

