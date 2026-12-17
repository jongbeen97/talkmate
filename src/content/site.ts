/**
 * 동아리의 '사실' 단일 출처.
 *
 * 모집 요강에 들어가는 숫자/날짜/연락처는 전부 여기에만 있다.
 * 페이지나 섹션 파일에 같은 값을 다시 적지 말 것 — 한쪽만 고쳐져서 서로 다른 말을 하게 된다.
 */

import { decided, type SettledValue } from '@/lib/settled';

export const site = {
  /** 영문 워드마크. 디스플레이 서체로 크게 들어간다. */
  nameEn: 'TALK MATE',
  /** 한글 표기. 본문 안에서 부를 때 쓴다. */
  nameKo: '토크 메이트',
  tagline: '오늘의 대화가 내일의 영어 실력으로',
  /** 카테고리. 헤더/푸터/메타 설명에 함께 붙는다. */
  category: '영어 회화 문화 동아리',
  description:
    '일상부터 비즈니스까지 영어로 소통하고 성장하는 영어 회화 문화 동아리입니다. 영어 공부에서 그치지 않고 실전에서 회화 역량을 기르고, 다양한 문화 체험을 함께합니다.',
} as const;

/** 모집·활동 정보. 지원을 고민하는 사람이 가장 먼저 확인하는 값들. */
export const recruit = {
  /** 히어로 상단 한 줄 요약 */
  statusLine: '2026년 9월부터 운영 중 · 상시 모집',
  region: decided('서울권 내 활동'),
  schedule: decided('매주 금요일 18시'),
  format: decided('격주 대면 / 비대면 병행'),
  period: decided('2026년 9월 ~ (현재 운영 중)'),
  minimumCommitment: decided('기본 3개월 이상 활동'),
  fee: decided('별도 회비 없음 · 모임 장소 음료값만'),
} as const satisfies Record<string, SettledValue | string>;

/**
 * 바깥으로 나가는 링크.
 *
 * 여기 적힌 주소는 그대로 쓰이지 않는다. components/ui/ExternalLink 가
 * lib/safeUrl 의 허용 목록으로 한 번 더 검사하고, 통과하지 못하면 링크 대신 글자만 남는다.
 * 그러므로 주소를 바꿀 때 호스트가 바뀐다면 ALLOWED_EXTERNAL_HOSTS 도 같이 고쳐야 한다.
 */
export const links = {
  apply: {
    label: 'APPLY',
    sublabel: '지원하기',
    description: '구글 폼으로 연결됩니다',
    href: 'https://forms.gle/qFCJiFGwoAY8qvDL8',
  },
  question: {
    label: 'QUESTION',
    sublabel: '문의하기',
    description: '카카오 오픈채팅으로 연결됩니다',
    href: 'https://open.kakao.com/o/sbKeBR1i',
  },
} as const;

/** 운영진 — 모집 글에 공개된 연락처만 싣는다. 비공개 연락처를 여기에 추가하지 말 것. */
export const organizers = [
  {
    name: '김세영',
    role: '운영진',
    affiliation: '영문 25학번',
    phone: '010-8655-2070',
  },
] as const;

export type OrganizerEntry = (typeof organizers)[number];
