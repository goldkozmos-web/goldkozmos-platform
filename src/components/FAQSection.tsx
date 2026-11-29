"use client";

import { useRef, useState } from "react";

type FAQItem = {
  question: string;
  answer: string;
};

const whatsappUrl =
  "https://wa.me/905054722153?text=Merhaba%2C%20Goldkozmos%20%C3%A7al%C4%B1%C5%9Fmalar%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.";

const faqItems: FAQItem[] = [
  {
    question: "Aşk Rezonansı nasıl gerçekleşir?",
    answer:
      "Önce seni dinler, ilişkinde seni zorlayan noktaları ve bugün neye ihtiyaç duyduğunu birlikte netleştiririz. Görüşmeyi bu niyete yönelik kozmik enerji çalışmasıyla birleştiririz.",
  },
  {
    question: "Online veya uzaktan çalışma yapılabilir mi?",
    answer:
      "Evet. Goldkozmos çalışmalarının büyük bölümü çevrim içi olarak gerçekleştirilebilir. Çalışmanın türüne göre Google Meet, WhatsApp veya ilgili dijital platform kullanılır.",
  },
  {
    question: "Kaç seans veya çalışma gerekir?",
    answer:
      "Tek bir sayı herkes için geçerli değildir. Ele alınan konuya ve çalışma biçimine göre tek seans, kısa süreli bir program veya daha uzun bir süreç tercih edilebilir.",
  },
  {
    question: "İlk çalışmada ne hissederim?",
    answer:
      "Her kişinin deneyimi farklıdır. Bazı kişiler düşüncelerinde netleşme veya duygusal farkındalık yaşarken bazı kişiler daha sakin ve gözlemleyici bir süreç deneyimleyebilir.",
  },
  {
    question: "Herkes aynı deneyimi mi yaşar?",
    answer:
      "Hayır. Yaşam deneyimleri, ihtiyaçlar, düşünce kalıpları ve kişinin çalışmaya yaklaşımı farklı olduğu için süreç de kişiden kişiye değişebilir.",
  },
  {
    question: "Aşk Rezonansı kimler için?",
    answer:
      "Ayrılık sonrası yas, ilişki içinde sınırlarını koruma, güven, tekrar eden ilişki döngüleri veya aşka yeniden yer açma üzerine birebir çalışmak isteyenler için.",
  },
  {
    question: "Aşk Rezonansı birebir mi gerçekleşir?",
    answer:
      "Evet. Tanışma seansı ve beş günlük yoğun çalışma online, birebir ilerler. Önce tanışma seansıyla başlayabilir, ihtiyacına uygunsa beş günlük paketi tercih edebilirsin.",
  },
  {
    question: "Birebir seans ile atölye arasındaki fark nedir?",
    answer:
      "Birebir çalışma belirli bir konuya daha kişisel biçimde odaklanır. Atölyelerde ise önceden belirlenmiş bir tema ve yapı üzerinden ilerlenir.",
  },
  {
    question: "Birebir seansa nasıl hazırlanmalıyım?",
    answer:
      "Görüşme sırasında rahatça konuşabileceğin, dikkatin dağılmayacağı sakin bir ortam oluşturman yeterlidir. Görüşmek istediğin konuyu önceden düşünmen de süreci kolaylaştırabilir.",
  },
  {
    question: "Tarot ve numeroloji geleceği kesin olarak söyler mi?",
    answer:
      "Hayır. Tarot ve numeroloji kesin gelecek garantisi sunmaz. Mevcut durumunu, eğilimlerini ve yaşamındaki bazı temaları farklı bir açıdan değerlendirmeye yardımcı olan farkındalık araçları olarak kullanılır.",
  },
  {
    question: "GoldBook ve GoldCast içerikleri çalışmaların yerine geçer mi?",
    answer:
      "GoldBook ve GoldCast bağımsız farkındalık içerikleridir. Atölye veya birebir çalışma ile aynı yapıda değildir ancak ele alınan konuları farklı açılardan düşünmek için kullanılabilir.",
  },
  {
    question: "Bu çalışmalar terapi veya tıbbi tedavi yerine geçer mi?",
    answer:
      "Hayır. Goldkozmos® içerikleri ve çalışmaları kişisel farkındalık ve bireysel gelişim amacı taşır. Psikoterapi, psikolojik danışmanlık, tıbbi teşhis veya tedavi yerine geçmez.",
  },
];

export default function FAQSection({ compact = false }: { compact?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [openIndex, setOpenIndex] =
    useState<number | null>(null);

  const sliderRef = useRef<HTMLDivElement | null>(null);
  const wrappingRef = useRef(false);

  function handleToggle(index: number) {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index,
    );
  }

  function handleScroll() {
    const slider = sliderRef.current;

    if (!slider || wrappingRef.current) return;

    const reachedEnd =
      slider.scrollLeft + slider.clientWidth >=
      slider.scrollWidth - 12;

    if (reachedEnd) {
      wrappingRef.current = true;

      window.setTimeout(() => {
        slider.scrollTo({
          left: 0,
          behavior: "smooth",
        });

        window.setTimeout(() => {
          wrappingRef.current = false;
        }, 650);
      }, 180);
    }
  }

  if (compact) return (
    <section className="finderFaqCompact" aria-labelledby="finder-faq-title">
      <p className="sectionEyebrow">SIK SORULAN SORULAR</p>
      <h2 id="finder-faq-title">Merak ettiklerin,<span> tek bir yerde.</span></h2>
      <p>Çalışmalar ve görüşmeler hakkında kısa yanıtlar.</p>
      <button type="button" onClick={() => dialogRef.current?.showModal()}>Tüm soruları gör <span aria-hidden="true">↗</span></button>
      <dialog className="finderFaqDialog" ref={dialogRef} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <header><div><p>GOLDKOZMOS · SIK SORULAN SORULAR</p><h3>Merak ettiklerin.</h3></div><button type="button" aria-label="Soruları kapat" onClick={() => dialogRef.current?.close()}>×</button></header>
        <div className="finderFaqDialogList">{faqItems.map((item, index) => <details key={item.question}><summary><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.question}</strong><i aria-hidden="true">+</i></summary><p>{item.answer}</p></details>)}</div>
        <footer>Yanıtını bulamadın mı? <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp’tan sor ↗</a></footer>
      </dialog>
    </section>
  );

  return (
    <section
      className="faqSection"
      id="sikca-sorulan-sorular"
    >
      <div className="faqContainer">
        <header className="faqHeading">
          <div>
            <p className="sectionEyebrow">
              <span>
                GOLDKOZMOS
                <sup className="registeredSymbol">®</sup>
              </span>

              <br />

              <span>REZONANS EKOLÜ</span>

              <br />

              <span>SIKÇA SORULAN SORULAR</span>
            </p>

            <h2>
              Merak ettiklerini
              <span> birlikte netleştirelim.</span>
            </h2>
          </div>

          <div className="faqHeadingContent">
            <p>
              Çalışmalar, atölyeler ve Goldkozmos
              içerikleri hakkında en çok merak edilen
              soruların yanıtlarını burada bulabilirsin.
            </p>
          </div>
        </header>

        <div className="faqQuickContact">
          <div>
            <span>YANITINI BULAMADIN MI?</span>

            <p>
              Merak ettiğin farklı bir konu varsa
              doğrudan WhatsApp üzerinden yazabilirsin.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            İletişime Geç
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="faqSwipeHeader">
          <span>16 SORU</span>
          <p>Yana kaydır</p>
          <span aria-hidden="true">→</span>
        </div>

        <div
          className="faqList faqSliderList"
          ref={sliderRef}
          onScroll={handleScroll}
        >
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                className={`faqItem faqSliderItem ${
                  isOpen ? "faqItemOpen" : ""
                }`}
                key={item.question}
              >
                <h3>
                  <button
                    id={questionId}
                    type="button"
                    className="faqQuestion"
                    onClick={() =>
                      handleToggle(index)
                    }
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                  >
                    <span className="faqQuestionNumber">
                      {String(index + 1).padStart(
                        2,
                        "0",
                      )}
                    </span>

                    <span className="faqQuestionText">
                      {item.question}
                    </span>

                    <span
                      className="faqQuestionIcon"
                      aria-hidden="true"
                    >
                      <span />
                      <span />
                    </span>
                  </button>
                </h3>

                <div
                  id={answerId}
                  className="faqAnswer"
                  role="region"
                  aria-labelledby={questionId}
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
