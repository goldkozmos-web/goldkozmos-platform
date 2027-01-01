import { notFound } from "next/navigation";
import HomeNavbar from "../../../../components/HomeNavbar";
import FooterSection from "../../../../components/FooterSection";
import LoveResonanceDetail from "../../../../components/resonance/LoveResonanceDetail";
import OnlineResonanceDetail from "../../../../components/resonance/OnlineResonanceDetail";
import { onlineResonance, onlineResonanceOrder, onlineResonanceSlug } from "../../../../data/onlineResonance";
import { pageMetadata } from "../../../../lib/seo";
import s from "../../resonance.module.css";

type Props = { params: Promise<{ slug: string }> };
function findId(slug: string) { return onlineResonanceOrder.find(id => onlineResonanceSlug[id] === slug); }
export function generateStaticParams() { return onlineResonanceOrder.map(id => ({ slug: onlineResonanceSlug[id] })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const id = findId(slug);
  if (!id) return {};
  const item = onlineResonance[id];
  return pageMetadata("/calismalar/rezonans/" + slug, item.title + " | Birebir Online Çalışma", item.intro, item.image);
}
export default async function ResonanceDetailPage({ params }: Props) {
  const { slug } = await params;
  const id = findId(slug);
  if (!id) notFound();
  return <main className={`homeV3Page ${s.page}`} id="top">
    <HomeNavbar />
    {id === "ask" ? <LoveResonanceDetail /> : <OnlineResonanceDetail item={onlineResonance[id]} />}
    <FooterSection />
  </main>;
}
