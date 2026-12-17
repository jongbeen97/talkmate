import { Link } from 'react-router-dom';
import { sectionCopy } from '@/content/home';
import { activityPhotos, seasons } from '@/content/seasons';
import { Section } from '@/components/layout/Section';
import { ActivityGallery } from '@/components/ui/ActivityGallery';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { arrowClass, buttonClass } from '@/components/ui/buttonClass';
import { cardClass } from '@/components/ui/cardClass';
import styles from './SeasonPreview.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * SeasonPreview — 메인의 '금요일 저녁의 기록'
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 메인(/), 어두운 MERIT 밴드 다음.
 * 【생김새】 사진 다섯 장을 잡지처럼 배치(첫 장이 크게) + 아래에 기수 요약 한 줄.
 *
 * 【사진을 바꾸려면】 src/content/seasons.ts 의 activityPhotos
 * 【기수 설명을 고치려면】 src/content/seasons.ts 의 seasons
 * 【제목 문구】 src/content/home.ts 의 sectionCopy.seasons
 */
export function SeasonPreview() {
  const copy = sectionCopy.seasons;
  const currentSeason = seasons[0];

  return (
    <Section ariaLabelledBy="seasons-heading">
      <div className={styles.head}>
        <SectionHeading
          labelEn={copy.labelEn}
          title={copy.title}
          lead={copy.lead}
          id="seasons-heading"
        />
        <Link to="/seasons" className={buttonClass({ variant: 'ghost', size: 'md' })}>
          {copy.linkLabel}
          <span className={arrowClass} aria-hidden="true">
            →
          </span>
        </Link>
      </div>

      <div className={styles.gallery}>
        <ActivityGallery photos={activityPhotos} layout="mosaic" />
      </div>

      <div className={cardClass({ pad: 'lg', round: 'lg', className: styles.summaryRow })}>
        <div>
          <p className={styles.statusRow}>
            <span className={styles.seasonName}>{currentSeason.name}</span>
            <Badge tone="teal" withDot>
              {currentSeason.status}
            </Badge>
            <span className={styles.summaryText}>{currentSeason.period}</span>
          </p>
          <p className={styles.summaryText}>{currentSeason.summary}</p>
        </div>
        <Link to="/seasons" className={buttonClass({ variant: 'secondary', size: 'md' })}>
          기수 활동 보기
          <span className={arrowClass} aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </Section>
  );
}
