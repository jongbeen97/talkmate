import { seasons } from '@/content/seasons';
import { SplitSection } from '@/components/layout/SplitSection';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SettledText } from '@/components/ui/SettledText';
import { cardClass } from '@/components/ui/cardClass';
import styles from './SeasonOverview.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * SeasonOverview — 기수 활동 페이지의 '기수 안내'
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 기수 활동(/seasons) 첫 구간.
 * 【생김새】 왼쪽 제목·기수 이름 / 오른쪽 설명과 숫자 네 칸.
 *
 * 【내용을 고치려면】 src/content/seasons.ts 의 seasons
 *   아직 확인되지 않은 숫자는 pending('왜 아직 모르는지') 로 두세요.
 *   화면에 '곧 공개' 배지가 붙습니다. 숫자를 지어내지 않기 위한 장치입니다.
 */
export function SeasonOverview() {
  const currentSeason = seasons[0];

  return (
    <SplitSection
      ratio="narrow"
      ariaLabelledBy="season-overview-heading"
      left={
        <div className={styles.aside}>
          <SectionHeading
            labelEn="Seasons"
            title="기수 안내"
            lead="한 기수는 3개월입니다. 기수가 끝나도 이어서 활동할 수 있습니다."
            id="season-overview-heading"
          />
          <div className={styles.statusRow}>
            <span className={styles.seasonName}>{currentSeason.name}</span>
            <Badge tone={currentSeason.status === '진행 중' ? 'teal' : 'neutral'} withDot>
              {currentSeason.status}
            </Badge>
            <span className={styles.period}>{currentSeason.period}</span>
          </div>
        </div>
      }
      right={
        <div className={styles.content}>
          <p className={styles.summary}>{currentSeason.summary}</p>
          <ul className={styles.stats}>
            {currentSeason.stats.map((stat) => (
              <li key={stat.label} className={cardClass({ pad: 'md', className: styles.stat })}>
                <span className={styles.statLabel}>{stat.label}</span>
                <SettledText value={stat.value} className={styles.statValue} />
              </li>
            ))}
          </ul>
        </div>
      }
    />
  );
}
