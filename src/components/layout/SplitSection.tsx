import type { ReactNode } from 'react';
import type { SectionSurface } from './Section';
import styles from './SplitSection.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * SplitSection — 한 행을 좌/우 두 칸으로 나누는 섹션
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【이 파일이 하는 일】
 *   화면을 가로로 두 칸으로 나눠 주는 틀입니다. 쓰임새가 두 가지입니다.
 *     (1) 왼쪽에 섹션 제목, 오른쪽에 내용   → ratio="narrow" + stickyLeft
 *     (2) 성격이 다른 두 블록을 나란히      → ratio="balanced"
 *
 * 【왜 필요한가】
 *   모든 섹션이 "제목 → 그 아래 카드" 순서로만 쌓이면 페이지가 자동 생성된
 *   템플릿처럼 보입니다. 한 행에 두 가지를 놓는 구간을 섞어야 지면에 리듬이 생깁니다.
 *
 * 【좁은 화면에서는】
 *   1024px 미만에서는 자동으로 위아래 한 줄로 쌓입니다. 따로 할 일이 없습니다.
 *
 * 【고치려면】
 *   좌우 비율은 SplitSection.module.css 의 .narrow / .wide / .balanced 세 가지뿐입니다.
 *   새 비율이 필요하면 거기에 추가하고 docs/DESIGN_SYSTEM.md 에 적어 주세요.
 */

interface SplitSectionProps {
  /** 왼쪽 칸에 들어갈 내용. 보통 섹션 제목(SectionHeading)입니다. */
  readonly left: ReactNode;
  /** 오른쪽 칸에 들어갈 내용. */
  readonly right: ReactNode;
  /**
   * 좌우 폭 비율.
   *   narrow   왼쪽 4 : 오른쪽 7  (제목 + 긴 내용)
   *   wide     왼쪽 7 : 오른쪽 5  (사진 + 설명)
   *   balanced 왼쪽 1 : 오른쪽 1  (서로 다른 두 주제)
   */
  readonly ratio?: 'narrow' | 'wide' | 'balanced' | undefined;
  /** 스크롤할 때 왼쪽 칸이 화면에 붙어 따라오게 합니다(넓은 화면에서만). */
  readonly stickyLeft?: boolean | undefined;
  /** 좁은 화면에서 오른쪽 칸을 먼저 보여 줍니다. */
  readonly reverseOnMobile?: boolean | undefined;
  readonly surface?: SectionSurface | undefined;
  readonly id?: string | undefined;
  readonly ariaLabelledBy?: string | undefined;
}

export function SplitSection({
  left,
  right,
  ratio = 'narrow',
  stickyLeft = false,
  reverseOnMobile = false,
  surface = 'paper',
  id,
  ariaLabelledBy,
}: SplitSectionProps) {
  const sectionClass = [styles.section, styles[surface]].join(' ');
  const gridClass = [
    styles.grid,
    styles[ratio],
    stickyLeft ? styles.stickyLeft : null,
    reverseOnMobile ? styles.reverseOnMobile : null,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      className={sectionClass}
      {...(id === undefined ? {} : { id })}
      {...(ariaLabelledBy === undefined ? {} : { 'aria-labelledby': ariaLabelledBy })}
    >
      <div className="container">
        <div className={gridClass}>
          <div>{left}</div>
          <div>{right}</div>
        </div>
      </div>
    </section>
  );
}
