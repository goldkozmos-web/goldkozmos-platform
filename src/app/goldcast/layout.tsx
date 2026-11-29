import type { ReactNode } from "react";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata("/goldcast", "GoldCast — Kişisel Gelişim ve Farkındalık Sohbetleri", "GoldCast’te kişisel gelişim, farkındalık ve hayata dair yeni sohbetler yakında. Özge Batıgün ile kendine yeni bir bakış için takipte kal.", "/images/platform/goldcast-premium.webp");

export default function Layout({ children }: { children: ReactNode }) { return children; }
