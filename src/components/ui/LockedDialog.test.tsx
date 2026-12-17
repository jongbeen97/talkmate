import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { lockedNotice } from '@/content/contents';
import { LockedDialog } from './LockedDialog';

/**
 * 회원 전용 영역과 자료 다운로드가 '열리지 않는 것'은 의도된 동작이다.
 * 그 안내가 실제로 뜨는지, 그리고 안내를 확인해야 확인 버튼이 눌리는지를 검사한다.
 */
describe('LockedDialog', () => {
  it('닫혀 있으면 아무것도 그리지 않는다', () => {
    render(<LockedDialog open={false} onClose={vi.fn()} itemName="주간 표현 아카이브" />);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('안내 문구와 선택한 항목 이름을 보여 준다', () => {
    render(<LockedDialog open onClose={vi.fn()} itemName="주간 표현 아카이브" />);

    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(screen.getByText(lockedNotice.title)).toBeTruthy();
    expect(screen.getByText('주간 표현 아카이브')).toBeTruthy();
  });

  it('체크박스를 켜야 확인 버튼이 눌린다', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<LockedDialog open onClose={onClose} itemName="비즈니스 상황별 대화 모음집.zip" />);

    const confirmButton = screen.getByRole('button', { name: lockedNotice.confirmLabel });
    expect(confirmButton.hasAttribute('disabled')).toBe(true);

    await user.click(screen.getByRole('checkbox'));
    expect(confirmButton.hasAttribute('disabled')).toBe(false);

    await user.click(confirmButton);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('Esc 로는 언제든 닫을 수 있다', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<LockedDialog open onClose={onClose} itemName={null} />);

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalled();
  });
});
