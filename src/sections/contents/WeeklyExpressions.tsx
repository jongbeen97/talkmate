import { expressionOfTheWeek, expressions } from '@/content/expressions';
import { images } from '@/content/images';
import { SplitSection } from '@/components/layout/SplitSection';
import { ExpressionCard } from '@/components/ui/ExpressionCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './WeeklyExpressions.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * WeeklyExpressions — 콘텐츠 페이지의 '주간 영어 표현'
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 콘텐츠(/contents), 출석 도장판 다음.
 * 【생김새】 왼쪽에 제목 + 사진(스크롤해도 따라옴) / 오른쪽에 표현 카드들.
 *
 * 【표현을 추가·수정하려면】 src/content/expressions.ts
 *   배열 맨 앞 항목이 '이번 주 표현'으로 크게 나갑니다.
 *   자세한 절차: docs/CONTENT_GUIDE.md 의 "이번 주 영어 표현 바꾸기"
 */

/** 맨 앞(이번 주) 표현을 뺀 나머지 = 지난 표현들 */
const pastExpressions = expressions.filter(
  (expression) => expression.id !== expressionOfTheWeek.id,
);

export function WeeklyExpressions() {
  return (
    <SplitSection
      id="expressions"
      surface="sunken"
      ratio="narrow"
      stickyLeft
      ariaLabelledBy="expressions-heading"
      left={
        <div className={styles.aside}>
          <SectionHeading
            labelEn="Today's Expression"
            title="주간 영어 표현"
            lead="매주 하나씩. 뜻만 외우지 말고, 그 주에 한 번은 입으로 써 보기."
            id="expressions-heading"
          />
          <figure
            className={styles.figure}
            style={{ backgroundColor: images.expressionScrabble.tone }}
          >
            <img
              className={styles.image}
              src={images.expressionScrabble.src}
              alt={images.expressionScrabble.alt}
              loading="lazy"
            />
            <figcaption className={styles.caption}>
              표현은 외우는 것이 아니라, 그 주에 한 번 써 보는 것으로 남습니다.
            </figcaption>
          </figure>
        </div>
      }
      right={
        <div className={styles.content}>
          <ExpressionCard expression={expressionOfTheWeek} variant="feature" />

          <h3 className={styles.listTitle}>지난 표현 모아 보기</h3>
          <ul className={styles.list}>
            {pastExpressions.map((expression) => (
              <li key={expression.id}>
                <ExpressionCard expression={expression} headingLevel="h4" />
              </li>
            ))}
          </ul>
        </div>
      }
    />
  );
}
