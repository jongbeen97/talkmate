import { useState } from 'react';
import { attendance } from '@/content/contents';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './AttendanceBoard.module.css';

const slotNumbers = Array.from({ length: attendance.totalSlots }, (_, index) => index + 1);

/**
 * 출석 도장판.
 *
 * 브라우저에 아무것도 저장하지 않는다(localStorage 금지 — docs/SECURITY.md).
 * 그래서 새로고침하면 비워지고, 그 사실을 화면에서 먼저 알린다.
 * 실제 출석 관리는 운영진이 모임에서 한다.
 */
export function AttendanceBoard() {
  const [stampedCount, setStampedCount] = useState(0);
  const isComplete = stampedCount >= attendance.totalSlots;
  const percent = Math.round((stampedCount / attendance.totalSlots) * 100);

  return (
    <Section id="attendance" ariaLabelledBy="attendance-heading">
      <SectionHeading
        labelEn={attendance.titleEn}
        title={attendance.title}
        lead={attendance.description}
        id="attendance-heading"
      />

      <div className={styles.layout}>
        <div className={styles.panel}>
          <ul className={styles.board}>
            {slotNumbers.map((week) => {
              const stamped = week <= stampedCount;
              return (
                <li
                  key={week}
                  className={[styles.slot, stamped ? styles.slotStamped : null]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {stamped ? (
                    <span className={styles.stamp}>
                      <span className={styles.stampWord}>{attendance.stampedWord}</span>
                      <span className={styles.stampWeek}>{week}</span>
                    </span>
                  ) : (
                    <span>{week}주</span>
                  )}
                </li>
              );
            })}
          </ul>

          <p className={styles.storageNotice}>
            <span className={styles.storageMark} aria-hidden="true">
              안내
            </span>
            <span>{attendance.storageNotice}</span>
          </p>
        </div>

        <div className={styles.panel}>
          <div className={styles.progressRow}>
            <p className={styles.progressNumber}>
              {stampedCount}
              <span> / {attendance.totalSlots}칸</span>
            </p>
            <p>{percent}% 채움</p>
          </div>

          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${percent}%` }} />
          </div>

          <div className={styles.actions}>
            <Button
              variant="primary"
              size="lg"
              disabled={isComplete}
              onClick={() => {
                setStampedCount((previous) => Math.min(previous + 1, attendance.totalSlots));
              }}
            >
              {attendance.stampLabel}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              disabled={stampedCount === 0}
              onClick={() => {
                setStampedCount(0);
              }}
            >
              {attendance.resetLabel}
            </Button>
          </div>

          {/* 도장이 찍혔다는 사실을 스크린리더에도 알린다. */}
          <p aria-live="polite" className={isComplete ? styles.complete : styles.statusText}>
            {isComplete
              ? attendance.completeMessage
              : `${attendance.totalSlots}칸 중 ${stampedCount}칸에 도장이 찍혔습니다.`}
          </p>
        </div>
      </div>
    </Section>
  );
}
