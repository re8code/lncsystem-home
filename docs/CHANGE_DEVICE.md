# CHANGE_DEVICE.md — 장비 이동 프로토콜

- 최초 작성: 2026-12-09
- 장비를 옮기면 다른 작업보다 이 절차를 먼저 진행하고, 끝나면 전체 문서 정합성을 확인한다 (`CLAUDE.md` 제1원칙).

- **저장소 위치: 모든 장비에서 `~/lncsys/lncsystem-home`** (2026-12-15 사용자 지시, 예전 `~/recode-ai/lncsystem-home`). `mba`는 이동 완료. 예전 위치에 있는 장비는 폴더째 `mv`로 옮기고 §4를 따른다.

## 1. 이동 전 (떠나는 장비)

- [ ] `git status` 깨끗함, 로컬에만 있는 커밋 없음 (`git log origin/dev..dev`).
- [ ] 진행 중인 내용이 저장소 문서(`DEVLOG.md`·`DEV_PLAN.md`·`report/`)에 있는지 확인. Claude 메모리에만 있는 내용은 옮겨 적는다.
- [ ] 테스트용으로 로그인한 계정이 있으면 정리한다 (현재 이 저장소는 외부 서비스 로그인이 필요 없다).

## 2. 이동 후 (새 장비)

- [ ] `~/lncsys/lncsystem-home`에 `git clone`한 뒤 **로컬 `dev` 브랜치 확인**, 없으면 `origin/dev`를 받아 `dev`로 체크아웃.
- [ ] `scutil --get ComputerName`으로 장비 확인 → 커밋 메시지의 장비명(§5) 결정.
- [ ] `gh auth status` — push 권한 확인.
- [ ] 로컬 미리보기: `python3 -m http.server` 로 띄워 `/index.html`·`/en/index.html` 이 열리는지 확인.

## 3. git에 없는 값 (gitignore 대상)

| 항목 | 내용 | 새 장비에서 |
|---|---|---|
| `.DS_Store` | macOS 파일 | 필요 없음 |

- **비밀값·환경 변수 없음.** 이 사이트는 서버·API 키를 쓰지 않는다. 생기면 여기에 키 이름만 적는다(값은 적지 않는다 — 공개 저장소).

## 4. 저장소 밖 상태

- Claude Code는 절대경로를 키로 세션 이력·메모리를 보관한다(`~/.claude/projects/-Users-won-lncsys-lncsystem-home/`). 경로가 바뀌면 `~/recode-ai/home/docs/CHANGE_DEVICE.md` §3~4의 이관 절차를 따른다.
  - 이동을 실행한 세션의 기록은 종료할 때까지 옛 경로 폴더에 이어서 쌓인다. **세션을 종료한 뒤 새 경로의 첫 세션에서** 원본으로 사본을 다시 덮어 일치를 확인하고, 그다음에 옛 폴더를 지운다.
  - `~/.claude.json`(`projects`·`githubRepoPaths`)과 `~/.claude/history.jsonl`(`project`)의 옛 경로도 함께 정리한다.
- 형제 저장소 참조: 이 저장소 문서는 `../corpsetup`을 근거로 가리킨다. 새 장비에도 같은 상위 폴더(`~/lncsys/`)에 두는 것을 권장한다.

## 5. 장비명

| 장비명 | 장비 |
|---|---|
| `mini` | Mac mini |
| `imac` | iMac |
| `mba` | MacBook Air |

## 6. 점검 스크립트

- `scripts/check-device.sh`는 아직 없다. 첫 장비 이동 때 작성한다(`DEV_PLAN.md` P4-5).
