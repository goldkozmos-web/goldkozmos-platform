"use client";

import Image from "next/image";
import s from "./GroupEvents.module.css";
import { GOLDKOZMOS_WHATSAPP_CHAT } from "../../lib/appointments";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";

export const recurringGroupPrograms = [
  {
    "title": "Eski Enerjileri Bırak",
    "image": "/images/cleansing-cards/arinma.webp",
    "alt": "Arınma temalı görsel",
    "description": "Taşımaktan yorulduğun eski duyguları, düşünceleri ve alışkanlıkları fark etmeye alan aç.",
    "intro": "Geçmişten taşıdığın yükleri ve tekrar eden tepkilerini birlikte gözden geçiriyoruz.",
    "approach": "Buluşmayı dinlerken kendi deneyimini gözlemleyebilir, ortak niyet alanına sana uygun biçimde eşlik edebilirsin.",
    "content": [
      "Eski inançları ve alışkanlıkları fark etme",
      "Bırakmak istediğin yükleri belirleme",
      "Yeni niyetlere alan açma"
    ],
    "purpose": [
      "Kendi ihtiyaçlarını daha yakından tanımak",
      "Seni zorlayan kalıpları fark etmek",
      "Dengeli bir niyet geliştirmeye alan açmak"
    ]
  },
  {
    "title": "Karma ve Nazar Arınması",
    "image": "/energy/karma-temizligi.webp.jpeg",
    "alt": "Karma arınması temalı görsel",
    "description": "Karma ve nazar temaları üzerinden seni yoran deneyimleri ve korunma niyetini ele al.",
    "intro": "Tekrarlayan yaşam temalarını spiritüel bir bakışla değerlendirip kendi sınırlarına odaklanıyoruz.",
    "approach": "Buluşmayı dinlerken kendi deneyimini gözlemleyebilir, ortak niyet alanına sana uygun biçimde eşlik edebilirsin.",
    "content": [
      "Tekrarlayan kalıpları gözlemleme",
      "Nazar ve korunma niyetini ele alma",
      "Kişisel sınırları güçlendirmeye odaklanma"
    ],
    "purpose": [
      "Kendi ihtiyaçlarını daha yakından tanımak",
      "Seni zorlayan kalıpları fark etmek",
      "Dengeli bir niyet geliştirmeye alan açmak"
    ]
  },
  {
    "title": "Atalardan Gelen Negatif Bağ Şifası",
    "image": "/energy/atalardan-gelen-negatif-bag.webp.jpeg",
    "alt": "Atalardan gelen bağlar temalı görsel",
    "description": "Aileden taşındığını düşündüğün kalıpları, bağlılıkları ve tekrar eden duyguları keşfet.",
    "intro": "Aile hikâyenin bugünkü seçimlerinle ilişkisini fark etmeye odaklanıyoruz.",
    "approach": "Buluşmayı dinlerken kendi deneyimini gözlemleyebilir, ortak niyet alanına sana uygun biçimde eşlik edebilirsin.",
    "content": [
      "Aileden gelen inançları fark etme",
      "Tekrarlayan ilişki ve yaşam kalıpları",
      "Kendi seçimlerine alan açma"
    ],
    "purpose": [
      "Kendi ihtiyaçlarını daha yakından tanımak",
      "Seni zorlayan kalıpları fark etmek",
      "Dengeli bir niyet geliştirmeye alan açmak"
    ]
  },
  {
    "title": "Mekân Enerji Arınması",
    "image": "/energy/mekan-enerjisi-temizligi.webp.jpeg",
    "alt": "Mekân arınması temalı görsel",
    "description": "Yaşadığın alanla ilişkini, ağırlık hissettiğin ortamları ve yenilenme niyetini ele al.",
    "intro": "Mekânına dair duyumlarını gözlemleyip sakin ve bilinçli bir alan oluşturma niyetine odaklanıyoruz.",
    "approach": "Buluşmayı dinlerken kendi deneyimini gözlemleyebilir, ortak niyet alanına sana uygun biçimde eşlik edebilirsin.",
    "content": [
      "Mekânda hissettiğin ağırlığı gözlemleme",
      "Alanını yenileme niyeti",
      "Günlük yaşam için sakinlik alanı oluşturma"
    ],
    "purpose": [
      "Kendi ihtiyaçlarını daha yakından tanımak",
      "Seni zorlayan kalıpları fark etmek",
      "Dengeli bir niyet geliştirmeye alan açmak"
    ]
  },
  {
    "title": "Dişil Eril Dengesi",
    "image": "/energy/disil-eril-enerji-dengeleme.webp.jpeg",
    "alt": "Dişil ve eril denge temalı görsel",
    "description": "Alma, verme, harekete geçme ve dinlenme arasındaki dengeyi kendi deneyimin üzerinden keşfet.",
    "intro": "Dişil ve eril kavramlarını sembolik olarak ele alıp ihtiyaçlarına ve sınırlarına odaklanıyoruz.",
    "approach": "Buluşmayı dinlerken kendi deneyimini gözlemleyebilir, ortak niyet alanına sana uygun biçimde eşlik edebilirsin.",
    "content": [
      "Alma ve verme dengesini gözlemleme",
      "Eylem ve dinlenme ihtiyaçlarını fark etme",
      "Kişisel sınırlar ve özdeğer üzerine çalışma"
    ],
    "purpose": [
      "Kendi ihtiyaçlarını daha yakından tanımak",
      "Seni zorlayan kalıpları fark etmek",
      "Dengeli bir niyet geliştirmeye alan açmak"
    ]
  },
  {
    title: "Sarkaç Uyumlaması",
    image: "/images/work-art/cinematic-v1/sarkac-uyumlamasi.webp",
    alt: "Koyu ahşap üzerinde pirinç çember ve gül kuvars sarkaç",
    description: "Gül kuvars sarkaç eşliğinde aşk ve ilişki alanındaki niyetlerini, beklentilerini ve tereddütlerini ele al. Enerji akışını gözlemleyip kalbinin ihtiyaçlarını fark etmeye ve dengeye odaklan.",
    intro: "Sarkaç, enerji üzerine odaklanmak için kullanılan bir araçtır. Bu grup çalışmasında, sarkaç eşliğinde aşk ve ilişki alanındaki niyetlerini ve ihtiyaçlarını keşfetmeye odaklanıyoruz.",
    approach: "Anlatımı dinlerken kendi enerjinden parçalar bulabilir, grubun ortak niyetiyle çalışmaya eşlik edebilirsin.",
    content: ["Sarkaçla çalışma yaklaşımını tanıma", "Aşk ve ilişki alanındaki enerji akışını gözlemleme", "Çakralarda denge ihtiyacını fark etme", "Aşka dair tereddüt ve dirençleri keşfetme", "Sarkaçla arınma ve dengeleme niyeti", "Kalbinin ihtiyaçlarına odaklanma"],
    purpose: ["Aşk alanındaki ihtiyaçlarını daha net görmek", "Seni zorlayan kalıpları fark etmek", "İlişkilerinde aradığın sevgiye bilinçli şekilde yönelmek"],
  },
  {
    title: "Ayrılık Şifası",
    image: "/images/work-art/cinematic-v1/ayrilik-sifasi.webp",
    alt: "Altın damarlarla onarılmış pembe kuvars kalp ve açılmış zincir",
    description: "Ayrılık sonrası aklından çıkmayan kişiyi, özlemi ve yarım kalmışlık hissini ele al. Geçmişe bağlı yasını fark ederken kalbinde biriken kırgınlıklara alan aç; kendi ihtiyaçlarına dönüp yeni bir sayfaya hazırlan.",
    intro: "Bir ilişkinin ardından hayat devam etse de kalp geçmişte kalabilir. Bu buluşmada, geçmişe bağlı hissettiren duyguları fark etmeye ve kalbinde yeni bir sayfaya yer açmaya odaklanıyoruz.",
    approach: "Anlatım boyunca kendi hikâyenden parçalar bulabilir, ortak niyetle bir araya gelen grubun paylaşım alanından destek alabilirsin.",
    content: ["Ayrılığın sende bıraktığı duygusal izleri fark etme", "Geçmiş ilişkiye bağlı hissettiren bağları ele alma", "Kırgınlık, özlem ve yüklerle şefkatle çalışma", "Kendi enerjine ve ihtiyaçlarına yeniden odaklanma", "Grup niyetiyle kozmik enerji arınması", "Yeni bir sayfaya hazırlanma"],
    purpose: ["Geçmiş ilişkinin etkisini fark edip hafifletmek", "Kendine ve ihtiyaçlarına yeniden alan açmak", "Yeni başlangıçlara hazır hissetmek"],
  },
  {
    title: "Kalbini Aşka Aç",
    image: "/images/work-art/cinematic-v1/kalbini-aska-ac.webp",
    alt: "Kalp hizasında sıcak altın ışıkla aydınlanan kadın",
    description: "Eski kırgınlıkların, incinme korkusunun ve sevilmeye dair tereddütlerin kalbini nasıl etkilediğini fark et. Kendini korumak için geliştirdiğin kalıpları ve özdeğer ihtiyacını ele al; sevgiye yeniden alan aç.",
    intro: "Bazen incinme korkusu kalbin etrafına duvarlar örer. Bu buluşmada, kendini korumak için geliştirdiğin kalıpları fark etmeye ve sevgiye yeniden alan açmaya odaklanıyoruz.",
    approach: "Anlatım sırasında kendi kalbinden parçalar bulabilir; benzer niyetlerle buluşan grubun ortak paylaşımından destek alabilirsin.",
    content: ["Kalp çakrasında biriken blokajları fark etme", "Eski kırgınlık ve korkular üzerine çalışma", "Kendini korumak için örülen duvarları yumuşatma", "Öz sevgi ve sevgi alışverişi üzerine odaklanma", "Aileden taşınan ilişki kalıpları, nazar ve karma konularını ele alma", "Aura, korunma alanı, sevgi frekansı ve partneri hayatına davet etmeye yönelik imgeleme"],
    purpose: ["Kalbinde güven ve açıklık hissini desteklemek", "Sevgiye dair ihtiyaçlarını fark etmek", "Hak ettiğin sevgiye hayatında alan açmak"],
  },
  {
    "title": "Bolluk Bilinci",
    "image": "/images/calismalar-rezonans/v2/bolluk.webp",
    "alt": "Bolluk temalı görsel",
    "description": "Bolluk, hak ediş ve para ile ilişkinde seni sınırlayan düşünceleri fark etmeye alan aç.",
    "intro": "Alma verme alışkanlıklarını ve bollukla ilgili inançlarını birlikte gözden geçiriyoruz.",
    "approach": "Buluşmayı dinlerken kendi deneyimini gözlemleyebilir, ortak niyet alanına sana uygun biçimde eşlik edebilirsin.",
    "content": [
      "Hak ediş ve özdeğer inançları",
      "Para ile ilgili tekrar eden düşünceler",
      "Bolluk niyetini somut adımlarla ilişkilendirme"
    ],
    "purpose": [
      "Kendi ihtiyaçlarını daha yakından tanımak",
      "Seni zorlayan kalıpları fark etmek",
      "Dengeli bir niyet geliştirmeye alan açmak"
    ]
  },
  {
    "title": "Kozmik Su Uyumlaması",
    "image": "/images/platform/goldfrekans-premium.webp",
    "alt": "Frekans ve uyum temalı görsel",
    "description": "Su ve niyet sembolizmi eşliğinde sakinliğe, akışa ve içsel dengeye odaklan.",
    "intro": "Kozmik su uyumlamasını spiritüel bir farkındalık buluşması olarak ele alıyoruz.",
    "approach": "Buluşmayı dinlerken kendi deneyimini gözlemleyebilir, ortak niyet alanına sana uygun biçimde eşlik edebilirsin.",
    "content": [
      "Suya niyet etme yaklaşımını tanıma",
      "Duyguların akışını gözlemleme",
      "Sakinlik ve denge üzerine odaklanma"
    ],
    "purpose": [
      "Kendi ihtiyaçlarını daha yakından tanımak",
      "Seni zorlayan kalıpları fark etmek",
      "Dengeli bir niyet geliştirmeye alan açmak"
    ]
  },
  {
    "title": "8 Frekans Yüklemesi",
    "image": "/images/services/8-frekans-yuklemesi-canli-kayit.webp",
    "alt": "Sekiz frekans temalı görsel",
    "description": "Aşk, bolluk ve bereket, ilişki, mutluluk, sağlık, huzur, başarı ve güven niyetlerine odaklan.",
    "intro": "Sekiz tema üzerinden kendi ihtiyaçlarını ve niyetlerini gözlemlediğin bir grup çalışmasıdır. Sağlık teması tıbbi bakımın yerine geçmez.",
    "approach": "Buluşmayı dinlerken kendi deneyimini gözlemleyebilir, ortak niyet alanına sana uygun biçimde eşlik edebilirsin.",
    "content": [
      "Aşk ve ilişki niyetleri",
      "Bolluk ve bereket, başarı ve güven",
      "Mutluluk, sağlık ve huzur üzerine farkındalık"
    ],
    "purpose": [
      "Kendi ihtiyaçlarını daha yakından tanımak",
      "Seni zorlayan kalıpları fark etmek",
      "Dengeli bir niyet geliştirmeye alan açmak"
    ]
  },
  {
    title: "Enerji Okuma",
    image: "/images/work-art/cinematic-v1/enerji-okumasi.webp",
    alt: "Kehribar ışıklı kristal küre ve yakınında bir el",
    description: "İlişkindeki söz ve davranışların sende uyandırdığı hislere birlikte bak. Duyulmadığını, değer görmediğini hissettiğin anları ve kendi sezgilerini ele al; korkularını fark edip ihtiyaçların konusunda netleş.",
    intro: "Bazen hislerimizle düşüncelerimiz birbirine karışabilir. Bu buluşmada, ilişki dinamiklerini gözlemlemeyi ve kendi sezgilerini daha yakından tanımayı birlikte ele alıyoruz.",
    approach: "Anlatımı dinlerken kendi bağından parçalar bulabilir; ortak grup alanında sezgilerini ve hislerini gözlemleyebilirsin.",
    content: ["Sezgi ve içgörü üzerine odaklanma", "İlişkideki bağın sende uyandırdığı hisleri fark etme", "Sözler ve davranışlar arasındaki uyumu gözlemleme", "Karşı tarafın niyetine dair kendi algını değerlendirme", "Korkularla sezgileri birbirinden ayırmaya çalışma", "Kozmik enerjiyle sezgisel farkındalık çalışması"],
    purpose: ["İlişki dinamiklerine daha net bakmak", "Kendi sezgilerine güvenmeyi desteklemek", "İhtiyaçlarına uygun kararları değerlendirmek"],
  },
  {
    "title": "Kozmik Chi",
    "image": "/images/page-heroes/kozmik-enerji.webp",
    "alt": "Kozmik enerji temalı görsel",
    "description": "Kozmik chi yaklaşımıyla içsel denge, canlılık ve enerji farkındalığına alan aç.",
    "intro": "Nefes ve niyet üzerine odaklanan spiritüel bir grup deneyimini birlikte ele alıyoruz.",
    "approach": "Buluşmayı dinlerken kendi deneyimini gözlemleyebilir, ortak niyet alanına sana uygun biçimde eşlik edebilirsin.",
    "content": [
      "Nefes ve beden farkındalığı",
      "Enerji akışı üzerine odaklanma",
      "Günlük yaşamda denge niyeti"
    ],
    "purpose": [
      "Kendi ihtiyaçlarını daha yakından tanımak",
      "Seni zorlayan kalıpları fark etmek",
      "Dengeli bir niyet geliştirmeye alan açmak"
    ]
  },
];

function askToJoin(title: string) {
  const url = new URL(GOLDKOZMOS_WHATSAPP_CHAT);
  url.searchParams.set("text", `Merhaba, ${title} grup çalışmasına katılmak istiyorum. Bu ayın tarihini ve kayıt adımlarını paylaşır mısınız?`);
  return url.toString();
}

export default function RecurringGroupProgramCatalog() {
  const [activeProgram, setActiveProgram] = useState<(typeof recurringGroupPrograms)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [activeProgram]);

  return <section className={s.programCatalog} id="aylik-grup-calismalari" aria-labelledby="group-programs-title">
    <header className={s.programCatalogHeading}>
      <p>HER AY YENİDEN BULUŞUYORUZ</p>
      <h2 id="group-programs-title">Enerji Rezonansı Grup Çalışmaları</h2>
      <span>İçeriği keşfet; merak ettiklerini WhatsApp’tan sor.</span>
    </header>
    <div className={s.programCatalogGrid} role="region" aria-label="Enerji Rezonansı Grup Çalışmalarını ekran ekran keşfet" tabIndex={0}>
      {recurringGroupPrograms.map((program, index) => <article className={s.programCard} id={`aylik-grup-${index + 1}`} key={program.title}>
        <Image className={s.programImage} src={program.image} alt={program.alt} fill priority={index === 0} sizes="(max-width: 700px) 92vw, 780px" />
        <span className={s.programShade} aria-hidden="true" />
        <div className={s.programCopy}>
          <span className={s.programEyebrow}>GRUP ÇALIŞMASI <i aria-hidden="true">·</i> {String(index + 1).padStart(2, "0")} / 04</span>
          <h3>{program.title}</h3>
          <p>{program.description}</p>
          <button type="button" onClick={(event) => { openerRef.current = event.currentTarget; setActiveProgram(program); }}>Bilgi al <span aria-hidden="true">＋</span></button>
        </div>
      </article>)}
    </div>
    <nav className={s.programPagination} aria-label="Grup çalışmaları ekranları">
      {recurringGroupPrograms.map((program, index) => <a href={`#aylik-grup-${index + 1}`} key={program.title} aria-label={`${index + 1}. ekran: ${program.title}`}>{String(index + 1).padStart(2, "0")}</a>)}
      <span>Kaydırarak keşfet →</span>
    </nav>
    {activeProgram && createPortal(<dialog className={s.programDialog} ref={dialogRef} aria-labelledby="group-program-dialog-title" onCancel={(event) => { event.preventDefault(); setActiveProgram(null); }} onClose={() => setActiveProgram(null)} onClick={(event) => { if (event.target === event.currentTarget) setActiveProgram(null); }}>
      <article className={s.programDialogContent}>
        <header className={s.programDialogHeader}>
          <div><p>GRUP ÇALIŞMASI</p><h2 id="group-program-dialog-title">{activeProgram.title}</h2></div>
          <button type="button" aria-label="Bilgi penceresini kapat" onClick={() => setActiveProgram(null)}>×</button>
        </header>
        <div className={s.programDialogBody}>
          <p>{activeProgram.intro}</p>
          <p>{activeProgram.approach}</p>
          <h3>Çalışmanın içeriği</h3>
          <ul>{activeProgram.content.map((item) => <li key={item}>{item}</li>)}</ul>
          <h3>Çalışmanın amacı</h3>
          <ul>{activeProgram.purpose.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <a className={s.programDialogJoin} href={askToJoin(activeProgram.title)} target="_blank" rel="noopener noreferrer">Çalışmaya katıl <span aria-hidden="true">↗</span></a>
      </article>
    </dialog>, document.body)}
  </section>;
}
