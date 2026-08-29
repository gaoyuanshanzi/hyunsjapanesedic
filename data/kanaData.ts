import { KanaItem } from '@/lib/types';

// Standard 46 basic sounds (Seion / 清音)
// Ordered by Row (a, ka, sa, ta, na, ha, ma, ya, ra, wa, n)
export const SEION_ROWS = [
  { key: 'a', name: '아 (A) 행' },
  { key: 'ka', name: '카 (Ka) 행' },
  { key: 'sa', name: '사 (Sa) 행' },
  { key: 'ta', name: '타 (Ta) 행' },
  { key: 'na', name: '나 (Na) 행' },
  { key: 'ha', name: '하 (Ha) 행' },
  { key: 'ma', name: '마 (Ma) 행' },
  { key: 'ya', name: '야 (Ya) 행' },
  { key: 'ra', name: '라 (Ra) 행' },
  { key: 'wa', name: '와 (Wa) / 발음 (N) 행' },
];

export const VOWELS = ['a', 'i', 'u', 'e', 'o'];

export const SEION_DATA: (KanaItem | null)[][] = [
  // A row
  [
    { id: 'a', hiragana: 'あ', katakana: 'ア', romaji: 'a', row: 'a', column: 'a', section: 'seion' },
    { id: 'i', hiragana: 'い', katakana: 'イ', romaji: 'i', row: 'a', column: 'i', section: 'seion' },
    { id: 'u', hiragana: 'う', katakana: 'ウ', romaji: 'u', row: 'a', column: 'u', section: 'seion' },
    { id: 'e', hiragana: 'え', katakana: 'エ', romaji: 'e', row: 'a', column: 'e', section: 'seion' },
    { id: 'o', hiragana: 'お', katakana: 'オ', romaji: 'o', row: 'a', column: 'o', section: 'seion' },
  ],
  // Ka row
  [
    { id: 'ka', hiragana: 'か', katakana: 'カ', romaji: 'ka', row: 'ka', column: 'a', section: 'seion' },
    { id: 'ki', hiragana: 'き', katakana: 'キ', romaji: 'ki', row: 'ka', column: 'i', section: 'seion' },
    { id: 'ku', hiragana: 'く', katakana: 'ク', romaji: 'ku', row: 'ka', column: 'u', section: 'seion' },
    { id: 'ke', hiragana: 'け', katakana: 'ケ', romaji: 'ke', row: 'ka', column: 'e', section: 'seion' },
    { id: 'ko', hiragana: 'こ', katakana: 'コ', romaji: 'ko', row: 'ka', column: 'o', section: 'seion' },
  ],
  // Sa row
  [
    { id: 'sa', hiragana: 'さ', katakana: 'サ', romaji: 'sa', row: 'sa', column: 'a', section: 'seion' },
    { id: 'shi', hiragana: 'し', katakana: 'シ', romaji: 'shi', row: 'sa', column: 'i', section: 'seion' },
    { id: 'su', hiragana: 'す', katakana: 'ス', romaji: 'su', row: 'sa', column: 'u', section: 'seion' },
    { id: 'se', hiragana: 'せ', katakana: 'セ', romaji: 'se', row: 'sa', column: 'e', section: 'seion' },
    { id: 'so', hiragana: 'そ', katakana: 'ソ', romaji: 'so', row: 'sa', column: 'o', section: 'seion' },
  ],
  // Ta row
  [
    { id: 'ta', hiragana: 'た', katakana: 'タ', romaji: 'ta', row: 'ta', column: 'a', section: 'seion' },
    { id: 'chi', hiragana: 'ち', katakana: 'チ', romaji: 'chi', row: 'ta', column: 'i', section: 'seion' },
    { id: 'tsu', hiragana: 'つ', katakana: 'ツ', romaji: 'tsu', row: 'ta', column: 'u', section: 'seion' },
    { id: 'te', hiragana: 'て', katakana: 'テ', romaji: 'te', row: 'ta', column: 'e', section: 'seion' },
    { id: 'to', hiragana: 'と', katakana: 'ト', romaji: 'to', row: 'ta', column: 'o', section: 'seion' },
  ],
  // Na row
  [
    { id: 'na', hiragana: 'な', katakana: 'ナ', romaji: 'na', row: 'na', column: 'a', section: 'seion' },
    { id: 'ni', hiragana: 'に', katakana: 'ニ', romaji: 'ni', row: 'na', column: 'i', section: 'seion' },
    { id: 'nu', hiragana: 'ぬ', katakana: 'ヌ', romaji: 'nu', row: 'na', column: 'u', section: 'seion' },
    { id: 'ne', hiragana: 'ね', katakana: 'ネ', romaji: 'ne', row: 'na', column: 'e', section: 'seion' },
    { id: 'no', hiragana: 'の', katakana: 'ノ', romaji: 'no', row: 'na', column: 'o', section: 'seion' },
  ],
  // Ha row
  [
    { id: 'ha', hiragana: 'は', katakana: 'ハ', romaji: 'ha', row: 'ha', column: 'a', section: 'seion' },
    { id: 'hi', hiragana: 'ひ', katakana: 'ヒ', romaji: 'hi', row: 'ha', column: 'i', section: 'seion' },
    { id: 'fu', hiragana: 'ふ', katakana: 'フ', romaji: 'fu', row: 'ha', column: 'u', section: 'seion' },
    { id: 'he', hiragana: 'へ', katakana: 'ヘ', romaji: 'he', row: 'ha', column: 'e', section: 'seion' },
    { id: 'ho', hiragana: 'ほ', katakana: 'ホ', romaji: 'ho', row: 'ha', column: 'o', section: 'seion' },
  ],
  // Ma row
  [
    { id: 'ma', hiragana: 'ま', katakana: 'マ', romaji: 'ma', row: 'ma', column: 'a', section: 'seion' },
    { id: 'mi', hiragana: 'み', katakana: 'ミ', romaji: 'mi', row: 'ma', column: 'i', section: 'seion' },
    { id: 'mu', hiragana: 'む', katakana: 'ム', romaji: 'mu', row: 'ma', column: 'u', section: 'seion' },
    { id: 'me', hiragana: 'め', katakana: 'メ', romaji: 'me', row: 'ma', column: 'e', section: 'seion' },
    { id: 'mo', hiragana: 'も', katakana: 'モ', romaji: 'mo', row: 'ma', column: 'o', section: 'seion' },
  ],
  // Ya row
  [
    { id: 'ya', hiragana: 'や', katakana: 'ヤ', romaji: 'ya', row: 'ya', column: 'a', section: 'seion' },
    null,
    { id: 'yu', hiragana: 'ゆ', katakana: 'ユ', romaji: 'yu', row: 'ya', column: 'u', section: 'seion' },
    null,
    { id: 'yo', hiragana: 'よ', katakana: 'ヨ', romaji: 'yo', row: 'ya', column: 'o', section: 'seion' },
  ],
  // Ra row
  [
    { id: 'ra', hiragana: 'ら', katakana: 'ラ', romaji: 'ra', row: 'ra', column: 'a', section: 'seion' },
    { id: 'ri', hiragana: 'り', katakana: 'リ', romaji: 'ri', row: 'ra', column: 'i', section: 'seion' },
    { id: 'ru', hiragana: 'る', katakana: 'ル', romaji: 'ru', row: 'ra', column: 'u', section: 'seion' },
    { id: 're', hiragana: 'れ', katakana: 'レ', romaji: 're', row: 'ra', column: 'e', section: 'seion' },
    { id: 'ro', hiragana: 'ろ', katakana: 'ロ', romaji: 'ro', row: 'ra', column: 'o', section: 'seion' },
  ],
  // Wa row & N
  [
    { id: 'wa', hiragana: 'わ', katakana: 'ワ', romaji: 'wa', row: 'wa', column: 'a', section: 'seion' },
    null,
    null,
    null,
    { id: 'wo', hiragana: 'を', katakana: 'ヲ', romaji: 'wo', row: 'wa', column: 'o', section: 'seion' },
  ],
  // N row (Single character row or special row)
  [
    { id: 'n', hiragana: 'ん', katakana: 'ン', romaji: 'n', row: 'n', column: 'n', section: 'seion', isSpecial: true },
    null,
    null,
    null,
    null,
  ]
];

// Dakuon (濁音) & Handakuon (半濁音)
export const DAKUON_DATA: (KanaItem | null)[][] = [
  // Ga row
  [
    { id: 'ga', hiragana: 'が', katakana: 'ガ', romaji: 'ga', row: 'ga', column: 'a', section: 'dakuon' },
    { id: 'gi', hiragana: 'ぎ', katakana: 'ギ', romaji: 'gi', row: 'ga', column: 'i', section: 'dakuon' },
    { id: 'gu', hiragana: 'ぐ', katakana: 'グ', romaji: 'gu', row: 'ga', column: 'u', section: 'dakuon' },
    { id: 'ge', hiragana: 'げ', katakana: 'ゲ', romaji: 'ge', row: 'ga', column: 'e', section: 'dakuon' },
    { id: 'go', hiragana: 'ご', katakana: 'ゴ', romaji: 'go', row: 'ga', column: 'o', section: 'dakuon' },
  ],
  // Za row
  [
    { id: 'za', hiragana: 'ざ', katakana: 'ザ', romaji: 'za', row: 'za', column: 'a', section: 'dakuon' },
    { id: 'ji_za', hiragana: 'じ', katakana: 'ジ', romaji: 'ji', row: 'za', column: 'i', section: 'dakuon' },
    { id: 'zu_za', hiragana: 'ず', katakana: 'ズ', romaji: 'zu', row: 'za', column: 'u', section: 'dakuon' },
    { id: 'ze', hiragana: 'ぜ', katakana: 'ゼ', romaji: 'ze', row: 'za', column: 'e', section: 'dakuon' },
    { id: 'zo', hiragana: 'ぞ', katakana: 'ゾ', romaji: 'zo', row: 'za', column: 'o', section: 'dakuon' },
  ],
  // Da row
  [
    { id: 'da', hiragana: 'だ', katakana: 'ダ', romaji: 'da', row: 'da', column: 'a', section: 'dakuon' },
    { id: 'ji_da', hiragana: 'ぢ', katakana: 'ヂ', romaji: 'ji', row: 'da', column: 'i', section: 'dakuon' },
    { id: 'zu_da', hiragana: 'づ', katakana: 'ヅ', romaji: 'zu', row: 'da', column: 'u', section: 'dakuon' },
    { id: 'de', hiragana: 'で', katakana: 'デ', romaji: 'de', row: 'da', column: 'e', section: 'dakuon' },
    { id: 'do', hiragana: 'ど', katakana: 'ド', romaji: 'do', row: 'da', column: 'o', section: 'dakuon' },
  ],
  // Ba row
  [
    { id: 'ba', hiragana: 'ば', katakana: 'バ', romaji: 'ba', row: 'ba', column: 'a', section: 'dakuon' },
    { id: 'bi', hiragana: 'び', katakana: 'ビ', romaji: 'bi', row: 'ba', column: 'i', section: 'dakuon' },
    { id: 'bu', hiragana: 'ぶ', katakana: 'ブ', romaji: 'bu', row: 'ba', column: 'u', section: 'dakuon' },
    { id: 'be', hiragana: 'べ', katakana: 'ベ', romaji: 'be', row: 'ba', column: 'e', section: 'dakuon' },
    { id: 'bo', hiragana: 'ぼ', katakana: 'ボ', romaji: 'bo', row: 'ba', column: 'o', section: 'dakuon' },
  ],
  // Pa row (Handakuon)
  [
    { id: 'pa', hiragana: 'ぱ', katakana: 'パ', romaji: 'pa', row: 'pa', column: 'a', section: 'dakuon' },
    { id: 'pi', hiragana: 'ぴ', katakana: 'ピ', romaji: 'pi', row: 'pa', column: 'i', section: 'dakuon' },
    { id: 'pu', hiragana: 'ぷ', katakana: 'プ', romaji: 'pu', row: 'pa', column: 'u', section: 'dakuon' },
    { id: 'pe', hiragana: 'ぺ', katakana: 'ペ', romaji: 'pe', row: 'pa', column: 'e', section: 'dakuon' },
    { id: 'po', hiragana: 'ぽ', katakana: 'ポ', romaji: 'po', row: 'pa', column: 'o', section: 'dakuon' },
  ],
];

// Yoon (拗音) - Combination sounds
export const YOON_DATA: KanaItem[] = [
  { id: 'kya', hiragana: 'きゃ', katakana: 'キャ', romaji: 'kya', row: 'ka', column: 'ya', section: 'yoon' },
  { id: 'kyu', hiragana: 'きゅ', katakana: 'キュ', romaji: 'kyu', row: 'ka', column: 'yu', section: 'yoon' },
  { id: 'kyo', hiragana: 'きょ', katakana: 'キョ', romaji: 'kyo', row: 'ka', column: 'yo', section: 'yoon' },
  { id: 'sha', hiragana: 'しゃ', katakana: 'シャ', romaji: 'sha', row: 'sa', column: 'ya', section: 'yoon' },
  { id: 'shu', hiragana: 'しゅ', katakana: 'シュ', romaji: 'shu', row: 'sa', column: 'yu', section: 'yoon' },
  { id: 'sho', hiragana: 'しょ', katakana: 'ショ', romaji: 'sho', row: 'sa', column: 'yo', section: 'yoon' },
  { id: 'cha', hiragana: 'ちゃ', katakana: 'チャ', romaji: 'cha', row: 'ta', column: 'ya', section: 'yoon' },
  { id: 'chu', hiragana: 'ちゅ', katakana: 'チュ', romaji: 'chu', row: 'ta', column: 'yu', section: 'yoon' },
  { id: 'cho', hiragana: 'ちょ', katakana: 'チョ', romaji: 'cho', row: 'ta', column: 'yo', section: 'yoon' },
  { id: 'nya', hiragana: 'にゃ', katakana: 'ニャ', romaji: 'nya', row: 'na', column: 'ya', section: 'yoon' },
  { id: 'nyu', hiragana: 'にゅ', katakana: 'ニュ', romaji: 'nyu', row: 'na', column: 'yu', section: 'yoon' },
  { id: 'nyo', hiragana: 'にょ', katakana: 'ニョ', romaji: 'nyo', row: 'na', column: 'yo', section: 'yoon' },
  { id: 'hya', hiragana: 'ひゃ', katakana: 'ヒャ', romaji: 'hya', row: 'ha', column: 'ya', section: 'yoon' },
  { id: 'hyu', hiragana: 'ひゅ', katakana: 'ヒュ', romaji: 'hyu', row: 'ha', column: 'yu', section: 'yoon' },
  { id: 'hyo', hiragana: 'ひょ', katakana: 'ヒョ', romaji: 'hyo', row: 'ha', column: 'yo', section: 'yoon' },
  { id: 'mya', hiragana: 'みゃ', katakana: 'ミャ', romaji: 'mya', row: 'ma', column: 'ya', section: 'yoon' },
  { id: 'myu', hiragana: 'みゅ', katakana: 'ミュ', romaji: 'myu', row: 'ma', column: 'yu', section: 'yoon' },
  { id: 'myo', hiragana: 'みょ', katakana: 'ミョ', romaji: 'myo', row: 'ma', column: 'yo', section: 'yoon' },
  { id: 'rya', hiragana: 'りゃ', katakana: 'リャ', romaji: 'rya', row: 'ra', column: 'ya', section: 'yoon' },
  { id: 'ryu', hiragana: 'りゅ', katakana: 'リュ', romaji: 'ryu', row: 'ra', column: 'yu', section: 'yoon' },
  { id: 'ryo', hiragana: 'りょ', katakana: 'リョ', romaji: 'ryo', row: 'ra', column: 'yo', section: 'yoon' },
  { id: 'gya', hiragana: 'ぎゃ', katakana: 'ギャ', romaji: 'gya', row: 'ga', column: 'ya', section: 'yoon' },
  { id: 'gyu', hiragana: 'ぎゅ', katakana: 'ギュ', romaji: 'gyu', row: 'ga', column: 'yu', section: 'yoon' },
  { id: 'gyo', hiragana: 'ぎょ', katakana: 'ギョ', romaji: 'gyo', row: 'ga', column: 'yo', section: 'yoon' },
  { id: 'ja', hiragana: 'じゃ', katakana: 'ジャ', romaji: 'ja', row: 'za', column: 'ya', section: 'yoon' },
  { id: 'ju', hiragana: 'じゅ', katakana: 'ジュ', romaji: 'ju', row: 'za', column: 'yu', section: 'yoon' },
  { id: 'jo', hiragana: 'じょ', katakana: 'ジョ', romaji: 'jo', row: 'za', column: 'yo', section: 'yoon' },
  { id: 'bya', hiragana: 'びゃ', katakana: 'ビャ', romaji: 'bya', row: 'ba', column: 'ya', section: 'yoon' },
  { id: 'byu', hiragana: 'びゅ', katakana: 'ビュ', romaji: 'byu', row: 'ba', column: 'yu', section: 'yoon' },
  { id: 'byo', hiragana: 'びょ', katakana: 'ビョ', romaji: 'byo', row: 'ba', column: 'yo', section: 'yoon' },
  { id: 'pya', hiragana: 'ぴゃ', katakana: 'ピャ', romaji: 'pya', row: 'pa', column: 'ya', section: 'yoon' },
  { id: 'pyu', hiragana: 'ぴゅ', katakana: 'ピュ', romaji: 'pyu', row: 'pa', column: 'yu', section: 'yoon' },
  { id: 'pyo', hiragana: 'ぴょ', katakana: 'ピョ', romaji: 'pyo', row: 'pa', column: 'yo', section: 'yoon' },
];

// Helper to flatten all valid items for easy lookup
export const ALL_KANA_ITEMS: KanaItem[] = [
  ...SEION_DATA.flat().filter((item): item is KanaItem => item !== null),
  ...DAKUON_DATA.flat().filter((item): item is KanaItem => item !== null),
  ...YOON_DATA,
];

// Map for quick lookup
export const KANA_LOOKUP_MAP = new Map<string, KanaItem>();
ALL_KANA_ITEMS.forEach(item => {
  KANA_LOOKUP_MAP.set(item.hiragana, item);
  KANA_LOOKUP_MAP.set(item.katakana, item);
});
