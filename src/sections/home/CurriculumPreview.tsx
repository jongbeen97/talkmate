import { Link } from 'react-router-dom';
import { curriculum } from '@/content/about';
import { sectionCopy } from '@/content/home';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { arrowClass, buttonClass } from '@/components/ui/buttonClass';
import styles from './CurriculumPreview.module.css';

export function CurriculumPreview() {
  const copy = sectionCopy.curriculum;

  return (
    <Section ariaLabelledBy="curriculum-heading">
      <div className={styles.head}>
        <SectionHeading
          labelEn={copy.labelEn}
          title={copy.title}
          lead={copy.lead}
          id="curriculum-heading"
        />
        <Link to="/about" className={buttonClass({ variant: 'ghost', size: 'md' })}>
          {copy.linkLabel}
          <span className={arrowClass} aria-hidden="true">
            →
          </span>
        </Link>
      </div>

      <ul className={styles.list}>
        {curriculum.map((item) => (
          <li key={item.id} className={styles.card}>
            <div className={styles.figure} style={{ backgroundColor: item.image.tone }}>
              <img
                className={styles.image}
                src={item.image.src}
                alt={item.image.alt}
                loading="lazy"
              />
              <span className={styles.tag}>
                <Badge tone="ink">{item.tag}</Badge>
              </span>
            </div>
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
