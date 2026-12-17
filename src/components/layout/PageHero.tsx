import type { SiteImage } from '@/content/images';
import styles from './PageHero.module.css';

interface PageHeroProps {
  readonly labelEn: string;
  readonly title: string;
  readonly lead: string;
  readonly image: SiteImage;
  /** 제목 아래 한 줄로 늘어놓을 짧은 사실들. 없으면 생략. */
  readonly meta?: readonly string[] | undefined;
}

/**
 * ══════════════════════════════════════════════════════════════════════
 * PageHero — 메인을 제외한 모든 페이지의 머리 부분
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 소개·기수 활동·콘텐츠 페이지 맨 위.
 * 【생김새】 사진 → 어두운 겹 → 제목. 메인 히어로보다 낮고 조용합니다.
 * 【제목·설명을 고치려면】 각 페이지 파일(src/pages/*.tsx)에서 직접 넘깁니다.
 */
export function PageHero({ labelEn, title, lead, image, meta }: PageHeroProps) {
  return (
    <div className={styles.hero} style={{ backgroundColor: image.tone }}>
      <img className={styles.image} src={image.src} alt="" aria-hidden="true" loading="eager" />
      <div className={styles.scrim} aria-hidden="true" />
      <div className="container">
        <div className={styles.inner}>
          <span className={styles.label}>{labelEn}</span>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lead}>{lead}</p>
          {meta === undefined ? null : (
            <div className={styles.meta}>
              {meta.map((item) => (
                <span key={item} className={styles.metaItem}>
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
