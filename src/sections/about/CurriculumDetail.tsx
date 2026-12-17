import { curriculum } from '@/content/about';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './CurriculumDetail.module.css';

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
            <figure className={styles.figure} style={{ backgroundColor: item.image.tone }}>
              <img
                className={styles.image}
                src={item.image.src}
                alt={item.image.alt}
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
