/**
 * "아직 정해지지 않은 값"을 타입으로 구분한다.
 *
 * 빈 문자열은 '깜빡하고 안 채운 값'과 '아직 못 정한 값'을 구분하지 못한다.
 * pending 에는 무엇이 풀려야 정해지는지(note)를 같이 적어, 다음 사람이 물어보지 않아도 되게 한다.
 *
 * 화면에서는 pending 값을 색만으로 표시하지 말 것 — 배지 + 글자 라벨을 함께 쓴다.
 */

export interface PendingValue {
  readonly state: 'pending';
  readonly note: string;
}

export interface DecidedValue {
  readonly state: 'decided';
  readonly value: string;
}

export type SettledValue = PendingValue | DecidedValue;

export function pending(note: string): PendingValue {
  return { state: 'pending', note };
}

export function decided(value: string): DecidedValue {
  return { state: 'decided', value };
}

export function isDecided(settled: SettledValue): settled is DecidedValue {
  return settled.state === 'decided';
}

/** 화면에 뿌릴 문자열. 미정이면 em dash — 반복되는 ○○○ 는 로딩 중처럼 보인다. */
export function displayValue(settled: SettledValue): string {
  return settled.state === 'decided' ? settled.value : '—';
}
