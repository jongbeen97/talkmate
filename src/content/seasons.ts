/**
 * '기수 활동' 페이지 내용.
 *
 * ■ 활동 사진 교체가 이 파일의 주된 용도다.
 *   지금 들어 있는 사진은 전부 예시(Unsplash 무료 사진)이고,
 *   화면에도 '예시 사진' 배지가 붙어 있다.
 *   실제 활동 사진으로 바꾼 뒤 isPlaceholder 를 false 로 내리면 배지가 사라진다.
 *   → docs/CONTENT_GUIDE.md "활동 사진 올리기" 참고.
 *
 * ■ 아직 확인되지 않은 숫자는 지어내지 않는다. pending() 으로 두면
 *   화면에 '곧 공개' 배지가 붙고, note 에 적은 설명이 운영진에게 남는다.
 */

import { pending, decided, type SettledValue } from '@/lib/settled';

export interface ActivityPhoto {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly tone: string;
  /** true 면 '예시 사진' 배지가 붙는다. 실제 사진으로 교체했으면 false. */
  readonly isPlaceholder: boolean;
}

export const activityPhotos = [
  {
    id: 'photo-01',
    src: '/images/season-01-outdoor-cafe.webp',
    alt: '야외 카페 테이블에 둘러앉아 이야기를 나누는 사람들',
    caption: '금요일 저녁, 첫 질문을 꺼내는 순간',
    tone: '#262626',
    isPlaceholder: true,
  },
  {
    id: 'photo-02',
    src: '/images/season-02-library.webp',
    alt: '서가 사이 큰 테이블에 모여 자료를 보는 사람들',
    caption: '주간 과제 인증 — 이번 주에 한 것 꺼내 놓기',
    tone: '#c0a6a6',
    isPlaceholder: true,
  },
  {
    id: 'photo-03',
    src: '/images/season-03-laughing.webp',
    alt: '밝은 야외에서 함께 웃고 있는 사람들',
    caption: '말이 꼬여도 웃고 넘어가는 분위기',
    tone: '#f3f3f3',
    isPlaceholder: true,
  },
  {
    id: 'photo-04',
    src: '/images/season-04-table.webp',
    alt: '음료를 두고 테이블에 둘러앉아 대화하는 사람들',
    caption: 'WORD UP CULTURE DAY — 장면 하나로 한 시간',
    tone: '#260c0c',
    isPlaceholder: true,
  },
  {
    id: 'photo-05',
    src: '/images/season-05-rooftop.webp',
    alt: '도시 풍경이 보이는 루프탑에 모인 사람들',
    caption: '대면 모임이 있는 주의 마무리',
    tone: '#f3f3f3',
    isPlaceholder: true,
  },
] as const satisfies readonly ActivityPhoto[];

export interface SeasonStat {
  readonly label: string;
  readonly value: SettledValue;
}

export interface Season {
  readonly id: string;
  readonly name: string;
  readonly period: string;
  readonly status: '진행 중' | '종료';
  readonly summary: string;
  readonly stats: readonly SeasonStat[];
}

export const seasons = [
  {
    id: 'season-1',
    name: '1기',
    period: '2026년 9월 ~',
    status: '진행 중',
    summary:
      '토크 메이트의 첫 기수입니다. 매주 금요일 18시에 모여 상황별 회화를 연습하고, 격주로 대면 모임을 가집니다. 지금도 운영 중이라 중간 합류가 가능합니다.',
    stats: [
      { label: '활동 기간', value: decided('2026년 9월 ~ 현재') },
      { label: '모임 주기', value: decided('매주 금요일 18시') },
      { label: '진행 방식', value: decided('격주 대면 / 비대면 병행') },
      {
        label: '누적 모임 횟수',
        value: pending('운영진이 1기 모임 기록을 정리하면 숫자를 넣습니다.'),
      },
    ],
  },
] as const satisfies readonly Season[];

/**
 * 한 주가 어떻게 굴러가는지. '몇 월에 무엇을 했다'는 기록이 아니라,
 * 매주 반복되는 흐름이라 지금 들어와도 그대로 적용된다.
 */
export interface WeeklyFlowStep {
  readonly id: string;
  readonly when: string;
  readonly title: string;
  readonly body: string;
}

export const weeklyFlow = [
  {
    id: 'flow-1',
    when: '모임 전',
    title: '이번 주 주제와 표현 확인',
    body: '그 주의 상황(비즈니스 / 여행 / 일상)과 핵심 표현이 먼저 공유됩니다. 미리 외워 올 필요는 없습니다.',
  },
  {
    id: 'flow-2',
    when: '금요일 18:00',
    title: '문답으로 입 떼기',
    body: '정해진 상황으로 묻고 답합니다. 짝을 바꿔 가며 같은 질문을 여러 번 — 두 번째부터 문장이 달라집니다.',
  },
  {
    id: 'flow-3',
    when: '금요일 중반',
    title: '즉흥 대화와 표현 확장',
    body: '준비 없이 주어지는 상황으로 대화를 이어 갑니다. 막힌 지점에서 필요한 표현을 그 자리에서 채웁니다.',
  },
  {
    id: 'flow-4',
    when: '모임 후',
    title: '주간 인증',
    body: '각자 정한 목표에 맞춰 한 주 동안 한 학습과 스피킹 과제를 인증합니다.',
  },
  {
    id: 'flow-5',
    when: '격주',
    title: 'WORD UP CULTURE DAY',
    body: '영화 감상, 밈 분석, 문화 차이 토론. 영어로 말하는 날이자 영어권 문화를 함께 보는 날입니다.',
  },
] as const satisfies readonly WeeklyFlowStep[];
