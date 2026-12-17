import { hero, quickFacts } from '@/content/home';
import { images } from '@/content/images';
import { links, recruit, site } from '@/content/site';
import { Badge } from '@/components/ui/Badge';
import { ExternalLink } from '@/components/ui/ExternalLink';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <div className={styles.hero} style={{ backgroundColor: images.heroConversation.tone }}>
      <img
        className={styles.image}
        src={images.heroConversation.src}
        alt={images.heroConversation.alt}
        fetchPriority="high"
      />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.eyebrowRow}>
          <span className={styles.eyebrow}>{hero.eyebrow}</span>
          <Badge tone="accent" withDot>
            {recruit.statusLine}
          </Badge>
        </div>

        <h1 className={styles.headline}>
          <span className={styles.wordmark}>{site.nameEn}</span>
          {hero.headline}
        </h1>

        <p className={styles.lead}>{hero.lead}</p>

        <div className={styles.actions}>
          <ExternalLink
            href={links.apply.href}
            appearance="button"
            variant="onInkSolid"
            size="lg"
            ariaLabel={`${links.apply.label} · ${links.apply.sublabel}`}
          >
            {links.apply.label}
          </ExternalLink>
          <ExternalLink
            href={links.question.href}
            appearance="button"
            variant="onInk"
            size="lg"
            ariaLabel={`${links.question.label} · ${links.question.sublabel}`}
          >
            {links.question.label}
          </ExternalLink>
        </div>

        <p className={styles.applyNote}>
          <span>APPLY · {links.apply.description}</span>
          <span>QUESTION · {links.question.description}</span>
        </p>

        <ul className={styles.facts}>
          {quickFacts.map((fact) => (
            <li key={fact.label} className={styles.fact}>
              <span className={styles.factLabel}>{fact.label}</span>
              <span className={styles.factEmphasis}>{fact.emphasis}</span>
              <span className={styles.factDetail}>{fact.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
