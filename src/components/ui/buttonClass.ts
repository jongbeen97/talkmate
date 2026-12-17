import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'onInk' | 'onInkSolid' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonStyleOptions {
  readonly variant?: ButtonVariant | undefined;
  readonly size?: ButtonSize | undefined;
  readonly block?: boolean | undefined;
  readonly className?: string | undefined;
}

/**
 * 버튼 모양 클래스를 만든다.
 *
 * <button>, 내부 링크(<Link>), 외부 링크(<a>)는 서로 다른 요소지만 같은 모양이어야 한다.
 * 그래서 '모양'만 이 함수가 책임지고, '요소 선택'은 각 컴포넌트가 한다.
 * (한쪽 분기에서 클래스를 빠뜨리면 같은 버튼이 두 가지 크기로 렌더되는 사고가 난다.)
 */
export function buttonClass({
  variant = 'primary',
  size = 'md',
  block = false,
  className,
}: ButtonStyleOptions = {}): string {
  return [styles.base, styles[variant], styles[size], block ? styles.block : null, className]
    .filter((value): value is string => typeof value === 'string' && value.length > 0)
    .join(' ');
}

export const arrowClass = styles.arrow ?? '';
