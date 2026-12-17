import type { Expression } from '@/content/expressions';
import { Badge } from './Badge';
import styles from './ExpressionCard.module.css';

interface ExpressionCardProps {
  readonly expression: Expression;
  /** feature = 이번 주 표현(크게), compact = 목록 안의 한 장. */
  readonly variant?: 'feature' | 'compact' | undefined;
  readonly headingLevel?: 'h3' | 'h4' | undefined;
}

/**
 * ══════════════════════════════════════════════════════════════════════
 * ExpressionCard — 영어 표현 한 장
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 메인의 '이번 주 표현', 콘텐츠 페이지의 표현 목록.
 * 【표현 내용을 고치려면】 src/content/expressions.ts
 *
 * 【두 가지 크기】
 *   feature  이번 주 표현 — 크게, 왼쪽에 색 띠가 붙습니다
 *   compact  지난 표현 — 작게
 */
export function ExpressionCard({
  expression,
  variant = 'compact',
  headingLevel = 'h3',
}: ExpressionCardProps) {
  const Quote = headingLevel;

  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      <div className={styles.topRow}>
        <Badge tone={variant === 'feature' ? 'accent' : 'teal'}>{expression.situation}</Badge>
        {variant === 'feature' ? <Badge tone="neutral">이번 주</Badge> : null}
      </div>

      <Quote className={styles.quote}>{expression.expression}</Quote>
      <p className={styles.meaning}>{expression.meaning}</p>

      <div className={styles.example}>
        <p className={styles.exampleEn}>{expression.example}</p>
        <p className={styles.exampleKo}>{expression.exampleKo}</p>
      </div>

      {expression.note === '' ? null : (
        <p className={styles.note}>
          <span className={styles.noteMark} aria-hidden="true">
            TIP
          </span>
          <span>{expression.note}</span>
        </p>
      )}
    </article>
  );
}
