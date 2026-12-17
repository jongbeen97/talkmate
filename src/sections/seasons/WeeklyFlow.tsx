import { weeklyFlow } from '@/content/seasons';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './WeeklyFlow.module.css';

export function WeeklyFlow() {
  return (
    <Section surface="sunken" ariaLabelledBy="weekly-flow-heading">
      <SectionHeading
        labelEn="How a Week Goes"
        title="한 주가 이렇게 굴러갑니다"
        lead="기수가 바뀌어도 이 흐름은 같습니다. 그래서 중간에 합류해도 그날부터 똑같이 참여할 수 있습니다."
        id="weekly-flow-heading"
      />

      <ol className={styles.list}>
        {weeklyFlow.map((step) => (
          <li key={step.id} className={styles.step}>
            <span className={styles.when}>{step.when}</span>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepBody}>{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
