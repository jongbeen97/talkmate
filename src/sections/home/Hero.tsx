import { hero, quickFacts } from '@/content/home';
import { images } from '@/content/images';
import { links, recruit, site } from '@/content/site';
import { Badge } from '@/components/ui/Badge';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { cardClass } from '@/components/ui/cardClass';
import styles from './Hero.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * Hero — 메인 페이지 첫 화면
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 메인(/) 맨 위. 라벤더 바탕에 글은 왼쪽, 포스터는 오른쪽
 *   (모바일에서는 글 아래)에 비스듬히 놓인다.
 *
 * 【글을 고치려면】 src/content/home.ts 의 hero / quickFacts
 * 【포스터를 바꾸려면】 src/content/images.ts 의 heroPoster (alt 도 함께 고칠 것)
 * 【버튼 주소를 바꾸려면】 src/content/site.ts 의 links
 *
 * 이 파일에는 한국어 문장이 하나도 없습니다. 그게 정상입니다 —
 * 글은 전부 content 폴더에서 가져옵니다.
 */
export function Hero() {
  return (
    <>
      <div className={styles.hero}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrow}>{hero.eyebrow}</span>
            <Badge tone="accent" withDot>
              {recruit.statusLine}
            </Badge>
          </div>

          <h1 className={styles.headline}>
            <span className={styles.wordmark}>{site.nameEn}</span>
            {hero.headline}
          </h1>

          <p className={styles.lead}>{hero.lead}</p>

          <div className={styles.actions}>
            <ExternalLink
              href={links.apply.href}
              appearance="button"
              variant="onInkSolid"
              size="lg"
              className={styles.ctaSolid}
              ariaLabel={`${links.apply.label} · ${links.apply.sublabel}`}
            >
              {links.apply.label}
            </ExternalLink>
            <ExternalLink
              href={links.question.href}
              appearance="button"
              variant="onInk"
              size="lg"
              className={styles.ctaGhost}
              ariaLabel={`${links.question.label} · ${links.question.sublabel}`}
            >
              {links.question.label}
            </ExternalLink>
          </div>

          <p className={styles.applyNote}>
            <span>APPLY · {links.apply.description}</span>
            <span>QUESTION · {links.question.description}</span>
          </p>
        </div>

        {/* 포스터는 장식이 아니라 동아리를 소개하는 그림이라 CSS 배경이 아닌 <img> 로 둔다.
            글 다음에 두어 모바일에서는 글 → 포스터 순서로 읽힌다. */}
        <img
          className={styles.poster}
          src={images.heroPoster.src}
          alt={images.heroPoster.alt}
          width={905}
          height={1280}
          style={{ backgroundColor: images.heroPoster.tone }}
          fetchPriority="high"
        />
      </div>

      {/* 히어로 아래쪽에 걸치는 요약 카드 3장 */}
      <div className={styles.factsWrap}>
        <div className="container">
          <ul className={styles.facts}>
            {quickFacts.map((fact) => (
              <li key={fact.label} className={cardClass({ pad: 'md', className: styles.fact })}>
                <span className={styles.factLabel}>{fact.label}</span>
                <span className={styles.factEmphasis}>{fact.emphasis}</span>
                <span className={styles.factDetail}>{fact.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
