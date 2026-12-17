import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { sectionCopy } from '@/content/home';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { arrowClass, buttonClass } from '@/components/ui/buttonClass';
import styles from './ContentsPreview.module.css';

interface PreviewItem {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly icon: ReactNode;
}

/** 아이콘은 글꼴 이모지 대신 선으로 그린다 — 기기마다 모양이 달라지지 않는다. */
const items: readonly PreviewItem[] = [
  {
    id: 'attendance',
    title: '출석 체크',
    body: '모임에 온 주에 도장 하나. 한 기수 12칸을 채우는 도장판.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M5 20h14" strokeLinecap="round" />
        <path
          d="M8 16h8l-1-5a3 3 0 0 0-1-2V6a2 2 0 1 0-4 0v3a3 3 0 0 0-1 2z"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'expression',
    title: "Today's Expression",
    body: '매주 하나씩 쌓이는 표현. 뜻과 예문, 쓸 때 주의할 점까지.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          d="M20 4H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3v4l5-4h8a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'member',
    title: '회원 전용 페이지',
    body: '복습 노트와 과제 피드백. 회원가입 후 열립니다.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <rect x="4" y="10" width="16" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'resource',
    title: '회화 자료 다운로드',
    body: '비즈니스 상황별 대화 모음집, 쉐도잉 스크립트 등.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M12 4v10m0 0 4-4m-4 4-4-4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 18h14" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function ContentsPreview() {
  const copy = sectionCopy.contents;

  return (
    <Section ariaLabelledBy="contents-heading">
      <SectionHeading
        labelEn={copy.labelEn}
        title={copy.title}
        lead={copy.lead}
        id="contents-heading"
        centered
      />

      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={item.id} className={styles.card}>
            <span className={styles.icon}>{item.icon}</span>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardBody}>{item.body}</p>
          </li>
        ))}
      </ul>

      <div className={styles.linkRow}>
        <Link to="/contents" className={buttonClass({ variant: 'secondary', size: 'lg' })}>
          {copy.linkLabel}
          <span className={arrowClass} aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </Section>
  );
}
