import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: "Hyun's Japanese Dic | 현스 일본어 사전 & 50음도 학습",
  description: '웹 기반 일본어 학습 및 사전 검색 애플리케이션 (50음도 보드, 실시간 가나 하이라이트, Jisho 사전 연동)',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-slate-50/70 flex flex-col antialiased text-slate-900 selection:bg-rose-100 selection:text-rose-900">
        <Header />
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
