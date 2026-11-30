import s from "./GroupEvents.module.css";
import { GOLDKOZMOS_WHATSAPP_CHAT } from "../../lib/appointments";

const programs = [
  {
    title: "Ayrılık Şifası",
    description: "Ayrılık sonrasında kalan özlem ve kırgınlıklara alan açıp kendine dönüşünü destekleyen grup çalışması.",
  },
  {
    title: "Kalbini Aşka Aç",
    description: "Güven, yakınlık ve sevgiyi alma-verme konularına odaklanan kalp alanı çalışması.",
  },
  {
    title: "Aşk Sarkaç Uyumlaması",
    description: "Aşk alanındaki niyetine odaklanıp sarkaç uyumlamasını deneyimleyeceğin grup buluşması.",
  },
  {
    title: "Enerji Okuma",
    description: "Kendi enerji alanını ve bugün öne çıkan ihtiyaçlarını fark etmeye yönelik buluşma.",
  },
];

function askAbout(title: string) {
  const url = new URL(GOLDKOZMOS_WHATSAPP_CHAT);
  url.searchParams.set("text", `Merhaba, ${title} grup çalışmasının yaklaşan tarih ve kayıt bilgilerini öğrenmek istiyorum.`);
  return url.toString();
}

export default function RecurringGroupProgramCatalog() {
  return <section className={s.programCatalog} id="aylik-grup-calismalari" aria-labelledby="group-programs-title">
    <header className={s.programCatalogHeading}>
      <p>HER AY YENİDEN BULUŞUYORUZ</p>
      <h2 id="group-programs-title">Aylık grup çalışmaları</h2>
      <span>İlgini çeken çalışmayı seç; yaklaşan tarih ve kayıt bilgisini WhatsApp’tan sor.</span>
    </header>
    <div className={s.programCatalogGrid}>
      {programs.map((program, index) => <article className={s.programCard} key={program.title}>
        <span className={s.programIndex}>{String(index + 1).padStart(2, "0")}</span>
        <div><p>AYLIK GRUP BULUŞMASI</p><h3>{program.title}</h3><span>{program.description}</span></div>
        <a href={askAbout(program.title)} target="_blank" rel="noopener noreferrer">Tarih ve kayıt bilgisi <span aria-hidden="true">↗</span></a>
      </article>)}
    </div>
  </section>;
}
