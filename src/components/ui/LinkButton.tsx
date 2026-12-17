import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { buttonClass, type ButtonSize, type ButtonVariant } from './buttonClass';

interface LinkButtonProps {
  readonly to: string;
  readonly children: ReactNode;
  readonly variant?: ButtonVariant | undefined;
  readonly size?: ButtonSize | undefined;
  readonly block?: boolean | undefined;
  readonly className?: string | undefined;
}

/** 사이트 안의 다른 페이지로 가는 버튼. 외부 주소는 절대 여기로 보내지 말 것(ExternalLink 사용). */
export function LinkButton({ to, children, variant, size, block, className }: LinkButtonProps) {
  return (
    <Link to={to} className={buttonClass({ variant, size, block, className })}>
      {children}
    </Link>
  );
}
