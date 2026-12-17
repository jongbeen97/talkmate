import { Link } from 'react-router-dom';
import { Section } from '@/components/layout/Section';
import { buttonClass } from '@/components/ui/buttonClass';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  useDocumentTitle('페이지를 찾을 수 없습니다');

  return (
    <Section>
      <div className={styles.wrap}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>이 주소에는 아무것도 없습니다</h1>
        <p className={styles.body}>
          주소가 바뀌었거나, 아직 만들어지지 않은 페이지입니다. 메인에서 다시 찾아 주세요.
        </p>
        <Link to="/" className={buttonClass({ variant: 'primary', size: 'lg' })}>
          메인으로 가기
        </Link>
      </div>
    </Section>
  );
}
