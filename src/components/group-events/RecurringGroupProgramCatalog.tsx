import Image from "next/image";
import s from "./GroupEvents.module.css";
import { GOLDKOZMOS_WHATSAPP_CHAT } from "../../lib/appointments";

const programs = [
  {
    title: "Ayrılık Şifası",
    image: "/images/group-events/group-ayrilik-sifasi.webp",
    alt: "Ayrılık sonrası özgürleşmeyi simgeleyen altın ışık ve açılan kuş kafesi",
    description: "Geçmiş ilişkinin sende bıraktığı duygulara bak, kalbini hafiflet ve yeni bir sayfaya hazırlan.",
    intro: "Bir ilişkinin ardından hayat devam etse de kalp geçmişte kalabilir. Bu buluşmada, geçmişe bağlı hissettiren duyguları fark etmeye ve kalbinde yeni bir sayfaya yer açmaya odaklanıyoruz.",
    approach: "Anlatım boyunca kendi hikâyenden parçalar bulabilir, ortak niyetle bir araya gelen grubun paylaşım alanından destek alabilirsin.",
    content: ["Ayrılığın sende bıraktığı duygusal izleri fark etme", "Geçmiş ilişkiye bağlı hissettiren bağları ele alma", "Kırgınlık, özlem ve yüklerle şefkatle çalışma", "Kendi enerjine ve ihtiyaçlarına yeniden odaklanma", "Grup niyetiyle kozmik enerji arınması", "Yeni bir sayfaya hazırlanma"],
    purpose: ["Geçmiş ilişkinin etkisini fark edip hafifletmek", "Kendine ve ihtiyaçlarına yeniden alan açmak", "Yeni başlangıçlara hazır hissetmek"],
  },
  {
    title: "Kalbini Aşka Aç",
    image: "/images/group-events/group-kalbini-aska-ac.webp",
    alt: "Kalp alanında altın ışığı hisseden kadın ve ay sembolleri",
    description: "Kalbini kapatan eski kırgınlıkları fark et; kendine şefkatle yaklaşarak sevgiye alan aç.",
    intro: "Bazen incinme korkusu kalbin etrafına duvarlar örer. Bu buluşmada, kendini korumak için geliştirdiğin kalıpları fark etmeye ve sevgiye yeniden alan açmaya odaklanıyoruz.",
    approach: "Anlatım sırasında kendi kalbinden parçalar bulabilir; benzer niyetlerle buluşan grubun ortak paylaşımından destek alabilirsin.",
    content: ["Kalp çakrasında biriken blokajları fark etme", "Eski kırgınlık ve korkular üzerine çalışma", "Kendini korumak için örülen duvarları yumuşatma", "Öz sevgi ve sevgi alışverişi üzerine odaklanma", "Aileden taşınan ilişki kalıpları, nazar ve karma konularını ele alma", "Aura, korunma alanı, sevgi frekansı ve partneri hayatına davet etmeye yönelik imgeleme"],
    purpose: ["Kalbinde güven ve açıklık hissini desteklemek", "Sevgiye dair ihtiyaçlarını fark etmek", "Hak ettiğin sevgiye hayatında alan açmak"],
  },
  {
    title: "Sarkaç Uyumlaması",
    image: "/images/group-events/group-sarkac-uyumlamasi.webp",
    alt: "Gül kuvars sarkaç ve altın ışıklı çalışma alanı",
    description: "Sarkaç eşliğinde aşk alanındaki enerji akışını fark et ve denge niyetine odaklan.",
    intro: "Sarkaç, enerji üzerine odaklanmak için kullanılan bir araçtır. Bu grup çalışmasında, sarkaç eşliğinde aşk ve ilişki alanındaki niyetlerini ve ihtiyaçlarını keşfetmeye odaklanıyoruz.",
    approach: "Anlatımı dinlerken kendi enerjinden parçalar bulabilir, grubun ortak niyetiyle çalışmaya eşlik edebilirsin.",
    content: ["Sarkaçla çalışma yaklaşımını tanıma", "Aşk ve ilişki alanındaki enerji akışını gözlemleme", "Çakralarda denge ihtiyacını fark etme", "Aşka dair tereddüt ve dirençleri keşfetme", "Sarkaçla arınma ve dengeleme niyeti", "Kalbinin ihtiyaçlarına odaklanma"],
    purpose: ["Aşk alanındaki ihtiyaçlarını daha net görmek", "Seni zorlayan kalıpları fark etmek", "İlişkilerinde aradığın sevgiye bilinçli şekilde yönelmek"],
  },
  {
    title: "Enerji Okuması",
    image: "/images/group-events/group-enerji-okuma.webp",
    alt: "Enerji alanını ve çakraları simgeleyen altın ışıklı çalışma masası",
    description: "Bağındaki hisleri ve kendi sezgilerini ayırt et; ilişki dinamiklerine daha net bak.",
    intro: "Bazen hislerimizle düşüncelerimiz birbirine karışabilir. Bu buluşmada, ilişki dinamiklerini gözlemlemeyi ve kendi sezgilerini daha yakından tanımayı birlikte ele alıyoruz.",
    approach: "Anlatımı dinlerken kendi bağından parçalar bulabilir; ortak grup alanında sezgilerini ve hislerini gözlemleyebilirsin.",
    content: ["Sezgi ve içgörü üzerine odaklanma", "İlişkideki bağın sende uyandırdığı hisleri fark etme", "Sözler ve davranışlar arasındaki uyumu gözlemleme", "Karşı tarafın niyetine dair kendi algını değerlendirme", "Korkularla sezgileri birbirinden ayırmaya çalışma", "Kozmik enerjiyle sezgisel farkındalık çalışması"],
    purpose: ["İlişki dinamiklerine daha net bakmak", "Kendi sezgilerine güvenmeyi desteklemek", "İhtiyaçlarına uygun kararları değerlendirmek"],
  },
];

function askAbout(title: string, registration = false) {
  const url = new URL(GOLDKOZMOS_WHATSAPP_CHAT);
  url.searchParams.set("text", registration
    ? `Merhaba, ${title} için kayıt yaptırmak istiyorum. Bu ayın tarihini ve kayıt adımlarını paylaşır mısınız?`
    : `Merhaba, ${title} hakkında bilgi almak istiyorum. Bu ayın tarihini ve katılım detaylarını paylaşır mısınız?`);
  return url.toString();
}

export default function RecurringGroupProgramCatalog() {
  return <section className={s.programCatalog} id="aylik-grup-calismalari" aria-labelledby="group-programs-title">
    <header className={s.programCatalogHeading}>
      <p>HER AY YENİDEN BULUŞUYORUZ</p>
      <h2 id="group-programs-title">Aylık grup çalışmaları</h2>
      <span>İçeriği keşfet; merak ettiklerini WhatsApp’tan sor.</span>
    </header>
    <div className={s.programCatalogGrid} role="region" aria-label="Aylık grup çalışmalarını ekran ekran keşfet" tabIndex={0}>
      {programs.map((program, index) => <article className={s.programCard} id={`aylik-grup-${index + 1}`} key={program.title}>
        <Image className={s.programImage} src={program.image} alt={program.alt} fill priority={index === 0} sizes="(max-width: 700px) 92vw, 780px" />
        <span className={s.programShade} aria-hidden="true" />
        <div className={s.programCopy}>
          <span className={s.programEyebrow}>AYLIK GRUP BULUŞMASI <i aria-hidden="true">·</i> {String(index + 1).padStart(2, "0")} / 04</span>
          <h3>{program.title}</h3>
          <p>{program.description}</p>
          <a href={askAbout(program.title)} target="_blank" rel="noopener noreferrer">WhatsApp’tan bilgi al <span aria-hidden="true">↗</span></a>
        </div>
      </article>)}
    </div>
    <nav className={s.programPagination} aria-label="Grup çalışmaları ekranları">
      {programs.map((program, index) => <a href={`#aylik-grup-${index + 1}`} key={program.title} aria-label={`${index + 1}. ekran: ${program.title}`}>{String(index + 1).padStart(2, "0")}</a>)}
      <span>Kaydırarak keşfet →</span>
    </nav>
    <section className={s.programDetails} aria-labelledby="group-program-details-title">
      <header>
        <p>ÇALIŞMA İÇERİKLERİ</p>
        <h2 id="group-program-details-title">Sana uygun buluşmayı keşfet</h2>
      </header>
      <div className={s.programDetailsList}>
        {programs.map((program) => <details className={s.programDetailsItem} key={program.title}>
          <summary>{program.title}<span aria-hidden="true">＋</span></summary>
          <div className={s.programDetailsBody}>
            <p>{program.intro}</p>
            <p>{program.approach}</p>
            <h3>Çalışmanın içeriği</h3>
            <ul>{program.content.map((item) => <li key={item}>{item}</li>)}</ul>
            <h3>Çalışmanın amacı</h3>
            <ul>{program.purpose.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </details>)}
      </div>
      <a className={s.programRegister} href={askAbout("aylık grup çalışmaları", true)} target="_blank" rel="noopener noreferrer">Kayıt yaptır <span aria-hidden="true">↗</span></a>
    </section>
  </section>;
}
