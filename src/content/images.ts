/**
 * 사이트에서 쓰는 사진 목록.
 *
 * ■ 사진을 우리 동아리 실제 사진으로 바꾸는 법
 *   1. public/images/ 에 같은 파일명으로 덮어쓰거나, 새 파일명을 넣고 아래 src 를 고친다.
 *   2. alt 는 "눈이 안 보이는 사람에게 이 사진을 한 문장으로 설명한다"는 기준으로 다시 쓴다.
 *   3. tone 은 사진이 로딩되기 전에 깔리는 평균색이다. 대충 비슷한 색이면 된다.
 *   자세한 절차는 docs/CONTENT_GUIDE.md 의 "사진 교체" 항목.
 *
 * ■ 지금 들어 있는 사진은 Unsplash 의 무료 라이선스 사진이다(상업적 이용 가능).
 *   실제 활동 사진이 준비되면 전부 교체하는 것을 전제로 깔아 둔 것이다.
 */

export interface SiteImage {
  readonly src: string;
  readonly alt: string;
  /** 사진이 뜨기 전에 보여 줄 평균색. 레이아웃이 흰색으로 번쩍이는 것을 막는다. */
  readonly tone: string;
}

export const images = {
  heroConversation: {
    src: '/images/hero-conversation.webp',
    alt: '카페 테이블에 둘러앉아 웃으며 이야기를 나누는 사람들',
    tone: '#d9d9d9',
  },
  aboutCafeTalk: {
    src: '/images/about-cafe-talk.webp',
    alt: '카페 창가 테이블에서 네 사람이 마주 보고 대화하는 모습',
    tone: '#8c4026',
  },
  meritRealCommunication: {
    src: '/images/merit-real-communication.webp',
    alt: '여러 사람이 나무 테이블에 둘러앉아 함께 이야기하는 모습',
    tone: '#262626',
  },
  curriculumSpeaking: {
    src: '/images/curriculum-speaking.webp',
    alt: '회의실 테이블에 모여 서로의 이야기를 듣고 있는 사람들',
    tone: '#d9d9d9',
  },
  curriculumGoal: {
    src: '/images/curriculum-goal.webp',
    alt: '책상에서 노트에 학습 목표를 적고 있는 사람',
    tone: '#f3f3f3',
  },
  curriculumMedia: {
    src: '/images/curriculum-media.webp',
    alt: '헤드폰을 쓰고 노트북으로 영상 자료를 보며 따라 말하는 사람',
    tone: '#8c8c73',
  },
  cultureDayCinema: {
    src: '/images/culture-day-cinema.webp',
    alt: '극장 좌석에 나란히 앉아 화면을 보고 있는 관객들',
    tone: '#262626',
  },
  bandGoldenHour: {
    src: '/images/band-golden-hour.webp',
    alt: '해 질 무렵 도시와 바다가 함께 보이는 풍경',
    tone: '#595959',
  },
  contentsCafeInterior: {
    src: '/images/contents-cafe-interior.webp',
    alt: '따뜻한 조명이 켜진 카페 내부',
    tone: '#400c0c',
  },
  expressionScrabble: {
    src: '/images/expression-scrabble.webp',
    alt: "나무 타일로 'learn languages' 를 만들어 놓은 모습",
    tone: '#59260c',
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
