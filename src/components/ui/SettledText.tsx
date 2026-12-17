import { isDecided, type SettledValue } from '@/lib/settled';
import { Badge } from './Badge';

interface SettledTextProps {
  readonly value: SettledValue;
  readonly className?: string | undefined;
}

/**
 * 정해진 값이면 그대로, 아직 안 정해진 값이면 '곧 공개' 배지를 보여 준다.
 *
 * '미정' 이라는 단어는 쓰지 않는다 — 읽는 사람 입장에서 '정해진 게 없는 모임'처럼 들린다.
 * 색만으로 구분하지 않도록 배지(점선 테두리) + 글자 라벨을 함께 쓴다.
 */
export function SettledText({ value, className }: SettledTextProps) {
  if (isDecided(value)) {
    return <span className={className}>{value.value}</span>;
  }

  return (
    <span className={className} title={value.note}>
      <Badge tone="pending">곧 공개</Badge>
    </span>
  );
}
