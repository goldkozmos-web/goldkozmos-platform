"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./FireReleaseRitual.module.css";

const prompts = ["Eski inançlar", "Korkular", "Tutamadığım yas", "Nazar ve ağırlık", "Söyleyemediklerim"];

export default function FireReleaseRitual() {
  const [text, setText] = useState("");
  const [burning, setBurning] = useState(false);
  const [released, setReleased] = useState(false);
  const [burnedText, setBurnedText] = useState("");
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  function addPrompt(prompt: string) {
    if (burning) return;
    setReleased(false);
    setText((current) => `${current.trimEnd()}${current.trim() ? "\n\n" : ""}${prompt}: `);
  }

  function release() {
    const message = text.trim();
    if (!message || burning) return;
    setBurnedText(message);
    setReleased(false);
    setBurning(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(() => {
      setText("");
      setBurnedText("");
      setBurning(false);
      setReleased(true);
      timer.current = null;
    }, reducedMotion ? 250 : 2600);
  }

  return (
    <section className={styles.section} aria-labelledby="fire-release-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>KENDİNE BİR ALAN AÇ · DİJİTAL BIRAKMA RİTÜELİ</p>
          <h2 id="fire-release-title">Taşımak istemediklerini <em>ateşe bırak.</em></h2>
          <p className={styles.lead}>İçinde kalanları, eski inançları, korkuları, yasını ya da söyleyemediğin sözleri yaz. Hazır olduğunda ateşe bırak; yazın gözlerinin önünde yanıp kaybolsun.</p>
        </div>

        <div className={styles.card}>
          <div className={styles.writeArea}>
            <label className={styles.label} htmlFor="fire-release-note">Bugün bırakmaya hazır olduğun ne var?</label>
            <p className={styles.helper}>Kendine dürüstçe yaz. Cümlelerin güzel ya da tamamlanmış olmak zorunda değil.</p>
            <div className={styles.prompts} aria-label="Yazmak için konu seç">
              {prompts.map((prompt) => <button type="button" key={prompt} disabled={burning} onClick={() => addPrompt(prompt)}>{prompt}</button>)}
            </div>
            <textarea id="fire-release-note" value={text} onChange={(event) => { setText(event.target.value.slice(0, 1400)); setReleased(false); }} maxLength={1400} rows={5} disabled={burning} placeholder="Örneğin: Artık kendimi suçladığım bu düşünceyi taşımak istemiyorum…" />
            <div className={styles.formFoot}>
              <span>{text.length}/1400</span>
              <button className={styles.releaseButton} type="button" disabled={!text.trim() || burning} onClick={release}>{burning ? "Ateşe bırakılıyor…" : "Ateşe bırak"}<span aria-hidden="true">↗</span></button>
            </div>
            <p className={styles.privacy}>Yazdıkların kaydedilmez ve bir yere gönderilmez. Animasyon tamamlanınca bu ekrandan silinir.</p>
            <p className={styles.status} aria-live="polite">{released ? "Bıraktın. Şimdi kendine biraz alan aç." : burning ? "Yazın ateşte çözülüyor…" : ""}</p>
          </div>

          <div className={`${styles.fireStage}${burning ? ` ${styles.isBurning}` : ""}${released ? ` ${styles.isReleased}` : ""}`} aria-hidden={!burning && !released}>
            <div className={styles.stars}><i/><i/><i/><i/></div>
            <p className={styles.overlayMessage}>{burning ? "Şimdi bırakıyorum" : "Yazın ateşte çözülüyor"}</p>
            <div className={styles.smoke}><i/><i/><i/></div>
            <div className={styles.paper}>{burning ? burnedText : <span>Yazdıkların burada<br/>ateşe bırakılacak</span>}</div>
            <div className={styles.flames}><i/><i/><i/><b/></div>
            <div className={styles.embers}><i/><i/><i/><i/><i/><i/></div>
            <div className={styles.fireGlow}/>
            <div className={styles.logs}><i/><i/><b/></div>
            <span className={styles.stageCaption}>{released ? "YERİNİ HAFİFLİĞE BIRAK" : "BIRAKMAK İÇİN HAZIR OLDUĞUNDA"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

