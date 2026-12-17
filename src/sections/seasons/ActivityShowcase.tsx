import { activityPhotos } from '@/content/seasons';
import { Section } from '@/components/layout/Section';
import { ActivityGallery } from '@/components/ui/ActivityGallery';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './ActivityShowcase.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * ActivityShowcase — 기수 활동 페이지의 '활동 사진'
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 기수 활동(/seasons), 기수 안내 다음.
 * 【사진을 바꾸려면】 src/content/seasons.ts 의 activityPhotos
 *                     절차는 docs/CONTENT_GUIDE.md 의 "활동 사진 올리기"
 */
export function ActivityShowcase() {
  return (
    <Section ariaLabelledBy="activity-heading">
      <div className={styles.head}>
        <SectionHeading
          labelEn="Moments"
          title="활동 사진"
          lead="영어 원서와 스터디 분위기를 보여 주는 이미지 세 장."
          id="activity-heading"
        />
      </div>
      <ActivityGallery
        photos={activityPhotos}
        layout="mosaic"
        hint="현재 보이는 사진은 편집한 예시 이미지이며, 실제 모임 장면을 기록한 사진이 아닙니다."
      />
    </Section>
  );
}
