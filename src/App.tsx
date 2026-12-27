import React, { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ActiveModal, Modals } from './components/Modals';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { HomePage } from './components/pages/HomePage';
import { FreeZoneMainlandPage } from './components/pages/FreeZoneMainlandPage';
import { ServicesPage } from './components/pages/ServicesPage';
import { TaxAdvisoryPage } from './components/pages/TaxAdvisoryPage';
import { BankingGuidancePage } from './components/pages/BankingGuidancePage';
import { GuidesPage } from './components/pages/GuidesPage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import {
  CONTACT_INFO,
  ConsultationTopic,
  GuideArticle,
  PAGE_DEFAULT_TOPICS,
  PAGE_META,
  PAGE_PATHS,
  PageId,
} from './data/siteData';

const VALID_PAGES = new Set<PageId>(Object.keys(PAGE_PATHS) as PageId[]);
const PATH_TO_PAGE = new Map<string, PageId>(
  (Object.entries(PAGE_PATHS) as [PageId, string][]).map(([id, path]) => [path, id])
);

function normalizePathname(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1);
  }
  return pathname || '/';
}

function getPageFromLocation(): PageId {
  if (typeof window === 'undefined') return 'home';
  const normalized = normalizePathname(window.location.pathname);
  const byPath = PATH_TO_PAGE.get(normalized);
  if (byPath) return byPath;

  const hash = window.location.hash.replace('#', '') as PageId;
  if (VALID_PAGES.has(hash)) return hash;

  return 'home';
}

function updateDocumentMeta(page: PageId) {
  if (typeof document === 'undefined') return;
  const meta = PAGE_META[page];
  document.title = meta.title;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromLocation);
  const [modal, setModal] = useState<ActiveModal>({ type: 'none' });

  useEffect(() => {
    updateDocumentMeta(currentPage);
  }, [currentPage]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash.replace('#', '') as PageId;
    if (VALID_PAGES.has(hash)) {
      const targetPath = PAGE_PATHS[hash];
      window.history.replaceState(null, '', targetPath);
      setCurrentPage(hash);
    }
  }, []);

  const navigateTo = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const targetPath = PAGE_PATHS[page];
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState(null, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getPageFromLocation());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openBooking = useCallback(
    (topic?: ConsultationTopic) => {
      const resolvedTopic = topic ?? PAGE_DEFAULT_TOPICS[currentPage] ?? 'Other';
      setModal({ type: 'booking', topic: resolvedTopic });
    },
    [currentPage]
  );

  const openGuide = useCallback(() => setModal({ type: 'guide' }), []);
  const openTaxQuiz = useCallback(() => setModal({ type: 'tax-quiz' }), []);
  const openBankReview = useCallback(() => setModal({ type: 'bank-review' }), []);
  const openArticle = useCallback(
    (article: GuideArticle) => setModal({ type: 'article', article }),
    []
  );
  const closeModal = useCallback(() => setModal({ type: 'none' }), []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenBooking={openBooking}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenBooking={openBooking}
            onOpenGuide={openGuide}
          />
        )}
        {currentPage === 'freezone-mainland' && (
          <FreeZoneMainlandPage onOpenBooking={openBooking} onOpenGuide={openGuide} />
        )}
        {currentPage === 'services' && <ServicesPage onOpenBooking={openBooking} />}
        {currentPage === 'tax' && (
          <TaxAdvisoryPage onOpenBooking={openBooking} onOpenTaxQuiz={openTaxQuiz} />
        )}
        {currentPage === 'banking' && (
          <BankingGuidancePage
            onOpenBooking={openBooking}
            onOpenBankReview={openBankReview}
          />
        )}
        {currentPage === 'guides' && (
          <GuidesPage onOpenArticle={openArticle} onOpenGuide={openGuide} />
        )}
        {currentPage === 'about' && <AboutPage onOpenBooking={openBooking} />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigateTo} onOpenBooking={openBooking} />

      {/* Floating WhatsApp Quick Desk Button */}
      <a
        href={CONTACT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Talk to an Advisor on WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-teal hover:bg-teal-hover text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>

      <Modals modal={modal} onClose={closeModal} onOpenBooking={openBooking} />
    </div>
  );
}
