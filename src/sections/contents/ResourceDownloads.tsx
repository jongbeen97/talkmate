import { useState } from 'react';
import { resourceFiles } from '@/content/contents';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { LockedDialog } from '@/components/ui/LockedDialog';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './ResourceDownloads.module.css';

/**
 * 영어 회화 자료.
 *
 * 파일 목록은 보이지만 실제로 받아지지는 않는다 — 의도된 동작이다.
 * '받기'를 누르면 회원가입 안내가 뜬다.
 */
export function ResourceDownloads() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Section id="resources" surface="sunken" ariaLabelledBy="resources-heading">
      <SectionHeading
        labelEn="Resources"
        title="영어 회화 자료"
        lead="상황별 대화 모음집과 쉐도잉 스크립트. 회원가입 후 받을 수 있습니다."
        id="resources-heading"
      />

      <ul className={styles.list}>
        {resourceFiles.map((file) => (
          <li key={file.id} className={styles.row}>
            <span className={styles.format} aria-hidden="true">
              {file.format}
            </span>
            <span className={styles.texts}>
              <span className={styles.fileName}>{file.fileName}</span>
              <span className={styles.description}>{file.description}</span>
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
                  setSelectedFile(file.fileName);
                  setDialogOpen(true);
                }}
                aria-label={`${file.fileName} 받기`}
              >
                받기
              </Button>
            </span>
          </li>
        ))}
      </ul>

      <LockedDialog
        open={dialogOpen}
        itemName={selectedFile}
        onClose={() => {
          setDialogOpen(false);
        }}
      />
    </Section>
  );
}
