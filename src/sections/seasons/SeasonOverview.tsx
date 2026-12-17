import { seasons } from '@/content/seasons';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SettledText } from '@/components/ui/SettledText';
import styles from './SeasonOverview.module.css';

export function SeasonOverview() {
  return (
    <Section ariaLabelledBy="season-overview-heading">
      <SectionHeading
        labelEn="Seasons"
        title="기수 안내"
        lead="한 기수는 3개월입니다. 기수가 끝나도 이어서 활동할 수 있습니다."
        id="season-overview-heading"
      />

      {seasons.map((season) => (
        <article key={season.id} className={styles.seasonCard}>
          <div className={styles.topRow}>
            <h3 className={styles.name}>{season.name}</h3>
            <Badge tone={season.status === '진행 중' ? 'teal' : 'neutral'} withDot>
              {season.status}
            </Badge>
            <span className={styles.period}>{season.period}</span>
          </div>

          <p className={styles.summary}>{season.summary}</p>

          <ul className={styles.stats}>
            {season.stats.map((stat) => (
              <li key={stat.label} className={styles.stat}>
                <span className={styles.statLabel}>{stat.label}</span>
                <SettledText value={stat.value} className={styles.statValue} />
              </li>
            ))}
          </ul>
        </article>
      ))}
    </Section>
  );
}
