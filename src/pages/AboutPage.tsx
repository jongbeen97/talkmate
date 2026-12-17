import { images } from '@/content/images';
import { recruit, site } from '@/content/site';
import { ClosingCta } from '@/components/layout/ClosingCta';
import { PageHero } from '@/components/layout/PageHero';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AboutIntro } from '@/sections/about/AboutIntro';
import { CurriculumDetail } from '@/sections/about/CurriculumDetail';
import { RecruitInfo } from '@/sections/about/RecruitInfo';
import { MeritSection } from '@/sections/shared/MeritSection';

export function AboutPage() {
  useDocumentTitle('동아리 소개', site.description);

  return (
    <>
      <PageHero
        labelEn="About"
        title={'영어 공부가 아니라\n영어 대화를 합니다'}
        lead={site.description}
        image={images.aboutCafeTalk}
        meta={[recruit.schedule.value, recruit.format.value, recruit.region.value]}
      />
      <AboutIntro />
      <CurriculumDetail />
      <MeritSection
        labelEn="Merit"
        title="토크 메이트 MERIT"
        lead="영어 모임은 많습니다. 토크 메이트를 고를 이유는 이 두 가지입니다."
      />
      <RecruitInfo />
      <ClosingCta
        eyebrow="Join Us"
        headline={'궁금한 건 물어보고,\n마음이 서면 지원하기'}
        body="지원서 제출 전에 오픈채팅으로 먼저 물어보셔도 됩니다. 첫 모임에 말을 많이 하지 않아도 괜찮습니다."
      />
    </>
  );
}
