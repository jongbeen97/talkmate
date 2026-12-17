/**
 * 메인 페이지 전용 문구.
 *
 * 사실(일정·기간·링크)은 여기에 적지 않는다 — content/site.ts 에서 가져다 쓴다.
 * 이 파일에는 '어떻게 말할지'만 둔다.
 */

export const hero = {
  eyebrow: '영어 회화 문화 동아리',
  /** 줄바꿈 위치를 작성자가 정한다. 화면에서 white-space: pre-line 으로 그대로 나간다. */
  headline: '오늘의 대화가\n내일의 영어 실력으로',
  lead: '일상부터 비즈니스까지, 영어로 소통하고 성장하는 사람들.\n매주 금요일 저녁, 우리는 실제로 입을 뗍니다.',
  scrollHint: '아래로 내려 보기',
} as const;

/** 히어로 바로 아래 가로로 놓이는 요약 정보. 지원 전에 제일 먼저 확인하는 세 가지. */
export const quickFacts = [
  { label: '언제', emphasis: '매주 금요일 18시', detail: '격주 대면 / 비대면 병행' },
  { label: '어디서', emphasis: '서울권', detail: '대면 모임은 서울 안에서' },
  { label: '모집', emphasis: '상시 모집', detail: '운영 중 · 기본 3개월 이상' },
] as const;

/**
 * 히어로 다음에 오는 공감 구간.
 * 커리큘럼(해결책)을 보여 주기 전에 '내 이야기구나' 하는 지점을 먼저 둡니다.
 * 항목 목록은 src/content/about.ts 의 welcomeList 를 그대로 가져다 씁니다
 * (두 곳에 같은 문장을 적어 두면 한쪽만 고쳐집니다).
 */
export const intro = {
  labelEn: 'Why Talk Mate',
  title: '문법은 아는데,\n입이 안 떨어지는 사람들',
  lead: '토크 메이트는 영어를 "공부하는" 모임이 아니라 영어로 "말하는" 모임입니다.\n매주 금요일 저녁, 실제로 입을 떼는 자리를 만듭니다.',
  listTitle: '이런 분이 오시면 좋아요',
  photoCaption: '같은 질문을 짝을 바꿔 가며 여러 번 — 두 번째부터 문장이 달라집니다.',
} as const;

export const sectionCopy = {
  curriculum: {
    labelEn: 'Curriculum',
    title: '세 가지를 반복합니다',
    lead: '말하고, 쌓고, 따라 합니다. 한 주에 세 가지가 다 들어갑니다.',
    linkLabel: '커리큘럼 자세히 보기',
  },
  merit: {
    labelEn: 'Why Talk Mate',
    title: '토크 메이트가 다른 점',
    lead: '연습이 연습으로 끝나지 않도록, 두 가지 장치를 두었습니다.',
    linkLabel: '동아리 소개 보기',
  },
  seasons: {
    labelEn: 'Moments',
    title: '금요일 저녁의 기록',
    lead: '톡메이트의 모임 분위기를 보여 주는 예시 이미지 세 장.',
    linkLabel: '기수 활동 전체 보기',
  },
  expression: {
    labelEn: "Today's Expression",
    title: '이번 주 표현',
    lead: '매주 하나씩, 그날 바로 써먹을 수 있는 표현을 가져갑니다.',
    linkLabel: '콘텐츠 페이지에서 더 보기',
  },
  contents: {
    labelEn: 'Members',
    title: '회원이 되면 쓰는 것들',
    lead: '출석 도장판, 주간 표현, 회화 자료. 혼자 하면 흐지부지되는 것들을 붙잡아 주는 장치입니다.',
    linkLabel: '콘텐츠 보러 가기',
  },
} as const;

export const closingBand = {
  eyebrow: 'Join Us',
  headline: '다음 금요일 18시,\n같은 테이블에서',
  body: '지금 1기가 운영 중입니다. 중간 합류도 가능하고, 첫 모임에는 말을 많이 하지 않아도 괜찮습니다.',
} as const;
