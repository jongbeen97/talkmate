import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * 페이지를 이동하면 맨 위에서 시작하게 한다.
 * 이게 없으면 긴 페이지에서 다른 메뉴로 갔을 때 중간부터 보여 '빈 화면'처럼 느껴진다.
 */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
