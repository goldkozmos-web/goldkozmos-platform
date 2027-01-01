import type { ReactNode } from "react";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata("/arketip-testi", "Arketip Testi | Goldkozmos®", "Ücretsiz arketip testiyle değerlerini, güçlü yanlarını, sınırlarını ve yaşamında öne çıkan spiritüel farkındalık temalarını keşfet.");

export default function Layout({ children }: { children: ReactNode }) { return children; }
