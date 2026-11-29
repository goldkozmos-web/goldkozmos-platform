import Link from "next/link";
import Image from "next/image";
import { pageMetadata } from "../../lib/seo";
import { GOLDLINK_LINKS } from "../../data/goldlink";
import GoldlinkMotion from "../../components/goldlink/GoldlinkMotion";
import GoldlinkTracker from "../../components/GoldlinkTracker";
import GroupEventsSection from "../../components/group-events/GroupEventsSection";
import GoldlinkResonances from "../../components/goldlink/GoldlinkResonances";
import styles from "./page.module.css";

export const metadata = pageMetadata("/goldlink", "GoldLink · Kendi Kozmosunu Bul", "Aşk ve ilişkiler odağında birebir Aşk Rezonansı çalışmasını, yaklaşan grup çalışmalarını ve ücretsiz rehberleri keşfet.");



export default function GoldlinkPage() {
  return <main className={styles.page + " goldlinkMotionRoot"}>
    <GoldlinkTracker />
    <GoldlinkMotion />
    <div className={styles.inner}>
      <header className={styles.header}>
        <Link href="/" data-goldlink-intro="logo" className={styles.logo} aria-label="GoldKozmos ana sayfa">GOLDKOZMOS<sup>®</sup></Link>
        <p data-goldlink-intro="motto" className={styles.motto}>Kendi Kozmosunu Bul</p>
        <div data-goldlink-intro="portrait" className={styles.portraitFrame}><Image src="/images/basla/ozge-portre.webp" alt="Özge Batıgün" width={160} height={160} sizes="160px" /></div>
        <h1 className={styles.srOnly}>GoldLink · GoldKozmos bağlantıları</h1>
        <p className={styles.intro}><span data-goldlink-intro="line-one" style={{display:"block"}}>Aşkın her hâlinde, kendine dönüş.</span><span data-goldlink-intro="line-two" style={{display:"block"}}>Aşk Rezonansı’nı keşfet. Önce kendinle bağ kur.</span></p>
      </header>
      <div data-goldlink-reveal><GroupEventsSection goldlink /></div>
      <GoldlinkResonances />
      <nav aria-label="GoldKozmos bağlantıları" className={styles.links}>
        {GOLDLINK_LINKS.filter(item => item.id !== "grup-calismalari" && item.id !== "enerji").map(item => <a data-goldlink-reveal data-goldlink-card data-goldlink-id={item.id} key={item.title} href={item.href} download={item.href.endsWith(".pdf") ? "GoldKozmos-Duygu-Rehberi.pdf" : undefined} className={`${styles.link} ${item.featured ? styles.featured : ""}`}>
          <span className={styles.thumbnail}><Image src={item.image} alt="" fill sizes="(max-width: 380px) 68px, 84px" /></span>
          <span className={styles.copy}>{item.featured ? <span className={styles.tag}>İLK ADIMIN</span> : null}<strong>{item.title}</strong><span>{item.description}</span></span>
          <span data-goldlink-arrow className={styles.arrow} aria-hidden="true">{item.href.startsWith("https:") ? "↗" : "→"}</span>
        </a>)}
      </nav>
      <footer data-goldlink-reveal className={styles.footer}><span aria-hidden="true">✧</span><p>Özge Batıgün · GoldKozmos®</p><Link href="/">Web sitesini keşfet →</Link></footer>
    </div>
  </main>;
}

