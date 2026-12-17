import { Link } from 'react-router-dom';
import { merits } from '@/content/about';
import { images } from '@/content/images';
import { sectionCopy } from '@/content/home';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { arrowClass, buttonClass } from '@/components/ui/buttonClass';
import styles from './MeritSection.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * MeritSection — '토크 메이트가 다른 점' 두 가지 (어두운 밴드)
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 메인(/)과 동아리 소개(/about) 두 곳.
 *                        두 페이지가 같은 내용을 쓰고 제목 문구만 다릅니다.
 *
 * 【글을 고치려면】 카드 2장 내용: src/content/about.ts 의 merits
 *                   메인 제목 문구: src/content/home.ts 의 sectionCopy.merit
 *                   소개 페이지 제목 문구: src/pages/AboutPage.tsx 에서 직접 넘깁니다
 * 【사진을 바꾸려면】 src/content/images.ts 의 meritRealCommunication / cultureDayCinema
 */

interface MeritSectionProps {
  /** 제목 문구를 바꾸고 싶을 때만 넘깁니다. 비우면 메인 페이지용 문구가 쓰입니다. */
  readonly labelEn?: string | undefined;
  readonly title?: string | undefined;
  readonly lead?: string | undefined;
  /** 오른쪽 위에 '소개 보기' 링크를 넣을지. 메인에서만 씁니다. */
  readonly linkTo?: string | undefined;
  readonly linkLabel?: string | undefined;
  /** 소개 페이지에서 사진 대신 토끼 일러스트를 사용합니다. */
  readonly illustrated?: boolean | undefined;
}

const meritIllustrations = {
  'real-communication': images.bunnyTalk,
  'word-up-culture-day': images.bunnyReading,
} as const;

export function MeritSection({
  labelEn,
  title,
  lead,
  linkTo,
  linkLabel,
  illustrated,
}: MeritSectionProps) {
  const copy = sectionCopy.merit;

  return (
    <Section surface="ink" ariaLabelledBy="merit-heading">
      <div className={styles.head}>
        <SectionHeading
          labelEn={labelEn ?? copy.labelEn}
          title={title ?? copy.title}
          lead={lead ?? copy.lead}
          id="merit-heading"
          onInk
        />
        {linkTo === undefined ? null : (
          <Link to={linkTo} className={buttonClass({ variant: 'onInk', size: 'md' })}>
            {linkLabel ?? copy.linkLabel}
            <span className={arrowClass} aria-hidden="true">
              →
            </span>
          </Link>
        )}
      </div>

      <ul className={styles.list}>
        {merits.map((merit) => (
          <li
            key={merit.id}
            className={styles.card}
            style={{ backgroundColor: illustrated ? '#27323c' : merit.image.tone }}
          >
            <img
              className={styles.image}
              src={(illustrated ? meritIllustrations[merit.id] : merit.image).src}
              alt={(illustrated ? meritIllustrations[merit.id] : merit.image).alt}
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
