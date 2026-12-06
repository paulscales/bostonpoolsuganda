/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import {
  PORTFOLIO_PROJECTS,
  QUOTE_SERVICE_OPTIONS,
  type PageId,
  type PortfolioProject,
} from './data/bostonPoolsData';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { RequestQuotePage } from './pages/RequestQuotePage';

const VALID_PAGES: PageId[] = ['home', 'services', 'portfolio', 'about', 'quote'];

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#/, '').toLowerCase() as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [selectedQuoteService, setSelectedQuoteService] = useState<string>(
    QUOTE_SERVICE_OPTIONS[0]
  );
  const [lightboxState, setLightboxState] = useState<{
    list: PortfolioProject[];
    index: number;
  } | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleRequestServiceQuote = useCallback(
    (serviceTitle: string) => {
      setSelectedQuoteService(serviceTitle);
      navigateTo('quote');
    },
    [navigateTo]
  );

  const handleInspectProject = useCallback(
    (project: PortfolioProject, list: PortfolioProject[] = PORTFOLIO_PROJECTS) => {
      const idx = list.findIndex((p) => p.id === project.id);
      setLightboxState({
        list,
        index: idx >= 0 ? idx : 0,
      });
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const handlePrevProject = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.index - 1 + prev.list.length) % prev.list.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  const handleNextProject = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.index + 1) % prev.list.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  const handleRequestSimilarFromLightbox = useCallback(
    (project: PortfolioProject) => {
      setLightboxState(null);
      const serviceMatch =
        project.category === 'Spas & Fountains'
          ? 'Spas and Fountains'
          : project.category === 'Decks & Waterfalls'
          ? 'Deck construction'
          : 'Custom Swimming Pool Construction';
      setSelectedQuoteService(serviceMatch);
      navigateTo('quote');
    },
    [navigateTo]
  );

  const activeLightboxProject = lightboxState
    ? lightboxState.list[lightboxState.index] ?? null
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#111827]">
        <ScrollProgressBar />
        <Navbar currentPage={currentPage} onNavigate={navigateTo} />

        <main className="flex-1">
          {currentPage === 'home' && (
            <HomePage
              onNavigate={navigateTo}
              onRequestServiceQuote={handleRequestServiceQuote}
              onInspectProject={(project) =>
                handleInspectProject(project, PORTFOLIO_PROJECTS)
              }
            />
          )}

          {currentPage === 'services' && (
            <ServicesPage
              onRequestServiceQuote={handleRequestServiceQuote}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'portfolio' && (
            <PortfolioPage
              onInspectProject={handleInspectProject}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}

          {currentPage === 'quote' && (
            <RequestQuotePage
              key={selectedQuoteService}
              initialService={selectedQuoteService}
            />
          )}
        </main>

        <Footer onNavigate={navigateTo} />

        <LightboxModal
          project={activeLightboxProject}
          currentIndex={lightboxState?.index ?? 0}
          totalCount={lightboxState?.list.length ?? 0}
          onClose={handleCloseLightbox}
          onPrev={handlePrevProject}
          onNext={handleNextProject}
          onRequestSimilar={handleRequestSimilarFromLightbox}
        />
      </div>
    </MotionConfig>
  );
}
