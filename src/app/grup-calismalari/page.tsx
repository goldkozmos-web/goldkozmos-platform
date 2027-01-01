import Link from "next/link";
import HomeNavbar from "../../components/HomeNavbar";
import FooterSection from "../../components/FooterSection";
import HomeGroupProgramCarousel from "../../components/group-events/HomeGroupProgramCarousel";
import { pageMetadata } from "../../lib/seo";
import s from "./page.module.css";

export const metadata = pageMetadata("/grup-calismalari", "Enerji Rezonansı Grup Çalışmaları", "GoldKozmos’un yaklaşan ve yakında açılacak online grup çalışmalarını keşfet. Etkinlik tarihlerini, içerikleri ve katılım seçeneklerini incele.");

export default function GroupWorkPage() {
  return <main className={`homeV3Page ${s.page}`} id="top">
    <HomeNavbar />
    <header className={s.hero}>
      <Link className={s.back} href="/">← Ana sayfaya dön</Link>
      <p>GOLDKOZMOS® · ONLINE BULUŞMALAR</p>
      <h1>Enerji Rezonansı Grup Çalışmaları</h1>
      <div>Yaklaşan buluşmaları ve yakında açılacak çalışmaları keşfet. Her karttan çalışma içeriğini ve varsa kayıt bağlantısını inceleyebilirsin.</div>
    </header>
    <HomeGroupProgramCarousel embedded />
    <FooterSection />
  </main>;
}
