import Image from "next/image";
import s from "./GroupEvents.module.css";
import { GOLDKOZMOS_WHATSAPP_CHAT } from "../../lib/appointments";

const programs = [
  {
    title: "Aşk Sarkaç Uyumlaması",
    image: "/images/group-events/group-sarkac-uyumlamasi.webp",
    alt: "Gül kuvars sarkaç ve altın ışıklı çalışma alanı",
    description: "Aşk niyetine odaklan; gül kuvars sarkacın eşliğinde kalp alanına yer aç.",
  },
  {
    title: "Kalbini Aşka Aç",
    image: "/images/group-events/group-kalbini-aska-ac.webp",
    alt: "Kalp alanında altın ışığı hisseden kadın ve ay sembolleri",
    description: "Sevmeye ve sevilmeye dair niyetini tazele; kalbinde yeni bir başlangıca alan aç.",
  },
  {
    title: "Ayrılık Şifası",
    image: "/images/group-events/group-ayrilik-sifasi.webp",
    alt: "Ayrılık sonrası özgürleşmeyi simgeleyen altın ışık ve açılan kuş kafesi",
    description: "Ayrılık sonrası duygularına şefkatle bak, geçmiş bağları fark et ve kendine dön.",
  },
  {
    title: "Enerji Okuma",
    image: "/images/group-events/group-enerji-okuma.webp",
    alt: "Enerji alanını ve çakraları simgeleyen altın ışıklı çalışma masası",
    description: "Enerji alanında öne çıkan temaları fark et; bugünkü ihtiyacına yeni bir açıdan bak.",
  },
];

function askAbout(title: string) {
  const url = new URL(GOLDKOZMOS_WHATSAPP_CHAT);
  url.searchParams.set("text", `Merhaba, ${title} grup çalışmasına katılmak istiyorum. Bu ayın tarihini ve kayıt bilgisini paylaşır mısınız?`);
  return url.toString();
}

export default function RecurringGroupProgramCatalog() {
  return <section className={s.programCatalog} id="aylik-grup-calismalari" aria-labelledby="group-programs-title">
    <header className={s.programCatalogHeading}>
      <p>HER AY YENİDEN BULUŞUYORUZ</p>
      <h2 id="group-programs-title">Aylık grup çalışmaları</h2>
      <span>Bir çalışmayı seç; bu ayın tarih ve kayıt bilgisini WhatsApp’tan al.</span>
    </header>
    <div className={s.programCatalogGrid} role="region" aria-label="Aylık grup çalışmalarını ekran ekran keşfet" tabIndex={0}>
      {programs.map((program, index) => <article className={s.programCard} id={`aylik-grup-${index + 1}`} key={program.title}>
        <Image className={s.programImage} src={program.image} alt={program.alt} fill priority={index === 0} sizes="(max-width: 700px) 92vw, 780px" />
        <span className={s.programShade} aria-hidden="true" />
        <div className={s.programCopy}>
          <span className={s.programEyebrow}>AYLIK GRUP BULUŞMASI <i aria-hidden="true">·</i> {String(index + 1).padStart(2, "0")} / 04</span>
          <h3>{program.title}</h3>
          <p>{program.description}</p>
          <a href={askAbout(program.title)} target="_blank" rel="noopener noreferrer">WhatsApp’tan hızlı kayıt <span aria-hidden="true">↗</span></a>
        </div>
      </article>)}
    </div>
    <nav className={s.programPagination} aria-label="Grup çalışmaları ekranları">
      {programs.map((program, index) => <a href={`#aylik-grup-${index + 1}`} key={program.title} aria-label={`${index + 1}. ekran: ${program.title}`}>{String(index + 1).padStart(2, "0")}</a>)}
      <span>Kaydırarak keşfet →</span>
    </nav>
  </section>;
}
