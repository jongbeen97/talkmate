/**
 * '동아리 소개' 페이지와 메인 미리보기에서 함께 쓰는 내용.
 *
 * 커리큘럼 항목은 동아리 모집 글의 3개 항목을 그대로 옮긴 것이다.
 * 항목 수를 늘리거나 줄이면 src/content/content.test.ts 가 바로 알려 준다.
 */

import { images, type SiteImage } from './images';

/** 소개 문단 — 줄바꿈은 작성자가 정한 대로 화면에 그대로 나간다(white-space: pre-line). */
export const introParagraphs = [
  '토크 메이트는 영어를 "공부하는" 모임이 아니라, 영어로 "말하는" 모임입니다.',
  '교재를 읽고 끝나는 수업 대신, 매주 금요일 저녁에 모여 실제로 입을 떼는 시간을 만듭니다.\n일상 대화부터 비즈니스 상황까지, 그날의 주제로 묻고 답하고 다시 묻습니다.',
  '영어 공부에서 그치지 않고 실전에서 회화 역량을 기르고 싶은 분,\n다양한 문화를 함께 경험하고 싶은 분이라면 누구나 환영합니다.',
] as const;

/** '이런 분이 오시면 좋아요' — 모집 글의 환영 문구를 사람 말로 풀어 쓴 것. */
export const welcomeList = [
  '문법은 아는데 막상 입이 안 떨어지는 분',
  '혼자 공부하다 보니 말할 상대가 없었던 분',
  '비즈니스 영어가 당장 필요해진 분',
  '영어권 문화와 콘텐츠를 좋아하는 분',
  '꾸준히 할 장치(목표·인증)가 필요한 분',
] as const;

export interface CurriculumItem {
  readonly id: string;
  /** 섹션 안에서의 짧은 이름표. 숫자 대신 '무엇'을 쓴다. */
  readonly tag: string;
  readonly titleEn: string;
  readonly title: string;
  readonly summary: string;
  readonly details: readonly string[];
  readonly image: SiteImage;
}

export const curriculum = [
  {
    id: 'speaking',
    tag: '말하기',
    titleEn: 'Real Conversation',
    title: '실전 영어회화 연습',
    summary: '상황을 정해 놓고 묻고 답합니다. 준비한 문장이 아니라 그 자리에서 만드는 문장으로.',
    details: [
      '비즈니스, 여행, 일상 등 상황별 영어 문답 및 즉흥 대화',
      '주제별 표현 확장과 자연스러운 문장 구사 연습',
    ],
    image: images.curriculumSpeaking,
  },
  {
    id: 'goal',
    tag: '쌓기',
    titleEn: 'Goal & Check',
    title: '목표 설정 및 학습 인증',
    summary:
      '각자의 목표를 정하고, 한 주 동안 한 것을 서로에게 보여 줍니다. 혼자서는 잘 안 되니까요.',
    details: ['개인별 영어 학습 목표 설정', '주간 학습 내용 및 스피킹 과제 인증'],
    image: images.curriculumGoal,
  },
  {
    id: 'media',
    tag: '듣고 따라 하기',
    titleEn: 'Media Based',
    title: '미디어 기반 영어 학습',
    summary:
      '좋아하는 영상과 오디오에서 표현을 모으고, 소리 내어 따라 하며 발음과 억양을 다듬습니다.',
    details: ['영상 및 오디오 자료를 활용한 표현 습득', '대본 리딩과 쉐도잉을 통한 발음·억양 개선'],
    image: images.curriculumMedia,
  },
] as const satisfies readonly CurriculumItem[];

export interface MeritItem {
  readonly id: string;
  readonly labelEn: string;
  readonly title: string;
  readonly body: string;
  readonly points: readonly string[];
  readonly image: SiteImage;
}

/** 토크 메이트 MERIT — 다른 영어 모임과 다른 점 두 가지. */
export const merits = [
  {
    id: 'real-communication',
    labelEn: 'Real Communication',
    title: '실소통 중심 회화 환경',
    body: '같은 교실에서 같은 억양으로 연습하는 환경이 아닙니다. 동아리 안에 다양한 국적·언어·문화적 배경을 가진 구성원이 있어서, 연습이 곧 실제 대화가 됩니다.',
    points: ['서로 다른 배경의 구성원과 직접 대화', '교재 밖 표현과 진짜 반응을 그 자리에서 확인'],
    image: images.meritRealCommunication,
  },
  {
    id: 'word-up-culture-day',
    labelEn: 'Word Up Culture Day',
    title: 'WORD UP CULTURE DAY',
    body: '영어권 문화와 콘텐츠를 주제로 모이는 날입니다. 영화를 같이 보고, 밈을 뜯어보고, "이건 왜 이렇게 말할까"를 이야기합니다.',
    points: ['영화 감상 후 장면·표현 함께 뜯어보기', '밈 분석 · 문화 차이 토론'],
    image: images.cultureDayCinema,
  },
] as const satisfies readonly MeritItem[];
