import { merits } from '@/content/about';
import { sectionCopy } from '@/content/home';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './MeritSection.module.css';

interface MeritSectionProps {
  /** 문구를 바꾸고 싶을 때만 넘긴다. 기본값은 메인 페이지용 문구. */
  readonly labelEn?: string | undefined;
  readonly title?: string | undefined;
  readonly lead?: string | undefined;
}

/**
 * 토크 메이트 MERIT 두 가지. 메인과 '동아리 소개' 양쪽에서 쓴다.
 * 사실(merits 배열)은 한 곳에서만 오고, 바뀌는 것은 머리말 문구뿐이다.
 */
export function MeritSection({ labelEn, title, lead }: MeritSectionProps) {
  const copy = sectionCopy.merit;

  return (
    <Section surface="ink" ariaLabelledBy="merit-heading">
      <SectionHeading
        labelEn={labelEn ?? copy.labelEn}
        title={title ?? copy.title}
        lead={lead ?? copy.lead}
        id="merit-heading"
        onInk
      />

      <ul className={styles.list}>
        {merits.map((merit) => (
          <li key={merit.id} className={styles.card} style={{ backgroundColor: merit.image.tone }}>
            <img
              className={styles.image}
              src={merit.image.src}
              alt={merit.image.alt}
              loading="lazy"
            />
            <div className={styles.scrim} aria-hidden="true" />
            <span className={styles.labelEn}>{merit.labelEn}</span>
            <h3 className={styles.title}>{merit.title}</h3>
            <p className={styles.body}>{merit.body}</p>
            <ul className={styles.points}>
              {merit.points.map((point) => (
                <li key={point} className={styles.point}>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
