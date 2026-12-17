/**
 * 외부 링크 안전 처리.
 *
 * 이 사이트에서 가장 현실적인 위험은 XSS 가 아니라 "바깥으로 나가는 링크"다.
 * 지원 폼 주소는 코드가 아니라 콘텐츠 파일에서 온다. 오타 하나 또는 누군가 값을
 * 바꿔치기한 한 줄이면, 지원자는 엉뚱한 페이지에 개인정보를 적게 된다.
 *
 * 그래서 허용 목록 방식으로 검사하고, 통과하지 못하면 "링크를 만들지 않는다"(fail closed).
 */

/** 이 사이트가 링크를 허용하는 호스트. 넓히는 것은 보안 결정이다. */
export const ALLOWED_EXTERNAL_HOSTS = [
  'forms.gle', // 구글 폼 단축 주소 (지원하기)
  'docs.google.com', // 구글 폼 원본 주소
  'open.kakao.com', // 카카오 오픈채팅 (문의하기)
] as const;

/**
 * 외부 URL 을 검사해서 안전하면 정규화된 문자열을, 아니면 null 을 돌려준다.
 *
 * 막는 것:
 *   - javascript: / data: / http:  → https 만 통과
 *   - https://attacker@forms.gle   → 자격증명이 박힌 URL
 *   - notforms.gle, forms.gle.evil.com → 호스트 비교를 문자열 포함으로 하면 뚫리는 모양
 */
export function toSafeExternalUrl(
  rawUrl: string | undefined,
  allowedHosts: readonly string[] = ALLOWED_EXTERNAL_HOSTS,
): string | null {
  if (typeof rawUrl !== 'string') {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (trimmed.length === 0) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:') {
    return null;
  }
  if (parsed.username !== '' || parsed.password !== '') {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  // `host === a || host.endsWith('.' + a)` 형태여야 한다.
  // endsWith(a) 만 쓰면 notforms.gle 이, includes(a) 만 쓰면 forms.gle.evil.com 이 통과한다.
  const allowed = allowedHosts.some((candidate) => {
    const normalized = candidate.toLowerCase();
    return host === normalized || host.endsWith(`.${normalized}`);
  });

  if (!allowed) {
    return null;
  }

  return parsed.toString();
}

/** 내부 경로인지(= 라우터로 처리할 주소인지) 판단한다. */
export function isInternalPath(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//');
}
