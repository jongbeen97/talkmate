import { site } from '@/content/site';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { CurriculumPreview } from '@/sections/home/CurriculumPreview';
import { ExpressionAndMembers } from '@/sections/home/ExpressionAndMembers';
import { Hero } from '@/sections/home/Hero';
import { MeritSection } from '@/sections/shared/MeritSection';

/**
 * ══════════════════════════════════════════════════════════════════════
 * HomePage — 메인 페이지(/)
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【이 파일이 하는 일】
 *   메인 화면에 어떤 구간이 어떤 순서로 나오는지만 정합니다.
 *   실제 내용과 모양은 각 구간 파일(src/sections/home/)에 있습니다.
 *
 * 【구간 순서를 바꾸려면】 아래 태그의 위아래 순서만 바꾸면 됩니다.
 * 【구간을 빼려면】 해당 줄을 지우면 됩니다(맨 위 import 줄도 같이 지우세요).
 *
 * 【현재 순서】
 *   1 Hero                 포스터 + 지원 버튼
 *   2 CurriculumPreview    세 가지 활동과 예시 사진
 *   3 MeritSection         다른 모임과 다른 점
 *   4 ExpressionAndMembers 이번 주 표현과 회원 콘텐츠
 *
 *   공감 사진 구간, 기수 사진 구간, 마지막 Join Us 구간은 메인에서 표시하지 않습니다.
 */
export function HomePage() {
  useDocumentTitle('', site.description);

  return (
    <>
      <Hero />
      <CurriculumPreview />
      <MeritSection linkTo="/about" />
      <ExpressionAndMembers />
    </>
  );
}
