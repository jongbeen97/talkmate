import type { ReactNode } from 'react';
import styles from './Badge.module.css';

export type BadgeTone = 'accent' | 'teal' | 'ink' | 'neutral' | 'pending' | 'onPhoto';

interface BadgeProps {
  readonly children: ReactNode;
  readonly tone?: BadgeTone | undefined;
  /** 앞에 작은 점을 붙인다. '진행 중' 같은 상태 표시에 쓴다. */
  readonly withDot?: boolean | undefined;
  readonly className?: string | undefined;
}

export function Badge({ children, tone = 'neutral', withDot = false, className }: BadgeProps) {
  const classNames = [styles.badge, styles[tone], className].filter(Boolean).join(' ');

  return (
    <span className={classNames}>
      {withDot ? <span className={styles.dot} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
