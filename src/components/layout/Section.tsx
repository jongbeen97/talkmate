import type { ReactNode } from 'react';
import styles from './Section.module.css';

export type SectionSurface = 'paper' | 'sunken' | 'ink';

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
