import { images } from '@/content/images';
import { ClosingCta } from '@/components/layout/ClosingCta';
import { PageHero } from '@/components/layout/PageHero';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AttendanceBoard } from '@/sections/contents/AttendanceBoard';
import { MemberOnly } from '@/sections/contents/MemberOnly';
import { ResourceDownloads } from '@/sections/contents/ResourceDownloads';
import { WeeklyExpressions } from '@/sections/contents/WeeklyExpressions';

export function ContentsPage() {
  useDocumentTitle(
    '콘텐츠',
    "출석 도장판, 주간 영어 표현(Today's Expression), 회원 전용 페이지, 영어 회화 자료 다운로드.",
  );

  return (
    <>
      <PageHero
        labelEn="Contents"
        title={'혼자서는 흐지부지되는 것들을\n붙잡아 주는 장치'}
        lead={'출석 도장판, 주간 표현, 회화 자료.\n모임 밖에서도 이어지도록 만든 것들입니다.'}
        image={images.curriculumMedia}
        meta={['출석 체크', "Today's Expression", '회원 전용', '자료 다운로드']}
      />
      <AttendanceBoard />
      <WeeklyExpressions />
      <MemberOnly />
      <ResourceDownloads />
      <ClosingCta
        eyebrow="Members"
        headline={'회원이 되면\n전부 열립니다'}
        body="복습 노트, 과제 피드백, 자료 다운로드까지. 지원서를 제출하면 운영진이 안내를 드립니다."
      />
    </>
  );
}
