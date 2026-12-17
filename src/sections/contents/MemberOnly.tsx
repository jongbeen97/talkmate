import { useState } from 'react';
import { lockedNotice, memberAreaItems } from '@/content/contents';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { LockedDialog } from '@/components/ui/LockedDialog';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './MemberOnly.module.css';

const LockIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <rect x="4" y="10" width="16" height="10" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" strokeLinecap="round" />
  </svg>
);

/**
 * 회원 전용 페이지.
 *
 * 항목을 누르면 열리는 대신 '회원가입 후 이용' 안내가 뜬다 — 의도된 동작이다.
 * 실제 로그인은 서버와 개인정보 처리를 동반하므로 지금 단계에서는 만들지 않는다.
 */
export function MemberOnly() {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Section id="member" ariaLabelledBy="member-heading">
      <SectionHeading
        labelEn="Members Only"
        title="회원 전용 페이지"
        lead="아래 항목은 토크 메이트 회원에게만 열립니다. 눌러 보시면 안내가 뜹니다."
        id="member-heading"
      />

      <ul className={styles.grid}>
        {memberAreaItems.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={styles.card}
              onClick={() => {
                setSelectedItem(item.title);
                setDialogOpen(true);
              }}
            >
              <span className={styles.lock}>
                <LockIcon />
              </span>
              <span className={styles.texts}>
                <span className={styles.title}>{item.title}</span>
                <span className={styles.description}>{item.description}</span>
              </span>
              <span className={styles.openMark}>
                <Badge tone="pending">{lockedNotice.badge}</Badge>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <LockedDialog
        open={dialogOpen}
        itemName={selectedItem}
        onClose={() => {
          setDialogOpen(false);
        }}
      />
    </Section>
  );
}
