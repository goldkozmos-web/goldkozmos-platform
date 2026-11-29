import Image from "next/image";
import HomeNavbar from "../../components/HomeNavbar";
import FooterSection from "../../components/FooterSection";
import "../../styles/home.css";
import "../../styles/goldcast-library.css";

export default function GoldCastPage() {
  return (
    <main
      className="homeV3Page goldcastLibraryPage"
      id="top"
    >
      <HomeNavbar />
      <header className="goldcastHero">
        <div className="goldcastHeroArt" aria-hidden="true"><Image src="/images/platform/goldcast-premium.webp" alt="" fill sizes="(max-width:700px) 100vw, 60vw" priority /></div>
        <div className="goldcastHeroInner"><p>GOLDCAST · BİR SES, YENİ BİR BAKIŞ</p><h1>Dinle.<br /><span>Kendine biraz yaklaş.</span></h1><div>Sohbetler, farkındalık ve hayata dair yeni başlıklar.<br />Yeni bölümler çok yakında burada.</div><a href="#goldcast-yakinda">Yakında eklenecek <span aria-hidden="true">↓</span></a></div>
      </header>
      <section className="castComingSoon" id="goldcast-yakinda" aria-label="Yakında eklenecek GoldCast içerikleri">
        <div className="castComingSoonInner">
          <div className="castComingSoonCopy">
            <p className="castComingSoonStatus"><span aria-hidden="true" /> GOLDCAST · YENİ BÖLÜMLER HAZIRLANIYOR</p>
            <h2>Yakında eklenecek</h2>
            <p>Yeni sohbetler ve dinlemeye değer başlıklar hazırlanıyor. Çok yakında burada.</p>
          </div>
          <div className="castComingSoonVisualizer" aria-hidden="true">
            <span className="castComingSoonOrbit" />
            <span className="castComingSoonWave"><i /><i /><i /><i /><i /><i /><i /></span>
            <span className="castComingSoonSatellite">
              <span className="castComingSoonYoutube">
                <svg viewBox="0 0 28 20"><rect width="28" height="20" rx="6" fill="#ff0033"/><path d="m11 5 8 5-8 5z" fill="#fff"/></svg>
              </span>
            </span>
            <span className="castComingSoonSpark">✦</span>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
