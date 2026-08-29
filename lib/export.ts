import { WordSearchResult } from './types';

// Helper to trigger browser file download
function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Format current timestamp
function getFormattedTimestamp() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

function getSafeFilename(query: string, ext: string) {
  const cleanQuery = query.replace(/[\\/:*?"<>|]/g, '_').trim() || 'results';
  const now = new Date();
  const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
  return `hyunsjapanesedic_${cleanQuery}_${dateStr}.${ext}`;
}

// 1. Export as Plain Text (.txt) with UTF-8 BOM
export function exportResultsAsTxt(query: string, results: WordSearchResult[]) {
  const timestamp = getFormattedTimestamp();
  const lines: string[] = [
    '=================================================================',
    '🌸 Hyun\'s Japanese Dic (현스 일한사전) - 검색 결과 내보내기',
    '=================================================================',
    `검색어: ${query}`,
    `내보낸 일시: ${timestamp}`,
    `총 검색 결과: ${results.length}개`,
    '=================================================================\n',
  ];

  results.forEach((r, idx) => {
    const hasKanji = r.primaryWord !== r.primaryReading;
    const title = hasKanji
      ? `${r.primaryWord} [${r.primaryReading}]`
      : r.primaryReading || r.primaryWord;

    const badges = [
      r.jlptLevel ? `[${r.jlptLevel}]` : '',
      r.isCommon ? '[상용어]' : '',
    ]
      .filter(Boolean)
      .join(' ');

    lines.push(`【${idx + 1}】 ${title} ${badges}`.trim());

    if (r.allReadings.length > 1) {
      const otherReadings = r.allReadings
        .slice(1, 4)
        .map((ar) => (ar.word ? `${ar.word}(${ar.reading})` : ar.reading))
        .join(', ');
      lines.push(`   * 기타 표기: ${otherReadings}`);
    }

    lines.push('   --------------------------------------------------------------');
    lines.push('   [영어 뜻] (English Meaning)');
    r.englishMeanings.forEach((em, sIdx) => {
      const pos = em.partsOfSpeech.length > 0 ? `(${em.partsOfSpeech.join(', ')}) ` : '';
      lines.push(`     ${sIdx + 1}. ${pos}${em.definitions.join('; ')}`);
    });

    lines.push('   [한국어 뜻] (Korean Meaning)');
    r.koreanMeanings.forEach((km, sIdx) => {
      const pos = km.partsOfSpeech.length > 0 ? `(${km.partsOfSpeech.join(', ')}) ` : '';
      lines.push(`     ${sIdx + 1}. ${pos}${km.definitions.join(', ')}`);
    });

    lines.push('\n');
  });

  lines.push('=================================================================');
  lines.push('제작: Hyun\'s Japanese Dic (https://github.com/gaoyuanshanzi/hyunsjapanesedic)');
  lines.push('=================================================================');

  // \uFEFF is UTF-8 BOM so Notepad/Excel on Windows opens Korean and Japanese flawlessly
  const content = '\uFEFF' + lines.join('\n');
  const filename = getSafeFilename(query, 'txt');
  downloadFile(content, filename, 'text/plain;charset=utf-8');
}

// 2. Export as Standalone Styled HTML (.html)
export function exportResultsAsHtml(query: string, results: WordSearchResult[]) {
  const timestamp = getFormattedTimestamp();

  const resultsHtml = results
    .map((r, idx) => {
      const hasKanji = r.primaryWord !== r.primaryReading;
      const wordHeading = hasKanji
        ? `<ruby class="kanji">${escapeHtml(r.primaryWord)}<rt class="furigana">${escapeHtml(r.primaryReading)}</rt></ruby><span class="reading-badge">[${escapeHtml(r.primaryReading)}]</span>`
        : `<span class="kana-word">${escapeHtml(r.primaryReading || r.primaryWord)}</span>`;

      const jlptBadge = r.jlptLevel
        ? `<span class="badge jlpt">${escapeHtml(r.jlptLevel)}</span>`
        : '';
      const commonBadge = r.isCommon
        ? `<span class="badge common">상용어</span>`
        : '';

      const otherReadingsHtml =
        r.allReadings.length > 1
          ? `<div class="other-readings">기타 표기: ${r.allReadings
              .slice(1, 4)
              .map((ar) =>
                escapeHtml(ar.word ? `${ar.word} (${ar.reading})` : ar.reading || '')
              )
              .join(', ')}</div>`
          : '';

      const meaningsHtml = r.englishMeanings
        .map((em, sIdx) => {
          const km = r.koreanMeanings[sIdx];
          const pos = em.partsOfSpeech.join(', ');
          const posHtml = pos
            ? `<span class="pos-tag">${escapeHtml(pos)}</span>`
            : '';

          return `
          <div class="meaning-item">
            ${posHtml}
            <div class="english-section">
              <div class="section-label english">[영어 뜻] English Meaning</div>
              <div class="definition-text english">${escapeHtml(em.definitions.join('; '))}</div>
            </div>
            <div class="korean-section">
              <div class="section-label korean">[한국어 뜻] Korean Meaning</div>
              <div class="definition-text korean">${escapeHtml(
                km && km.definitions.length > 0
                  ? km.definitions.join(', ')
                  : em.definitions.join(', ')
              )}</div>
            </div>
          </div>`;
        })
        .join('');

      return `
      <article class="card">
        <header class="card-header">
          <div class="word-title">
            <span class="index-num">#${idx + 1}</span>
            ${wordHeading}
          </div>
          <div class="badges">
            ${jlptBadge}
            ${commonBadge}
          </div>
        </header>
        ${otherReadingsHtml}
        <div class="meanings-list">
          ${meaningsHtml}
        </div>
      </article>`;
    })
    .join('');

  const htmlContent = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hyun's Japanese Dic - ${escapeHtml(query)} 검색 결과</title>
  <style>
    :root {
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --border: #e2e8f0;
      --text-main: #0f172a;
      --text-muted: #64748b;
      --crimson: #dc2626;
      --indigo: #2563eb;
      --amber: #f59e0b;
      --emerald: #059669;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans JP", "BIZ UDPGothic", "Apple SD Gothic Neo", sans-serif;
      background-color: var(--bg);
      color: var(--text-main);
      line-height: 1.5;
      padding: 32px 16px;
    }
    .container { max-width: 800px; margin: 0 auto; }
    .header-banner {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px;
      margin-bottom: 24px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }
    .logo-row { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
    .logo-icon {
      width: 36px; height: 36px; background: linear-gradient(135deg, #f43f5e, #dc2626);
      color: white; border-radius: 10px; display: flex; align-items: center;
      justify-content: center; font-weight: bold; font-size: 18px;
    }
    .title { font-size: 20px; font-weight: 800; color: var(--text-main); }
    .meta-row { display: flex; flex-wrap: wrap; gap: 16px; font-size: 13px; color: var(--text-muted); }
    .meta-row strong { color: var(--text-main); }
    .card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 20px 24px;
      margin-bottom: 16px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.04);
    }
    .card-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; padding-bottom: 14px; border-bottom: 1px solid #f1f5f9; }
    .word-title { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
    .index-num { font-size: 14px; font-weight: bold; color: #94a3b8; }
    ruby.kanji { font-size: 26px; font-weight: bold; color: var(--text-main); }
    rt.furigana { font-size: 12px; color: var(--crimson); font-weight: normal; }
    .reading-badge { font-size: 13px; font-family: monospace; color: var(--text-muted); background: #f1f5f9; padding: 2px 8px; border-radius: 6px; }
    .kana-word { font-size: 26px; font-weight: bold; color: var(--text-main); }
    .badges { display: flex; gap: 6px; }
    .badge { font-size: 11px; font-weight: bold; padding: 4px 8px; border-radius: 9999px; }
    .badge.jlpt { background: #eff6ff; color: var(--indigo); border: 1px solid #bfdbfe; }
    .badge.common { background: #ecfdf5; color: var(--emerald); border: 1px solid #a7f3d0; }
    .other-readings { font-size: 12px; color: var(--text-muted); padding: 8px 0; border-bottom: 1px dashed #f1f5f9; }
    .meanings-list { margin-top: 14px; display: flex; flex-direction: column; gap: 12px; }
    .meaning-item { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; }
    .pos-tag { display: inline-block; font-size: 11px; font-style: italic; background: white; border: 1px solid var(--border); padding: 2px 6px; border-radius: 4px; color: var(--text-muted); margin-bottom: 8px; }
    .section-label { font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 2px; }
    .section-label.english { color: var(--indigo); }
    .section-label.korean { color: var(--crimson); margin-top: 8px; padding-top: 8px; border-top: 1px dashed #e2e8f0; }
    .definition-text { font-size: 14px; padding-left: 8px; }
    .definition-text.english { color: #334155; }
    .definition-text.korean { color: #0f172a; font-weight: 600; font-size: 15px; }
    footer { text-align: center; margin-top: 32px; font-size: 12px; color: var(--text-muted); }
    @media print {
      body { background: white; padding: 0; }
      .container { max-width: 100%; }
      .card { page-break-inside: avoid; border-color: #ccc; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="header-banner">
      <div class="logo-row">
        <div class="logo-icon">日</div>
        <h1 class="title">Hyun's Japanese Dic (현스 일한사전)</h1>
      </div>
      <div class="meta-row">
        <div>검색어: <strong>${escapeHtml(query)}</strong></div>
        <div>검색 결과: <strong>${results.length}개</strong></div>
        <div>내보낸 일시: <strong>${timestamp}</strong></div>
      </div>
    </header>

    <main>
      ${resultsHtml}
    </main>

    <footer>
      생성된 문서: Hyun's Japanese Dic (hyunsjapanesedic) · Jisho API 연동
    </footer>
  </div>
</body>
</html>`;

  const filename = getSafeFilename(query, 'html');
  downloadFile(htmlContent, filename, 'text/html;charset=utf-8');
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
