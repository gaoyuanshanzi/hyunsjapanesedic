'use client';

import React, { useState } from 'react';
import { BookA, Sparkles, HelpCircle, Sun, Github, ExternalLink, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-rose-500 to-red-600 text-white flex items-center justify-center font-japanese font-bold text-xl shadow-md shadow-rose-200">
              日
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                  Hyun&apos;s Japanese Dic
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-bold rounded-full bg-rose-50 text-japan-crimson border border-rose-100 font-japanese">
                  현스 일본어 사전
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                50음도 보드 · 실시간 가나 하이라이트 · Jisho 한/영 사전
              </p>
            </div>
          </div>

          {/* Right Navigation & Tools */}
          <div className="flex items-center gap-2.5">
            {/* White mode status indicator */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
              <Sun size={14} className="text-amber-500" />
              <span>White Mode</span>
            </div>

            {/* Usage Help Modal Trigger */}
            <button
              type="button"
              onClick={() => setShowHelp(true)}
              aria-label="도움말 열기"
              className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <HelpCircle size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Help Modal */}
      {showHelp && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-rose-50 text-japan-crimson">
                  <Sparkles size={18} />
                </span>
                <h3 className="font-bold text-slate-900 text-base">
                  Hyun&apos;s Japanese Dic 사용 가이드
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3 text-sm text-slate-600">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <h4 className="font-bold text-slate-800 text-xs text-japan-crimson">
                  1. 좌측 50음도 보드
                </h4>
                <p className="text-xs text-slate-500">
                  히라가나와 가타가나 탭을 전환하며 청음, 탁음, 요음을 확인할 수 있습니다. 글자를 클릭하면 우측 입력창에 자동 입력되며 발음도 들을 수 있습니다.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <h4 className="font-bold text-slate-800 text-xs text-amber-600">
                  2. 실시간 가나 하이라이트
                </h4>
                <p className="text-xs text-slate-500">
                  우측 검색창에 단어를 입력하면, 단어에 포함된 모든 가나가 좌측 50음도 표에서 눈에 띄는 주황색으로 실시간 강조됩니다.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <h4 className="font-bold text-slate-800 text-xs text-blue-600">
                  3. 사전 검색 결과 순서
                </h4>
                <p className="text-xs text-slate-500">
                  1) 단어 표기 및 후리가나/발음 → 2) [영어 뜻] (Jisho 원문) → 3) [한국어 뜻] (자동 번역) 순서로 명확하게 출력됩니다.
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl hover:bg-slate-800 transition-colors"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
