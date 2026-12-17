import { Route, Routes } from 'react-router-dom';
import { MobileCtaBar } from '@/components/layout/MobileCtaBar';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { AboutPage } from '@/pages/AboutPage';
import { ContentsPage } from '@/pages/ContentsPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { SeasonsPage } from '@/pages/SeasonsPage';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        본문으로 바로 가기
      </a>
      <ScrollToTop />
      <SiteHeader />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/seasons" element={<SeasonsPage />} />
          <Route path="/contents" element={<ContentsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <div className="mobile-cta-spacer" aria-hidden="true" />
      </main>
      <SiteFooter />
      <MobileCtaBar />
    </>
  );
}
