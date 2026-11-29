export type ResonanceSeo = { slug: string; title: string; description: string; heading: string; sections: { title: string; text: string }[]; faqs: { question: string; answer: string }[] };

export const resonanceSeo: Record<string, ResonanceSeo> = {
  ask: {
    slug: "ask-rezonansi",
    title: "Aşk Rezonansı | Aşk, İlişkiler ve Kendine Dönüş",
    description: "Aşkın her hâlinde kendine dönüş. Ayrılık sonrası yas, özdeğer, sınırlar, güven ve ilişki döngülerine odaklanan birebir Aşk Rezonansı. Tanışma seansı ve beş günlük çalışma seçeneklerini incele.",
    heading: "Aşkın her hâlinde, kendine dönüş",
    sections: [],
    faqs: [],
  },
};

export function resonanceHref(id: string) {
  return `/calismalar/rezonans/${resonanceSeo[id].slug}`;
}
