"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import s from "./HomeGoldBookPreview.module.css";

const previewPages = [1, 2, 3, 4, 5];
const shopierUrl = "https://www.shopier.com/goldkozmos/47631093";

export default function HomeGoldBookPreview({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className={s.trigger}
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-label="Aşk Manifestosu hakkında bilgi ve ilk beş sayfa önizlemesini aç"
      >
        {children}
        <span className={s.triggerLabel}>Kitabı ve ilk 5 sayfayı incele <b aria-hidden="true">↗</b></span>
      </button>

      <dialog
        ref={dialog}
        className={s.dialog}
        aria-labelledby="home-goldbook-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className={s.dialogHeader}>
          <div>
            <p>GOLDBOOK · AŞK VE İLİŞKİLER</p>
            <h2 id="home-goldbook-title">Aşk Manifestosu</h2>
          </div>
          <button type="button" className={s.close} onClick={() => dialog.current?.close()} aria-label="Önizlemeyi kapat">×</button>
        </div>

        <div className={s.content}>
          <section className={s.about} aria-label="Kitap hakkında">
            <div className={s.aboutImage}>
              <Image src="/goldbook/ask-manifestosu-gold-v2.webp" alt="Aşk Manifestosu GoldBook kapağı" fill sizes="(max-width: 650px) 110px, 150px" />
            </div>
            <div className={s.aboutCopy}>
              <p className={s.kicker}>KİTAP HAKKINDA</p>
              <p>Geçmiş ilişkiler, tekrar eden senaryolar, sınırlar ve flört dinamiklerini ele alan; aşkta kendi merkezine dönmen için hazırlanmış dijital GoldBook.</p>
              <div className={s.facts}>
                <span>150 sayfa</span><span>20 bölüm</span><span>6 kısım</span><span>Dijital PDF</span>
              </div>
            </div>
          </section>

          <div className={s.previewHeading}>
            <p className={s.kicker}>KİTABIN İÇİNDEN</p>
            <h3>İlk 5 sayfayı oku.</h3>
            <p>Sayfalar aşağı doğru sıralanmıştır; görseli büyütmek için üzerine dokunabilirsin.</p>
          </div>

          <div className={s.pages}>
            {previewPages.map((page) => (
              <figure className={s.page} key={page}>
                <figcaption><span>ÖNİZLEME {String(page).padStart(2, "0")}</span><span>{page} / 5</span></figcaption>
                <a href={`/goldbook/previews/ask-manifestosu/page-${page}-v2.webp`} target="_blank" rel="noreferrer" aria-label={`${page}. sayfayı büyüt`}>
                  <Image src={`/goldbook/previews/ask-manifestosu/page-${page}-v2.webp`} alt={`Aşk Manifestosu, ilk beş sayfanın ${page}. sayfası`} width={986} height={1400} sizes="(max-width: 800px) 94vw, 760px" preload={page === 1} />
                </a>
              </figure>
            ))}
          </div>

          <footer className={s.purchase}>
            <div><span>DİJİTAL GOLDBOOK</span><strong>300 TL</strong></div>
            <a href={shopierUrl} target="_blank" rel="noopener noreferrer">Kitabın tamamını satın al <b aria-hidden="true">↗</b></a>
          </footer>
        </div>
      </dialog>
    </>
  );
}
