import { activityPhotos } from '@/content/seasons';
import { Section } from '@/components/layout/Section';
import { ActivityGallery } from '@/components/ui/ActivityGallery';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './ActivityShowcase.module.css';

export function ActivityShowcase() {
  return (
    <Section ariaLabelledBy="activity-heading">
      <SectionHeading
        labelEn="Moments"
        title="활동 사진"
        lead="금요일 저녁의 테이블, 과제를 꺼내 놓는 시간, 그리고 컬처 데이."
        id="activity-heading"
      />
      <div className={styles.wrap}>
        <ActivityGallery
          photos={activityPhotos}
          hint="현재 보이는 사진은 분위기를 보여 주기 위한 예시입니다. 실제 활동 사진으로 교체되면 '예시 사진' 표시가 사라집니다."
        />
      </div>
    </Section>
  );
}
