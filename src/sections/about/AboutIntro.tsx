import { introParagraphs, welcomeList } from '@/content/about';
import { images } from '@/content/images';
import { SplitSection } from '@/components/layout/SplitSection';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cardClass } from '@/components/ui/cardClass';
import styles from './AboutIntro.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * AboutIntro — 동아리 소개 페이지의 첫 구간
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 동아리 소개(/about) 첫 구간.
 * 【생김새】 왼쪽 소개 문단 / 오른쪽 사진 + '이런 분이 오시면 좋아요'.
 *
 * 【글을 고치려면】 src/content/about.ts 의 introParagraphs, welcomeList
 *   줄바꿈은 문장 안에 \n 을 넣으면 그 자리에서 줄이 바뀝니다.
 */
export function AboutIntro() {
  return (
    <SplitSection
      ratio="wide"
      ariaLabelledBy="about-intro-heading"
      left={
        <div className={styles.textColumn}>
          <SectionHeading
            labelEn="Who We Are"
            title="영어로 말하는 모임"
            id="about-intro-heading"
          />
          <div className={styles.paragraphs}>
            {introParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 16)}>{paragraph}</p>
            ))}
          </div>
        </div>
      }
      right={
        <div className={styles.side}>
          <figure className={styles.figure} style={{ backgroundColor: images.aboutStudyroom.tone }}>
            <img
              className={styles.image}
              src={images.aboutStudyroom.src}
              alt={images.aboutStudyroom.alt}
              loading="lazy"
            />
          </figure>

          <div className={cardClass({ pad: 'lg', round: 'lg' })}>
            <h3 className={styles.welcomeTitle}>이런 분이 오시면 좋아요</h3>
            <ul className={styles.welcomeList}>
              {welcomeList.map((item) => (
                <li key={item} className={styles.welcomeItem}>
                  <span className={styles.check} aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      }
    />
  );
}
