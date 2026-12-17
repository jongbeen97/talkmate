import { Link } from 'react-router-dom';
import { expressionOfTheWeek } from '@/content/expressions';
import { sectionCopy } from '@/content/home';
import { images } from '@/content/images';
import { Section } from '@/components/layout/Section';
import { ExpressionCard } from '@/components/ui/ExpressionCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { arrowClass, buttonClass } from '@/components/ui/buttonClass';
import styles from './ExpressionPreview.module.css';

export function ExpressionPreview() {
  const copy = sectionCopy.expression;

  return (
    <Section surface="sunken" ariaLabelledBy="expression-heading">
      <div className={styles.layout}>
        <figure
          className={styles.figure}
          style={{ backgroundColor: images.expressionScrabble.tone }}
        >
          <img
            className={styles.image}
            src={images.expressionScrabble.src}
            alt={images.expressionScrabble.alt}
            loading="lazy"
          />
          <figcaption className={styles.caption}>
            표현은 외우는 것이 아니라, 그 주에 한 번 써 보는 것으로 남습니다.
          </figcaption>
        </figure>

        <div className={styles.panel}>
          <SectionHeading
            labelEn={copy.labelEn}
            title={copy.title}
            lead={copy.lead}
            id="expression-heading"
          />
          <ExpressionCard expression={expressionOfTheWeek} variant="feature" />
          <div className={styles.linkRow}>
            <Link to="/contents" className={buttonClass({ variant: 'ghost', size: 'md' })}>
              {copy.linkLabel}
              <span className={arrowClass} aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
