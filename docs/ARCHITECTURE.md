# 구조

## 레이어와 의존 방향

```
pages  →  sections  →  components  →  content  →  lib
```

화살표 방향으로만 import 합니다. 역방향은 **린트가 막습니다**
(`eslint.config.js` 의 `no-restricted-imports`).

| 레이어        | 하는 일                                              | 할 수 없는 것                                                       |
| ------------- | ---------------------------------------------------- | ------------------------------------------------------------------- |
| `pages/`      | 섹션을 순서대로 배치하고 페이지 제목을 정한다        | 직접 마크업을 많이 쓰지 않는다                                      |
| `sections/`   | 한 화면 분량의 블록. 콘텐츠를 읽어 컴포넌트로 그린다 | 다른 페이지의 섹션을 import 하지 않는다 (공용은 `sections/shared/`) |
| `components/` | 재사용 가능한 UI. `layout/` 은 뼈대, `ui/` 는 부품   | 특정 페이지의 사정을 알지 않는다                                    |
| `content/`    | 사람이 읽는 모든 문구와 사실                         | **React 를 import 할 수 없다**                                      |
| `lib/`        | 순수 함수(링크 검증, CSP, 미정값 타입)               | **React·컴포넌트·CSS 를 import 할 수 없다**                         |

이 경계를 문장이 아니라 린트 규칙으로 둔 이유: 사람이 기억해야 하는 규칙은 반드시 무너집니다.

## 실제 파일 구조

```
talkmate/
├─ index.html                  메타 태그, 포스터 preload, #root
├─ vite.config.ts              빌드 설정 + CSP meta 주입 플러그인 + 테스트 설정
├─ vercel.json                 SPA rewrite + 보안 헤더
├─ eslint.config.js            레이어 경계와 보안 금지 규칙
├─ scripts/
│  └─ screenshot.py            CDP 캡처 + 가로 넘침 측정 (넘치면 종료 코드 1)
├─ public/
│  ├─ favicon.svg
│  ├─ robots.txt
│  └─ images/                  사진 14장 (webp) + 메인 포스터 1장 (jpg)
└─ src/
   ├─ main.tsx                 BrowserRouter 마운트
   ├─ App.tsx                  라우트 + 헤더/푸터/모바일 CTA
   ├─ pages/
   │  ├─ HomePage.tsx
   │  ├─ AboutPage.tsx
   │  ├─ SeasonsPage.tsx
   │  ├─ ContentsPage.tsx
   │  └─ NotFoundPage.tsx (+ .module.css)
   ├─ sections/
   │  ├─ home/      Hero · IntroSplit · CurriculumPreview · SeasonPreview · ExpressionAndMembers
   │  ├─ about/     AboutIntro · CurriculumDetail · RecruitInfo(+ApplyAndOrganizer)
   │  ├─ seasons/   SeasonOverview · ActivityShowcase · WeeklyFlow
   │  ├─ contents/  AttendanceBoard · WeeklyExpressions · MembersAndResources
   │  └─ shared/    MeritSection          (메인과 소개 페이지가 함께 쓴다)
   ├─ components/
   │  ├─ layout/    SiteHeader · SiteFooter · MobileCtaBar · PageHero · ClosingCta
   │  │             Section · SplitSection · ScrollToTop
   │  └─ ui/        Button · LinkButton · ExternalLink · Badge · Modal · LockedDialog
   │                SectionHeading · SettledText · ExpressionCard · ActivityGallery
   │                buttonClass · cardClass
   ├─ content/      site · nav · home · about · seasons · contents · expressions · images
   │                content.test.ts       (내용 무결성 테스트)
   ├─ lib/          safeUrl · csp · settled  (+ 각 테스트)
   ├─ hooks/        useBodyScrollLock · useDocumentTitle
   ├─ styles/       tokens.css · global.css
   └─ test/         setup.ts
```

## 페이지에 섹션이 놓이는 순서

메인(`/`)

1. `Hero` — 사진 + APPLY/QUESTION, 아래에 요약 카드 3장이 겹쳐 올라옴
2. `IntroSplit` — 사진 7 : 공감 목록 5 (좌우 2칸)
3. `CurriculumPreview` — 왼쪽 제목(고정) : 오른쪽 가로형 카드 3장
4. `MeritSection` — 어두운 밴드, 7 : 5 비대칭 카드 2장
5. `SeasonPreview` — 활동 사진 모자이크(첫 장 크게) + 기수 요약
6. `ExpressionAndMembers` — **한 행에 두 주제**: 이번 주 표현 / 회원이 쓰는 것들
7. `ClosingCta` — 사진 밴드 + 지원 버튼

표면(`paper` / `sunken` / `ink`)을 번갈아 두는 것이 스크롤 리듬을 만듭니다.
같은 표면을 세 번 이어 쓰면 페이지가 밋밋해집니다.

## 레이아웃 규칙 — '자동 생성된 템플릿'처럼 보이지 않게

이 프로젝트에서 가장 쉽게 되돌아가는 실수가 **모든 섹션을 '제목 → 그 아래 균등 카드'로
쌓는 것**입니다. 각각은 멀쩡하지만 모아 놓으면 AI가 찍어 낸 페이지처럼 보입니다.

| 쓰지 않는 것                             | 대신 쓰는 것                                                 |
| ---------------------------------------- | ------------------------------------------------------------ |
| 제목 아래 3등분·4등분 균등 그리드만 반복 | `SplitSection` 으로 좌우 비대칭(4:7, 7:5) 구성               |
| 사진을 전부 같은 크기 카드에 넣기        | 모자이크(첫 장 크게), 가로형 카드, 전면 배경 사진을 섞기     |
| 순서 있는 단계를 표나 균등 카드로        | 세로 타임라인(`WeeklyFlow`)                                  |
| 섹션마다 제목을 위에만                   | 긴 목록 옆에는 왼쪽에 제목을 세우고 `stickyLeft` 로 따라오게 |
| 블록을 칼같이 끊기                       | 히어로의 요약 카드처럼 다음 블록이 **걸쳐 올라오게**         |

**한 행에 두 주제**를 두는 구간이 페이지마다 하나씩 있습니다
(메인: 표현/회원, 소개: 지원 방법/운영진, 콘텐츠: 회원 전용/자료).
`SplitSection ratio="balanced"` 가 그 역할입니다.

## 새로 추가하는 법

### 섹션 추가

1. `src/sections/<page>/NewSection.tsx` 와 `NewSection.module.css` 를 만든다.
2. 문구는 `src/content/<page>.ts` 에 추가한다 — 컴포넌트에 한국어 문자열을 쓰지 않는다.
3. `Section` 컴포넌트로 감싼다(상하 여백과 표면을 직접 쓰지 않기 위해).
4. 제목은 `SectionHeading` 을 쓰고 `ariaLabelledBy` 로 섹션과 연결한다.
5. 해당 `src/pages/*.tsx` 에 한 줄 추가한다.

### 페이지 추가

1. `src/pages/NewPage.tsx` 를 만들고 `useDocumentTitle('이름', '설명')` 을 호출한다.
2. `src/App.tsx` 에 `<Route path="/new" element={<NewPage />} />` 를 추가한다.
3. `src/content/nav.ts` 에 메뉴 항목을 추가한다 — 여기에 넣어야 헤더/푸터 양쪽에 나온다.
4. `src/content/content.test.ts` 의 메뉴 테스트를 갱신한다.

## 라우팅

`BrowserRouter` 를 씁니다(해시 없는 깨끗한 주소). 정적 호스팅에서 `/about` 을 직접 열면
404 가 나므로 `vercel.json` 의 rewrite 가 모든 경로를 `index.html` 로 보냅니다.
다른 호스트로 옮긴다면 같은 설정을 반드시 해야 합니다 — 안 하면 **메인은 되는데 메뉴를 거치지 않고
들어온 주소만 깨지는** 증상이 납니다.

## 스타일

CSS Modules(`*.module.css`)만 씁니다. 전역 CSS 는 두 개뿐입니다.

- `tokens.css` — 색·간격·서체·그림자 변수
- `global.css` — 리셋, 배경 두 겹, 기본 요소, 유틸 4개(`.container`, `.visually-hidden`,
  `.skip-link`, `.mobile-cta-spacer`)

전역에 새 유틸을 추가하기 전에 컴포넌트로 만들 수 있는지 먼저 생각하세요.
