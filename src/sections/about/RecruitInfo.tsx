import { links, recruit } from '@/content/site';
import { Section } from '@/components/layout/Section';
import { SplitSection } from '@/components/layout/SplitSection';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SettledText } from '@/components/ui/SettledText';
import { cardClass } from '@/components/ui/cardClass';
import styles from './RecruitInfo.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * RecruitInfo / ApplySection — 모집 안내
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 동아리 소개(/about) 아래쪽 두 구간.
 *   RecruitInfo        왼쪽 제목 + 오른쪽 정보 카드 6개
 *   ApplySection       '지원 방법' 어두운 상자 + APPLY / QUESTION 버튼
 *
 * 【내용을 고치려면】 src/content/site.ts 의 recruit / links
 *
 * 【표를 쓰지 않은 이유】
 *   항목을 표로 늘어놓으면 모집 페이지가 제출 서류처럼 읽히고,
 *   좁은 화면에서 마지막 칸이 잘립니다. 그래서 카드로 늘어놓습니다.
 */

const infoCards = [
  { label: '활동 지역', value: recruit.region },
  { label: '활동 일시', value: recruit.schedule },
  { label: '진행 방식', value: recruit.format },
  { label: '활동 기간', value: recruit.period },
  { label: '활동 조건', value: recruit.minimumCommitment },
  { label: '회비', value: recruit.fee },
] as const;

export function RecruitInfo() {
  return (
    <SplitSection
      id="recruit"
      ratio="narrow"
      stickyLeft
      ariaLabelledBy="recruit-heading"
      left={
        <div>
          <SectionHeading
            labelEn="Join"
            title="모집 안내"
            lead="지금 1기가 운영 중입니다. 중간 합류도 가능합니다."
            id="recruit-heading"
          />
          <p className={styles.asideNote}>
            첫 모임에 말을 많이 하지 않아도 괜찮습니다. 들으러 오셨다가 다음 주에 한 문장씩 늘려
            가는 분이 많습니다.
          </p>
        </div>
      }
      right={
        <ul className={styles.grid}>
          {infoCards.map((card) => (
            <li key={card.label} className={cardClass({ pad: 'md', className: styles.card })}>
              <span className={styles.cardLabel}>{card.label}</span>
              <SettledText value={card.value} className={styles.cardValue} />
            </li>
          ))}
        </ul>
      }
    />
  );
}

/** 지원 방법 안내. */
export function ApplySection() {
  return (
    <Section surface="sunken" ariaLabelledBy="apply-heading">
      <div
        className={cardClass({ tone: 'ink', pad: 'lg', round: 'lg', className: styles.applyBox })}
      >
        <h2 className={styles.applyTitle} id="apply-heading">
          지원 방법
        </h2>
        <p className={styles.applyBody}>
          아래 APPLY 버튼을 누르면 구글 폼이 새 창에서 열립니다. 작성에는 5분이면 충분하고, 제출
          후에는 운영진이 오픈채팅으로 안내를 드립니다. 궁금한 점이 있으면 지원 전에 QUESTION 으로
          먼저 물어보셔도 됩니다.
        </p>
        <div className={styles.applyActions}>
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
      </div>
    </Section>
  );
}
