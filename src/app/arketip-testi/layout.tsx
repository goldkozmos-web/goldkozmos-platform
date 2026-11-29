import type { ReactNode } from "react";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata("/arketip-testi", "Aşk ve İlişki Arketip Testi | Goldkozmos®", "Ücretsiz aşk ve ilişki arketip testiyle yakınlık, güven, sınırlar ve ilişkilerde tekrar eden eğilimlerini keşfet.");

export default function Layout({ children }: { children: ReactNode }) { return children; }
