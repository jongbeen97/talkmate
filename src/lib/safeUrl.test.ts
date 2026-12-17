import { describe, expect, it } from 'vitest';
import { ALLOWED_EXTERNAL_HOSTS, isInternalPath, toSafeExternalUrl } from './safeUrl';

describe('toSafeExternalUrl', () => {
  it('허용 목록에 있는 https 주소는 그대로 통과한다', () => {
    expect(toSafeExternalUrl('https://forms.gle/qFCJiFGwoAY8qvDL8')).toBe(
      'https://forms.gle/qFCJiFGwoAY8qvDL8',
    );
    expect(toSafeExternalUrl('https://open.kakao.com/o/sbKeBR1i')).toBe(
      'https://open.kakao.com/o/sbKeBR1i',
    );
  });

  it('허용 호스트의 하위 도메인도 통과한다', () => {
    expect(toSafeExternalUrl('https://docs.google.com/forms/d/e/abc/viewform')).not.toBeNull();
  });

  it.each([
    ['javascript:alert(1)', 'javascript: 스킴은 클릭 한 번으로 스크립트가 실행된다'],
    ['data:text/html,<script>alert(1)</script>', 'data: 스킴도 같은 위험'],
    ['http://forms.gle/abc', '평문 http 는 중간자 공격에 노출된다'],
    ['ftp://forms.gle/abc', 'https 외의 스킴은 모두 거절'],
  ])('위험한 스킴 %s 은 거절한다', (url) => {
    expect(toSafeExternalUrl(url)).toBeNull();
  });

  it('자격증명이 박힌 주소는 거절한다', () => {
    // https://attacker@forms.gle 는 브라우저 주소창에서 forms.gle 처럼 보인다.
    expect(toSafeExternalUrl('https://attacker@forms.gle/abc')).toBeNull();
    expect(toSafeExternalUrl('https://user:pass@forms.gle/abc')).toBeNull();
  });

  it.each([
    'https://notforms.gle/abc',
    'https://forms.gle.evil.com/abc',
    'https://evil.com/forms.gle',
    'https://openkakao.com/o/abc',
  ])('비슷하게 생긴 호스트 %s 는 거절한다', (url) => {
    expect(toSafeExternalUrl(url)).toBeNull();
  });

  it('빈 값과 잘못된 형식은 거절한다', () => {
    expect(toSafeExternalUrl('')).toBeNull();
    expect(toSafeExternalUrl('   ')).toBeNull();
    expect(toSafeExternalUrl(undefined)).toBeNull();
    expect(toSafeExternalUrl('그냥 글자')).toBeNull();
  });

  it('허용 목록에는 지원 폼과 문의 채널 호스트만 들어 있다', () => {
    // 목록이 늘어났다면 그것은 보안 결정이다. 이 테스트를 고치기 전에 docs/SECURITY.md 를 볼 것.
    expect([...ALLOWED_EXTERNAL_HOSTS]).toEqual(['forms.gle', 'docs.google.com', 'open.kakao.com']);
  });
});

describe('isInternalPath', () => {
  it('사이트 내부 경로만 참이다', () => {
    expect(isInternalPath('/about')).toBe(true);
    expect(isInternalPath('//evil.com')).toBe(false);
    expect(isInternalPath('https://evil.com')).toBe(false);
  });
});
