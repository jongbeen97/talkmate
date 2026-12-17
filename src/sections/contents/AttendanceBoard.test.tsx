import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { attendance } from '@/content/contents';
import { AttendanceBoard } from './AttendanceBoard';

/**
 * 출석 도장판은 이 사이트에서 사용자가 직접 '무언가를 하는' 유일한 기능이다.
 * 화면 모양이 아니라 동작을 검사한다.
 */
describe('AttendanceBoard', () => {
  it('도장 버튼을 누르면 찍힌 칸 수가 늘어난다', async () => {
    const user = userEvent.setup();
    render(<AttendanceBoard />);

    expect(screen.getByText(`${attendance.totalSlots}칸 중 0칸에 도장이 찍혔습니다.`)).toBeTruthy();

    await user.click(screen.getByRole('button', { name: attendance.stampLabel }));
    expect(screen.getByText(`${attendance.totalSlots}칸 중 1칸에 도장이 찍혔습니다.`)).toBeTruthy();

    await user.click(screen.getByRole('button', { name: attendance.stampLabel }));
    expect(screen.getByText(`${attendance.totalSlots}칸 중 2칸에 도장이 찍혔습니다.`)).toBeTruthy();
  });

  it('비우기 버튼을 누르면 처음 상태로 돌아간다', async () => {
    const user = userEvent.setup();
    render(<AttendanceBoard />);

    await user.click(screen.getByRole('button', { name: attendance.stampLabel }));
    await user.click(screen.getByRole('button', { name: attendance.resetLabel }));

    expect(screen.getByText(`${attendance.totalSlots}칸 중 0칸에 도장이 찍혔습니다.`)).toBeTruthy();
  });

  it('칸을 다 채우면 도장 버튼이 잠기고 완료 문구가 나온다', async () => {
    const user = userEvent.setup();
    render(<AttendanceBoard />);

    const stampButton = screen.getByRole('button', { name: attendance.stampLabel });
    for (let index = 0; index < attendance.totalSlots; index += 1) {
      await user.click(stampButton);
    }

    expect(screen.getByText(attendance.completeMessage)).toBeTruthy();
    expect(stampButton.hasAttribute('disabled')).toBe(true);
  });
});
