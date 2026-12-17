/**
 * 사이트에서 쓰는 사진 목록.
 *
 * ■ 사진을 우리 동아리 실제 사진으로 바꾸는 법
 *   1. public/images/ 에 새 파일명으로 넣고 아래 src 를 고친다.
 *      (같은 이름으로 덮어쓰지 말 것 — /images/* 에 1년 캐시가 걸려 있어
 *       이미 방문한 사람에게는 옛 사진이 계속 보인다. docs/DEPLOYMENT.md)
 *   2. alt 는 "눈이 안 보이는 사람에게 이 사진을 한 문장으로 설명한다"는 기준으로 다시 쓴다.
 *   3. tone 은 사진이 로딩되기 전에 깔리는 평균색이다. 대충 비슷한 색이면 된다.
 *   자세한 절차는 docs/CONTENT_GUIDE.md 의 "사진 교체" 항목.
 *
 * ■ 아래 다섯 장은 운영진이 보내 준 실제 활동 사진이다.
 *     aboutStudyroom / curriculumSpeaking / curriculumGoal / curriculumMedia / expressionNotes
 *   메인 히어로는 사진 대신 동아리 포스터(heroPoster)를 쓴다.
 *   나머지(MERIT, 컬처데이, 맺음 배경 등)는 아직 Unsplash 무료 사진이고,
 *   실제 사진이 준비되면 같은 방법으로 하나씩 바꾸면 된다.
 *   public/images/hero-conversation.webp 는 index.html 의 og:image(링크 미리보기)로만 남아 있다.
 */

export interface SiteImage {
  readonly src: string;
  readonly alt: string;
  /** 사진이 뜨기 전에 보여 줄 평균색. 레이아웃이 흰색으로 번쩍이는 것을 막는다. */
  readonly tone: string;
}

export const images = {
  /** 메인 첫 화면 오른쪽(모바일은 글 아래)에 비스듬히 놓이는 동아리 포스터. */
  heroPoster: {
    src: '/images/talkmate-poster.jpg',
    alt: "보라색 바탕에 눈이 달린 동그란 캐릭터와 구름이 둘러싼 가운데 'TALK MATE 영어 회화 문화 동아리'라고 적힌 동아리 포스터",
    tone: '#b392ec',
  },
  bunnyStudy: {
    src: '/images/talkmate-bunny-study.webp',
    alt: '공책에 연필로 공부하는 흰 토끼 캐릭터',
    tone: '#f5ede2',
  },
  bunnyReading: {
    src: '/images/talkmate-bunny-reading.webp',
    alt: '책을 읽고 있는 흰 토끼 캐릭터',
    tone: '#f5ede2',
  },
  bunnyTalk: {
    src: '/images/talkmate-bunny-talk.webp',
    alt: '차를 마시며 대화하는 두 토끼 캐릭터',
    tone: '#f5ede2',
  },
  aboutStudyroom: {
    src: '/images/about-studyroom.webp',
    alt: '창가 스터디룸에서 노트북과 공책을 펴 놓고 각자 준비하는 동아리 멤버 세 사람',
    tone: '#6c625e',
  },
  meritRealCommunication: {
    src: '/images/merit-real-communication.webp',
    alt: '여러 사람이 나무 테이블에 둘러앉아 함께 이야기하는 모습',
    tone: '#262626',
  },
  curriculumSpeaking: {
    src: '/images/curriculum-speaking-discussion.webp',
    alt: "화이트보드에 적힌 토론 주제 'What makes a good teammate?' 를 보며 앉아 있는 멤버들",
    tone: '#767473',
  },
  curriculumGoal: {
    src: '/images/curriculum-goal-toeic.webp',
    alt: '토익 교재와 손으로 단어를 정리한 공책이 책상에 놓여 있는 모습',
    tone: '#5c6665',
  },
  curriculumMedia: {
    src: '/images/curriculum-media-reading.webp',
    alt: '테이블에 나란히 앉아 영어 원서 The Little Prince 를 함께 읽는 멤버 세 사람',
    tone: '#766a5f',
  },
  cultureDayCinema: {
    src: '/images/culture-day-cinema.webp',
    alt: '극장 좌석에 앉아 팝콘을 들고 영화를 보는 사람들',
    tone: '#0c2640',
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
  expressionNotes: {
    src: '/images/expression-vocab-notes.webp',
    alt: '펼친 영어책 옆에 그날 나온 단어와 뜻을 적어 둔 공책 여러 권',
    tone: '#968c81',
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
