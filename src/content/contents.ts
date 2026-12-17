/**
 * '콘텐츠' 페이지 내용.
 *
 * 이 페이지에는 네 가지가 들어간다.
 *   1) 출석 체크 도장판   — 버튼을 누르면 도장이 찍힌다
 *   2) Today's Expression — 주간 영어 표현 (데이터는 content/expressions.ts)
 *   3) 회원 전용 페이지   — 눌러도 열리지 않고 '회원가입 후 이용' 안내가 뜬다
 *   4) 영어 회화 자료     — 파일 목록만 보이고, 눌러도 받아지지 않는다
 *
 * 3)·4) 가 '잠겨 있는' 것은 버그가 아니라 의도된 동작이다.
 * 실제 회원 로그인 기능은 서버가 필요하고, 그 순간부터 개인정보를 다루게 된다.
 * 지금은 그 전 단계라서 안내만 띄운다. docs/PROJECT_BRIEF.md "왜 잠겨 있나" 참고.
 */

/** 출석 도장판 — 한 기수(3개월)를 주 단위로 채우는 칸. */
export const attendance = {
  title: '회원 출석 체크',
  titleEn: 'Attendance',
  description:
    '모임에 참여한 주에 도장을 찍어 보세요. 한 기수(3개월) 동안 모이는 12번이 한 판입니다.',
  /** 칸 수. 매주 금요일 × 12주 = 한 기수. */
  totalSlots: 12,
  stampLabel: '출석 도장 찍기',
  stampedWord: 'GOOD',
  resetLabel: '도장판 비우기',
  /**
   * 브라우저에 아무것도 저장하지 않는다(localStorage 금지 — docs/SECURITY.md).
   * 그래서 새로고침하면 도장판이 비워진다. 이 문구로 사용자에게 미리 알린다.
   */
  storageNotice:
    '이 도장판은 체험용입니다. 아무것도 저장하지 않기 때문에 새로고침하면 처음으로 돌아갑니다. 실제 출석 기록은 운영진이 모임에서 확인합니다.',
  completeMessage: '한 판을 다 채웠습니다. 3개월을 함께 끝낸 셈이에요.',
} as const;

/** 잠겨 있는 영역에서 공통으로 쓰는 안내. */
export const lockedNotice = {
  badge: '회원 전용',
  title: '회원가입 후 이용할 수 있습니다',
  body: '이 영역은 토크 메이트 회원에게만 열립니다. 지원서를 제출하고 운영진 안내를 받으면 계정이 만들어집니다.',
  checkboxLabel: '회원가입 후 이용할 수 있다는 안내를 확인했습니다',
  confirmLabel: '확인',
  helpText: '지원 방법이 궁금하면 오픈채팅으로 물어봐 주세요.',
} as const;

export interface MemberAreaItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

/** 회원 전용 페이지에서 볼 수 있는 것들(목록만 공개). */
export const memberAreaItems = [
  {
    id: 'member-archive',
    title: '주간 표현 아카이브',
    description: "지난 주차 Today's Expression 전체와 예문 모음",
  },
  {
    id: 'member-feedback',
    title: '스피킹 과제 피드백',
    description: '제출한 스피킹 과제에 대한 운영진·멤버 코멘트',
  },
  {
    id: 'member-replay',
    title: '모임 복습 노트',
    description: '그 주 모임에서 나온 표현과 교정 포인트 정리본',
  },
  {
    id: 'member-directory',
    title: '멤버 디렉터리',
    description: '함께 연습할 멤버의 관심 주제와 목표',
  },
] as const satisfies readonly MemberAreaItem[];

export interface ResourceFile {
  readonly id: string;
  readonly fileName: string;
  readonly format: 'ZIP' | 'PDF' | 'DOCX';
  readonly size: string;
  readonly description: string;
}

/**
 * 영어 회화 자료.
 *
 * 실제 파일은 올라가 있지 않다. 목록을 먼저 보여 주고,
 * 회원가입 안내로 연결하는 것이 지금의 목적이다.
 * 나중에 실제 배포로 바꾸려면 docs/CONTENT_GUIDE.md "자료 파일 공개하기" 를 따를 것.
 */
export const resourceFiles = [
  {
    id: 'res-business-pack',
    fileName: '비즈니스 상황별 대화 모음집.zip',
    format: 'ZIP',
    size: '12.4MB',
    description: '회의 / 이메일 / 전화 / 협상 — 상황별 스크립트와 표현 카드',
  },
  {
    id: 'res-travel-pack',
    fileName: '여행 영어 표현 100선.pdf',
    format: 'PDF',
    size: '3.1MB',
    description: '공항부터 숙소·식당까지, 실제로 쓰이는 문장만 추린 목록',
  },
  {
    id: 'res-shadowing',
    fileName: '쉐도잉 스크립트 Pack 01.zip',
    format: 'ZIP',
    size: '28.7MB',
    description: '오디오 + 대본 세트. 발음·억양 연습용 3분 단위 트랙',
  },
  {
    id: 'res-weekly-archive',
    fileName: '주간 표현 아카이브.pdf',
    format: 'PDF',
    size: '1.8MB',
    description: "지금까지 다룬 Today's Expression 전체 모음",
  },
  {
    id: 'res-assignment-template',
    fileName: '스피킹 과제 템플릿.docx',
    format: 'DOCX',
    size: '240KB',
    description: '주간 목표 설정과 인증에 쓰는 양식',
  },
] as const satisfies readonly ResourceFile[];
