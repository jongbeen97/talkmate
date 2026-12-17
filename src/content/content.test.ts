import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { curriculum, merits, welcomeList } from './about';
import { attendance, memberAreaItems, resourceFiles } from './contents';
import { expressionOfTheWeek, expressions } from './expressions';
import { images } from './images';
import { navItems } from './nav';
import { activityPhotos, seasons, weeklyFlow } from './seasons';
import { links, recruit } from './site';
import { toSafeExternalUrl } from '@/lib/safeUrl';
import { isDecided } from '@/lib/settled';

/**
 * 콘텐츠 무결성 테스트.
 *
 * 이 디렉터리는 개발자가 아닌 사람이 고친다. 그래서 '고치다 깨질 수 있는 구조'를 검사한다.
 * 실패 메시지에 왜 그래야 하는지를 적어 두었으니, 실패하면 메시지부터 읽을 것.
 */

function duplicates(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const dupes = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) {
      dupes.add(value);
    }
    seen.add(value);
  }
  return [...dupes];
}

describe('id 는 겹치면 안 된다', () => {
  it.each([
    ['curriculum', curriculum.map((item) => item.id)],
    ['merits', merits.map((item) => item.id)],
    ['activityPhotos', activityPhotos.map((item) => item.id)],
    ['weeklyFlow', weeklyFlow.map((item) => item.id)],
    ['seasons', seasons.map((item) => item.id)],
    ['expressions', expressions.map((item) => item.id)],
    ['memberAreaItems', memberAreaItems.map((item) => item.id)],
    ['resourceFiles', resourceFiles.map((item) => item.id)],
  ])('%s 의 id 가 모두 다르다', (_name, ids) => {
    // id 가 겹치면 React 가 잘못된 항목을 지우거나 두 번 그린다.
    expect(duplicates(ids)).toEqual([]);
  });
});

describe('동아리가 정한 개수를 지킨다', () => {
  it('커리큘럼은 3개다 (모집 글의 1·2·3번 항목)', () => {
    expect(curriculum).toHaveLength(3);
  });

  it('MERIT 는 2개다 (실소통 환경 / WORD UP CULTURE DAY)', () => {
    expect(merits).toHaveLength(2);
    expect(merits.map((merit) => merit.id)).toContain('word-up-culture-day');
  });

  it('활동 사진은 4~5장이다 (가로로 한 줄에 놓이는 것이 전제)', () => {
    expect(activityPhotos.length).toBeGreaterThanOrEqual(4);
    expect(activityPhotos.length).toBeLessThanOrEqual(5);
  });

  it('출석 도장판은 12칸이다 (3개월 × 매주 금요일)', () => {
    expect(attendance.totalSlots).toBe(12);
  });

  it('메뉴는 메인·동아리 소개·기수 활동·콘텐츠 네 개다', () => {
    expect(navItems.map((item) => item.label)).toEqual([
      '메인',
      '동아리 소개',
      '기수 활동',
      '콘텐츠',
    ]);
  });
});

describe('외부 링크', () => {
  it.each([
    ['지원 폼(APPLY)', links.apply.href],
    ['오픈채팅(QUESTION)', links.question.href],
  ])('%s 주소가 허용 목록을 통과한다', (_name, href) => {
    // 통과하지 못하면 화면에서 버튼이 아니라 글자만 남는다 — 지원 경로가 사라진다는 뜻.
    expect(toSafeExternalUrl(href)).not.toBeNull();
  });
});

describe('이미지', () => {
  it.each(Object.entries(images))('%s 의 파일이 public/ 에 실제로 있다', (_key, image) => {
    expect(existsSync(resolve(process.cwd(), 'public', image.src.replace(/^\//, '')))).toBe(true);
  });

  it.each(activityPhotos.map((photo) => [photo.id, photo.src]))(
    '활동 사진 %s 의 파일이 public/ 에 실제로 있다',
    (_id, src) => {
      expect(existsSync(resolve(process.cwd(), 'public', src.replace(/^\//, '')))).toBe(true);
    },
  );

  it('모든 이미지에 대체 텍스트가 있다', () => {
    for (const image of Object.values(images)) {
      expect(image.alt.length).toBeGreaterThan(4);
    }
    for (const photo of activityPhotos) {
      expect(photo.alt.length).toBeGreaterThan(4);
    }
  });
});

describe("표현(Today's Expression)", () => {
  it('이번 주 표현은 배열의 첫 항목이다', () => {
    expect(expressionOfTheWeek).toBe(expressions[0]);
  });

  it('모든 표현에 뜻과 예문이 채워져 있다', () => {
    for (const expression of expressions) {
      expect(expression.expression.length).toBeGreaterThan(2);
      expect(expression.meaning.length).toBeGreaterThan(5);
      expect(expression.example.length).toBeGreaterThan(5);
      expect(expression.exampleKo.length).toBeGreaterThan(3);
    }
  });
});

describe('정해진 값에 자리표시자가 남아 있지 않다', () => {
  it.each(Object.entries(recruit).filter(([, value]) => typeof value === 'object'))(
    'recruit.%s',
    (_key, value) => {
      if (typeof value === 'string' || !isDecided(value)) {
        return;
      }
      expect(value.value).not.toMatch(/[○●]|TBD|미정|여기에/);
      expect(value.value.trim().length).toBeGreaterThan(0);
    },
  );
});

describe('사람이 읽는 문장', () => {
  it('환영 목록은 비어 있지 않다', () => {
    expect(welcomeList.length).toBeGreaterThanOrEqual(3);
  });

  it('자료 파일 이름에 확장자가 있다', () => {
    for (const file of resourceFiles) {
      expect(file.fileName).toMatch(/\.(zip|pdf|docx)$/i);
    }
  });
});
