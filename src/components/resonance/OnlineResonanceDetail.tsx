import Image from "next/image";
import Link from "next/link";
import { onlineResonanceBooking, type OnlineResonance } from "../../data/onlineResonance";
import s from "./OnlineResonance.module.css";

export default function OnlineResonanceDetail({ item }: { item: OnlineResonance }) {
  return <article className={s.detail}>
    <Link className={s.back} href="/calismalar#rezonans-calismalari">← Rezonans çalışmalarına dön</Link>
    <header className={s.detailHeader}>
      <div className={s.detailImage}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 90vw, 360px" priority /></div>
      <div><p className={s.eyebrow}>{item.eyebrow}</p><h1>{item.title}</h1><p>{item.intro}</p></div>
    </header>
    <div className={s.detailBody}>
      {item.sections.map(section => <section className={s.block} key={section.title}>
        <h2>{section.title}</h2>
        {section.body && <p>{section.body}</p>}
        {section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
      </section>)}
      <section className={s.block}>
        <p className={s.eyebrow}>BİREBİR SEÇENEKLER</p><h2>Ücret ve randevu</h2>
        <div className={s.options}>{item.prices.map(price => <a key={price.name} href={onlineResonanceBooking(price.message)} target="_blank" rel="noopener noreferrer">
          <span><strong>{price.name}</strong><small>{price.note}</small></span><b>{price.price} ↗</b>
        </a>)}</div>
      </section>
      <p className={s.note}>{item.note}</p>
    </div>
  </article>;
}
