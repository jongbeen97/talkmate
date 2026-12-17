---
name: add-section
description: Use when adding a page section. Layer rules, surface rhythm.
---

# 섹션 추가

## 순서

1. **문구부터.** `src/content/<page>.ts` 에 추가합니다. 컴포넌트에 한국어 문자열을 쓰지 않습니다.
2. `src/sections/<page>/NewSection.tsx` 와 `NewSection.module.css` 를 만듭니다.
   - 여러 페이지가 함께 쓸 섹션이면 `src/sections/shared/` 에 둡니다.
3. `Section` 으로 감쌉니다 — 상하 여백과 표면을 직접 쓰지 않습니다.
4. 제목은 `SectionHeading`, 섹션과는 `ariaLabelledBy` + `id` 로 연결합니다.
5. 해당 `src/pages/*.tsx` 에 한 줄 추가합니다.

## 표면 리듬

`paper` → `sunken` → `ink` 를 번갈아 씁니다.
**같은 표면이 세 번 연속되면 페이지가 밋밋해집니다.** `ink` 는 한 페이지에 1–2회만.

## 자주 터지는 레이아웃 함정

| 증상                              | 원인                                             | 처치                                                       |
| --------------------------------- | ------------------------------------------------ | ---------------------------------------------------------- |
| 블록 전체가 40px 안쪽으로 들어감  | `<ul>`/`<ol>` 기본 `padding-inline-start`        | 전역에서 0 으로 두었지만, 직접 `padding` 을 주는 경우 주의 |
| 모바일에서 제목 아래 빈 띠        | `min-height: 2lh` 가 1단 레이아웃에도 적용됨     | 높이 맞추기는 **나란히 놓이는 브레이크포인트 안에서만**    |
| 2열 그리드에서 항목이 왼쪽으로 샘 | 자식에 `grid-column` 이 없음                     | 모든 자식에 열을 지정하거나 좁은 폭에서 1열로              |
| 마지막 항목이 혼자 줄바꿈         | `display: contents` 로 승격된 자식까지 세지 않음 | 열 수를 실제 자식 수에 맞춤                                |
| 제목 아래 선이 두 줄              | 헤더의 `border-bottom` + 첫 자식의 `border-top`  | 구분선은 한 쪽만                                           |

## 선택적 prop

`exactOptionalPropertyTypes` 때문에 **모든 선택적 prop 을 `?: T | undefined`** 로 선언합니다.
값을 넘길 때는 `{...(x === undefined ? {} : { x })}` 형태를 씁니다.

## 끝내기 전에

```bash
npm run verify
npm run build && npm run preview     # 별도 터미널
python scripts/screenshot.py         # 390 / 768 / 1440, 넘치면 종료 코드 1
```

스크린샷을 눈으로만 보지 말고, 나란히 놓여야 하는 요소의 좌표를 직접 재서 숫자로 확인하세요.

```js
[...document.querySelectorAll(sel)].map((e) => {
  const b = e.getBoundingClientRect();
  return { t: Math.round(b.top), l: Math.round(b.left), r: Math.round(b.right) };
});
```
