import Link from "next/link";
import { spiritualGuideIndex } from "../../data/spiritualGuideIndex";
import s from "./SpiritualGuideLinks.module.css";

export default function SpiritualGuideLinks({ exclude }: { exclude?: string }) {
  return <nav className={s.section} aria-label="Spiritüel konu rehberleri">
    <p className={s.eyebrow}>GOLDKOZMOS · REHBERLER</p>
    <h2>Spiritüel konuları keşfet</h2>
    <div className={s.links}>
      {spiritualGuideIndex.filter(item => item.slug !== exclude).map(item =>
        <Link href={"/" + item.slug} key={item.slug}>{item.label} <span aria-hidden="true">↗</span></Link>)}
      <Link href="/cakralar">Çakralar <span aria-hidden="true">↗</span></Link>
      <Link href="/enerji-temizligi">Enerji temizliği <span aria-hidden="true">↗</span></Link>
      <Link href="/kozmik-enerji">Kozmik enerji <span aria-hidden="true">↗</span></Link>
    </div>
  </nav>;
}
