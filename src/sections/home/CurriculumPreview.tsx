import { Link } from 'react-router-dom';
import { curriculum } from '@/content/about';
import { sectionCopy } from '@/content/home';
import { activityPhotos } from '@/content/seasons';
import { SplitSection } from '@/components/layout/SplitSection';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { arrowClass, buttonClass } from '@/components/ui/buttonClass';
import { cardClass } from '@/components/ui/cardClass';
import styles from './CurriculumPreview.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * CurriculumPreview — 메인의 '세 가지를 반복합니다' 구간
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 메인(/), 히어로 요약 카드 다음.
 * 【생김새】 왼쪽에 제목(스크롤해도 따라옴) / 오른쪽에 가로로 긴 카드 3장.
 *
 * 【글을 고치려면】 제목·설명: src/content/home.ts 의 sectionCopy.curriculum
 *                   카드 3장 내용: src/content/about.ts 의 curriculum
 *                   (소개 페이지의 커리큘럼 상세와 같은 데이터를 씁니다)
 * 【메인 카드 사진】 src/content/seasons.ts 의 예시 사진 세 장을 순서대로 씁니다.
 *   소개 페이지의 커리큘럼 상세 사진은 건드리지 않습니다.
 */
const photosByCurriculumId = {
  speaking: activityPhotos[0],
  goal: activityPhotos[1],
  media: activityPhotos[2],
} as const;

export function CurriculumPreview() {
  const copy = sectionCopy.curriculum;

  return (
    <SplitSection
      ratio="narrow"
      stickyLeft
      ariaLabelledBy="curriculum-heading"
      left={
        <div>
          <SectionHeading
            labelEn={copy.labelEn}
            title={copy.title}
            lead={copy.lead}
            id="curriculum-heading"
          />
          <div className={styles.asideFoot}>
            <p className={styles.asideNote}>
              셋 중 하나만 해서는 회화가 늘지 않기 때문에, 한 주에 세 가지를 모두 넣습니다.
            </p>
            <Link to="/about" className={buttonClass({ variant: 'secondary', size: 'md' })}>
              {copy.linkLabel}
              <span className={arrowClass} aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      }
      right={
        <ul className={styles.list}>
          {curriculum.map((item) => {
            const photo = photosByCurriculumId[item.id];
            return (
              <li
                key={item.id}
                className={cardClass({
                  pad: 'none',
                  lift: true,
                  round: 'lg',
                  clip: true,
                  className: styles.card,
                })}
              >
                <div className={styles.figure} style={{ backgroundColor: photo.tone }}>
                  <img className={styles.image} src={photo.src} alt={photo.alt} loading="lazy" />
                  <span className={styles.tag}>
                    <Badge tone="ink">{item.tag}</Badge>
                  </span>
                  {photo.isPlaceholder ? (
                    <span className={styles.exampleBadge}>
                      <Badge tone="onPhoto">예시 사진</Badge>
                    </span>
                  ) : null}
                </div>

                <div className={styles.body}>
                  <div className={styles.titleRow}>
                    <h3 className={styles.title}>{item.title}</h3>
                    <span className={styles.titleEn}>{item.titleEn}</span>
                  </div>
                  <p className={styles.summary}>{item.summary}</p>
                  <ul className={styles.details}>
                    {item.details.map((detail) => (
                      <li key={detail} className={styles.detailItem}>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      }
    />
  );
}
