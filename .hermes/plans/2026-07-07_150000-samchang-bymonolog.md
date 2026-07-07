# 삼창수산 × BYMONOLOG 스타일 리뉴얼 플랜

> **For Hermes:** `delegate_task` or 직접 구현. Task 1 → 2 → 3 순서로执行.

**Goal:** downloaded 3chang.co.kr 콘텐츠를 bymonolog.com의 프리미엄 스튜디오 스타일로 재구성한 단일 페이지 사이트 구축

**Design Reference:** bymonolog.com — 다크 배경, 대형 타이포그래피, 풀스크린 섹션, 부드러운 GSAP/Lenis 스크롤 애니메이션, 수평 이미지 갤러리

**Assets available:**
- `D:/3chang.co.kr/index.html` (11,808 lines, 메인 페이지)
- `D:/3chang.co.kr/about.html`, `store.html`, `yangkijimoon*.html`
- `D:/3chang.co.kr/21/` — 실시간 후기
- `D:/3chang.co.kr/cdn_images/` — 125개 CDN 이미지
- `D:/3chang.co.kr/video/` — 2개 YouTube 영상

**Tech Stack:** Vanilla HTML/CSS/JS (CDN 의존 최소화, 단일 HTML)

---

## Task 1: 페이지 구조 + 타이포그래피 설정

**Files:**
- Create: `D:/3chang.samchang/src/index.html`

**Step 1: HTML skeleton**

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>삼창수산 | 양기지문</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #0a0a0a;
      --fg: #f5f0eb;
      --accent: #c9a96e;
      --muted: #888;
      --nav-h: 72px;
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; font-size: 16px; }
    body {
      background: var(--bg);
      color: var(--fg);
      font-family: 'Noto Sans KR', sans-serif;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }
  </style>
</head>
<body>
  <nav id="nav">...</nav>
  <main>
    <section id="hero">...</section>
    <section id="about">...</section>
    <section id="products">...</section>
    <section id="reviews">...</section>
    <section id="contact">...</section>
  </main>
  <footer>...</footer>
  <script src="script.js"></script>
</body>
</html>
```

**Step 2: Navigation**
- Fixed top, 검은 배경 + 로고 좌측, 메뉴 우측
- 메뉴: About / 오프라인 매장 / 제품 / 후기 /.contact
- Scroll-triggered border-bottom appearance (JS)

**Step 3: Hero Section**
- 100vh, 검은 배경
- 대형 한글 타이틀: "삼창수산" (font-size: clamp(4rem, 12vw, 12rem), font-weight: 900)
- 서브 텍스트: "양기지문 장어즙"
- 유튜브 영상 배경 (muted, loop, playsinline) — `D:/3chang.co.kr/video/0910 삼창수산 홍보영상 본편.mp4`를 상대경로 `./video/0910 삼창수산 홍보영상 본편.mp4`로 참조
- 오버레이: `background: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))`
- 우측 하단에 스크롤 유도 텍스트 "scroll"

**Step 4: About Section**
- 2컬럼 레이아웃
- 좌: 기업 소개 텍스트 (기업명, 위치, 설립, 대표자)
- 우: 주요 수치 (판매량, 재구매율 등 — 텍스트 참조)
- 텍스트: "주식회사 삼창 | 경기도 오산시 | 장어즙 건강기능식품"

**Verification:** `D:/3chang.samchang/src/index.html` 열어서 검은 배경 + 대형 타이틀 확인

---

## Task 2: 제품 + 비디오 섹션

**Files:**
- Modify: `D:/3chang.samchang/src/index.html`
- Copy assets: `D:/3chang.samchang/src/video/`, `D:/3chang.samchang/src/cdn_images/`

**Step 1: Copy assets**

```bash
mkdir -p D:/3chang.samchang/src/video D:/3chang.samchang/src/cdn_images
cp "D:/3chang.co.kr/video/"*.mp4 D:/3chang.samchang/src/video/
cp D:/3chang.co.kr/cdn_images/*.jpg D:/3chang.samchang/src/cdn_images/ 2>/dev/null
cp D:/3chang.co.kr/cdn_images/*.png D:/3chang.samchang/src/cdn_images/ 2>/dev/null
cp D:/3chang.co.kr/common/img/default_profile.png D:/3chang.samchang/src/cdn_images/ 2>/dev/null
```

**Step 2: Products Section**
- 섹션 ID: `products`
- 타이틀: "제품" (font-size: 3rem, font-weight: 900)
- 2~3컬럼 그리드, 카드별:
  - 제품 이미지 (cdn_images 중 대표 3~4장)
  - 제품명: "양기지문 장어즙"
  - 한줄 설명
  - "구매하기" 버튼 → `https://3chang.co.kr/store` 링크
- 카드 hover: scale(1.02), border color accent 변경

**Step 3: Video Section**
- 섹션 ID: `video`
- 왼쪽: 영상 embed (mp4 직접 재생 controls)
- 오른쪽: 영상 설명 텍스트 + 유튜브 채널 링크
- 영상 경로: `./video/0910 삼창수산 홍보영상 본편.mp4`

**Step 4: Reviews Section**
- 섹션 ID: `reviews`
- 타이틀: "실시간 후기"
- 수평 스크롤 또는 카드 그리드로 후기 8~10개 표시
- 후기 텍스트 + 작성자명 (21/ 디렉토리에서 크롤링한 실제 후기 내용 사용)
- 스타일: 카드 배경 #161616, border 1px #222, rounded 8px

**Verification:** 제품 이미지 3장 이상 표시, 영상 플레이어 컨트롤可见

---

## Task 3: Contact + Footer + 애니메이션

**Files:**
- Modify: `D:/3chang.samchang/src/index.html`
- Create: `D:/3chang.samchang/src/script.js`
- Create: `D:/3chang.samchang/src/style.css`

**Step 1: Contact Section**
- 섹션 ID: `contact`
- 중앙 정렬, 대형 텍스트: "시작하세요"
- 전화: 1544-5046
- 이메일: 3chang100@gmail.com
- 주소: 경기도 오산시 운천로 55, 1층(원동)
- CTA 버튼: "제품 구매하기" → store 링크

**Step 2: Footer**
- 최소한의 정보: 상호명, 대표자, 사업자번호, 저작권
- 다크 #050505 배경

**Step 3: Scroll Animation (script.js)**
- Intersection Observer로 각 섹션 등장 시 fade-in + translateY(40px → 0)
- Navigation 글꼴 크기 축소: scroll > 100px이면 nav 패딩 축소
- 자연스러운 ease-out, duration 600ms

**Step 4: Typography Polish**
-.hero h1: `clamp(4rem, 10vw, 10rem)`, letter-spacing: -0.03em
- section h2: `clamp(2rem, 5vw, 4rem)`
- body: 1rem, line-height: 1.7
-，强调色: `var(--accent)` (#c9a96e)用于重要信息

**Verification:**
- scroll 시 각 섹션 페이드인 확인
- nav 고정 + 스크롤 시 스타일 변경 확인
- 1920px + 모바일 375px 레이아웃 확인

---

## Task 4: Build + 검증

**Build:**
```bash
mkdir -p D:/3chang.samchang
# src/는 이미 위에서 생성됨
```

**Browser Validation (Playwright):**
```python
# psuedo
navigate("D:/3chang.samchang/src/index.html")
# 확인: 검은 배경, 대형 타이틀,导航可见
# 확인: 제품 이미지 3장
# 확인: 영상 플레이어
# 확인: 후기 카드
# 확인: scroll 시 fade-in 애니메이션
```

---

## Risks & Open Questions

1. **제품 이미지 매칭:** cdn_images는 해시화된 파일명이라 어떤 이미지가 어떤 제품인지 불분명. 대표 이미지를 hardcode로 매핑
2. **후기 데이터:** 21/ HTML에서 텍스트 크롤링 필요 — Task 2에서 같이 처리
3. **영상 파일 경로:** 파일명에 공백+한글 → URL 인코딩 필요 (`encodeURIComponent` 또는 파일명 변경)
4. **font 로딩:** Google Fonts CDN 접근 불가 시 Noto Sans KR fallback (sans-serif)