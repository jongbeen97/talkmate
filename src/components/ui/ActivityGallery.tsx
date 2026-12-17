import type { ActivityPhoto } from '@/content/seasons';
import { Badge } from './Badge';
import styles from './ActivityGallery.module.css';

interface ActivityGalleryProps {
  readonly photos: readonly ActivityPhoto[];
  /** 아래에 붙는 안내 한 줄. 사진이 예시일 때 그 사실을 알리는 용도. */
  readonly hint?: string | undefined;
}

/**
 * 활동 사진 가로 나열.
 *
 * isPlaceholder 가 true 인 사진에는 '예시 사진' 배지가 붙는다.
 * 실제 사진으로 교체한 뒤 content/seasons.ts 에서 false 로 내리면 사라진다.
 */
export function ActivityGallery({ photos, hint }: ActivityGalleryProps) {
  return (
    <div>
      <ul className={styles.scroller}>
        {photos.map((photo) => (
          <li key={photo.id} className={styles.item}>
            <div className={styles.frame} style={{ backgroundColor: photo.tone }}>
              <img className={styles.image} src={photo.src} alt={photo.alt} loading="lazy" />
              <div className={styles.overlay}>
                {photo.isPlaceholder ? (
                  <span className={styles.placeholderBadge}>
                    <Badge tone="pending">예시 사진</Badge>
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
