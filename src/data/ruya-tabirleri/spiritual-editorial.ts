import type { DreamGuide } from './types';
import { narrativeOverrides } from './narrative-overrides';

// Editorial voice for symbolic readings, never a factual prediction or diagnosis.
export function spiritualText(text: string): string {
  return text
    .replace(/temsil edebilir/g, 'temsil eder')
    .replace(/sembolize edebilir/g, 'sembolize eder')
    .replace(/işaret ediyor olabilir/g, 'işaret eder')
    .replace(/ilişkilendirilebilir/g, 'ilişkilendirilir')
    .replace(/düşündürebilir/g, 'hatırlatır')
    .replace(/çağrıştırabilir/g, 'çağrıştırır')
    .replace(/anlatabilir/g, 'anlatır')
    .replace(/taşıyabilir/g, 'taşır')
    .replace(/okunabilir/g, 'okunur')
    .replace(/yorumlanabilir/g, 'yorumlanır')
    .replace(/ele alınabilir/g, 'ele alınır')
    .replace(/gösterebilir/g, 'gösterir')
    .replace(/önemli olabilir/g, 'önemlidir')
    .replace(/yararlı olabilir/g, 'yararlıdır')
    .replace(/taşınmış olabilir/g, 'yansır')
    .replace(/bir parçan da olabilir/g, 'bir parçanı da temsil eder')
    .replace(/([\p{L}]+yor) olabilir/gu, '$1')
    .replace(/olabilir/g, 'olarak yorumlanır')
    .replace(/Rahatlık, merak, korku veya sıkışmışlık aynı sembole farklı bir anlam verebilir\./g, 'Rahatlık, merak, korku ve sıkışmışlık, sembolün hangi yönünün öne çıktığını belirler.');
}

// Remove coaching prompts while retaining the actual symbol interpretation.
export function narrativeText(text: string): string {
  const cleaned = spiritualText(text).replace(/;\s*[^.;]*(?:kanıtı|kehanet|tahmini değildir|haberi değildir|haberi sayılmaz|tanısı değildir)[^.;]*/gi, '').split(/Kendine sor:|Bu sembolün içsel yolculuğundaki odağı:/)[0];
  return cleaned.split(/\n+/).map(paragraph => {
    const sentences = paragraph.match(/[^.!]+[.!]+|[^.!]+$/g) ?? [];
    return sentences.filter(sentence => {
      if (sentence.includes('?')) return false;
      if (/kanıtı|garantisi|garanti değildir|kehanet|tahmini değildir|tanısı değildir|tanı değildir|haberi değildir|haberi sayılmaz|haberi değil|gebelik haberi|olay haberi|zaman sonuçlanacağını bildirmez|haberi olarak değerlendirilmez|olarak kabul edilmez|gelecekte olacak|gelecek olayın|sağlık tanısı|kesin bir işaret saymak|kesin bir olay/i.test(sentence)) return false;
      return !/(?:^|[\s,;])(?:düşün|hatırla|gözlemle|not et|not al|karşılaştır|araştır|dene|dinle|bak|dikkat et|göz ardı etme|yaz|sor|fark et|değerlendir|ayır|izle|sorgula|düşünebilirsin|arayabilirsin|sorgulayabilirsin|deneyebilirsin|yazabilirsin|bakabilirsin|karşılaştırabilirsin)(?=[.!?\s]|$)/u.test(sentence)
        && !/tek bir anlama indirgenmez|Bu yorum sembolik ve editoryaldir|Sahnenin sende bıraktığı duygu, hazır|bir rüya notuna|kendi deneyimine bakabileceğin|Sembolün sana ne hatırlattığını|Spiritüel bir okumada bu rüya, dikkatini|Rüyamın hangi ayrıntısını/i.test(sentence);
    }).map(sentence => sentence.trim()).join(' ');
  }).filter(Boolean).join('\n\n').trim();
}

function sentenceKey(text: string) {
  return text.toLocaleLowerCase('tr-TR').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function spiritualGuide(dream: DreamGuide): DreamGuide {
  const override = narrativeOverrides[dream.slug];
  const source = override ? {...dream, ...override} : dream;
  const seen = new Set<string>();
  // Details keep their full meaning; other blocks must add something new.
  const variations = source.variations.map(item => ({...item, body: narrativeText(item.body)})).filter(item => item.body && !/tekrar görülüyorsa/i.test(item.heading));
  const intro = narrativeText(source.intro);
  for (const text of [intro, ...variations.map(item => item.body)]) {
    for (const sentence of text.match(/[^.!]+[.!]+|[^.!]+$/g) ?? []) seen.add(sentenceKey(sentence));
  }
  function unique(value?: string): string | undefined {
    if (!value) return undefined;
    const paragraphs = narrativeText(value).split(/\n+/).map(paragraph => {
      return (paragraph.match(/[^.!]+[.!]+|[^.!]+$/g) ?? []).filter(sentence => {
        const key = sentenceKey(sentence);
        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
      }).map(sentence => sentence.trim()).join(' ');
    }).filter(Boolean);
    return paragraphs.join('\n\n') || undefined;
  }
  return {
    ...source,
    intro,
    spiritualMeaning: unique(source.spiritualMeaning) ?? '',
    summary: narrativeText(source.summary),
    metaDescription: narrativeText(source.metaDescription),
    variations,
    emotionMeaning: unique(source.emotionMeaning),
    relationshipMeaning: unique(source.relationshipMeaning),
    careerMoneyMeaning: unique(source.careerMoneyMeaning),
    colorMeaning: unique(source.colorMeaning),
    placeMeaning: unique(source.placeMeaning),
    peopleMeaning: unique(source.peopleMeaning),
    faqs: source.faqs.filter(item => !/not|yapmal|hangi ayrıntı|kesin bir işaret|geleceği|olayın haberi/i.test(item.question)).map(item => ({...item, answer: unique(item.answer) ?? ''})).filter(item => item.answer),
    updatedAt: '2026-11-12',
  };
}
