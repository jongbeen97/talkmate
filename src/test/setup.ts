import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

/**
 * 테스트마다 렌더한 DOM 을 지운다.
 * 이게 없으면 앞 테스트의 화면이 남아 getByRole 이 여러 개를 찾아 실패한다.
 */
afterEach(() => {
  cleanup();
});
