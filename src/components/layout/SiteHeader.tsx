import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { navItems } from '@/content/nav';
import { links, site } from '@/content/site';
import { ExternalLink } from '@/components/ui/ExternalLink';
import styles from './SiteHeader.module.css';

function navLinkClass({ isActive }: { isActive: boolean }): string {
  return [styles.navLink, isActive ? styles.navLinkActive : null].filter(Boolean).join(' ');
}

/**
 * ══════════════════════════════════════════════════════════════════════
 * SiteHeader — 모든 페이지 맨 위의 머리띠
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 모든 페이지 상단(스크롤해도 따라옵니다).
 * 【메뉴 이름·순서를 바꾸려면】 src/content/nav.ts
 * 【버튼 주소를 바꾸려면】 src/content/site.ts 의 links
 *
 * 【햄버거 메뉴(≡)를 쓰지 않은 이유】
 *   메뉴가 네 개뿐이라 좁은 화면에서도 한 줄에 들어갑니다.
 *   한 번 더 누르게 만들 이유가 없어서 머리띠 아래에 그대로 펼쳐 둡니다.
 */

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={[styles.header, scrolled ? styles.scrolled : null].filter(Boolean).join(' ')}
    >
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand}>
          <span className={styles.brandMark}>{site.nameEn}</span>
          <span className={styles.brandSub}>{site.category}</span>
        </Link>

        <nav className={`${styles.nav} ${styles.desktopOnly}`} aria-label="주요 메뉴">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={navLinkClass}
              end={item.path === '/'}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <ExternalLink
            href={links.apply.href}
            appearance="button"
            variant="primary"
            size="sm"
            ariaLabel={`${links.apply.label} · ${links.apply.sublabel}`}
            className={styles.mobileApply}
          >
            {links.apply.label}
          </ExternalLink>
          <span className={styles.desktopOnly}>
            <ExternalLink
              href={links.question.href}
              appearance="button"
              variant="secondary"
              size="sm"
            >
              {links.question.sublabel}
            </ExternalLink>
          </span>
          <span className={styles.desktopOnly}>
            <ExternalLink
              href={links.apply.href}
              appearance="button"
              variant="primary"
              size="sm"
              ariaLabel={`${links.apply.label} · ${links.apply.sublabel}`}
            >
              {links.apply.sublabel}
            </ExternalLink>
          </span>
        </div>
      </div>

      <nav className={`${styles.mobileNav}`} aria-label="주요 메뉴 (모바일)">
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={navLinkClass} end={item.path === '/'}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
