import { weeklyFlow } from '@/content/seasons';
import { SplitSection } from '@/components/layout/SplitSection';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cardClass } from '@/components/ui/cardClass';
import styles from './WeeklyFlow.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * WeeklyFlow — '한 주가 이렇게 굴러갑니다'
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 동아리 소개(/about)의 주간 활동 구간.
 * 【생김새】 왼쪽 제목(스크롤해도 따라옴) / 오른쪽 세로 타임라인.
 *
 * 【단계를 고치려면】 src/content/seasons.ts 의 weeklyFlow
 *   순서대로 화면에 나옵니다. 단계를 더하거나 빼도 선과 점은 자동으로 맞춰집니다.
 */
export function WeeklyFlow() {
  return (
    <SplitSection
      surface="sunken"
      ratio="narrow"
      stickyLeft
      ariaLabelledBy="weekly-flow-heading"
      left={
        <SectionHeading
          labelEn="How a Week Goes"
          title="한 주가 이렇게 굴러갑니다"
          lead="기수가 바뀌어도 이 흐름은 같습니다. 그래서 중간에 합류해도 그날부터 똑같이 참여할 수 있습니다."
          id="weekly-flow-heading"
        />
      }
      right={
        <ol className={styles.timeline}>
          {weeklyFlow.map((step) => (
            <li key={step.id} className={cardClass({ pad: 'md', className: styles.step })}>
              <span className={styles.when}>{step.when}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepBody}>{step.body}</p>
            </li>
          ))}
        </ol>
      }
    />
  );
}
