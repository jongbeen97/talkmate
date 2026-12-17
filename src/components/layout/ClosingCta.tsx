import { images } from '@/content/images';
import { links, recruit } from '@/content/site';
import { ExternalLink } from '@/components/ui/ExternalLink';
import styles from './ClosingCta.module.css';

interface ClosingCtaProps {
  readonly eyebrow: string;
  readonly headline: string;
  readonly body: string;
}

/**
 * ══════════════════════════════════════════════════════════════════════
 * ClosingCta — 모든 페이지의 마지막 블록 (지원 안내)
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 네 페이지 모두의 맨 끝, 푸터 바로 위.
 * 【왜 모든 페이지에 있나】
 *   끝까지 읽은 사람이 다시 위로 올라가지 않고 바로 지원할 수 있어야 합니다.
 * 【문구를 고치려면】 각 페이지 파일(src/pages/*.tsx)에서 직접 넘깁니다.
 * 【버튼 주소】 src/content/site.ts 의 links
 */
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
