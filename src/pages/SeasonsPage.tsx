import { images } from '@/content/images';
import { seasons } from '@/content/seasons';
import { ClosingCta } from '@/components/layout/ClosingCta';
import { PageHero } from '@/components/layout/PageHero';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { ActivityShowcase } from '@/sections/seasons/ActivityShowcase';
import { SeasonOverview } from '@/sections/seasons/SeasonOverview';
import { WeeklyFlow } from '@/sections/seasons/WeeklyFlow';

/**
 * ══════════════════════════════════════════════════════════════════════
 * SeasonsPage — 기수 활동 페이지(/seasons)
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【구간 순서】
 *   1 PageHero          페이지 제목
 *   2 SeasonOverview    기수 안내 (왼쪽 기수 이름 / 오른쪽 숫자)
 *   3 ActivityShowcase  활동 사진 (잡지식 배치)
 *   4 WeeklyFlow        한 주의 흐름 (세로 타임라인)
 *   5 ClosingCta        지원 안내
 */
export function SeasonsPage() {
  const currentSeason = seasons[0];

  useDocumentTitle(
    '기수 활동',
    '토크 메이트 기수별 활동 기록과 활동 사진. 매주 금요일 18시, 격주 대면 모임.',
  );

  return (
    <>
      <PageHero
        labelEn="Seasons"
        title={'우리가 보낸\n금요일 저녁들'}
        lead={'모임은 사진으로 남고, 표현은 노트로 남습니다.\n지금까지의 기록을 모아 두었습니다.'}
        image={images.contentsCafeInterior}
        meta={[`${currentSeason.name} ${currentSeason.status}`, currentSeason.period]}
      />
      <SeasonOverview />
      <ActivityShowcase />
      <WeeklyFlow />
      <ClosingCta
        eyebrow="Join Us"
        headline={'다음 사진에는\n함께 있기'}
        body="1기가 운영 중입니다. 지금 지원하면 다음 금요일 모임부터 함께할 수 있습니다."
      />
    </>
  );
}
