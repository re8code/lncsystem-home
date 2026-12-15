# ARCHITECTURE.md — 아키텍처·설계 결정

- 최종 갱신: 2026-12-09 (Phase 1 제작 — 실제 구조 반영, ADR-010·011 추가) · 최초 작성: 2026-12-09 (제작 전 결정 사항 정리)

## 1. 기술 스택

| 계층 | 사용 기술 | 비고 |
|---|---|---|
| 페이지 | 순수 정적 HTML | 빌드 도구·패키지 매니저 없음 (ADR-001) |
| 스타일 | 직접 작성한 CSS (`assets/css/`) | Tailwind Play CDN은 운영용이 아니고 FOUC가 있어 쓰지 않는다 |
| 폰트 | Pretendard Variable (jsDelivr CDN) | |
| 스크립트 | Vanilla JS | |
| 동적 요소 | **Swiper 11**(히어로 페이드 슬라이드·단계·장면 슬라이더), **AOS 2.3.4**(스크롤 등장), 캔버스 점 연결 배경, CSS 애니메이션(흐르는 띠·궤도·빛 덩어리·선 그리기), 애니메이션 내장 SVG — CDN | CDN을 못 받아도 내용이 숨지 않도록 대비한다(AOS는 로드 실패 시 `data-aos` 제거) |
| 이미지 | 직접 그린 SVG 일러스트(애니메이션 포함) | ADR-008 |
| 호스팅 | **GitHub Pages** (`re8code/lncsystem-home`, 공개 저장소, `main` 브랜치 루트) + `CNAME` | ADR-002 |
| 도메인·DNS | `lncsystem.com` — 가비아 등록·가비아 DNS(`ns.gabia.co.kr`) | A `@` 185.199.108~111.153 4개 + CNAME `www` → `re8code.github.io.` (2026-12-09 설정). `lncsystem.co.kr`은 리디렉트 전용 저장소 `re8code/lncsystem-co-kr`의 GitHub Pages로 연결(같은 A 4개 + www CNAME) → `https://lncsystem.com` (ADR-013) |
| HTTPS | GitHub Pages 자동 인증서(Let's Encrypt, 자동 갱신) · HTTPS 강제 켬 | 2026-12-09 발급 |
| 로컬 미리보기 | `python3 -m http.server` | |

## 2. 사이트 구조

```
/                     한국어 (기본)
  index.html  about.html  technology.html  solutions.html  notice.html  contact.html  404.html
/en/                  영어 — 같은 파일 이름 (404 제외)
/assets/css/style.css 전체 스타일 (디자인 토큰은 :root)
/assets/js/site.js    상단 메뉴·모바일 메뉴·푸터 주입, 문구 사전(ko/en), 메일 링크, 스크롤·애니메이션·Swiper 초기화
/assets/img/          hero-core.svg · gongmu.svg · tuchal.svg · expand.svg (애니메이션 SVG), logo.svg · favicon.svg, og.png(1200×630)
CNAME · .nojekyll · robots.txt · sitemap.xml
```

- 각 페이지는 `<body data-page="…">` 로 자기 이름을 알리고, `#site-header`·`#site-footer` 자리에 `site.js`가 메뉴·푸터를 넣는다(ADR-010).
- 회사 정보(대표자·주소)와 문의 메일은 **`site.js`의 문구 사전과 회사 소개·문의 페이지 표** 두 곳에 있다. 바꿀 때 함께 고친다.
- 공고 게시: `notice.html`(과 `en/notice.html`)의 표에 줄을 추가한다. 방법은 파일 안 주석에 있다.
- OG 이미지는 headless Chrome으로 HTML을 찍어 만들었다(원본 HTML은 저장소에 두지 않음 — 다시 만들 때 `report/2026-12-09-site-build.md` 참고).

## 3. 배포 흐름

- 작업은 `dev` 브랜치에서 한다. **GitHub Pages는 `main`을 서빙한다** → 사이트 반영은 `dev` → `main` 병합 시점이며, 병합은 사용자 지시가 있을 때만 한다(`CLAUDE.md` git 규칙).
- CI 없음. `main` push가 곧 배포.

## 4. 운영 비용이 발생할 수 있는 지점

금액·계정 소유는 `ACCOUNT_COST.md`가 정본이다. 여기서는 **어디가 비용 지점인지**만 둔다.

| 항목 | 비용 성격 |
|---|---|
| 도메인 `lncsystem.com` (가비아) | **지출 중** — 연 단위 갱신. 갱신 실패 시 사이트와 **등기된 공고 주소**가 함께 끊긴다 |
| GitHub Pages | 무료(공개 저장소). **저장소를 비공개로 바꾸면 유료 플랜이 필요**하다 |
| CDN 라이브러리(jsDelivr 등) | 무료 |
| 도메인 메일 | 아직 없음. 도입하면 비용이 생길 수 있다 |

## 5. ADR (Architecture Decision Record)

### ADR-001 정적 사이트, 빌드 도구 없이 (2026-12-09)
- 결정: 순수 정적 HTML/CSS/JS.
- 이유: 회사 소개·공고 게시가 전부이고, 하루 안에 오픈해야 한다. `~/recode-ai/home` 저장소도 같은 방식이라 익숙하다.
- 대가: 공통 요소 공유 방식을 따로 정해야 한다(§2).

### ADR-002 호스팅은 GitHub Pages + 저장소 공개 (2026-12-09)
- 검토: A. GitHub Pages + 공개 저장소 / B. GitHub Pages + 비공개(유료) / C. Cloudflare Pages + 비공개(무료, 계정 추가).
- 결정: **A** (사용자). 저장소는 2026-12-09 공개로 전환.
- 이유: 계정이 하나 적고 설정이 가장 단순하다. 홈페이지 소스에는 감출 내용이 없다. 저장소를 조직으로 이관해도 Pages가 따라간다.
- 대가: **저장소의 모든 문서가 공개된다** → 세무·지배구조 등 민감한 사유는 이 저장소에 적지 않고 형제 저장소를 가리키기만 한다.
- 나중에: 서비스 도메인(`gongmu.ai`·`tuchal.ai` 등)을 함께 관리할 필요가 생기면 Cloudflare를 다시 검토한다.

### ADR-003 회사 정체성 = AI 시스템 솔루션, 건설은 첫 영역 (2026-12-09)
- 결정: 회사 단위 메시지는 산업 중립(AI 시스템 솔루션). 건설은 "솔루션 > 건설" 아래에 둔다.
- 비어 있는 "준비 중 산업" 칸은 두지 않는다. 산업 추가는 페이지·카드 추가로 끝나게 구조를 잡는다.

### ADR-004 한국어·영어, 한국어 기본 (2026-12-09)
- 결정: 한국어는 루트, 영어는 `/en/`. 두 언어는 같은 파일 이름을 써서 언어 전환을 파일 이름 대응으로 처리한다.

### ADR-005 서비스 소개는 넓은 의미 + 이미지 (2026-12-09)
- 결정: 숫자·세부 기능·가격·특허 번호 없이 넓은 의미로 소개한다. 콘텐츠 원칙은 `PRD.md` §8.

### ADR-006 다른 사업체와 분리 (2026-12-09)
- 결정: 대표자의 기존 사업과 상호 링크·언급·공용 자산을 두지 않는다. 계정(GitHub·도메인)은 법인 설립 후 **법인 명의·법인 계정으로 이관**한다.
- 근거: 형제 저장소 `../corpsetup`의 결정 사항.

### ADR-007 로고는 임시 글자 로고(SVG) (2026-12-09)
- 결정: 정식 로고가 없으므로 "Lee&Cha System" 글자 로고에 `&`만 강조색. 파비콘·OG 이미지도 여기서 만든다.
- 정식 로고가 생기면 파일만 교체한다. 정식 로고는 상표('이앤차' 하우스 마크) 상담 뒤.

### ADR-008 이미지는 직접 그린 SVG 일러스트 (2026-12-09)
- 검토: 직접 그린 SVG / 무료 스톡 사진 / 실제 서비스 화면 캡처.
- 결정: **직접 그린 SVG.** 저작권 걱정이 없고 가볍다. 실제 화면 캡처는 실데이터 노출·런칭 전 공개 위험으로 쓰지 않는다.

### ADR-009 문의는 메일 버튼, 임시 개인 메일 (2026-12-09)
- 결정: 문의 폼 대신 `mailto` 버튼. 주소는 임시로 `triwon20@gmail.com`(사용자). 본문에 주소를 글자로 노출하지 않는다.
- 도메인 메일이 생기면 주소만 바꾼다.

### ADR-010 상단 메뉴·푸터는 `site.js`가 넣는다 (2026-12-09)
- 검토: 페이지마다 복제 / 생성 스크립트(빌드) / JS 주입.
- 결정: **JS 주입.** 13개 페이지의 메뉴·푸터를 한 곳에서 고칠 수 있고 빌드 단계가 없다.
- 대가: JS가 꺼진 환경에서는 메뉴가 없다 → 각 페이지에 `<noscript>` 간이 메뉴를 두어 **'공고' 링크는 항상 남게** 했다. 홈 본문에도 전자공고 띠를 둔다.

### ADR-011 CDN이 실패해도 내용은 보인다 (2026-12-09)
- AOS를 못 받으면 `data-aos` 속성을 지워 숨겨진 요소가 그대로 보이게 한다. Swiper를 못 받으면 히어로는 첫 슬라이드만 보인다.
- `prefers-reduced-motion` 사용자는 애니메이션·자동 재생을 끈다.

### ADR-012 `lncsystem.co.kr`은 유동 포워딩 (2026-12-09)
- 검토: 고정 포워딩(주소를 `.co.kr`로 가리고 프레임으로 보여 줌) / 유동 포워딩(주소창이 `.com`으로 바뀜).
- 결정: **유동 포워딩.** 등기된 공고 주소는 `lncsystem.com` 하나이고, 프레임 방식은 HTTPS·검색·링크 공유에서 문제가 생긴다.
- 한계: `https://lncsystem.co.kr`은 인증서가 없어 경고가 뜬다(`http://`만 넘어감).
- **같은 날 ADR-013으로 대체.**

### ADR-013 `lncsystem.co.kr`은 리디렉트 전용 GitHub Pages 저장소로 (2026-12-09, ADR-012 대체)
- 문제: 가비아 무료 포워딩은 HTTPS가 안 되어 `https://lncsystem.co.kr`에서 인증서 경고가 뜬다.
- 검토: A. 리디렉트 전용 저장소 + GitHub Pages(무료, 자동 인증서) / B. 가비아 유료 SSL / C. Cloudflare 이전 / D. 그대로 둠.
- 결정: **A** (사용자). 공개 저장소 `re8code/lncsystem-co-kr`에 `index.html`·`404.html`(즉시 `https://lncsystem.com`으로 이동, 경로 유지, `noindex`)과 `CNAME`(lncsystem.co.kr)만 둔다. 가비아 포워딩은 해지하고 `.com`과 같은 DNS 레코드를 넣었다.
- 대가: 법인 이관 대상 저장소가 하나 늘어난다(`ACCOUNT_COST.md`).
