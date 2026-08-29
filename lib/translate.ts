// Translation helper for English definitions to Korean

const translationCache = new Map<string, string>();

export async function translateEnglishToKorean(text: string): Promise<string> {
  if (!text || !text.trim()) return '';

  const cleaned = text.trim();
  if (translationCache.has(cleaned)) {
    return translationCache.get(cleaned)!;
  }

  try {
    // 1. Try Google Translate single client endpoint
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ko&dt=t&q=${encodeURIComponent(cleaned)}`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      next: { revalidate: 86400 }, // cache for 1 day
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const translated = data[0].map((item: any) => item[0]).join('').trim();
        if (translated) {
          translationCache.set(cleaned, translated);
          return translated;
        }
      }
    }
  } catch (error) {
    console.warn('Google translate fetch failed, trying fallback...', error);
  }

  try {
    // 2. Try MyMemory API as fallback
    const fallbackUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleaned)}&langpair=en|ko`;
    const fallbackRes = await fetch(fallbackUrl);
    if (fallbackRes.ok) {
      const fbData = await fallbackRes.json();
      if (fbData?.responseData?.translatedText) {
        const translated = fbData.responseData.translatedText.trim();
        translationCache.set(cleaned, translated);
        return translated;
      }
    }
  } catch (fbError) {
    console.warn('Fallback translate failed:', fbError);
  }

  // If translation failed, return original
  return cleaned;
}

export async function batchTranslateSenses(definitions: string[][]): Promise<string[][]> {
  return Promise.all(
    definitions.map(async (senseGroup) => {
      return Promise.all(
        senseGroup.map(async (def) => {
          return await translateEnglishToKorean(def);
        })
      );
    })
  );
}
