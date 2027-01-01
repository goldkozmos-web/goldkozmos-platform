import Image from "next/image";
import Link from "next/link";
import { onlineResonance, onlineResonanceOrder, onlineResonanceSlug } from "../../data/onlineResonance";
import s from "./OnlineResonance.module.css";

export default function OnlineResonanceCatalog() {
  return <section className={s.catalog} id="rezonans-calismalari" aria-labelledby="online-resonance-title">
    <header className={s.heading}>
      <p className={s.eyebrow}>BİREBİR ONLINE ÇALIŞMALAR</p>
      <h2 id="online-resonance-title">Rezonans çalışmaları</h2>
      <p>Kendilik, aşk ve ilişki alanlarında sana uygun çalışmayı keşfet. Görüşmeler WhatsApp üzerinden görüntülü gerçekleşir.</p>
    </header>
    <div className={s.grid}>
      {onlineResonanceOrder.map((id, index) => {
        const item = onlineResonance[id];
        const href = "/calismalar/rezonans/" + onlineResonanceSlug[id];
        return <article className={s.card} key={id}>
          <Link className={s.image} href={href} aria-label={item.title + " ayrıntılarını incele"}>
            <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
            <span>{String(index + 1).padStart(2, "0")}</span>
          </Link>
          <div className={s.copy}>
            <p className={s.eyebrow}>{item.eyebrow}</p>
            <h3><Link href={href}>{item.title}</Link></h3>
            <p>{item.intro}</p>
            <div className={s.prices}>{item.prices.map(price => <span key={price.name}>{price.name} <strong>{price.price}</strong></span>)}</div>
            <Link className={s.action} href={href}>Çalışmayı incele <span aria-hidden="true">↗</span></Link>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
