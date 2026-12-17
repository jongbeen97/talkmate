/**
 * 네비게이션 메뉴. 순서가 곧 화면 순서다.
 *
 * 메뉴 이름은 동아리에서 정한 네 가지(메인 / 동아리 소개 / 기수 활동 / 콘텐츠)를 그대로 쓴다.
 * 새 페이지를 추가하려면 여기에 한 줄 추가 + src/App.tsx 에 라우트 한 줄 추가.
 */

export interface NavItem {
  readonly path: string;
  readonly label: string;
  /** 메뉴 아래 작게 붙는 영문. 비워 두면 표시하지 않는다. */
  readonly labelEn: string;
}

export const navItems = [
  { path: '/', label: '메인', labelEn: 'Home' },
  { path: '/about', label: '동아리 소개', labelEn: 'About' },
  { path: '/seasons', label: '기수 활동', labelEn: 'Seasons' },
  { path: '/contents', label: '콘텐츠', labelEn: 'Contents' },
] as const satisfies readonly NavItem[];

export type NavPath = (typeof navItems)[number]['path'];
