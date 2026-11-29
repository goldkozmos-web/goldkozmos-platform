import type { DreamGuide } from './types';
import { interpretationProfiles } from './interpretation-profiles';
import { additionalScenes } from './additional-scenes';

const profileIndex = new Map<string, string>();
for (const [profileKey, profile] of Object.entries(interpretationProfiles)) {
  for (const symbol of profile.symbols.split('|')) {
    const key = symbol.toLocaleLowerCase('tr-TR');
    if (!profileIndex.has(key)) profileIndex.set(key, profileKey);
  }
}

const additionalProfiles: Record<string, string> = {
  'ayna': 'body', 'fener': 'air', 'kartopu': 'water', 'roket': 'travel', 'vazo': 'home',
  'yumurta': 'food', 'at nalı': 'craft', 'olta': 'craft', 'kuş yuvası': 'home',
  'ütü': 'craft', 'yastık': 'care', 'yorgan': 'care', 'battaniye': 'care',
  'baston': 'care', 'akciğer': 'body', 'kalp': 'body',
};

export function interpretationWordCount(dream: DreamGuide) {
  return [dream.intro, dream.spiritualMeaning, ...dream.variations.map(item => item.body),
    dream.emotionMeaning, dream.relationshipMeaning, dream.careerMoneyMeaning,
    dream.colorMeaning, dream.placeMeaning, dream.peopleMeaning]
    .filter(Boolean).join(' ').trim().split(/\s+/).filter(Boolean).length;
}

// Retain complete long-form entries. Expand the short dictionary notes with
// their spiritual theme and distinct scene readings, not repeated summaries.
export function completeInterpretation(dream: DreamGuide): DreamGuide {
  if (interpretationWordCount(dream) >= 220) return dream;
  const symbol = dream.title.replace(/^Rüyada /, '').replace(/ Görmek$/, '');
  const key = symbol.toLocaleLowerCase('tr-TR');
  const profileKey = additionalProfiles[key] ?? profileIndex.get(key);
  const profile = interpretationProfiles[profileKey];
  if (!profile) throw new Error(`Missing dream interpretation profile: ${dream.slug}`);
  const intro = /^Rüyada /i.test(dream.intro)
    ? dream.intro
    : `${dream.title}, ${dream.intro[0].toLocaleLowerCase('tr-TR')}${dream.intro.slice(1)}`;
  return {
    ...dream,
    intro,
    spiritualMeaning: [dream.spiritualMeaning, profile.meaning].filter(Boolean).join('\n\n'),
    variations: [...dream.variations, ...profile.details.map(item => ({...item})), {...additionalScenes[profileKey]}],
    updatedAt: '2026-11-12',
  };
}
