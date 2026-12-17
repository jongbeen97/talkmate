# 기여 가이드

## 어떤 작업에 어떤 파일을 여는가

| 작업                               | 여는 파일                                         | 주의                                                       |
| ---------------------------------- | ------------------------------------------------- | ---------------------------------------------------------- |
| 모집 일정·지원 폼 주소·연락처 수정 | `src/content/site.ts`                             | 호스트가 바뀌면 `src/lib/safeUrl.ts` 의 허용 목록도 함께   |
| 메인 문구 수정                     | `src/content/home.ts`                             | 사실(일정·기간)은 여기 쓰지 말고 `site.ts` 에서 가져옵니다 |
| 커리큘럼 / MERIT 수정              | `src/content/about.ts`                            | 개수가 바뀌면 `src/content/content.test.ts` 도 함께        |
| 활동 사진 교체                     | `public/images/` + `src/content/seasons.ts`       | 교체 후 `isPlaceholder: false`                             |
| 이번 주 표현 추가                  | `src/content/expressions.ts`                      | 배열 **맨 앞**이 이번 주 표현입니다                        |
| 출석 도장판 칸 수 변경             | `src/content/contents.ts` + 테스트                | 기본 12칸 = 3개월 × 매주                                   |
| 색·글꼴·간격 변경                  | `src/styles/tokens.css`                           | 컴포넌트 CSS 에 색상 리터럴 금지                           |
| 새 섹션                            | `src/sections/<page>/`                            | CSS Modules 파일을 같은 폴더에                             |
| 새 페이지                          | `src/pages/`, `src/App.tsx`, `src/content/nav.ts` | 세 곳 모두 고쳐야 메뉴에 뜹니다                            |
| 보안 정책 변경                     | `src/lib/csp.ts` **와** `vercel.json`             | 한쪽만 고치면 테스트가 실패합니다                          |

## 작업 순서

```bash
npm run dev        # 고치면서 확인
npm run verify     # 끝났으면 전체 게이트
```

레이아웃을 건드렸다면 눈으로만 확인하지 말고 측정합니다.

```bash
npm run build && npm run preview     # 별도 터미널
python scripts/screenshot.py         # .shots/ 에 12장 + 넘침 측정, 넘치면 종료 코드 1
```

## 커밋 메시지

`<type>: <한국어 요약>` 형식을 씁니다. type 은 영어 그대로 둡니다.

| type       | 쓰는 경우                          |
| ---------- | ---------------------------------- |
| `feat`     | 새 기능·섹션·페이지                |
| `fix`      | 버그 수정                          |
| `content`  | 문구·사진·일정 등 내용만 변경      |
| `style`    | 보이는 모양만 변경(로직 변화 없음) |
| `refactor` | 동작은 그대로, 구조만 변경         |
| `docs`     | 문서만 변경                        |
| `test`     | 테스트만 변경                      |
| `chore`    | 설정·의존성                        |

예시

```
content: 2기 모집 일정과 활동 사진 5장 교체
fix: 모바일 자료 목록에서 받기 버튼이 아이콘 아래로 새던 문제
feat: 콘텐츠 페이지에 출석 도장판 추가
```

보안과 관련된 변경(허용 호스트 추가, CSP 수정)은 **왜 필요한지**를 커밋 메시지 본문에 적고,
테스트에 통과 케이스와 거절 케이스를 모두 추가합니다.

## 리뷰 전 체크리스트

- [ ] `npm run verify` 통과 (실제 출력 확인)
- [ ] 새 문구가 전부 `src/content/` 에 있는가
- [ ] 선택적 prop 을 `?: T | undefined` 로 선언했는가
- [ ] 390 / 768 / 1440 에서 가로 넘침이 없는가
- [ ] 키보드 Tab 으로 모든 버튼에 닿고, 포커스 테두리가 보이는가
- [ ] 외부 링크가 `ExternalLink` 를 거치는가
