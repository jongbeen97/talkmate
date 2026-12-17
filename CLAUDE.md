# CLAUDE.md — AI 에이전트를 위한 절대 규칙

이 저장소에서 작업하는 AI 에이전트는 아래를 지킵니다. 여기 적힌 규칙은 `eslint.config.js` 에
실제로 강제되어 있습니다. 규칙과 린트가 어긋나면 그것은 버그이니 둘 다 고치세요.

## 하지 말 것

1. **`src/content/` 밖에 사람이 읽는 문구를 쓰지 않는다.** 컴포넌트 안의 한국어 문자열은
   운영진이 찾을 수 없습니다. 모든 카피는 `src/content/*.ts` 에 둡니다.
2. **`<a target="_blank">` 를 직접 쓰지 않는다.** 외부 링크는 전부
   `components/ui/ExternalLink` 를 거칩니다. 이 컴포넌트만이 허용 호스트를 검사합니다.
   (`grep -rn 'target="_blank"' src/ --include=*.tsx` 결과가 ExternalLink.tsx 한 줄이어야 합니다.)
3. **`localStorage` / `sessionStorage` / `document.cookie` 를 쓰지 않는다.** 개인정보를 저장하지
   않는 것이 이 사이트의 설계 전제입니다. 출석 도장판이 새로고침에 사라지는 것은 의도입니다.
4. **`dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function` 금지.**
5. **`eslint-disable` 주석을 달지 않는다.** 규칙을 못 지키겠으면 규칙을 고치고 이유를 커밋에 씁니다.
6. **색상 리터럴(`#rrggbb`)을 컴포넌트 CSS 에 쓰지 않는다.** `src/styles/tokens.css` 의 토큰만 씁니다.
7. **섹션 번호(`01`, `02`)를 UI 레이블로 쓰지 않는다.** 번호를 붙이는 순간 모집 페이지가
   제출 서류처럼 읽힙니다. 무엇에 대한 섹션인지를 단어로 적습니다.
8. **모든 섹션을 '제목 → 균등 카드 그리드'로 만들지 않는다.** 각각은 멀쩡해도 모아 놓으면
   자동 생성된 템플릿처럼 보입니다. `SplitSection`(비대칭 2칸), 모자이크 갤러리, 세로
   타임라인, 걸쳐 올라오는 블록을 섞습니다. 자세한 목록은 `docs/ARCHITECTURE.md` 의
   "레이아웃 규칙".
9. **`npm run verify` 를 돌리지 않고 완료라고 말하지 않는다.** 실제 출력의 숫자를 보고합니다.

## 반드시 할 것

1. **의존 방향은 한 방향입니다**: `pages → sections → components → content → lib`.
   `src/content/**` 와 `src/lib/**` 는 React 와 컴포넌트를 import 할 수 없습니다(린트가 막습니다).
2. **선택적 prop 은 `?: T | undefined` 로 선언합니다.** `exactOptionalPropertyTypes` 가 켜져 있어
   `?: T` 만으로는 CSS Modules 값을 넘길 때 타입 오류가 납니다.
3. **아직 정해지지 않은 값은 `pending('무엇이 정해져야 하는지')`** 로 둡니다. 빈 문자열이나
   `'미정'` 문자열을 쓰지 않습니다.
4. **한글 본문에는 `word-break: keep-all`** 과 `line-height: 1.7~1.8` 을 씁니다(전역에 적용되어
   있으니 새 블록에서 덮어쓰지 마세요).
5. **레이아웃 불만은 눈이 아니라 좌표로 고칩니다.** `python scripts/screenshot.py` 로 3개
   뷰포트를 찍고 넘침을 측정합니다. 고친 뒤 같은 측정을 다시 해 숫자로 보고합니다.
6. **CSP 를 바꾸면 두 곳을 같이 고칩니다**: `src/lib/csp.ts` 와 `vercel.json`.
   테스트(`src/lib/csp.test.ts`)가 두 값을 비교하므로 한쪽만 고치면 실패합니다.
7. **답변은 한국어로.** 프로젝트 문서도 한국어로 씁니다(코드 식별자와 파일명은 영어).

## 자주 하는 작업

| 하고 싶은 것   | 여는 파일                                                                                       |
| -------------- | ----------------------------------------------------------------------------------------------- |
| 문구 수정      | `src/content/*.ts`                                                                              |
| 새 섹션 추가   | `src/sections/<page>/NewSection.tsx` + 같은 폴더의 `.module.css`, 그리고 해당 `src/pages/*.tsx` |
| 새 페이지 추가 | `src/pages/`, `src/App.tsx` 의 `<Route>`, `src/content/nav.ts`                                  |
| 색·간격 변경   | `src/styles/tokens.css` (+ `docs/DESIGN_SYSTEM.md` 갱신)                                        |
| 외부 링크 추가 | `src/content/site.ts` + `src/lib/safeUrl.ts` 의 허용 목록 + 테스트 양쪽(통과/거절)              |

## 확인 명령

```bash
npm run verify                                   # 전체 게이트
python scripts/screenshot.py                     # 390/768/1440 캡처 + 넘침 측정 (preview 실행 중일 때)
grep -rn 'target="_blank"' src/ --include=*.tsx  # ExternalLink.tsx 한 곳만 나와야 함
grep -rn 'eslint-disable' src/                   # 결과가 없어야 함
```
