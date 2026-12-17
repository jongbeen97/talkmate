import { useEffect } from 'react';

/**
 * 모달이 열려 있는 동안 뒤 페이지가 스크롤되지 않게 한다.
 *
 * 스크롤바가 사라지면서 레이아웃이 가로로 튀는 것을 막기 위해
 * 사라지는 스크롤바 폭만큼 padding-right 로 보정한다.
 */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) {
      return;
    }

    const { body, documentElement } = document;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, [locked]);
}
