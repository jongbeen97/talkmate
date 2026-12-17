import { introParagraphs, welcomeList } from '@/content/about';
import { images } from '@/content/images';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './AboutIntro.module.css';

export function AboutIntro() {
  return (
    <Section ariaLabelledBy="about-intro-heading">
      <SectionHeading labelEn="Who We Are" title="영어로 말하는 모임" id="about-intro-heading" />
      <div className={styles.layout}>
        <div className={styles.paragraphs}>
          {introParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 16)}>{paragraph}</p>
          ))}
        </div>

        <div className={styles.side}>
          <figure className={styles.figure} style={{ backgroundColor: images.aboutCafeTalk.tone }}>
            <img
              className={styles.image}
              src={images.aboutCafeTalk.src}
              alt={images.aboutCafeTalk.alt}
              loading="lazy"
            />
          </figure>

          <div className={styles.welcome}>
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
      </div>
    </Section>
  );
}
