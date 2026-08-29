'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { WordSearchResult } from '@/lib/types';
import { ResultCard } from './ResultCard';
import {
  Search,
  X,
  Loader2,
  BookOpen,
  Sparkles,
  History,
  AlertCircle,
  TrendingUp,
  Download,
  ChevronDown,
  FileText,
  FileCode,
  CheckCircle2,
} from 'lucide-react';
import { exportResultsAsTxt, exportResultsAsHtml } from '@/lib/export';

interface SearchPanelProps {
  inputText: string;
  onInputChange: (val: string) => void;
  inputRef: React.RefObject<HTMLInputElement>;
}

const SAMPLE_KEYWORDS = [
  { kanji: '桜', kana: 'さくら', romaji: 'sakura' },
  { kanji: '日本', kana: 'にほん', romaji: 'nihon' },
  { kanji: '友達', kana: 'ともだち', romaji: 'tomodachi' },
  { kanji: '勉強', kana: 'べんきょう', romaji: 'benkyou' },
  { kanji: '有難う', kana: 'ありがとう', romaji: 'arigatou' },
  { kanji: '猫', kana: 'ねこ', romaji: 'neko' },
  { kanji: '寿司', kana: 'すし', romaji: 'sushi' },
  { kanji: '富士山', kana: 'ふじさん', romaji: 'fujisan' },
];

export const SearchPanel: React.FC<SearchPanelProps> = ({
  inputText,
  onInputChange,
  inputRef,
}) => {
  const [results, setResults] = useState<WordSearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [exportToast, setExportToast] = useState<string | null>(null);
  const lastFetchedQueryRef = useRef<string>('');
  const exportMenuRef = useRef<HTMLDivElement>(null);

  // Close export dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
        setIsExportOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleExportTxt = () => {
    setIsExportOpen(false);
    if (results.length === 0) return;
    exportResultsAsTxt(inputText || '일본어_사전_검색', results);
    setExportToast('TXT 파일이 성공적으로 다운로드되었습니다!');
    setTimeout(() => setExportToast(null), 4000);
  };

  const handleExportHtml = () => {
    setIsExportOpen(false);
    if (results.length === 0) return;
    exportResultsAsHtml(inputText || '일본어_사전_검색', results);
    setExportToast('HTML 파일이 성공적으로 다운로드되었습니다!');
    setTimeout(() => setExportToast(null), 4000);
  };

  // Load search history from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('hyunsjapanesedic_history');
      if (saved) {
        setSearchHistory(JSON.parse(saved).slice(0, 8));
      }
    } catch (e) {
      console.warn(e);
    }
  }, []);

  const saveToHistory = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    try {
      const updated = [trimmed, ...searchHistory.filter((item) => item !== trimmed)].slice(0, 8);
      setSearchHistory(updated);
      localStorage.setItem('hyunsjapanesedic_history', JSON.stringify(updated));
    } catch (e) {
      console.warn(e);
    }
  };

  // Debounced search query function
  const fetchSearchResults = useCallback(async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setIsLoading(false);
      setError(null);
      setHasSearched(false);
      return;
    }

    if (lastFetchedQueryRef.current === trimmed) return;
    lastFetchedQueryRef.current = trimmed;

    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const res = await fetch(`/api/jisho?keyword=${encodeURIComponent(trimmed)}`);
      if (!res.ok) {
        throw new Error(`검색 중 오류가 발생했습니다 (${res.status})`);
      }
      const data = await res.json();
      setResults(data.results || []);
      saveToHistory(trimmed);
    } catch (err: any) {
      console.error(err);
      setError(err.message || '검색 결과를 불러오는 데 실패했습니다.');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, [searchHistory]);

  // Debounce effect (400ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSearchResults(inputText);
    }, 400);

    return () => clearTimeout(timer);
  }, [inputText, fetchSearchResults]);

  const handleClear = () => {
    onInputChange('');
    setResults([]);
    setHasSearched(false);
    setError(null);
    lastFetchedQueryRef.current = '';
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleKeywordClick = (word: string) => {
    onInputChange(word);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 md:p-6 flex flex-col h-full">
      {/* Top Search Area */}
      <div className="space-y-3 pb-4 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
              <Search size={18} />
            </span>
            <h2 className="text-lg font-bold text-slate-800 tracking-tight">
              일본어 사전 검색
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
            Jisho API & 한국어 자동 번역
          </span>
        </div>

        {/* Input Box */}
        <div className="relative flex items-center">
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder="일본어 단어, 히라가나, 로마지, 한자 검색 (예: さくら, にほん)..."
            className="w-full pl-11 pr-24 py-3.5 text-base md:text-lg bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-japan-crimson focus:ring-4 focus:ring-rose-100/80 rounded-xl text-slate-800 placeholder-slate-400 transition-all duration-200 outline-none font-japanese"
          />
          <Search
            size={20}
            className="absolute left-3.5 text-slate-400 pointer-events-none"
          />

          {/* Action buttons inside input */}
          <div className="absolute right-3 flex items-center gap-1">
            {isLoading && (
              <Loader2 size={18} className="animate-spin text-japan-crimson" />
            )}

            {inputText && !isLoading && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="입력창 지우기"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Sample keyword chips */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <TrendingUp size={12} />
            <span>추천 단어:</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {SAMPLE_KEYWORDS.map((kw) => (
              <button
                key={kw.kana}
                type="button"
                onClick={() => handleKeywordClick(kw.kana)}
                className="px-2.5 py-1 text-xs rounded-lg bg-slate-50 hover:bg-rose-50 border border-slate-200/80 hover:border-rose-200 text-slate-700 hover:text-japan-crimson transition-colors font-japanese flex items-center gap-1"
              >
                <span className="font-semibold">{kw.kana}</span>
                <span className="text-[10px] text-slate-400">({kw.kanji})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Search History Chips */}
        {searchHistory.length > 0 && (
          <div className="flex items-center gap-1.5 pt-1 overflow-x-auto text-xs">
            <History size={12} className="text-slate-400 flex-shrink-0" />
            <span className="text-slate-400 flex-shrink-0">최근 검색:</span>
            {searchHistory.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleKeywordClick(item)}
                className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-japanese flex-shrink-0"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Area */}
      <div className="flex-1 overflow-y-auto mt-4 pr-1 space-y-4">
        {/* Loading State */}
        {isLoading && (
          <div className="py-12 flex flex-col items-center justify-center space-y-3">
            <Loader2 size={32} className="animate-spin text-japan-crimson" />
            <p className="text-sm font-medium text-slate-500">
              Jisho 사전 검색 및 한국어 번역 중...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3">
            <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold">검색 중 오류 발생</p>
              <p className="text-xs text-red-600 mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Results List */}
        {!isLoading && !error && results.length > 0 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 px-1">
              <div className="flex items-center gap-2">
                <span>
                  검색 결과 <strong className="text-japan-crimson">{results.length}</strong>개
                </span>
                <span className="hidden sm:inline text-slate-400">|</span>
                <span className="hidden sm:inline text-slate-400">단어 표기 → [영어 뜻] → [한국어 뜻]</span>
              </div>

              {/* Export Button & Dropdown */}
              <div className="relative" ref={exportMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsExportOpen(!isExportOpen)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-semibold transition-colors border border-slate-200/80 shadow-xs"
                  aria-label="검색 결과 내보내기"
                >
                  <Download size={13} className="text-japan-crimson" />
                  <span>내보내기 (Export)</span>
                  <ChevronDown size={12} className={`transition-transform duration-200 ${isExportOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isExportOpen && (
                  <div className="absolute right-0 top-full mt-1.5 w-52 bg-white rounded-xl border border-slate-200 shadow-xl py-1.5 z-20 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                      파일 형식 선택
                    </div>
                    <button
                      type="button"
                      onClick={handleExportTxt}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-rose-50 hover:text-japan-crimson flex items-center gap-2 transition-colors"
                    >
                      <FileText size={14} className="text-slate-400 group-hover:text-japan-crimson" />
                      <div>
                        <div className="font-semibold">TXT 파일 (.txt)</div>
                        <div className="text-[10px] text-slate-400">깔끔한 텍스트 문서 저장</div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={handleExportHtml}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-rose-50 hover:text-japan-crimson flex items-center gap-2 transition-colors"
                    >
                      <FileCode size={14} className="text-slate-400 group-hover:text-japan-crimson" />
                      <div>
                        <div className="font-semibold">HTML 파일 (.html)</div>
                        <div className="text-[10px] text-slate-400">서식/디자인 포함 웹 문서 저장</div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Export Success Toast Notification */}
            {exportToast && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center justify-between animate-in fade-in duration-200">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-600" />
                  <span>{exportToast}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setExportToast(null)}
                  className="text-emerald-500 hover:text-emerald-700 p-0.5"
                >
                  <X size={12} />
                </button>
              </div>
            )}

            {results.map((result, idx) => (
              <ResultCard key={`${result.slug}-${idx}`} result={result} index={idx} />
            ))}
          </div>
        )}

        {/* Not Found State */}
        {!isLoading && !error && hasSearched && results.length === 0 && (
          <div className="py-16 text-center space-y-3">
            <div className="inline-flex p-3 rounded-full bg-slate-100 text-slate-400">
              <Search size={28} />
            </div>
            <h3 className="text-base font-semibold text-slate-700">
              &quot;{inputText}&quot;에 대한 검색 결과를 찾지 못했습니다
            </h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              철자를 확인하거나 다른 표현, 또는 로마지/히라가나 원형으로 검색해 보세요.
            </p>
          </div>
        )}

        {/* Initial Empty State */}
        {!isLoading && !hasSearched && (
          <div className="py-12 text-center space-y-4">
            <div className="inline-flex p-4 rounded-2xl bg-rose-50 border border-rose-100 text-japan-crimson">
              <BookOpen size={36} />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="text-lg font-bold text-slate-800">
                일본어 단어를 검색해 보세요
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                왼쪽 50음도 표의 글자를 클릭하거나 직접 입력창에 타이핑하면, 실시간 가나 하이라이트와 함께 단어 표기/후리가나, [영어 뜻], [한국어 뜻]이 제공됩니다.
              </p>
            </div>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-md mx-auto">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <span className="text-xs font-bold text-slate-700 block mb-1">
                  ⚡ 실시간 연동 하이라이트
                </span>
                <span className="text-[11px] text-slate-500">
                  단어를 입력하면 50음도 표에서 해당 글자가 주황색으로 반짝입니다.
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <span className="text-xs font-bold text-slate-700 block mb-1">
                  🔊 원어민 발음 듣기
                </span>
                <span className="text-[11px] text-slate-500">
                  단어 및 50음도 셀의 오디오 아이콘으로 자연스러운 일본어 발음을 청취하세요.
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
