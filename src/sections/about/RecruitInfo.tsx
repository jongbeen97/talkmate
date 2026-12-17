import { links, organizers, recruit } from '@/content/site';
import { Section } from '@/components/layout/Section';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SettledText } from '@/components/ui/SettledText';
import styles from './RecruitInfo.module.css';

/** 표가 아니라 카드로 늘어놓는다 — 표로 만들면 제출 서류처럼 읽히고, 모바일에서 마지막 칸이 잘린다. */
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
    <Section id="recruit" ariaLabelledBy="recruit-heading">
      <SectionHeading
        labelEn="Join"
        title="모집 안내"
        lead="지금 1기가 운영 중입니다. 중간 합류도 가능합니다."
        id="recruit-heading"
      />

      <ul className={styles.grid}>
        {infoCards.map((card) => (
          <li key={card.label} className={styles.card}>
            <span className={styles.cardLabel}>{card.label}</span>
            <SettledText value={card.value} className={styles.cardValue} />
          </li>
        ))}
      </ul>

      <div className={styles.bottom}>
        <div className={styles.applyBox}>
          <h3 className={styles.applyTitle}>지원 방법</h3>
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

        <div className={styles.organizerBox}>
          <h3 className={styles.organizerTitle}>운영진 정보</h3>
          {organizers.map((organizer) => (
            <div key={organizer.name} className={styles.organizer}>
              <span className={styles.organizerName}>{organizer.name}</span>
              <span className={styles.organizerMeta}>
                {organizer.affiliation} · {organizer.role}
              </span>
              <a
                className={styles.organizerPhone}
                href={`tel:${organizer.phone.replace(/-/g, '')}`}
              >
                {organizer.phone}
              </a>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
