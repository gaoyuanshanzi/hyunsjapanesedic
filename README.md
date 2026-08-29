# 🌸 Hyun's Japanese Dic (현스 일한사전)

웹 기반 인터랙티브 일본어 학습 및 Jisho 사전 검색 웹 애플리케이션입니다. 깔끔하고 모던한 **화이트 모드(White Mode)** 디자인과 화면 분할(Split View) 구조로 제작되었습니다.

---

## 🚀 주요 기능

### 1. 좌측 50음도 인터랙티브 보드 (50音図)
- **히라가나 (平仮名) / 가타가나 (片仮名) 전환**: 상단 토글 버튼으로 실시간 전환
- **청음(46자), 탁음·반탁음, 요음 지원**: 일본어의 모든 음절 체계를 탭으로 탐색
- **로마지(Romaji) 표기 & 원어민 발음(TTS)**: 각 셀에 로마지 표기 및 Web Speech API 기반 일본어 음성 청취
- **직접 클릭 입력**: 50음도 셀을 클릭하면 오른쪽 검색창의 커서 위치에 글자 자동 입력

### 2. 실시간 가나 하이라이트 (Live Highlighting)
- 사용자가 오른쪽 검색창에 일본어 단어나 문장을 입력하면 즉시 음절을 분석
- 왼쪽 50음도 표에서 해당되는 글자 셀이 생생한 **주황색/앰버 하이라이트 및 펄스 글로우 애니메이션**으로 강조

### 3. 우측 사전 검색 및 결과 (Jisho API 연동)
- **400ms 디바운스 실시간 검색**: 타이핑 시 무분별한 요청 방지 및 자연스러운 검색 경험
- **사전 결과 출력 순서**:
  1. **단어 표기 및 후리가나/발음** (예: `日本` / `にほん`) + JLPT 등급(N5~N1) + 상용어 뱃지 + 음성 듣기
  2. **[영어 뜻]**: Jisho API 원문 품사 및 English Meaning
  3. **[한국어 뜻]**: 영문 의미를 한국어로 실시간 번역한 Korean Meaning

---

## 🛠 기술 스택

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, PostCSS, Lucide-react (아이콘)
- **Animation**: CSS Keyframes & Framer Motion
- **API Proxy**: Next.js Server Route (`/api/jisho`, `/api/translate`) - CORS 문제 원천 차단 및 캐싱
- **Audio**: Web Speech API (`ja-JP` Native TTS)

---

## 📦 설치 및 실행 방법

```bash
# 1. 의존성 설치
npm install

# 2. 개발 서버 실행
npm run dev

# 3. 브라우저 접속
# http://localhost:3000
```

---

## 🌐 GitHub & Vercel 배포

- **GitHub Repository**: [https://github.com/gaoyuanshanzi/hyunsjapanesedic](https://github.com/gaoyuanshanzi/hyunsjapanesedic)
- **Vercel Deploy**: GitHub 저장소 `gaoyuanshanzi/hyunsjapanesedic`를 Vercel과 연동하여 자동 배포
