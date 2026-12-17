import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { buttonClass, type ButtonSize, type ButtonVariant } from './buttonClass';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  readonly children: ReactNode;
  readonly variant?: ButtonVariant | undefined;
  readonly size?: ButtonSize | undefined;
  readonly block?: boolean | undefined;
  readonly className?: string | undefined;
}

/**
 * ══════════════════════════════════════════════════════════════════════
 * Button — 눌러서 '무언가가 일어나는' 버튼
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【언제 이걸 쓰나】 도장 찍기, 모달 닫기처럼 페이지 안에서 동작이 일어날 때.
 * 【다른 곳으로 이동할 때는】
 *   사이트 안의 페이지 → LinkButton
 *   바깥 주소(구글 폼 등) → ExternalLink  (반드시 이것을 거쳐야 합니다)
 */
export function Button({
  children,
  variant,
  size,
  block,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonClass({ variant, size, block, className })} {...rest}>
      {children}
    </button>
  );
}
