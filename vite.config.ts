import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vitest/config';
import { CONTENT_SECURITY_POLICY } from './src/lib/csp.ts';

/**
 * 빌드 결과물에만 CSP meta 태그를 심는다.
 *
 * apply: 'build' 가 핵심이다. 개발 서버(HMR)는 인라인 스크립트와 웹소켓을 쓰기 때문에
 * 운영용 CSP 를 그대로 적용하면 개발이 불가능해진다.
 * 따라서 CSP 문제는 `npm run build && npm run preview` 에서만 확인할 수 있다.
 */
function injectCspMeta(): Plugin {
  return {
    name: 'talkmate-inject-csp-meta',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html: string) =>
        html.replace(
          '</title>',
          `</title>\n    <meta http-equiv="Content-Security-Policy" content="${CONTENT_SECURITY_POLICY}" />`,
        ),
    },
  };
}

export default defineConfig({
  plugins: [react(), injectCspMeta()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    reportCompressedSize: true,
    chunkSizeWarningLimit: 600,
  },
  test: {
    environment: 'jsdom',
    globals: false,
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
  },
});
