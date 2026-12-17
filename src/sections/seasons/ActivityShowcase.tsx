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
          lead="금요일 저녁의 테이블, 과제를 꺼내 놓는 시간, 그리고 컬처 데이."
          id="activity-heading"
        />
      </div>
      <ActivityGallery
        photos={activityPhotos}
        layout="mosaic"
        hint="현재 보이는 사진은 분위기를 보여 주기 위한 예시입니다. 실제 활동 사진으로 교체되면 '예시 사진' 표시가 사라집니다."
      />
    </Section>
  );
}
