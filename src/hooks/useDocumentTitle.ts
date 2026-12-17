import { useEffect } from 'react';
import { site } from '@/content/site';

/**
 * 페이지마다 <title> 과 설명을 바꾼다.
 *
 * 라우터만 쓰는 단일 페이지 앱은 기본적으로 title 이 그대로 남는다.
 * 검색 결과와 브라우저 탭, 공유 링크 미리보기에서 전부 같은 제목이 보이는 것을 막는다.
 */
export function useDocumentTitle(pageTitle: string, description?: string): void {
  useEffect(() => {
    document.title =
      pageTitle === '' ? `${site.nameEn} · ${site.category}` : `${pageTitle} · ${site.nameEn}`;

    if (description === undefined) {
      return;
    }
    const meta = document.querySelector('meta[name="description"]');
    const previous = meta?.getAttribute('content') ?? null;
    meta?.setAttribute('content', description);

    return () => {
      if (previous !== null) {
        meta?.setAttribute('content', previous);
      }
    };
  }, [pageTitle, description]);
}
