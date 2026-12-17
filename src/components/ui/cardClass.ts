import styles from './Card.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * cardClass — '네모 상자' 모양을 만들어 주는 함수
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【이 파일이 하는 일】
 *   카드의 배경·테두리·그림자·여백을 한 곳에서 정합니다.
 *   상자가 <div> 일 수도 <li> 일 수도 <button> 일 수도 있기 때문에,
 *   '모양'만 이 함수가 책임지고 '어떤 태그인지'는 쓰는 쪽이 정합니다.
 *
 * 【쓰는 법】
 *   <li className={cardClass({ tone: 'solid', pad: 'md', lift: true })}>
 *
 * 【고치려면】
 *   색과 여백 값은 Card.module.css 에 있습니다. 새 종류가 필요하면 거기에 추가하고
 *   아래 CardTone 타입에도 이름을 넣어 주세요(안 넣으면 타입 오류로 알려 줍니다).
 */

export type CardTone = 'solid' | 'sunken' | 'ink' | 'outline' | 'glass';
export type CardPad = 'none' | 'sm' | 'md' | 'lg';

export interface CardStyleOptions {
  /** 상자의 종류. 기본은 흰 카드(solid). */
  readonly tone?: CardTone | undefined;
  /** 안쪽 여백. 기본은 md. */
  readonly pad?: CardPad | undefined;
  /** 마우스를 올리면 살짝 떠오릅니다. 누를 수 있는 카드에만 켜세요. */
  readonly lift?: boolean | undefined;
  /** 모서리를 크게(큰 블록용). */
  readonly round?: 'md' | 'lg' | undefined;
  /** 안쪽 사진이 모서리 밖으로 나가지 않게 잘라 냅니다. */
  readonly clip?: boolean | undefined;
  readonly className?: string | undefined;
}

const padClass: Record<CardPad, string | undefined> = {
  none: styles.padNone,
  sm: styles.padSm,
  md: styles.padMd,
  lg: styles.padLg,
};

export function cardClass({
  tone = 'solid',
  pad = 'md',
  lift = false,
  round = 'md',
  clip = false,
  className,
}: CardStyleOptions = {}): string {
  return [
    styles.card,
    styles[tone],
    padClass[pad],
    lift ? styles.lift : null,
    round === 'lg' ? styles.roundLg : null,
    clip ? styles.clip : null,
    className,
  ]
    .filter((value): value is string => typeof value === 'string' && value.length > 0)
    .join(' ');
}
