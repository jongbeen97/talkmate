# TALK MATE 공식 웹사이트

영어 회화 문화 동아리 **TALK MATE** 의 공식 웹사이트입니다.
React 19 + TypeScript + Vite 로 만든 정적 사이트이고, 서버나 데이터베이스가 없습니다.

> 오늘의 대화가 내일의 영어 실력으로 — 매주 금요일 18시, 서울.

## 빠른 시작

```bash
npm install      # 처음 한 번
npm run dev      # 개발 서버 (http://localhost:5173)
```

## 명령어

| 명령                 | 하는 일                             | 언제 쓰나                               |
| -------------------- | ----------------------------------- | --------------------------------------- |
| `npm run dev`        | 개발 서버를 띄운다                  | 내용을 고치면서 바로 확인할 때          |
| `npm run build`      | 배포용 파일을 `dist/` 에 만든다     | 배포 직전                               |
| `npm run preview`    | 만들어진 `dist/` 를 실제처럼 띄운다 | **보안 정책(CSP) 확인은 여기서만 가능** |
| `npm run lint`       | 코드 규칙 위반을 찾는다             | 코드를 고친 뒤                          |
| `npm run typecheck`  | 타입 오류를 찾는다                  | 코드를 고친 뒤                          |
| `npm run test`       | 테스트를 돌린다                     | 내용/코드를 고친 뒤                     |
| `npm run format`     | 코드 모양을 자동 정리한다           | 커밋 전                                 |
| **`npm run verify`** | **위 전부를 순서대로 돌린다**       | **커밋/배포 전 반드시**                 |

`npm run verify` 가 통과하지 못하면 배포하지 않습니다. 이것이 '완료'의 정의입니다.

## 내용만 고치고 싶다면

코드를 몰라도 고칠 수 있습니다. 전부 `src/content/` 안에 있습니다.

| 고치고 싶은 것                                      | 파일                         |
| --------------------------------------------------- | ---------------------------- |
| 동아리 이름, 모집 일정, 지원 폼 주소, 운영진 연락처 | `src/content/site.ts`        |
| 메인 페이지 문구                                    | `src/content/home.ts`        |
| 소개글, 커리큘럼, MERIT                             | `src/content/about.ts`       |
| 기수 정보, **활동 사진**                            | `src/content/seasons.ts`     |
| 출석 도장판, 회원 전용 항목, 자료 목록              | `src/content/contents.ts`    |
| **이번 주 영어 표현**                               | `src/content/expressions.ts` |
| 사진 경로와 설명                                    | `src/content/images.ts`      |

자세한 절차는 **[docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)** 를 보세요. 비개발자를 위해 쓴 문서입니다.

## 문서

| 문서                                                 | 읽을 사람                                 |
| ---------------------------------------------------- | ----------------------------------------- |
| [docs/VIBE_CODING.md](docs/VIBE_CODING.md)           | **코드를 몰라도 AI에게 시켜 고치려는 분** |
| [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)       | 문구·사진·일정을 직접 고치는 운영진       |
| [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md)       | 이 사이트가 무엇이고 왜 이렇게 만들었는지 |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)         | 코드를 고치는 사람                        |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)       | 색·글꼴·간격을 건드리는 사람              |
| [docs/CODING_STANDARDS.md](docs/CODING_STANDARDS.md) | 코드를 추가하는 사람                      |
| [docs/SECURITY.md](docs/SECURITY.md)                 | 외부 링크·보안 정책을 바꾸는 사람         |
| [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md)       | 마크업을 고치는 사람                      |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)             | 배포하는 사람                             |
| [CONTRIBUTING.md](CONTRIBUTING.md)                   | 어떤 작업에 어떤 파일을 여는지            |
| [CLAUDE.md](CLAUDE.md)                               | AI 에이전트(Claude Code 등)               |

## 아직 정해지지 않은 것

화면에 **'곧 공개'** 라는 점선 배지로 표시됩니다. 지금 남아 있는 항목:

| 항목               | 어디             | 정하려면                                                                                                              |
| ------------------ | ---------------- | --------------------------------------------------------------------------------------------------------------------- |
| 1기 누적 모임 횟수 | 기수 활동 페이지 | 운영진이 1기 모임 기록을 세어 `src/content/seasons.ts` 의 해당 `pending(...)` 을 `decided('6회')` 처럼 바꾸면 됩니다  |
| 활동 사진 3장      | 기수 활동 페이지 | 지금은 운영진이 선택한 편집 예시 이미지입니다. 실제 사진으로 바꾼 뒤 `isPlaceholder: false` 로 내리면 '예시 사진' 배지가 사라집니다 |

## 알아 둘 것

- **개인정보를 수집하지 않습니다.** 지원서는 구글 폼, 문의는 카카오 오픈채팅으로 나갑니다.
  쿠키·접속 분석·웹 스토리지를 쓰지 않으므로 동의 배너도 필요 없습니다.
- **출석 도장판은 체험용입니다.** 아무것도 저장하지 않아 새로고침하면 비워집니다.
- **회원 전용 페이지와 자료 다운로드는 일부러 열리지 않습니다.** 누르면 회원가입 안내가 뜹니다.
  이유는 [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md) 의 "왜 잠겨 있나" 를 보세요.
