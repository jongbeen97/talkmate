import type { ActivityPhoto } from '@/content/seasons';
import { Badge } from './Badge';
import styles from './ActivityGallery.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * ActivityGallery — 활동 사진 늘어놓기
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 메인(/)의 '금요일 저녁의 기록', 기수 활동(/seasons)의 '활동 사진'.
 *
 * 【사진을 바꾸려면】 src/content/seasons.ts 의 activityPhotos
 *   - 파일은 public/images/ 에 넣습니다
 *   - 실제 활동 사진으로 바꿨을 때만 isPlaceholder 를 false 로 내리세요 ('예시 사진' 배지가 사라집니다)
 *   - 자세한 절차: docs/CONTENT_GUIDE.md 의 "활동 사진 올리기"
 *
 * 【배치 방식】
 *   layout="mosaic" (기본) 첫 장을 크게 깔고 나머지를 둘러 놓습니다
 *   layout="row"           모두 같은 크기로 한 줄에 놓습니다
 *   좁은 화면에서는 둘 다 가로로 밀어 보는 방식이 됩니다.
 */

interface ActivityGalleryProps {
  readonly photos: readonly ActivityPhoto[];
  readonly layout?: 'mosaic' | 'row' | undefined;
  /** 사진 아래에 붙는 안내 한 줄. 사진이 예시일 때 그 사실을 알리는 용도. */
  readonly hint?: string | undefined;
}

export function ActivityGallery({ photos, layout = 'mosaic', hint }: ActivityGalleryProps) {
  return (
    <div>
      <ul className={`${styles.scroller} ${styles[layout]} ${photos.length === 3 ? styles.three : ''}`}>
        {photos.map((photo) => (
          <li key={photo.id} className={styles.item}>
            <div className={styles.frame} style={{ backgroundColor: photo.tone }}>
              <img className={styles.image} src={photo.src} alt={photo.alt} loading="lazy" />
              <div className={styles.overlay}>
                {photo.isPlaceholder ? (
                  <span className={styles.placeholderBadge}>
                    <Badge tone="onPhoto">예시 사진</Badge>
                  </span>
                ) : null}
                <p className={styles.caption}>{photo.caption}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {hint === undefined ? null : <p className={styles.hint}>{hint}</p>}
    </div>
  );
}
