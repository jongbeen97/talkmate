/**
 * 콘텐츠 보안 정책(CSP) — 단일 출처.
 *
 * 이 문자열 하나를 두 곳에서 사용한다.
 *   1) vite.config.ts 의 injectCspMeta 플러그인 → dist/index.html 의 <meta http-equiv>
 *   2) vercel.json 의 응답 헤더
 *
 * 두 사본이 어긋나면 "로컬에서는 되는데 배포하면 막히는" 버그가 된다.
 * 그래서 src/lib/csp.test.ts 가 vercel.json 과 이 값을 비교한다.
 *
 * 외부 호스트를 추가하는 것은 보안 결정이다. 왜 필요한지 커밋 메시지에 남길 것.
 * 현재 허용된 외부 호스트는 없다. 서체(주아체)도 번들에 포함해 'self' 에서 받는다
 * (src/styles/talkmate-poster-theme/).
 */
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ');
