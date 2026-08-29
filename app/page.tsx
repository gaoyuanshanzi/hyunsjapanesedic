'use client';

import React, { useState, useRef } from 'react';
import { GojuonBoard } from '@/components/GojuonBoard';
import { SearchPanel } from '@/components/SearchPanel';
import { KanaType } from '@/lib/types';

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [kanaType, setKanaType] = useState<KanaType>('hiragana');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Handle clicking a kana cell to insert at cursor position
  const handleKanaClick = (char: string) => {
    if (!searchInputRef.current) {
      setInputText((prev) => prev + char);
      return;
    }

    const input = searchInputRef.current;
    const start = input.selectionStart ?? inputText.length;
    const end = input.selectionEnd ?? inputText.length;

    const updatedText = inputText.slice(0, start) + char + inputText.slice(end);
    setInputText(updatedText);

    // Restore focus and update cursor position
    setTimeout(() => {
      input.focus();
      input.setSelectionRange(start + char.length, start + char.length);
    }, 0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch">
      {/* 1. Left Panel: 50-sound Gojuon Board (5 cols on lg) */}
      <section className="lg:col-span-6 xl:col-span-5 flex flex-col min-h-[580px]">
        <GojuonBoard
          inputText={inputText}
          onKanaClick={handleKanaClick}
          kanaType={kanaType}
          onKanaTypeChange={setKanaType}
        />
      </section>

      {/* 2. Right Panel: Search & Dictionary Results (7 cols on lg) */}
      <section className="lg:col-span-6 xl:col-span-7 flex flex-col min-h-[580px]">
        <SearchPanel
          inputText={inputText}
          onInputChange={setInputText}
          inputRef={searchInputRef}
        />
      </section>
    </div>
  );
}
