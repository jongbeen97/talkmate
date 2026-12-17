/**
 * Today's Expression — 주간 영어 표현.
 *
 * ■ 이번 주 표현 바꾸는 법
 *   맨 위 항목이 '이번 주 표현'으로 나갑니다. 새 표현을 배열 맨 앞에 추가하세요.
 *   id 는 겹치면 안 됩니다(테스트가 중복을 잡습니다).
 *
 * ■ 필드 설명
 *   expression  영어 표현 자체
 *   meaning     한국어 뜻 — 사전식 번역보다 '언제 쓰는 말인지'를 적으면 좋습니다
 *   example     그 표현이 들어간 영어 문장 한 줄
 *   exampleKo   위 문장의 한국어 번역
 *   situation   상황 분류 (Business / Daily / Travel / Culture)
 *   note        쓸 때 주의할 점. 없으면 빈 문자열.
 */

export type ExpressionSituation = 'Business' | 'Daily' | 'Travel' | 'Culture';

export interface Expression {
  readonly id: string;
  readonly expression: string;
  readonly meaning: string;
  readonly example: string;
  readonly exampleKo: string;
  readonly situation: ExpressionSituation;
  readonly note: string;
}

export const expressions = [
  {
    id: 'exp-let-me-circle-back',
    expression: 'Let me circle back on that.',
    meaning:
      '지금 바로 답하기 어려우니 확인하고 다시 말하겠다 — 회의에서 가장 자주 쓰는 완곡한 보류.',
    example: "I don't have the numbers in front of me. Let me circle back on that by Friday.",
    exampleKo: '지금 수치가 없어서요. 금요일까지 확인해서 다시 말씀드릴게요.',
    situation: 'Business',
    note: '"I don\'t know" 로 끝내지 않고 언제 다시 말할지(by Friday)를 붙이는 게 핵심입니다.',
  },
  {
    id: 'exp-im-not-following',
    expression: "I'm not following.",
    meaning: '상대 말을 놓쳤을 때. "What?" 보다 부드럽고, 되묻는 책임을 내가 가져온다.',
    example: "Sorry, I'm not following — could you walk me through that part again?",
    exampleKo: '죄송해요, 잘 못 따라갔어요. 그 부분만 다시 설명해 주실 수 있을까요?',
    situation: 'Daily',
    note: '뒤에 could you ~ 를 붙여야 요청이 완성됩니다.',
  },
  {
    id: 'exp-that-works-for-me',
    expression: 'That works for me.',
    meaning: '일정이나 제안에 동의할 때. OK 보다 자연스럽고, 상대의 제안을 존중하는 느낌.',
    example: 'Friday at six? That works for me.',
    exampleKo: '금요일 6시요? 저는 괜찮아요.',
    situation: 'Daily',
    note: '',
  },
  {
    id: 'exp-im-just-browsing',
    expression: "I'm just browsing, thanks.",
    meaning: '매장에서 도움이 필요하지 않을 때. 무뚝뚝하지 않게 거절하는 정형 표현.',
    example: "— Can I help you find anything? — I'm just browsing, thanks.",
    exampleKo: '— 찾으시는 거 도와드릴까요? — 그냥 둘러보는 중이에요, 감사합니다.',
    situation: 'Travel',
    note: 'thanks 를 빼면 차갑게 들립니다.',
  },
  {
    id: 'exp-long-story-short',
    expression: 'Long story short,',
    meaning: '길어질 이야기를 요약해서 바로 결론으로 갈 때 쓰는 연결 표현.',
    example: 'Long story short, we missed the train and ended up walking.',
    exampleKo: '짧게 말하면, 기차를 놓쳐서 결국 걸어갔어요.',
    situation: 'Daily',
    note: '',
  },
  {
    id: 'exp-lets-touch-base',
    expression: "Let's touch base next week.",
    meaning: '다음에 간단히 상황을 공유하자는 약속. 정식 회의보다 가벼운 뉘앙스.',
    example: "Let's touch base next week once you've had a look at the draft.",
    exampleKo: '초안 한번 보시고 나면 다음 주에 간단히 얘기 나눠요.',
    situation: 'Business',
    note: '"touch base" 는 미국식 표현입니다. 영국권에서는 "catch up" 이 더 흔합니다.',
  },
  {
    id: 'exp-it-cracks-me-up',
    expression: 'It cracks me up.',
    meaning: '너무 웃기다. 밈이나 영상 이야기할 때 원어민이 실제로 쓰는 반응.',
    example: 'That scene cracks me up every single time.',
    exampleKo: '그 장면은 볼 때마다 너무 웃겨요.',
    situation: 'Culture',
    note: 'WORD UP CULTURE DAY 에서 밈 볼 때 바로 써먹을 수 있는 표현입니다.',
  },
  {
    id: 'exp-could-you-walk-me-through',
    expression: 'Could you walk me through it?',
    meaning: '처음부터 차근차근 설명해 달라는 요청. 모르는 것을 부끄럽지 않게 묻는 방법.',
    example: "I've read the deck, but could you walk me through the pricing part?",
    exampleKo: '자료는 읽었는데, 가격 부분만 차근차근 설명해 주실 수 있을까요?',
    situation: 'Business',
    note: '',
  },
] as const satisfies readonly Expression[];

/** 맨 앞 항목이 이번 주 표현. */
export const expressionOfTheWeek = expressions[0];
