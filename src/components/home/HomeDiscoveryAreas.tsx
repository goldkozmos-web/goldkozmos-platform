import Link from "next/link";
import styles from "./HomeDiscoveryAreas.module.css";

const areas = [
  { title: "Aşk ve ilişkiler", text: "İlişki döngülerini, güveni ve yakınlık ihtiyaçlarını keşfet.", href: "/calismalar#birebir-calismalar" },
  { title: "Bolluk ve bereket", text: "Bolluk, hak ediş ve alma verme üzerine farkındalığını derinleştir.", href: "/calismalar/detay/bolluk-servet-calismasi" },
  { title: "Özdeğer", text: "Kendinle kurduğun ilişkiyi, sınırlarını ve değer algını gözlemle.", href: "/calismalar#birebir-calismalar" },
  { title: "Ruhsal şifa", text: "İçsel denge ve ruhsal farkındalık odaklı çalışmaları tanı.", href: "/ruhsal-arinma" },
  { title: "Spiritüel danışmanlık", text: "Sana uygun spiritüel çalışma yaklaşımını keşfet.", href: "/kozmik-enerji" },
  { title: "Tarot", text: "Sorularını tarotun sembolik diliyle değerlendirebileceğin seçenekleri incele.", href: "/tarot-bakimi" },
  { title: "Numeroloji", text: "İsim ve doğum tarihinden yola çıkan sayı analizlerini keşfet.", href: "/calismalar/numeroloji" },
] as const;

export default function HomeDiscoveryAreas() {
  return (
    <section className={styles.section} id="kesif-alanlari" aria-labelledby="kesif-alanlari-baslik">
      <div className={styles.inner}>
        <header className={styles.header}>
          <p>Goldkozmos · Keşif alanları</p>
          <h2 id="kesif-alanlari-baslik">Kendine uygun alanı keşfet.</h2>
          <div>Aşkın, yaşamın ve iç dünyan için farklı çalışma alanlarını incele.</div>
        </header>
        <nav aria-label="Çalışma alanları">
          <ul className={styles.grid}>
            {areas.map((area, index) => (
              <li key={area.title}>
                <Link className={styles.card} href={area.href}>
                  <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.copy}>
                    <strong>{area.title}</strong>
                    <span>{area.text}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
