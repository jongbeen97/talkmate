import type { ReactNode } from 'react';
import styles from './Section.module.css';

export type SectionSurface = 'paper' | 'sunken' | 'ink';

/**
 * ══════════════════════════════════════════════════════════════════════
 * Section — 한 덩어리(가로 밴드) 하나를 감싸는 틀
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【이 파일이 하는 일】
 *   섹션의 위아래 여백과 배경색을 책임집니다. 섹션마다 여백을 직접 주면
 *   값이 제각각이 되고, 스크롤할 때 리듬이 깨집니다.
 *
 * 【배경 세 가지】
 *   paper   투명 — 페이지 전체 배경이 그대로 비칩니다(기본)
 *   sunken  살짝 눌린 띠 — 한 페이지에 한두 번
 *   ink     어두운 밴드 — 한 페이지에 한두 번만. 많이 쓰면 무거워집니다
 *
 * 【좌우 두 칸으로 나누고 싶다면】 이 컴포넌트 대신 SplitSection 을 쓰세요.
 */

interface SectionProps {
  readonly children: ReactNode;
  readonly surface?: SectionSurface | undefined;
  readonly id?: string | undefined;
  readonly tight?: boolean | undefined;
  readonly ariaLabelledBy?: string | undefined;
  readonly className?: string | undefined;
}

/**
 * 페이지를 이루는 가로 밴드 하나.
 *
 * 섹션마다 상하 여백을 직접 쓰지 말고 이 컴포넌트를 쓴다.
 * 여백이 제각각이면 스크롤할 때 리듬이 깨지는데, 그게 '밋밋하다'는 인상의 절반이다.
 */
export function Section({
  children,
  surface = 'paper',
  id,
  tight = false,
  ariaLabelledBy,
  className,
}: SectionProps) {
  const classNames = [styles.section, styles[surface], tight ? styles.tight : null, className]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      className={classNames}
      {...(id === undefined ? {} : { id })}
      {...(ariaLabelledBy === undefined ? {} : { 'aria-labelledby': ariaLabelledBy })}
    >
      <div className="container">{children}</div>
    </section>
  );
}
