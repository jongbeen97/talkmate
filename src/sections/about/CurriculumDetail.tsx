import { curriculum } from '@/content/about';
import { images } from '@/content/images';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './CurriculumDetail.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * CurriculumDetail — 소개 페이지의 커리큘럼 상세
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 동아리 소개(/about), 소개 문단 다음.
 * 【생김새】 사진과 글이 좌우로 번갈아 놓입니다(1번은 사진 왼쪽, 2번은 오른쪽…).
 *           같은 모양이 세 번 반복되지 않게 하는 장치입니다.
 *
 * 【내용을 고치려면】 src/content/about.ts 의 curriculum
 *   메인 페이지의 커리큘럼 카드와 같은 데이터를 씁니다 — 한 곳만 고치면 양쪽이 바뀝니다.
 */
const illustrationById = {
  speaking: images.bunnyTalk,
  goal: images.bunnyStudy,
  media: images.bunnyReading,
} as const;

export function CurriculumDetail() {
  return (
    <Section surface="sunken" ariaLabelledBy="curriculum-detail-heading">
      <SectionHeading
        labelEn="Curriculum"
        title="한 주에 세 가지가 들어갑니다"
        lead="말하기 · 쌓기 · 듣고 따라 하기. 셋 중 하나만 해서는 회화가 늘지 않기 때문입니다."
        id="curriculum-detail-heading"
      />

      <ul className={styles.list}>
        {curriculum.map((item) => (
          <li key={item.id} className={styles.row}>
            <figure
              className={styles.figure}
              style={{ backgroundColor: illustrationById[item.id].tone }}
            >
              <img
                className={styles.image}
                src={illustrationById[item.id].src}
                alt={illustrationById[item.id].alt}
                loading="lazy"
              />
              <span className={styles.tagOnImage}>
                <Badge tone="ink">{item.tag}</Badge>
              </span>
            </figure>

            <div className={styles.body}>
              <span className={styles.titleEn}>{item.titleEn}</span>
              <h3 className={styles.title}>{item.title}</h3>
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
        ))}
      </ul>
    </Section>
  );
}
