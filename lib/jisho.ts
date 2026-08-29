import { JishoApiResponse, JishoResultItem, WordSearchResult } from './types';
import { batchTranslateSenses } from './translate';

export function parseJlptLevel(tags: string[] = []): string | undefined {
  for (const tag of tags) {
    const match = tag.match(/jlpt-n([1-5])/i);
    if (match) {
      return `JLPT N${match[1]}`;
    }
  }
  return undefined;
}

export function formatJishoItem(item: JishoResultItem, koreanMeaningsMap: string[][] = []): WordSearchResult {
  const primaryJapanese = item.japanese?.[0] || {};
  const primaryWord = primaryJapanese.word || primaryJapanese.reading || item.slug || '';
  const primaryReading = primaryJapanese.reading || (primaryJapanese.word ? primaryJapanese.word : '');

  const allReadings = item.japanese || [];
  const jlptLevel = parseJlptLevel(item.jlpt);

  const englishMeanings = item.senses.map((s) => ({
    partsOfSpeech: s.parts_of_speech || [],
    definitions: s.english_definitions || [],
    info: s.info || [],
  }));

  const koreanMeanings = item.senses.map((s, idx) => {
    const translatedDefs = koreanMeaningsMap[idx] || s.english_definitions || [];
    return {
      partsOfSpeech: s.parts_of_speech || [],
      definitions: translatedDefs,
    };
  });

  return {
    slug: item.slug,
    isCommon: !!item.is_common,
    jlptLevel,
    primaryWord,
    primaryReading,
    allReadings,
    englishMeanings,
    koreanMeanings,
  };
}

export async function processJishoResponse(apiData: JishoApiResponse): Promise<WordSearchResult[]> {
  if (!apiData?.data || !Array.isArray(apiData.data)) {
    return [];
  }

  // Translate all words (limit to top 15 results for super fast performance)
  const items = apiData.data.slice(0, 15);

  const results = await Promise.all(
    items.map(async (item) => {
      const senseDefs = item.senses.map((s) => s.english_definitions);
      const translatedSenses = await batchTranslateSenses(senseDefs);
      return formatJishoItem(item, translatedSenses);
    })
  );

  return results;
}
