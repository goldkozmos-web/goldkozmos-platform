import { redirect } from "next/navigation";
import HomeNavbar from "../../../../components/HomeNavbar";
import FooterSection from "../../../../components/FooterSection";
import LoveResonanceDetail from "../../../../components/resonance/LoveResonanceDetail";
import { pageMetadata } from "../../../../lib/seo";
import { resonanceSeo } from "../../resonance-seo";
import s from "../../resonance.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = true;
export function generateStaticParams() { return [{ slug: "ask-rezonansi" }]; }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug !== "ask-rezonansi") return {};
  const seo = resonanceSeo.ask;
  return pageMetadata(`/calismalar/rezonans/${slug}`, seo.title, seo.description, "/images/calismalar-rezonans/v2/ask-rezonansi-kalp.webp");
}

export default async function ResonanceDetailPage({ params }: Props) {
  const { slug } = await params;
  if (slug !== "ask-rezonansi") redirect("/calismalar#birebir-calismalar");
  return <main className={`homeV3Page ${s.page}`} id="top">
    <HomeNavbar />
    <LoveResonanceDetail />
    <FooterSection />
  </main>;
}
