import { expressionOfTheWeek, expressions } from '@/content/expressions';
import { Section } from '@/components/layout/Section';
import { ExpressionCard } from '@/components/ui/ExpressionCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './WeeklyExpressions.module.css';

const pastExpressions = expressions.filter(
  (expression) => expression.id !== expressionOfTheWeek.id,
);

export function WeeklyExpressions() {
  return (
    <Section id="expressions" surface="sunken" ariaLabelledBy="expressions-heading">
      <SectionHeading
        labelEn="Today's Expression"
        title="주간 영어 표현"
        lead="매주 하나씩. 뜻만 외우지 말고, 그 주에 한 번은 입으로 써 보기."
        id="expressions-heading"
      />

      <div className={styles.feature}>
        <ExpressionCard expression={expressionOfTheWeek} variant="feature" />
      </div>

      <h3 className={styles.listTitle}>지난 표현 모아 보기</h3>
      <ul className={styles.list}>
        {pastExpressions.map((expression) => (
          <li key={expression.id}>
            <ExpressionCard expression={expression} headingLevel="h4" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
