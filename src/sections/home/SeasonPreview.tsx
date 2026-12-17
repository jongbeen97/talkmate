import { Link } from 'react-router-dom';
import { sectionCopy } from '@/content/home';
import { activityPhotos } from '@/content/seasons';
import { Section } from '@/components/layout/Section';
import { ActivityGallery } from '@/components/ui/ActivityGallery';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { arrowClass, buttonClass } from '@/components/ui/buttonClass';
import styles from './SeasonPreview.module.css';

export function SeasonPreview() {
  const copy = sectionCopy.seasons;

  return (
    <Section ariaLabelledBy="seasons-heading">
      <div className={styles.head}>
        <SectionHeading
          labelEn={copy.labelEn}
          title={copy.title}
          lead={copy.lead}
          id="seasons-heading"
        />
        <Link to="/seasons" className={buttonClass({ variant: 'ghost', size: 'md' })}>
          {copy.linkLabel}
          <span className={arrowClass} aria-hidden="true">
            →
          </span>
        </Link>
      </div>
      <ActivityGallery photos={activityPhotos} />
    </Section>
  );
}
