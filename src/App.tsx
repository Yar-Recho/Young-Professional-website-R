/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NewsReaderModal } from './components/NewsReaderModal';
import { SearchModal } from './components/SearchModal';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ResultsPage } from './pages/ResultsPage';
import { StructurePage } from './pages/StructurePage';
import { NewsItem, PageId } from './types/ypp';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'BIFEPS – Young Professionals Program (YPP) | South Sudan',
  about: 'About the Programme | BIFEPS Young Professionals Program (YPP)',
  structure: 'Programme Structure | BIFEPS Young Professionals Program (YPP)',
  results: 'Results & Impact | BIFEPS Young Professionals Program (YPP)',
  resources: 'Resources & Contact | BIFEPS Young Professionals Program (YPP)',
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#263445]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-[#F5C400] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#123B70]"
      >
        Skip to main content
      </a>

      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={setActivePage}
            onSelectArticle={setSelectedArticle}
          />
        )}
        {activePage === 'about' && <AboutPage onNavigate={setActivePage} />}
        {activePage === 'structure' && (
          <StructurePage onNavigate={setActivePage} />
        )}
        {activePage === 'results' && <ResultsPage />}
        {activePage === 'resources' && <ResourcesPage />}
      </main>

      <Footer onNavigate={setActivePage} />
      <BackToTop />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={setActivePage}
      />

      <NewsReaderModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
}
