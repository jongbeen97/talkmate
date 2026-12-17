import { welcomeList } from '@/content/about';
import { intro } from '@/content/home';
import { images } from '@/content/images';
import { SplitSection } from '@/components/layout/SplitSection';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cardClass } from '@/components/ui/cardClass';
import styles from './IntroSplit.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * IntroSplit — 메인 두 번째 구간: 사진 + "이런 분이 오시면 좋아요"
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 메인(/), 히어로 요약 카드 바로 다음.
 * 【왜 여기 있나】 커리큘럼(해결책)을 보여 주기 전에 읽는 사람이
 *                 "내 얘기네" 하고 멈추는 지점을 먼저 둡니다.
 *
 * 【글을 고치려면】 제목·설명: src/content/home.ts 의 intro
 *                   목록 5줄: src/content/about.ts 의 welcomeList
 *                   (소개 페이지와 같은 목록을 공유합니다 — 한 곳만 고치면 양쪽이 바뀝니다)
 * 【사진을 바꾸려면】 src/content/images.ts 의 aboutStudyroom
 */
export function IntroSplit() {
  return (
    <SplitSection
      ratio="wide"
      reverseOnMobile
      ariaLabelledBy="intro-heading"
      left={
        <figure className={styles.figure} style={{ backgroundColor: images.aboutStudyroom.tone }}>
          <img
            className={styles.image}
            src={images.aboutStudyroom.src}
            alt={images.aboutStudyroom.alt}
            loading="lazy"
          />
          <figcaption className={styles.caption}>{intro.photoCaption}</figcaption>
        </figure>
      }
      right={
        <div className={styles.panel}>
          <SectionHeading
            labelEn={intro.labelEn}
            title={intro.title}
            lead={intro.lead}
            id="intro-heading"
          />

          <div className={cardClass({ pad: 'lg', round: 'lg' })}>
            <h3 className={styles.listTitle}>{intro.listTitle}</h3>
            <ul className={styles.list}>
              {welcomeList.map((item) => (
                <li key={item} className={styles.item}>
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
