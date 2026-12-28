import Image from "next/image";
import Link from "next/link";
import styles from "./TarotOffers.module.css";

export default function TarotCareHero() {
  return <header className={styles.hero}>
    <div className={styles.heroImage} aria-hidden="true">
      <Image src="/images/services/tarot-yazisiz-altin.webp" alt="" fill sizes="(max-width: 700px) 100vw, 55vw" preload />
    </div>
    <div className={styles.heroInner}>
      <p className={styles.eyebrow}>GOLDKOZMOS · KİŞİSEL TAROT</p>
      <h1>Online tarot bakımı <em>ve aşk açılımları.</em></h1>
      <p>Aşk, ilişki ve aklındaki sorular için sana uygun açılımı keşfet. Sesli ve görüntülü görüşme seçeneklerini ücretleriyle incele.</p>
      <div className={styles.heroLinks}>
        <Link href="#tarot-ucretleri">Açılımları ve ücretleri gör <span aria-hidden="true">↓</span></Link>
        <Link href="#ucretsiz-acilim">Ücretsiz açılım <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  </header>;
}

