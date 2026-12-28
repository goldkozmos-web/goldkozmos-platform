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
  { href: "/arketip-testi", label: "Aşk Arketipi" },
  { href: "/guides/duygu-rehberi.pdf", label: "Duygu Rehberin" },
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
            download={chip.label === "Duygu Rehberin" ? "GoldKozmos-Duygu-Rehberi.pdf" : undefined}
            aria-label={chip.label === "Duygu Rehberin" ? "Duygu rehberini PDF indir" : undefined}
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
  "Aşk Arketipi": "/images/home/shortcuts/premium-v4/ask-arketipi.webp",
  "Duygu Rehberin": "/images/home/shortcuts/premium-v4/duygu-rehberin.webp",
  "Notlarım": "/images/home/shortcuts/premium-v4/notlarim.webp",
  "Rüya Tabirleri": "/images/home/shortcuts/premium-v4/ruya-tabirleri.webp",
  "Tarot bak": "/images/home/shortcuts/premium-v4/tarot.webp",
  "Burç Uyumu": "/images/home/shortcuts/premium-v4/burc-uyumu.webp",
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

