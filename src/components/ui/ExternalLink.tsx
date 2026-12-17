import type { ReactNode } from 'react';
import { toSafeExternalUrl } from '@/lib/safeUrl';
import { buttonClass, type ButtonSize, type ButtonVariant } from './buttonClass';
import styles from './ExternalLink.module.css';

interface ExternalLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  /** 'button' 이면 버튼 모양, 'text' 면 본문 속 링크 모양. */
  readonly appearance?: 'button' | 'text' | undefined;
  readonly variant?: ButtonVariant | undefined;
  readonly size?: ButtonSize | undefined;
  readonly block?: boolean | undefined;
  readonly className?: string | undefined;
  /** 스크린리더에 읽힐 설명. 버튼 글자가 'APPLY' 처럼 짧을 때 필요하다. */
  readonly ariaLabel?: string | undefined;
}

/**
 * 바깥으로 나가는 유일한 통로.
 *
 * 이 컴포넌트를 거치지 않고 <a href={...} target="_blank"> 를 직접 쓰면
 * 검증(lib/safeUrl)을 통째로 건너뛰게 된다. 그래서 프로젝트 규칙상
 * target="_blank" 는 이 파일에서만 등장해야 한다.
 *   확인: grep -rn 'target="_blank"' src/ --include=*.tsx
 *
 * 주소가 허용 목록을 통과하지 못하면 링크를 만들지 않고 글자만 남긴다(fail closed).
 * 잘못된 주소로 지원자를 보내느니, 링크가 없는 편이 낫다.
 */
export function ExternalLink({
  href,
  children,
  appearance = 'text',
  variant,
  size,
  block,
  className,
  ariaLabel,
}: ExternalLinkProps) {
  const safeHref = toSafeExternalUrl(href);

  if (safeHref === null) {
    return (
      <span className={styles.blocked} title="허용되지 않은 주소라 링크를 만들지 않았습니다.">
        {children}
      </span>
    );
  }

  const classNames =
    appearance === 'button'
      ? buttonClass({ variant, size, block, className })
      : [styles.text, className].filter(Boolean).join(' ');

  return (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer"
      className={classNames}
      {...(ariaLabel === undefined ? {} : { 'aria-label': ariaLabel })}
    >
      {children}
      <span className="visually-hidden"> (새 창에서 열림)</span>
    </a>
  );
}
