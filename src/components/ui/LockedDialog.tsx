import { useId, useState } from 'react';
import { lockedNotice } from '@/content/contents';
import { links } from '@/content/site';
import { Button } from './Button';
import { ExternalLink } from './ExternalLink';
import { Modal } from './Modal';
import styles from './LockedDialog.module.css';

interface LockedDialogProps {
  readonly open: boolean;
  readonly onClose: () => void;
  /** 어떤 항목을 누르다 막혔는지. 모달 안에 그대로 보여 준다. */
  readonly itemName: string | null;
}

/**
 * '회원가입 후 이용할 수 있습니다' 안내 모달.
 *
 * 회원 전용 페이지와 자료 다운로드가 같은 모달을 쓴다.
 * 안내를 확인했다는 체크박스를 켜야 확인 버튼이 눌린다 — 그냥 닫아 버려서
 * "왜 안 열리지?" 로 남는 것을 막기 위해서다. (Esc 와 ✕ 로는 언제든 닫힌다.)
 *
 * 체크 상태는 아래 Body 가 들고 있다. 모달이 닫히면 Body 가 통째로 사라지므로
 * 다음에 열 때 체크가 저절로 풀린다 — effect 안에서 상태를 되돌리면 렌더가 한 번 더 돈다.
 */
export function LockedDialog({ open, onClose, itemName }: LockedDialogProps) {
  return (
    <Modal open={open} onClose={onClose} title={lockedNotice.title}>
      <LockedDialogBody onClose={onClose} itemName={itemName} />
    </Modal>
  );
}

interface LockedDialogBodyProps {
  readonly onClose: () => void;
  readonly itemName: string | null;
}

function LockedDialogBody({ onClose, itemName }: LockedDialogBodyProps) {
  const [acknowledged, setAcknowledged] = useState(false);
  const checkboxId = useId();

  return (
    <div className={styles.body}>
      {itemName === null ? null : (
        <p className={styles.notice}>
          <span className={styles.noticeMark} aria-hidden="true">
            ·
          </span>
          <span>
            선택한 항목: <strong>{itemName}</strong>
          </span>
        </p>
      )}

      <p>{lockedNotice.body}</p>

      <label className={styles.checkRow} htmlFor={checkboxId}>
        <input
          id={checkboxId}
          className={styles.checkbox}
          type="checkbox"
          checked={acknowledged}
          onChange={(event) => {
            setAcknowledged(event.target.checked);
          }}
        />
        <span className={styles.checkLabel}>{lockedNotice.checkboxLabel}</span>
      </label>

      <p className={styles.help}>{lockedNotice.helpText}</p>

      <div className={styles.actions}>
        <Button variant="primary" size="md" disabled={!acknowledged} onClick={onClose}>
          {lockedNotice.confirmLabel}
        </Button>
        <ExternalLink
          href={links.apply.href}
          appearance="button"
          variant="secondary"
          size="md"
          block
          ariaLabel={`${links.apply.label} · ${links.apply.sublabel}`}
        >
          {links.apply.sublabel}
        </ExternalLink>
      </div>
    </div>
  );
}
