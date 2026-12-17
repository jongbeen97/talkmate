import { images } from '@/content/images';
import { recruit, site } from '@/content/site';
import { ClosingCta } from '@/components/layout/ClosingCta';
import { PageHero } from '@/components/layout/PageHero';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AboutIntro } from '@/sections/about/AboutIntro';
import { CurriculumDetail } from '@/sections/about/CurriculumDetail';
import { ApplyAndOrganizer, RecruitInfo } from '@/sections/about/RecruitInfo';
import { MeritSection } from '@/sections/shared/MeritSection';

/**
 * ══════════════════════════════════════════════════════════════════════
 * AboutPage — 동아리 소개 페이지(/about)
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【구간 순서】
 *   1 PageHero           페이지 제목
 *   2 AboutIntro         소개 문단 + 사진 + '이런 분이 오시면 좋아요'
 *   3 CurriculumDetail   커리큘럼 3가지 상세 (사진과 글이 좌우로 번갈아)
 *   4 MeritSection       토크 메이트 MERIT (어두운 밴드)
 *   5 RecruitInfo        모집 안내 카드
 *   6 ApplyAndOrganizer  지원 방법 + 운영진 (한 행에 두 주제)
 *   7 ClosingCta         지원 안내
 */
export function AboutPage() {
  useDocumentTitle('동아리 소개', site.description);

  return (
    <>
      <PageHero
        labelEn="About"
        title={'영어 공부가 아니라\n영어 대화를 합니다'}
        lead={site.description}
        image={images.aboutStudyroom}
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
      <ApplyAndOrganizer />
      <ClosingCta
        eyebrow="Join Us"
        headline={'궁금한 건 물어보고,\n마음이 서면 지원하기'}
        body="지원서 제출 전에 오픈채팅으로 먼저 물어보셔도 됩니다. 첫 모임에 말을 많이 하지 않아도 괜찮습니다."
      />
    </>
  );
}
