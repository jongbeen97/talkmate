import { useState } from 'react';
import { lockedNotice, memberAreaItems, resourceFiles } from '@/content/contents';
import { SplitSection } from '@/components/layout/SplitSection';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { LockedDialog } from '@/components/ui/LockedDialog';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cardClass } from '@/components/ui/cardClass';
import styles from './MembersAndResources.module.css';

/**
 * ══════════════════════════════════════════════════════════════════════
 * MembersAndResources — 회원 전용 + 자료 다운로드 (한 행에 두 주제)
 * ══════════════════════════════════════════════════════════════════════
 *
 * 【화면 어디에 나오나】 콘텐츠(/contents), 주간 표현 다음.
 * 【생김새】 왼쪽 '회원 전용 페이지' / 오른쪽 '영어 회화 자료'.
 *
 * 【중요: 눌러도 안 열리는 것은 버그가 아닙니다】
 *   두 영역 모두 누르면 '회원가입 후 이용할 수 있습니다' 안내가 뜹니다.
 *   실제 로그인은 서버와 개인정보 처리가 필요해서 지금 단계에서는 만들지 않았습니다.
 *   이유: docs/PROJECT_BRIEF.md 의 "왜 잠겨 있나"
 *
 * 【목록을 고치려면】 src/content/contents.ts
 *   memberAreaItems (왼쪽 4개) / resourceFiles (오른쪽 5개)
 */

function LockIcon() {
  return (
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
}

export function MembersAndResources() {
  // 어떤 항목을 눌렀는지 기억해 두었다가 안내창에 그대로 보여 줍니다.
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const openNotice = (itemName: string): void => {
    setSelectedItem(itemName);
  };
  const closeNotice = (): void => {
    setSelectedItem(null);
  };

  return (
    <>
      <SplitSection
        id="member"
        ratio="balanced"
        ariaLabelledBy="member-heading"
        left={
          <div className={styles.column}>
            <SectionHeading
              labelEn="Members Only"
              title="회원 전용 페이지"
              lead="아래 항목은 토크 메이트 회원에게만 열립니다. 눌러 보시면 안내가 뜹니다."
              id="member-heading"
            />
            <ul className={styles.list}>
              {memberAreaItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={cardClass({
                      pad: 'md',
                      lift: true,
                      className: styles.memberItem,
                    })}
                    onClick={() => {
                      openNotice(item.title);
                    }}
                  >
                    <span className={styles.lock}>
                      <LockIcon />
                    </span>
                    <span className={styles.texts}>
                      <span className={styles.itemTitle}>{item.title}</span>
                      <span className={styles.itemDescription}>{item.description}</span>
                    </span>
                    <Badge tone="pending">{lockedNotice.badge}</Badge>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        }
        right={
          <div className={styles.column}>
            <SectionHeading
              labelEn="Resources"
              title="영어 회화 자료"
              lead="상황별 대화 모음집과 쉐도잉 스크립트. 회원가입 후 받을 수 있습니다."
              id="resources-heading"
              as="h2"
            />
            <ul className={styles.list}>
              {resourceFiles.map((file) => (
                <li key={file.id} className={cardClass({ pad: 'md', className: styles.fileRow })}>
                  <span className={styles.format} aria-hidden="true">
                    {file.format}
                  </span>
                  <span className={styles.texts}>
                    <span className={styles.fileName}>{file.fileName}</span>
                    <span className={styles.itemDescription}>{file.description}</span>
                    <span className={styles.size}>
                      {file.format} · {file.size}
                    </span>
                  </span>
                  <span className={styles.action}>
                    <Button
                      variant="secondary"
                      size="md"
                      block
                      onClick={() => {
                        openNotice(file.fileName);
                      }}
                      aria-label={`${file.fileName} 받기`}
                    >
                      받기
                    </Button>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <LockedDialog open={selectedItem !== null} itemName={selectedItem} onClose={closeNotice} />
    </>
  );
}
