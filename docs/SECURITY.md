# 보안

"프런트엔드일 뿐"이라는 말은 이 문서를 건너뛸 이유가 되지 않습니다.
프런트엔드에서**만** 일어나는 사고가 있고, 그중 가장 큰 것은 XSS 가 아닙니다.

## 위협 모델

| 위협                            | 이 사이트에서의 모습                                                                          | 대응                                               |
| ------------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| **바깥으로 나가는 링크가 바뀜** | 지원 폼 주소 한 글자가 틀리거나 누군가 바꿔치기하면, 지원자가 남의 페이지에 개인정보를 적는다 | 허용 목록 검증 + 실패 시 링크를 만들지 않음        |
| 스크립트 주입                   | 외부 입력을 렌더링하지 않으므로 경로가 거의 없음                                              | CSP `script-src 'self'` + 위험 API 린트 금지       |
| 개인정보 유출                   | **애초에 수집하지 않음**                                                                      | 폼·쿠키·분석·웹 스토리지 전부 없음                 |
| 클릭재킹                        | 다른 사이트가 우리 페이지를 iframe 에 넣어 지원 버튼을 덮음                                   | `frame-ancestors 'none'` + `X-Frame-Options: DENY` |
| 빌드 변수 노출                  | `VITE_*` 값은 번들에 그대로 박힘                                                              | 현재 사용하지 않음. 추가하지 말 것                 |

## 1. 개인정보를 수집하지 않는다 (가장 중요한 결정)

지원 접수는 구글 폼, 문의는 카카오 오픈채팅으로 넘깁니다. 우리가 직접 받으면
수집·전송·보관·파기 의무가 생기고, 동아리 사이트가 감당할 범위를 벗어납니다.

그 결과로 쿠키·접속 분석·웹 스토리지를 쓰지 않고, 동의 배너도 필요 없습니다.
이 사실은 푸터에 적혀 있습니다. **이 전제를 깨는 변경(로그인, 폼, 분석 도구)은
이 문서를 먼저 고친 다음에 해야 합니다.**

## 2. 외부 링크는 한 곳으로만 나간다

```ts
// src/lib/safeUrl.ts
export const ALLOWED_EXTERNAL_HOSTS = ['forms.gle', 'docs.google.com', 'open.kakao.com'];
```

`toSafeExternalUrl()` 이 막는 것:

- `javascript:` / `data:` / `http:` → **https 만 통과**
- `https://attacker@forms.gle/...` → 자격증명이 박힌 URL
- `notforms.gle`, `forms.gle.evil.com` → 호스트 비교를 문자열 포함으로 하면 뚫리는 모양

비교가 `host === allowed || host.endsWith('.' + allowed)` 인 것은 의도적입니다.
`includes()` 나 `endsWith(allowed)` 만 쓰면 위 두 가지가 통과합니다.

### 통로는 하나

모든 외부 링크는 `components/ui/ExternalLink` 를 거칩니다. 이 컴포넌트만

- 검증기를 호출하고,
- `rel="noopener noreferrer"` 를 항상 붙이고,
- 스크린리더에 "새 창에서 열림"을 알립니다.

**React 는 `href` 를 검사해 주지 않습니다.** 그래서 어디서든 `<a href={값} target="_blank">`
를 직접 쓰면 검증을 통째로 우회하는 구멍이 됩니다.

```bash
grep -rn 'target="_blank"' src/ --include=*.tsx   # ExternalLink.tsx 한 곳만 나와야 함
grep -rn 'import.meta.env' src/                   # 현재 결과 없음 (환경 변수 미사용)
grep -rn 'eslint-disable' src/                    # 결과가 없어야 함
```

### 검증 실패 시 동작: 링크를 만들지 않는다

주소가 통과하지 못하면 `<a>` 대신 점선 밑줄이 그어진 글자만 남습니다.
**잘못된 주소로 지원자를 보내느니 링크가 없는 편이 낫습니다.**

허용 호스트를 넓히는 것은 보안 결정입니다. 커밋 메시지에 이유를 적고,
테스트에 **통과 케이스와 거절 케이스를 모두** 추가하세요.

## 3. CSP 는 한 곳에서 정의하고 두 곳에서 쓴다

정의: `src/lib/csp.ts`
사용 1: `vite.config.ts` 의 `injectCspMeta` 플러그인 → `dist/index.html` 의 `<meta>`
사용 2: `vercel.json` 의 응답 헤더

```
default-src 'self'; base-uri 'self'; script-src 'self';
style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://fonts.googleapis.com;
font-src 'self' https://cdn.jsdelivr.net https://fonts.gstatic.com data:;
img-src 'self' data:; connect-src 'self'; object-src 'none';
frame-ancestors 'none'; form-action 'none'; upgrade-insecure-requests
```

- `style-src` 에 `'unsafe-inline'` 이 있는 것은 현실적인 타협입니다.
  **`script-src` 에는 절대 넣지 않습니다** — 주입의 피해 범위를 제한하는 것이 바로 이 한 줄입니다.
- `form-action 'none'` — 이 사이트에는 자체 폼이 없으므로 맞습니다.
- meta 태그는 헤더를 못 쓰는 호스트를 위해, 헤더는 meta 가 못 하는 것(`frame-ancestors`)을 위해.
  둘 다 두고, **테스트가 두 사본의 일치를 확인합니다**(`src/lib/csp.test.ts`).

### 개발 서버에는 운영 CSP 를 적용하지 않습니다

HMR 이 인라인 스크립트와 웹소켓을 쓰기 때문에 적용하면 개발이 불가능합니다
(`apply: 'build'`). 그래서 **CSP 문제는 `npm run build && npm run preview` 에서만 보입니다.**
서체 CDN 이나 이미지 출처를 바꿨다면 반드시 preview 에서 콘솔을 확인하세요.

## 4. 환경 변수

현재 사용하지 않습니다. 추가해야 한다면:

- `VITE_` 로 시작하는 값은 **번들에 그대로 박혀 누구나 볼 수 있습니다.** 비밀을 넣지 마세요.
- 읽는 곳을 모듈 하나로 모아 경고를 한 군데만 두세요.
- **빌드 시점에 박히므로 호스트 대시보드에서 값만 바꾸면 배포된 사이트는 그대로입니다.**
  반드시 재배포해야 합니다 — 배포 후 가장 흔한 혼란입니다.

## 5. 린트로 막아 둔 위험 패턴

`dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`, `document.cookie`,
`localStorage`, `sessionStorage`.
각 규칙 메시지에 **이유와 이 문서의 경로**가 들어 있습니다. 이유 없는 "금지"는 다음 사람이 끄기 때문입니다.

## 배포 전 점검

```bash
npm run verify
npm audit --omit=dev --audit-level=high
git status                            # .env.local 같은 파일이 추적되지 않는지
npm run build && npm run preview      # 콘솔에 CSP 위반이 없어야 함
curl -sI <배포주소> | grep -i -E 'content-security|x-frame|referrer'
```
