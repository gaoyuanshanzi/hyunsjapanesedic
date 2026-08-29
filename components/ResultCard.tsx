'use client';

import React from 'react';
import { WordSearchResult } from '@/lib/types';
import { AudioButton } from './AudioButton';
import { Sparkles, Globe, Languages, Tag, CheckCircle2 } from 'lucide-react';

interface ResultCardProps {
  result: WordSearchResult;
  index: number;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, index }) => {
  const hasKanji = result.primaryWord !== result.primaryReading;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-200 p-5 md:p-6 space-y-4">
      {/* 1. 단어 표기 및 후리가나/발음 (필수 순서 1) */}
      <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100">
        <div className="space-y-1">
          {/* Furigana Ruby / Reading */}
          {hasKanji ? (
            <div className="flex items-baseline gap-3">
              <ruby className="text-2xl md:text-3xl font-bold font-japanese text-slate-900 tracking-wide">
                {result.primaryWord}
                <rt className="text-xs md:text-sm font-normal text-japan-crimson font-japanese">
                  {result.primaryReading}
                </rt>
              </ruby>
              <span className="text-sm font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                [{result.primaryReading}]
              </span>
            </div>
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="text-2xl md:text-3xl font-bold font-japanese text-slate-900">
                {result.primaryReading || result.primaryWord}
              </span>
            </div>
          )}

          {/* Alternative readings if multiple */}
          {result.allReadings.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs text-slate-500">
              <span className="text-slate-400">기타 표기:</span>
              {result.allReadings.slice(1, 4).map((r, i) => (
                <span
                  key={i}
                  className="bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded text-slate-600 font-japanese"
                >
                  {r.word ? `${r.word} (${r.reading})` : r.reading}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action & Badges */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* JLPT Badge */}
          {result.jlptLevel && (
            <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-xs">
              {result.jlptLevel}
            </span>
          )}

          {/* Common Word Badge */}
          {result.isCommon && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
              <CheckCircle2 size={12} />
              상용어
            </span>
          )}

          {/* Pronunciation Audio Button */}
          <AudioButton
            text={result.primaryWord || result.primaryReading}
            size="md"
          />
        </div>
      </div>

      {/* Meanings Container (2. 영어 뜻 -> 3. 한국어 뜻) */}
      <div className="space-y-4 pt-1">
        {result.englishMeanings.map((englishSense, senseIdx) => {
          const koreanSense = result.koreanMeanings[senseIdx];
          const partsOfSpeech = englishSense.partsOfSpeech.join(', ');

          return (
            <div
              key={senseIdx}
              className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/70 space-y-3"
            >
              {/* Part of Speech Header */}
              {partsOfSpeech && (
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Tag size={13} className="text-slate-400" />
                  <span className="italic bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">
                    {partsOfSpeech}
                  </span>
                </div>
              )}

              {/* 2. [영어 뜻] Jisho API 기본 영문 의미 (필수 순서 2) */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Globe size={13} className="text-blue-600" />
                  <span className="text-blue-700 font-semibold">[영어 뜻] English Meaning</span>
                </div>
                <div className="pl-5 text-sm text-slate-700 font-medium">
                  {englishSense.definitions.join('; ')}
                </div>
              </div>

              {/* 3. [한국어 뜻] 영문 의미 한국어 번역 (필수 순서 3) */}
              <div className="space-y-1 pt-1 border-t border-dashed border-slate-200">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Languages size={13} className="text-japan-crimson" />
                  <span className="text-japan-crimson font-bold">[한국어 뜻] Korean Meaning</span>
                </div>
                <div className="pl-5 text-base font-semibold text-slate-900 leading-snug">
                  {koreanSense && koreanSense.definitions.length > 0
                    ? koreanSense.definitions.join(', ')
                    : englishSense.definitions.join(', ')}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
