# CLAUDE.md

강림이 안내 사이트(Next.js 14 App Router, 정적). 페이지: `/`, `/intro`, `/changelog`, `/privacy`, `/terms`.

## 1. 연관 저장소

| 역할 | 경로 | 브랜치 |
| --- | --- | --- |
| 백엔드 (FastAPI 등) | `C:\Users\USER\Desktop\kangrimi\Backend-main` | `dev` |
| 프론트엔드 (Expo 앱) | `C:\Users\USER\Desktop\kangrimi\Frontend-master` | `dev` (없으면 `origin/HEAD` 기본 브랜치, 현재 `main`) |

각 저장소의 규칙은 그 저장소의 `AGENTS.md` / `CLAUDE.md` / `AGENT.md`를 먼저 읽는다.

## 2. 분석 지시 시 절차

사용자가 **"분석해줘", "legal 사이트에 반영해줘", "검토해줘"**(또는 비슷한 요청)라고 하면 아래를 수행한다.

1. **최신화** (두 저장소 모두)
   - `git -C <repo> status --short` → 커밋 안 된 변경이 있으면 **버리지 말고 멈춰서 사용자에게 알린다** (stash/reset 금지).
   - `git -C <repo> fetch origin` → `git -C <repo> checkout dev` → `git -C <repo> pull --ff-only`
   - `dev`가 없으면 기본 브랜치로 같은 작업. fast-forward가 안 되면 멈추고 보고한다.
2. **변경 범위 파악** — 아래 §4 "마지막 검토 기준 커밋" 이후 변경 위주로 본다.
   - `git -C <repo> log --no-merges --format='%h %ci %s' <기준>..HEAD`
   - `git -C <repo> diff --stat <기준>..HEAD` → 개인정보·약관에 영향 있는 파일만 상세 확인(§3 체크리스트).
   - 기준 커밋이 없으면 첫 검토이므로 전체를 분석한다.
3. **웹 문서와 대조** — `app/privacy/page.tsx`, `app/terms/page.tsx`(단일 원본. `docs/*.md`는 구버전 초안이라 기준으로 쓰지 않는다)와 비교해 불일치 표(문서 내용 / 실제 코드 근거 `파일:줄` / 수정안)를 만든다.
4. **반영**
   - 코드로 확인된 사실만 고친다. 코드로 확인 불가한 것(보관 기간, 실제 인프라, 위탁 계약)은 추측하지 말고 사용자에게 질문한다.
   - 내용이 바뀌면 공고일·시행일·방침 버전(§14)을 갱신한다. 개인정보 처리방침 §13 규칙상 **시행일은 공고일 + 7일 이상**, 이용자 권리의 중대한 변경은 **+30일 이상**.
   - 검증: `npx tsc --noEmit -p .`
5. **보고 및 기준 갱신**
   - 불일치 표, 수정한 내용, 사용자 확인이 필요한 항목을 한국어로 보고한다.
   - 반영을 마치면 §4 표의 기준 커밋을 이번에 분석한 HEAD로 갱신한다.

## 3. 법적 문서 체크리스트 (어디를 볼지)

| 확인 항목 | 백엔드 | 프론트엔드 | 웹 문서 조항 |
| --- | --- | --- | --- |
| 서버에 저장되는 정보·필드 | DB 모델/스키마, 라우터 요청 바디 | `api/*.ts` 전송 필드 | 방침 1-1, 2, 3 |
| 기기에만 저장되는 정보 | — | `app/providers/*`, AsyncStorage 키 | 방침 1-2 |
| 보관 기간·자동 삭제 | 스케줄러/정리 작업, 로그 설정 | — | 방침 4, 9 |
| 외부 서비스(위탁·국외 이전) | 사용하는 SDK·API(Firebase, Expo Push, AI 등), 호스팅 | `app.json` plugins, 외부 SDK | 방침 6, 7 |
| 앱 접근권한 | — | `app.json` permissions·infoPlist, 권한 요청 코드 | 방침 (접근권한 절) |
| 이용자 권리 행사 경로 | 삭제/해지 엔드포인트 | 더보기 메뉴 등 실제 화면 경로 | 방침 8 |
| 제공 기능 목록 | 라우터 목록 | `app/` 화면 목록 | 약관 1, 4조 |

## 4. 마지막 검토 기준 커밋

| 저장소 | 브랜치 | 커밋 | 검토일 |
| --- | --- | --- | --- |
| Backend-main | dev | `e398d0a` | 2026-11-15 |
| Frontend-master | main | `c476966` | 2026-11-15 |

## 5. 커밋 / 푸시

- 사용자가 명시적으로 지시하기 전에는 커밋·푸시하지 않는다.
- 메시지 형식은 기존 컨벤션 `type : 설명`(한국어). Claude/AI 관련 트레일러·문구를 넣지 않고 author를 바꾸지 않는다.
- Backend-main / Frontend-master에는 분석용 `fetch/checkout/pull` 외의 변경을 하지 않는다.
