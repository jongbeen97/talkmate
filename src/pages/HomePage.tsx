import { closingBand } from '@/content/home';
import { site } from '@/content/site';
import { ClosingCta } from '@/components/layout/ClosingCta';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { CurriculumPreview } from '@/sections/home/CurriculumPreview';
import { ExpressionAndMembers } from '@/sections/home/ExpressionAndMembers';
import { Hero } from '@/sections/home/Hero';
import { IntroSplit } from '@/sections/home/IntroSplit';
import { SeasonPreview } from '@/sections/home/SeasonPreview';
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
 * 【현재 순서와 그 이유】
 *   1 Hero                 사진 + 지원 버튼. 첫 화면에서 할 일을 바로 보여 줍니다
 *   2 IntroSplit           "이런 고민 하시죠?" — 공감 먼저
 *   3 CurriculumPreview    "그래서 이렇게 합니다" — 해결책
 *   4 MeritSection         "다른 모임과 다른 점" — 차별점 (어두운 밴드)
 *   5 SeasonPreview        "실제로 이렇게 모입니다" — 증거(사진)
 *   6 ExpressionAndMembers "들어오면 이걸 씁니다" — 혜택 (한 행에 두 주제)
 *   7 ClosingCta           "지금 지원하세요" — 마무리
 *
 *   밝은 구간과 어두운 구간이 번갈아 나오도록 짜여 있습니다.
 *   같은 색이 세 번 이어지면 페이지가 밋밋해 보입니다.
 */
export function HomePage() {
  useDocumentTitle('', site.description);

  return (
    <>
      <Hero />
      <IntroSplit />
      <CurriculumPreview />
      <MeritSection linkTo="/about" />
      <SeasonPreview />
      <ExpressionAndMembers />
      <ClosingCta
        eyebrow={closingBand.eyebrow}
        headline={closingBand.headline}
        body={closingBand.body}
      />
    </>
  );
}
