# 코딩 규칙

## TypeScript 설정에서 켜 둔 것과 그 이유

`tsconfig.app.json` 은 주석을 쓸 수 없으므로(쓰기 도구가 엄격한 JSON 만 허용) 여기에 적습니다.

| 옵션                                    | 왜 켰나                                                                                                               |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `strict`                                | 기본                                                                                                                  |
| `noUncheckedIndexedAccess`              | `arr[0]` 과 `obj[key]` 가 `T \| undefined` 가 됩니다. 배열 첫 항목을 그냥 쓰다가 터지는 사고를 컴파일 시점에 잡습니다 |
| `exactOptionalPropertyTypes`            | '속성이 없음'과 '속성이 undefined 임'을 구분합니다. 아래 주의사항 참고                                                |
| `noImplicitOverride`                    | 의도하지 않은 덮어쓰기 방지                                                                                           |
| `noFallthroughCasesInSwitch`            | switch 의 break 누락 방지                                                                                             |
| `noUnusedLocals` / `noUnusedParameters` | 지우다 만 코드가 남지 않게                                                                                            |
| `noImplicitReturns`                     | 어떤 분기에서는 값을 돌려주고 어떤 분기에서는 안 돌려주는 함수 방지                                                   |
| `verbatimModuleSyntax`                  | `import type` 을 명시하게 해서 번들에 타입만 남는 import 가 안 생기게                                                 |
| `erasableSyntaxOnly`                    | 런타임 동작이 있는 TS 전용 문법(enum, 파라미터 프로퍼티) 금지 — 표준 JS 로만 지워지게                                 |
| `noEmit` + 프로젝트 참조                | 빌드는 Vite 가, 타입 검사는 `tsc -b` 가 합니다                                                                        |

## 반드시 지키는 작성 규칙

### 1. 선택적 prop 은 `?: T | undefined`

```tsx
interface BadgeProps {
  readonly children: ReactNode;
  readonly tone?: BadgeTone | undefined; // ← '| undefined' 가 필요합니다
  readonly className?: string | undefined;
}
```

`exactOptionalPropertyTypes` 때문입니다. CSS Modules 값(`styles.foo`)은
`noUncheckedIndexedAccess` 에 의해 `string | undefined` 인데, 이를 `className?: string` 에
넘기면 타입 오류(TS2375)가 납니다. 오류 메시지는 prop 이름만 말하고 원인을 말해 주지 않아서
CSS Modules 문제로 오해하기 쉽습니다. **처음부터 모든 선택적 prop 에 `| undefined` 를 붙이세요.**

### 2. 선택적 속성은 전개로 넘깁니다

```tsx
{...(id === undefined ? {} : { id })}
```

`id={id}` 로 넘기면 "속성이 있는데 값이 undefined" 가 되어 위와 같은 이유로 막힙니다.

### 3. 인덱스 접근은 변수에 담고 확인한 뒤 씁니다

```ts
const first = focusables[0];
if (first === undefined) return;
first.focus();
```

### 4. 루트 마운트에 `!` 를 쓰지 않습니다

```tsx
const rootElement = document.getElementById('root');
if (rootElement === null) {
  throw new Error('index.html 에 <div id="root"> 가 없습니다.');
}
```

`!` 는 "왜 null 일 수 없는지"를 지웁니다. 던진 메시지는 HTML 을 깨뜨린 사람의 콘솔에 남습니다.

### 5. effect 안에서 setState 하지 않습니다

모달의 체크박스 상태를 effect 로 되돌리는 대신, 모달이 닫힐 때 내용 컴포넌트가 통째로
언마운트되도록 구조를 나눴습니다(`LockedDialog` → `LockedDialogBody`).
`react-hooks/set-state-in-effect` 린트가 이것을 강제합니다.

### 6. 클래스 조합은 한 곳에서

버튼은 `<button>`, `<Link>`, `<a>` 세 가지 요소로 나타나지만 모양은 같아야 합니다.
그래서 `buttonClass()` 하나가 모양을 책임지고, 요소 선택만 각 컴포넌트가 합니다.
**분기마다 클래스를 따로 조합하면 같은 버튼이 두 가지 크기로 렌더되는 버그가 납니다.**

## 이름 짓기

| 대상          | 규칙                | 예                                   |
| ------------- | ------------------- | ------------------------------------ |
| 컴포넌트 파일 | PascalCase          | `SiteHeader.tsx`                     |
| 훅·유틸       | camelCase           | `useDocumentTitle.ts`, `safeUrl.ts`  |
| 콘텐츠 파일   | 소문자              | `site.ts`, `expressions.ts`          |
| CSS 클래스    | camelCase           | `.cardTitle`, `.progressFill`        |
| 콘텐츠의 id   | 케밥케이스 + 접두어 | `exp-let-me-circle-back`, `photo-01` |

## 주석은 무엇을 쓰는가

**무엇을 하는지는 쓰지 않습니다. 왜 그렇게 했는지, 그리고 무엇을 하면 안 되는지를 씁니다.**

```css
/* 나란히 놓였을 때만 제목 높이를 맞춘다.
   한 줄로 쌓이는 모바일에서 이 규칙을 적용하면 짧은 제목 아래로 빈 띠가 생긴다. */
```

이 저장소의 주석 대부분은 '다음 사람이 되돌리려 할 결정'에 붙어 있습니다.

## 테스트는 무엇을 쓰는가

UI 스냅샷은 쓰지 않습니다 — 문구를 고칠 때마다 깨지고, 깨져도 아무도 신경 쓰지 않는 것을
검사하기 때문입니다. 대신 세 가지만 검사합니다.

1. **보안 검증기** (`src/lib/safeUrl.test.ts`) — 막아야 하는 URL 모양마다 한 줄씩.
2. **콘텐츠 무결성** (`src/content/content.test.ts`) — 비개발자가 고치는 영역이라
   id 중복, 개수 약속(커리큘럼 3 / MERIT 2 / 사진 4–5 / 도장 12칸), 사진 파일 존재,
   대체 텍스트 유무를 검사합니다. 실패 메시지에 '왜 그래야 하는지'를 적어 두었습니다.
3. **설정 일치** (`src/lib/csp.test.ts`) — 두 번 적어야 하는 값(CSP)이 어긋나지 않는지.

추가로 사용자가 직접 조작하는 두 기능만 동작 테스트가 있습니다
(`AttendanceBoard.test.tsx`, `LockedDialog.test.tsx`).

## 금지 목록 (린트가 강제)

`dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`, `document.cookie`,
`localStorage`, `sessionStorage`, 앱 코드에서의 Node 모듈 import, `eslint-disable`.
각 규칙의 메시지에 이유와 문서 경로가 적혀 있습니다 — "금지"만 적힌 규칙은 다음 사람이 끄기 때문입니다.
