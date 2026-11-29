import Link from "next/link";

const archetypeClues = [
  "Yakınlık kurarken öne çıkan eğilimin",
  "İlişkide sınır ve güven yaklaşımın",
  "Aşk hayatında güçlü yanların ve zorlandığın döngüler",
  "Bağ kurarken ihtiyaç duyduğun alan",
];

export default function ArchetypeTestSection() {
  return (
    <section className="archetypeTestSection" id="arketip-testi">
      <div className="archetypeTestContainer">
        <div className="archetypeTestCard">
          <div className="archetypeTestCopy">
            <p className="sectionEyebrow">ÜCRETSİZ · AŞK VE İLİŞKİ ARKETİP TESTİ</p>

            <h2>
              Aşkta ve ilişkide
              <span> nasıl bağ kuruyorsun?</span>
            </h2>

            <p className="archetypeTestLead">
              Yakınlık, iletişim, sınırlar ve ayrılık karşısındaki eğilimlerini
              arketiplerin sembolik diliyle gör. Sonuç, ilişkilerde kendini
              hangi rolde bulduğunu düşünmek için kısa bir başlangıç sunar.
            </p>

            <div className="archetypeTestClues">
              {archetypeClues.map((item, index) => (
                <div className="archetypeTestClue" key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>

            <div className="archetypeTestActions">
              <Link
                className="archetypeTestPrimary"
                href="/sana-uygun-calismayi-bul"
              >
                Teste Başla
                <span aria-hidden="true">→</span>
              </Link>

              <p>Ücretsiz · Kısa · İlişkisel farkındalık odaklı</p>
            </div>
          </div>

          <div className="archetypeTestVisual" aria-hidden="true">
            <div className="archetypeOrbit archetypeOrbitOne" />
            <div className="archetypeOrbit archetypeOrbitTwo" />
            <div className="archetypeOrbit archetypeOrbitThree" />

            <div className="archetypeCore">
              <span>✦</span>
              <strong>BEN</strong>
              <small>MERKEZ</small>
            </div>

            <span className="archetypeWord archetypeWordOne">SEÇİM</span>
            <span className="archetypeWord archetypeWordTwo">SINIR</span>
            <span className="archetypeWord archetypeWordThree">İLİŞKİ</span>
            <span className="archetypeWord archetypeWordFour">DEĞER</span>
          </div>
        </div>

        <p className="archetypeTestNote">
          Test sonucu kesin bir kişilik tanımı veya psikolojik değerlendirme
          değildir. Kendini farklı bir açıdan gözlemlemene yardımcı olmak için
          hazırlanmıştır.
        </p>
      </div>
    </section>
  );
}
