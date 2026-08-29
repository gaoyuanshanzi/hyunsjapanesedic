export type KanaType = 'hiragana' | 'katakana';

export type KanaSection = 'seion' | 'dakuon' | 'yoon';

export interface KanaItem {
  id: string;
  hiragana: string;
  katakana: string;
  romaji: string;
  row: string;     // e.g., 'a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa'
  column: string;  // e.g., 'a', 'i', 'u', 'e', 'o'
  section: KanaSection;
  isSpecial?: boolean; // e.g. for empty slots or 'n'
}

export interface JishoJapaneseItem {
  word?: string;
  reading?: string;
}

export interface JishoSense {
  english_definitions: string[];
  parts_of_speech: string[];
  tags: string[];
  see_also?: string[];
  antonyms?: string[];
  info?: string[];
  korean_definitions?: string[];
}

export interface JishoAttribution {
  jmdict: boolean;
  jmnedict: boolean;
  dbpedia: string | boolean;
}

export interface JishoResultItem {
  slug: string;
  is_common?: boolean;
  tags: string[];
  jlpt: string[];
  japanese: JishoJapaneseItem[];
  senses: JishoSense[];
  attribution?: JishoAttribution;
}

export interface JishoApiResponse {
  meta: {
    status: number;
  };
  data: JishoResultItem[];
}

export interface WordSearchResult {
  slug: string;
  isCommon: boolean;
  jlptLevel?: string;
  primaryWord: string;
  primaryReading: string;
  allReadings: { word?: string; reading?: string }[];
  englishMeanings: {
    partsOfSpeech: string[];
    definitions: string[];
    info?: string[];
  }[];
  koreanMeanings: {
    partsOfSpeech: string[];
    definitions: string[];
  }[];
}
