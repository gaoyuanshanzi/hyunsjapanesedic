'use client';

import React, { useState, useMemo } from 'react';
import { KanaType, KanaSection, KanaItem } from '@/lib/types';
import { SEION_DATA, DAKUON_DATA, YOON_DATA, VOWELS } from '@/data/kanaData';
import { KanaCell } from './KanaCell';
import { Sparkles, Volume2, BookOpen } from 'lucide-react';
import { playJapaneseAudio } from '@/lib/speech';

interface GojuonBoardProps {
  inputText: string;
  onKanaClick: (char: string) => void;
  kanaType: KanaType;
  onKanaTypeChange: (type: KanaType) => void;
}

export const GojuonBoard: React.FC<GojuonBoardProps> = ({
  inputText,
  onKanaClick,
  kanaType,
  onKanaTypeChange,
}) => {
  const [activeSection, setActiveSection] = useState<KanaSection>('seion');

  // Extract set of characters present in search input for real-time highlighting
  const highlightedCharacters = useMemo(() => {
    if (!inputText) return new Set<string>();
    const trimmed = inputText.trim();
    const chars = new Set<string>();

    // 1. Single character matching (both Hiragana and Katakana)
    for (const ch of trimmed) {
      chars.add(ch);
    }

    // 2. Multi-character combinations (e.g. Yoon: きゃ, しゅ, ちょ, etc.)
    for (let i = 0; i < trimmed.length - 1; i++) {
      const pair = trimmed.slice(i, i + 2);
      chars.add(pair);
    }

    return chars;
  }, [inputText]);

  // Check if a kana item matches highlighted characters
  const isItemHighlighted = (item: KanaItem | null): boolean => {
    if (!item) return false;
    const targetChar = kanaType === 'hiragana' ? item.hiragana : item.katakana;
    
    // Also highlight corresponding counterpart if typed
    const counterpartChar = kanaType === 'hiragana' ? item.katakana : item.hiragana;

    return (
      highlightedCharacters.has(targetChar) ||
      highlightedCharacters.has(counterpartChar) ||
      highlightedCharacters.has(item.hiragana) ||
      highlightedCharacters.has(item.katakana)
    );
  };

  // Play full row audio
  const handlePlayRow = (rowItems: (KanaItem | null)[]) => {
    const validChars = rowItems
      .filter((item): item is KanaItem => item !== null)
      .map(item => (kanaType === 'hiragana' ? item.hiragana : item.katakana))
      .join(' ');
    playJapaneseAudio(validChars);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 md:p-6 flex flex-col h-full">
      {/* Top Header: Title & Kana Type Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-50 text-japan-crimson border border-rose-100">
              <BookOpen size={18} />
            </span>
            <h2 className="text-lg font-bold text-slate-800 tracking-tight">
              50음도 인터랙티브 보드
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            글자를 클릭하면 검색창에 추가되며, 입력 시 실시간으로 하이라이트됩니다.
          </p>
        </div>

        {/* Hiragana / Katakana Toggle */}
        <div className="inline-flex p-1 bg-slate-100/80 rounded-xl border border-slate-200/60 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => onKanaTypeChange('hiragana')}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
              kanaType === 'hiragana'
                ? 'bg-white text-japan-crimson shadow-sm border border-slate-200/70'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            히라가나 (平仮名)
          </button>
          <button
            type="button"
            onClick={() => onKanaTypeChange('katakana')}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
              kanaType === 'katakana'
                ? 'bg-white text-japan-indigo shadow-sm border border-slate-200/70'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            가타가나 (片仮名)
          </button>
        </div>
      </div>

      {/* Section Sub-Tabs (청음 46자, 탁음/반탁음, 요음) */}
      <div className="flex items-center gap-1.5 my-3.5 border-b border-slate-100 pb-2">
        <button
          type="button"
          onClick={() => setActiveSection('seion')}
          className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
            activeSection === 'seion'
              ? 'bg-slate-800 text-white shadow-sm'
              : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          기본 청음 (46자)
        </button>
        <button
          type="button"
          onClick={() => setActiveSection('dakuon')}
          className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
            activeSection === 'dakuon'
              ? 'bg-slate-800 text-white shadow-sm'
              : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          탁음 · 반탁음 (濁音)
        </button>
        <button
          type="button"
          onClick={() => setActiveSection('yoon')}
          className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
            activeSection === 'yoon'
              ? 'bg-slate-800 text-white shadow-sm'
              : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          요음 (拗音)
        </button>

        {highlightedCharacters.size > 0 && (
          <div className="ml-auto flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 animate-pulse">
            <Sparkles size={12} className="text-amber-500" />
            <span>실시간 하이라이트 활성 중</span>
          </div>
        )}
      </div>

      {/* Grid Content Container */}
      <div className="flex-1 overflow-y-auto pr-1">
        {/* Vowel Column Headers (for 5-column grids) */}
        {activeSection !== 'yoon' && (
          <div className="grid grid-cols-5 gap-2 mb-2 px-0.5">
            {VOWELS.map((v) => (
              <div
                key={v}
                className="text-center py-1 text-xs font-bold font-mono uppercase text-slate-400 bg-slate-50/80 rounded-md border border-slate-100"
              >
                {v} 단
              </div>
            ))}
          </div>
        )}

        {/* 1. SEION GRID (기본 청음 46개) */}
        {activeSection === 'seion' && (
          <div className="space-y-2">
            {SEION_DATA.map((row, rowIdx) => (
              <div key={rowIdx} className="grid grid-cols-5 gap-2">
                {row.map((item, colIdx) => (
                  <KanaCell
                    key={item?.id || `empty-${rowIdx}-${colIdx}`}
                    item={item}
                    kanaType={kanaType}
                    isHighlighted={isItemHighlighted(item)}
                    onSelect={onKanaClick}
                  />
                ))}
              </div>
            ))}
          </div>
        )}

        {/* 2. DAKUON / HANDAKUON GRID */}
        {activeSection === 'dakuon' && (
          <div className="space-y-2">
            {DAKUON_DATA.map((row, rowIdx) => (
              <div key={rowIdx} className="grid grid-cols-5 gap-2">
                {row.map((item, colIdx) => (
                  <KanaCell
                    key={item?.id || `empty-${rowIdx}-${colIdx}`}
                    item={item}
                    kanaType={kanaType}
                    isHighlighted={isItemHighlighted(item)}
                    onSelect={onKanaClick}
                  />
                ))}
              </div>
            ))}
          </div>
        )}

        {/* 3. YOON GRID (3 columns: ya, yu, yo) */}
        {activeSection === 'yoon' && (
          <div>
            <div className="grid grid-cols-3 gap-2 mb-2">
              {['ya (ゃ)', 'yu (ゅ)', 'yo (ょ)'].map((col) => (
                <div
                  key={col}
                  className="text-center py-1 text-xs font-bold font-mono text-slate-400 bg-slate-50/80 rounded-md border border-slate-100"
                >
                  {col}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {YOON_DATA.map((item) => (
                <KanaCell
                  key={item.id}
                  item={item}
                  kanaType={kanaType}
                  isHighlighted={isItemHighlighted(item)}
                  onSelect={onKanaClick}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Hint */}
      <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
        <span>💡 글자 위에 마우스를 올리면 개별 발음을 들을 수 있습니다.</span>
        <span className="font-mono text-slate-300">Gojuon Matrix</span>
      </div>
    </div>
  );
};
