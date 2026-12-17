import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  /** 섹션이 '무엇'인지 알려 주는 영문 레이블. 01, 02 같은 번호는 쓰지 않는다 —
   *  번호를 붙이는 순간 페이지가 제출 서류처럼 읽힌다. */
  readonly labelEn: string;
  readonly title: string;
  readonly lead?: string | undefined;
  readonly centered?: boolean | undefined;
  readonly onInk?: boolean | undefined;
  /** h2 가 기본. 페이지에 h1 이 이미 있으므로 섹션은 h2, 그 아래는 h3. */
  readonly as?: 'h2' | 'h3' | undefined;
  readonly id?: string | undefined;
}

export function SectionHeading({
  labelEn,
  title,
  lead,
  centered = false,
  onInk = false,
  as = 'h2',
  id,
}: SectionHeadingProps) {
  const Title = as;
  const classNames = [
    styles.heading,
    centered ? styles.centered : null,
    onInk ? styles.onInk : null,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classNames}>
      <span className={styles.label}>{labelEn}</span>
      <Title className={styles.title} {...(id === undefined ? {} : { id })}>
        {title}
      </Title>
      {lead === undefined ? null : <p className={styles.lead}>{lead}</p>}
    </div>
  );
}
