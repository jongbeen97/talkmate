import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CONTENT_SECURITY_POLICY } from './csp';

interface VercelConfig {
  readonly headers: readonly {
    readonly source: string;
    readonly headers: readonly { readonly key: string; readonly value: string }[];
  }[];
}

/**
 * CSP 는 두 곳에 적혀 있다(vite 빌드가 심는 meta 태그, vercel.json 의 응답 헤더).
 * 한쪽만 고치면 "로컬에서는 되는데 배포하면 막히는" 버그가 되고, 원인을 찾는 데 가장 오래 걸린다.
 *
 * jsdom 환경에서는 import.meta.url 이 file: 주소가 아니므로
 * fileURLToPath 대신 프로젝트 루트(process.cwd())에서 읽는다.
 */
describe('CSP 단일 출처', () => {
  const vercelConfig = JSON.parse(
    readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf-8'),
  ) as VercelConfig;

  it('vercel.json 의 CSP 헤더가 src/lib/csp.ts 와 글자까지 같다', () => {
    const globalHeaders = vercelConfig.headers.find((entry) => entry.source === '/(.*)');
    expect(globalHeaders).toBeDefined();

    const cspHeader = globalHeaders?.headers.find(
      (header) => header.key === 'Content-Security-Policy',
    );
    expect(cspHeader?.value).toBe(CONTENT_SECURITY_POLICY);
  });

  it('script-src 에 unsafe-inline / unsafe-eval 이 없다', () => {
    const scriptSrc = CONTENT_SECURITY_POLICY.split('; ').find((directive) =>
      directive.startsWith('script-src'),
    );
    expect(scriptSrc).toBe("script-src 'self'");
  });

  it('폼이 없는 사이트이므로 form-action 은 none 이다', () => {
    expect(CONTENT_SECURITY_POLICY).toContain("form-action 'none'");
    expect(CONTENT_SECURITY_POLICY).toContain("frame-ancestors 'none'");
    expect(CONTENT_SECURITY_POLICY).toContain("object-src 'none'");
  });

  it('SPA 라우팅이 동작하도록 rewrite 가 걸려 있다', () => {
    const config = JSON.parse(readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf-8')) as {
      readonly rewrites: readonly { readonly source: string; readonly destination: string }[];
    };
    expect(config.rewrites).toContainEqual({ source: '/(.*)', destination: '/index.html' });
  });
});
