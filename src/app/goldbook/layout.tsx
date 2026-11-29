import type { ReactNode } from "react";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata("/goldbook", "GoldBook — Aşk ve İlişkiler", "Aşk Manifestosu GoldBook’unu incele; geçmiş ilişkiler, tekrar eden ilişki döngüleri ve sevgiyle kurduğun bağ üzerine dijital kitabı keşfet.", "/images/platform/goldbook-premium.webp");

export default function Layout({ children }: { children: ReactNode }) { return children; }
