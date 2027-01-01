import { notFound } from "next/navigation";
import { TopicHubPage } from "./TopicHubPage";
import { spiritualGuides } from "../../data/spiritualGuides";
import { spiritualGuideIndex } from "../../data/spiritualGuideIndex";
import { pageMetadata } from "../../lib/seo";

const existingLabels: Record<string, string> = {
  "/ruhsal-arinma": "Ruhsal arınma",
  "/enerji-temizligi": "Enerji temizliği",
  "/cakralar": "7 çakra rehberi",
  "/kozmik-enerji": "Kozmik enerji",
};

function getGuide(slug: string) {
  return spiritualGuides.find(guide => guide.slug === slug);
}

export function spiritualGuideMetadata(slug: string) {
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMetadata("/" + slug, guide.title, guide.description, guide.image);
}

export default function SpiritualGuidePage({ slug }: { slug: string }) {
  const guide = getGuide(slug);
  if (!guide) notFound();
  const cards = guide.related.map(href => ({
    href,
    eyebrow: "İLGİLİ REHBER",
    title: spiritualGuideIndex.find(item => "/" + item.slug === href)?.label ?? existingLabels[href] ?? href,
    description: "Bu konuyla bağlantılı kavramları ve günlük farkındalık önerilerini incele.",
  }));
  return <TopicHubPage article
    url={"https://goldkozmos.com/" + slug}
    eyebrow="GOLDKOZMOS · SPİRİTÜEL REHBER"
    title={guide.title} accent={guide.accent} description={guide.description} image={guide.image}
    introTitle={guide.introTitle} intro={guide.intro}
    guideTitle={guide.guideTitle} guide={guide.guide} cards={cards}
    faqs={guide.faqs.map(([question, answer]) => ({ question, answer }))}
    ctaTitle="Çalışma alanlarını keşfet"
    ctaDescription="Birebir çalışmaların kapsamını, sürelerini ve başvuru seçeneklerini incele."
    ctaHref="/calismalar" ctaLabel="Çalışmaları incele"
  />;
}
