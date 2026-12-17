import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { attendance } from '@/content/contents';
import { expressionOfTheWeek, expressions } from '@/content/expressions';
import { sectionCopy } from '@/content/home';
import { SplitSection } from '@/components/layout/SplitSection';
import { ExpressionCard } from '@/components/ui/ExpressionCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { arrowClass, buttonClass } from '@/components/ui/buttonClass';
import { cardClass } from '@/components/ui/cardClass';
import styles from './ExpressionAndMembers.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * ExpressionAndMembers — 한 행에 두 주제를 나란히
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 메인(/), 활동 사진 다음.
 * 【생김새】 왼쪽 '이번 주 표현' / 오른쪽 '회원이 쓰는 것들'.
 *           서로 다른 두 섹션을 한 줄에 둔 유일한 구간입니다.
 *
 * 【글을 고치려면】
 *   왼쪽 제목   : src/content/home.ts 의 sectionCopy.expression
 *   표현 내용   : src/content/expressions.ts (배열 맨 앞이 '이번 주')
 *   오른쪽 제목 : src/content/home.ts 의 sectionCopy.contents
 *   도장판 문구 : src/content/contents.ts 의 attendance
 *
 * 【오른쪽 도장판은 그림입니다】
 *   여기 있는 도장판은 '맛보기'라 눌리지 않습니다.
 *   실제로 눌러서 찍는 도장판은 콘텐츠 페이지(/contents)에 있습니다.
 */

/** 맛보기 도장판에서 미리 찍어 둘 칸 수. 그림일 뿐이라 숫자에 의미는 없습니다. */
const PREVIEW_STAMPED = 5;

/** 메인에서는 이번 주 표현 하나 + 지난 표현 둘까지만 보여 줍니다(전체는 콘텐츠 페이지에). */
const recentExpressions = expressions.slice(1, 3);

interface MemberFeature {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly icon: ReactNode;
}

/** 아이콘은 이모지 대신 선으로 그립니다 — 기기마다 모양이 달라지지 않습니다. */
const memberFeatures: readonly MemberFeature[] = [
  {
    id: 'expression',
    title: '주간 표현 아카이브',
    body: '매주 하나씩 쌓이는 표현과 예문을 모아 둡니다.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          d="M20 4H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3v4l5-4h8a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'member',
    title: '회원 전용 페이지',
    body: '복습 노트와 과제 피드백. 회원가입 후 열립니다.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <rect x="4" y="10" width="16" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'resource',
    title: '회화 자료 다운로드',
    body: '비즈니스 상황별 대화 모음집, 쉐도잉 스크립트 등.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M12 4v10m0 0 4-4m-4 4-4-4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 18h14" strokeLinecap="round" />
      </svg>
    ),
  },
];

const previewSlots = Array.from({ length: attendance.totalSlots }, (_, index) => index + 1);

export function ExpressionAndMembers() {
  const expressionCopy = sectionCopy.expression;
  const contentsCopy = sectionCopy.contents;

  return (
    <SplitSection
      ratio="balanced"
      surface="sunken"
      ariaLabelledBy="expression-heading"
      left={
        <div className={styles.column}>
          <SectionHeading
            labelEn={expressionCopy.labelEn}
            title={expressionCopy.title}
            lead={expressionCopy.lead}
            id="expression-heading"
          />
          <ExpressionCard expression={expressionOfTheWeek} variant="feature" />
          <ul className={styles.pastList}>
            {recentExpressions.map((expression) => (
              <li key={expression.id}>
                <ExpressionCard expression={expression} headingLevel="h3" />
              </li>
            ))}
          </ul>
          <div className={styles.linkRow}>
            <Link to="/contents" className={buttonClass({ variant: 'ghost', size: 'md' })}>
              {expressionCopy.linkLabel}
              <span className={arrowClass} aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      }
      right={
        <div className={styles.column}>
          <SectionHeading
            labelEn={contentsCopy.labelEn}
            title={contentsCopy.title}
            lead={contentsCopy.lead}
            id="members-heading"
            as="h2"
          />

          <div className={cardClass({ pad: 'lg', round: 'lg', className: styles.stampPanel })}>
            <div className={styles.stampHead}>
              <h3 className={styles.stampTitle}>{attendance.title}</h3>
              <span className={styles.stampCount}>
                {attendance.totalSlots}칸 중 {PREVIEW_STAMPED}칸
              </span>
            </div>

            {/* 그림일 뿐이라 스크린리더에는 읽히지 않게 둡니다. */}
            <div className={styles.board} aria-hidden="true">
              {previewSlots.map((week) => (
                <span
                  key={week}
                  className={[styles.slot, week <= PREVIEW_STAMPED ? styles.slotStamped : null]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {week <= PREVIEW_STAMPED ? (
                    <span className={styles.stampWord}>{attendance.stampedWord}</span>
                  ) : (
                    week
                  )}
                </span>
              ))}
            </div>

            <p className={styles.featureBody}>
              모임에 온 주에 도장 하나. 콘텐츠 페이지에서 직접 찍어 볼 수 있습니다.
            </p>
          </div>

          <ul className={styles.featureList}>
            {memberFeatures.map((feature) => (
              <li key={feature.id} className={cardClass({ pad: 'md', className: styles.feature })}>
                <span className={styles.featureIcon}>{feature.icon}</span>
                <span>
                  <span className={styles.featureTitle}>{feature.title}</span>
                  <br />
                  <span className={styles.featureBody}>{feature.body}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className={styles.linkRow}>
            <Link to="/contents" className={buttonClass({ variant: 'primary', size: 'md' })}>
              {contentsCopy.linkLabel}
              <span className={arrowClass} aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      }
    />
  );
}
