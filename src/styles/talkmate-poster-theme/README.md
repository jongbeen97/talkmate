# TALK MATE 포스터 테마

디자이너가 보내 준 포스터 테마 묶음(대상: https://talkmate-tau.vercel.app/)을 이 저장소 구조에
맞게 옮겨 둔 폴더입니다.

| 파일                 | 내용                                                                |
| -------------------- | ------------------------------------------------------------------- |
| `talkmate-brand.css` | 주아체 `@font-face`. `src/main.tsx` 에서 `global.css` 다음에 불러옴 |
| `Jua-Regular.woff2`  | 실제로 화면에 쓰는 파일(약 360KB). ttf 를 woff2 로 압축만 바꾼 것   |
| `Jua-Regular.ttf`    | 원본 서체 파일(약 2MB). 번들에는 들어가지 않음                      |
| `OFL-Jua.txt`        | 주아체 라이선스(SIL OFL 1.1). **서체 파일과 항상 함께 둘 것**       |

원래 테마 CSS 의 나머지 규칙은 다음으로 옮겼습니다.

- 색·모서리·그림자 → `src/styles/tokens.css`
- 헤더 → `src/components/layout/SiteHeader.module.css`
- 메인 히어로 → `src/sections/home/Hero.module.css`
- 포스터 그림 → `public/images/talkmate-poster.jpg`, 대체 텍스트는 `src/content/images.ts` 의
  `heroPoster` (CSS 배경이 아니라 `<img>` 로 넣어 스크린리더가 읽을 수 있게 했습니다)

구글 폼·오픈채팅 링크, 메뉴, 출석 도장판은 기존 코드를 그대로 씁니다.
배포 전에는 `/`, `/about`, `/seasons`, `/contents` 네 페이지를 확인합니다.
