import { images } from '@/content/images';
import { links, recruit } from '@/content/site';
import { ExternalLink } from '@/components/ui/ExternalLink';
import styles from './ClosingCta.module.css';

interface ClosingCtaProps {
  readonly eyebrow: string;
  readonly headline: string;
  readonly body: string;
}

/** 모든 페이지의 마지막 블록. 끝까지 읽은 사람이 바로 지원할 수 있게 한다. */
export function ClosingCta({ eyebrow, headline, body }: ClosingCtaProps) {
  return (
    <section
      className={styles.band}
      aria-label="지원 안내"
      style={{ backgroundColor: images.bandGoldenHour.tone }}
    >
      <img
        className={styles.image}
        src={images.bandGoldenHour.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 className={styles.headline}>{headline}</h2>
        <p className={styles.body}>{body}</p>
        <div className={styles.actions}>
          <ExternalLink
            href={links.apply.href}
            appearance="button"
            variant="onInkSolid"
            size="lg"
            ariaLabel={`${links.apply.label} · ${links.apply.sublabel}`}
          >
            {links.apply.label} · {links.apply.sublabel}
          </ExternalLink>
          <ExternalLink
            href={links.question.href}
            appearance="button"
            variant="onInk"
            size="lg"
            ariaLabel={`${links.question.label} · ${links.question.sublabel}`}
          >
            {links.question.label} · {links.question.sublabel}
          </ExternalLink>
        </div>
        <p className={styles.meta}>
          <span>{recruit.schedule.value}</span>
          <span>{recruit.format.value}</span>
          <span>{recruit.region.value}</span>
        </p>
      </div>
    </section>
  );
}
