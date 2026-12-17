import { Link } from 'react-router-dom';
import { navItems } from '@/content/nav';
import { links, organizers, recruit, site } from '@/content/site';
import { ExternalLink } from '@/components/ui/ExternalLink';
import styles from './SiteFooter.module.css';

const currentYear = new Date().getFullYear();

/**
 * ══════════════════════════════════════════════════════════════════════
 * SiteFooter — 모든 페이지 맨 아래
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 모든 페이지 하단(어두운 영역).
 * 【내용을 고치려면】
 *   동아리 이름·소개·연락처: src/content/site.ts
 *   메뉴 목록: src/content/nav.ts
 *
 * 【'개인정보를 수집하지 않습니다' 문구】
 *   사실입니다. 이 사이트에는 폼·쿠키·접속 분석이 없습니다.
 *   그 전제가 바뀌면 이 문구부터 고쳐야 합니다(docs/SECURITY.md).
 */

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div>
            <p className={styles.brandMark}>{site.nameEn}</p>
            <p className={styles.tagline}>{site.tagline}</p>
            <p className={styles.description}>{site.description}</p>
            <div className={styles.ctaRow}>
              <ExternalLink
                href={links.apply.href}
                appearance="button"
                variant="onInkSolid"
                size="md"
                ariaLabel={`${links.apply.label} · ${links.apply.sublabel}`}
              >
                {links.apply.label} · {links.apply.sublabel}
              </ExternalLink>
              <ExternalLink
                href={links.question.href}
                appearance="button"
                variant="onInk"
                size="md"
                ariaLabel={`${links.question.label} · ${links.question.sublabel}`}
              >
                {links.question.label} · {links.question.sublabel}
              </ExternalLink>
            </div>
          </div>

          <div className={styles.columns}>
            <div>
              <h2 className={styles.columnTitle}>Menu</h2>
              <ul className={styles.list}>
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={styles.columnTitle}>Activity</h2>
              <ul className={styles.list}>
                <li>{recruit.schedule.value}</li>
                <li>{recruit.format.value}</li>
                <li>{recruit.region.value}</li>
                <li>{recruit.minimumCommitment.value}</li>
              </ul>
            </div>

            <div>
              <h2 className={styles.columnTitle}>Contact</h2>
              {organizers.map((organizer) => (
                <p key={organizer.name} className={styles.organizer}>
                  <span className={styles.organizerName}>
                    {organizer.affiliation} {organizer.name}
                  </span>
                  <a href={`tel:${organizer.phone.replace(/-/g, '')}`}>{organizer.phone}</a>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.privacyNote}>
            이 사이트는 방문자의 개인정보를 수집하지 않습니다. 쿠키와 접속 분석 도구를 쓰지 않으며,
            지원서 접수는 구글 폼에서, 문의는 카카오 오픈채팅에서 이루어집니다.
          </p>
          <p>
            © {currentYear} {site.nameEn}
          </p>
        </div>
      </div>
    </footer>
  );
}
