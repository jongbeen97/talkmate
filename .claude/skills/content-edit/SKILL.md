---
name: content-edit
description: Use when editing site copy, photos, schedule. Content layer only.
---

# 내용 수정

문구·사진·일정·링크를 고치는 작업. **`src/content/` 밖을 건드리지 않는 것이 성공 조건입니다.**

## 어디를 여는가

| 요청                              | 파일                         |
| --------------------------------- | ---------------------------- |
| 일정·기간·지원 폼·오픈채팅·운영진 | `src/content/site.ts`        |
| 메인 문구                         | `src/content/home.ts`        |
| 소개·커리큘럼·MERIT               | `src/content/about.ts`       |
| 기수·활동 사진                    | `src/content/seasons.ts`     |
| 출석판·회원 전용·자료 목록        | `src/content/contents.ts`    |
| 주간 영어 표현                    | `src/content/expressions.ts` |
| 사진 경로·대체 텍스트             | `src/content/images.ts`      |
| 메뉴 이름                         | `src/content/nav.ts`         |

## 규칙

1. **사실은 `site.ts` 한 곳에만.** 다른 파일에서 일정이나 기간을 다시 적지 마세요 —
   한쪽만 고쳐져서 페이지끼리 다른 말을 하게 됩니다.
2. **아직 안 정해진 값은 `pending('무엇이 정해져야 하는지')`.** 빈 문자열이나 `'미정'` 금지.
   정해졌으면 `decided('값')`.
3. **활동 사진은 4~5장.** 실제 사진으로 교체했으면 `isPlaceholder: false` 로 내리세요.
4. **이번 주 표현은 배열 맨 앞.** 새 표현은 앞에 추가하고 `id` 가 겹치지 않게 하세요.
5. **외부 주소의 호스트가 바뀌면** `src/lib/safeUrl.ts` 의 허용 목록과 테스트도 함께 고쳐야 합니다
   (보안 결정이므로 커밋 메시지에 이유를 적습니다).
6. 줄바꿈은 `\n` 을 쓰고, 컴포넌트에 `<br>` 을 넣지 마세요.

## 끝내기 전에

```bash
npm run verify
```

개수 약속(커리큘럼 3 / MERIT 2 / 사진 4–5 / 도장 12칸)을 바꿨다면
`src/content/content.test.ts` 도 함께 고치고, 왜 바꿨는지 커밋에 적으세요.

커밋 메시지는 `content: ...` 로 시작합니다.
