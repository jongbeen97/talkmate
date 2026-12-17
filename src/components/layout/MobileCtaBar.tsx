import { links } from '@/content/site';
import { ExternalLink } from '@/components/ui/ExternalLink';
import styles from './MobileCtaBar.module.css';

/**
 * 모바일에서 화면 아래에 늘 떠 있는 행동 버튼.
 *
 * 페이지 어디를 보고 있든 '지원하기'와 '문의하기'가 한 번의 터치 거리에 있어야 한다.
 * 마지막 줄을 가리지 않도록 각 페이지 끝에 .mobile-cta-spacer 를 둔다(global.css).
 */
export function MobileCtaBar() {
  return (
    <div className={styles.bar}>
      <ExternalLink
        href={links.apply.href}
        appearance="button"
        variant="primary"
        size="md"
        block
        ariaLabel={`${links.apply.label} · ${links.apply.sublabel}`}
      >
        {links.apply.sublabel}
      </ExternalLink>
      <ExternalLink
        href={links.question.href}
        appearance="button"
        variant="secondary"
        size="md"
        block
        ariaLabel={`${links.question.label} · ${links.question.sublabel}`}
      >
        {links.question.sublabel}
      </ExternalLink>
    </div>
  );
}
