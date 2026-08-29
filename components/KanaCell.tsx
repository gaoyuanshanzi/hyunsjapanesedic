'use client';

import React from 'react';
import { KanaItem, KanaType } from '@/lib/types';
import { playJapaneseAudio } from '@/lib/speech';
import { Volume2 } from 'lucide-react';

interface KanaCellProps {
  item: KanaItem | null;
  kanaType: KanaType;
  isHighlighted: boolean;
  onSelect: (char: string) => void;
}

export const KanaCell: React.FC<KanaCellProps> = ({
  item,
  kanaType,
  isHighlighted,
  onSelect,
}) => {
  if (!item) {
    return (
      <div className="h-14 md:h-16 rounded-xl bg-slate-50/50 border border-dashed border-slate-200/60 flex items-center justify-center">
        <span className="text-slate-300 text-xs select-none">-</span>
      </div>
    );
  }

  const displayChar = kanaType === 'hiragana' ? item.hiragana : item.katakana;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onSelect(displayChar);
  };

  const handleAudioPlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    playJapaneseAudio(displayChar);
  };

  return (
    <div
      onClick={handleClick}
      className={`group relative flex flex-col items-center justify-center h-14 md:h-16 rounded-xl cursor-pointer transition-all duration-200 select-none border
        ${
          isHighlighted
            ? 'bg-gradient-to-br from-amber-400 to-amber-500 text-white border-amber-500 shadow-lg shadow-amber-200/80 scale-105 z-10 animate-pulse-glow ring-2 ring-amber-300'
            : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800 shadow-sm hover:shadow active:scale-95'
        }`}
    >
      {/* Kana Character */}
      <span
        className={`font-japanese font-semibold leading-none ${
          displayChar.length > 1 ? 'text-lg md:text-xl' : 'text-xl md:text-2xl'
        } ${isHighlighted ? 'text-white' : 'text-slate-800'}`}
      >
        {displayChar}
      </span>

      {/* Romaji Pronunciation */}
      <span
        className={`text-[11px] md:text-xs font-mono font-medium tracking-tight mt-0.5 ${
          isHighlighted ? 'text-amber-100 font-semibold' : 'text-slate-400 group-hover:text-slate-600'
        }`}
      >
        {item.romaji}
      </span>

      {/* Mini Audio Button on hover */}
      <button
        type="button"
        onClick={handleAudioPlay}
        title={`${displayChar} 발음 듣기`}
        aria-label={`${displayChar} 발음 듣기`}
        className={`absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded-full ${
          isHighlighted
            ? 'bg-amber-600/60 hover:bg-amber-600 text-white'
            : 'bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-700'
        }`}
      >
        <Volume2 size={11} />
      </button>

      {/* Highlight active dot indicator */}
      {isHighlighted && (
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500 border border-white"></span>
        </span>
      )}
    </div>
  );
};
