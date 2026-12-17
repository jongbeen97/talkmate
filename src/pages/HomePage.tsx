import { closingBand } from '@/content/home';
import { site } from '@/content/site';
import { ClosingCta } from '@/components/layout/ClosingCta';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { ContentsPreview } from '@/sections/home/ContentsPreview';
import { CurriculumPreview } from '@/sections/home/CurriculumPreview';
import { ExpressionPreview } from '@/sections/home/ExpressionPreview';
import { Hero } from '@/sections/home/Hero';
import { MeritSection } from '@/sections/shared/MeritSection';
import { SeasonPreview } from '@/sections/home/SeasonPreview';

export function HomePage() {
  useDocumentTitle('', site.description);

  return (
    <>
      <Hero />
      <CurriculumPreview />
      <MeritSection />
      <SeasonPreview />
      <ExpressionPreview />
      <ContentsPreview />
      <ClosingCta
        eyebrow={closingBand.eyebrow}
        headline={closingBand.headline}
        body={closingBand.body}
      />
    </>
  );
}
