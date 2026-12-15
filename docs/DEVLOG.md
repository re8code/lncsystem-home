# DEVLOG.md — 작업 이력

최신 항목이 위에 온다. 상세는 `report/`.

## 2026-12-16

- **v0.07 (mba)** — 저장소 이동 마무리: 옛 경로 의존성 점검(없음), Claude 이력 사본 보충 후 원본 삭제, 설정의 옛 경로 정리. `CHANGE_DEVICE.md` §4에 이력 이관 주의점 추가. 사이트 파일 변경 없음. 상세: `report/2026-12-16-move-repo-cleanup.md`

## 2026-12-15

- **v0.06 (mba)** — 저장소 위치를 `~/recode-ai/lncsystem-home` → `~/lncsys/lncsystem-home`으로 이동(사용자 지시). 문서의 경로 참조 수정. 사이트 파일 변경 없음. 상세: `report/2026-12-15-move-repo.md`

## 2026-12-09

- **v0.05 (mba)** — `lncsystem.co.kr` HTTPS: 리디렉트 전용 저장소 `re8code/lncsystem-co-kr` 생성·Pages, 가비아 포워딩 해지 → `.com`과 같은 DNS 레코드(ADR-013, ADR-012 대체). 상세: `report/2026-12-09-launch.md`
- **v0.03 (mba)** — **오픈.** `dev`→`main` 병합(사용자 지시), GitHub Pages 활성화·도메인·HTTPS 강제, 가비아 DNS 설정(A 4개 + www CNAME), `lncsystem.co.kr` 유동 포워딩(ADR-012), 전 페이지 OG 태그 보강(이미지 크기·alt·locale — 카카오톡 미리보기). 상세: `report/2026-12-09-launch.md`
- **v0.02 (mba)** — 사이트 제작(Phase 1). 한국어 6쪽+404, 영어 6쪽. Swiper 히어로·단계·장면 슬라이더, AOS, 캔버스 점 연결 배경, 애니메이션 SVG 4종, 글자 로고·파비콘·OG 이미지. CNAME·robots·sitemap. ARCHITECTURE ADR-010(메뉴·푸터 JS 주입)·ADR-011(CDN 실패 대비). 상세: `report/2026-12-09-site-build.md`
- **v0.01 (mba)** — 저장소 시작. 방향 논의 결과를 문서로 정리: PRD(목적·법정 공고 요건·회사 정보·페이지 구성·콘텐츠 원칙), ARCHITECTURE(기술 스택·ADR-001~009), DEV_PLAN(Phase 0~4), ACCOUNT_COST, CHANGE_DEVICE, `.gitignore`. `CLAUDE.md`에 프로젝트 개요·콘텐츠 원칙 절 추가. 상세: `report/2026-12-09-docs-setup.md`
