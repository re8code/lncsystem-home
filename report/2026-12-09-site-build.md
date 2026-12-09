# 2026-12-09 — 사이트 제작 (Phase 1)

## 체크리스트

- [x] 공통 스타일 `assets/css/style.css` — 디자인 토큰, 헤더(스크롤 시 유리 효과), 모바일 메뉴(원형 펼침), 카드(마우스 빛·기울기), 흐름 선 그리기, CTA 회전 테두리, 반응형, 움직임 줄이기
- [x] 공통 스크립트 `assets/js/site.js` — 메뉴·푸터 주입(ko/en 문구 사전), 메일 링크(주소 비노출), 스크롤 진행 막대, 맨 위로, AOS·Swiper 초기화와 실패 대비, 캔버스 점 연결 배경, 비전 문장 단어 켜기
- [x] SVG: `hero-core`(AI 코어 궤도) · `gongmu`(현장 → 서류) · `tuchal`(분포·곡선·레이더) · `expand`(건설에서 퍼져 나가는 파동) · `logo` · `favicon`
- [x] OG 이미지 `assets/img/og.png` (1200×630, headless Chrome 렌더)
- [x] 한국어: `index` · `about` · `technology` · `solutions` · `notice` · `contact` · `404`
- [x] 영어: `en/` 같은 6쪽
- [x] `CNAME`(lncsystem.com) · `.nojekyll` · `robots.txt` · `sitemap.xml`(hreflang 포함)
- [x] 브라우저 확인 — 데스크톱 전 페이지, 모바일 390px(iframe), 모바일 메뉴, 콘솔 오류 0
- [x] 내부 링크·이미지 경로 점검 — 깨진 링크 0
- [x] 문서 갱신 — ARCHITECTURE(구조·ADR-010·011), DEV_PLAN, PRD, DEVLOG

## 요약

**무엇을** — `lncsystem.com` 회사 홈페이지 전체(한·영 13쪽)를 정적 사이트로 만들었다.

**왜** — 설립등기의 전자공고 주소로 쓰기 위해 2026-12-10 새벽까지 오픈해야 한다. 사용자 요청: 「정적 페이지지만 동적 요소로 조금 화려하게」.

**어떻게**
- 동적 요소: 홈 히어로는 Swiper 페이드 3장(회사·공무·투찰) + 진행 막대 탭 + 마우스에 반응하는 점 연결 캔버스. 키워드 흐르는 띠, 스크롤 등장(AOS), 접근 방식 4단계 선이 그려지는 효과, 회사 소개의 `Lee & Cha` 결합 연출과 비전 문장 단어 켜기, 기술 페이지 단계 슬라이더, 솔루션 페이지 장면 슬라이더(화면 모형, 자동 재생).
- 콘텐츠 원칙(PRD §8) 준수: 내부 가칭·숫자·가격·특허 번호·고객사·다른 사업체 언급 없음. "선도"는 「지향합니다」로만.
- 이름 유래: 사용자 확인(「성에서 왔어」)대로 「두 창업자의 성」 — 개인 이름은 대표자만.
- 메일 주소는 본문 글자로 없고, 스크립트가 `mailto` 링크를 만든다(제목 자동 입력).

## 확인 필요 (사용자)

1. **영문 대표자 표기** `Seongwon Lee` — 여권 표기와 다르면 `site.js`의 `ceo`와 `en/about.html`·`en/contact.html` 표를 고친다.
2. **서비스 영문명** `Lee&Cha Gongmu` / `Lee&Cha Tuchal` — 임시.
3. **공고 방법 안내 문구** (`notice.html`) — 일반적인 정관 문구 형식으로 썼다. 실제 정관과 다르면 맞춘다.

## OG 이미지 다시 만들기

1200×630 HTML(배경·로고·문구·`hero-core.svg`)을 만들고 다음으로 찍는다.

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
  --allow-file-access-from-files --window-size=1200,630 --virtual-time-budget=6000 \
  --screenshot=assets/img/og.png file:///<경로>/og.html
```

## 남은 일

- Phase 2: 가비아 DNS(사용자) → `dev`→`main` 병합(사용자 지시) → GitHub Pages 활성화·도메인·HTTPS → 오픈 확인
