import React, { useMemo, useState } from 'react';
import { ArrowRight, FileText, HelpCircle, Newspaper, Search, X } from 'lucide-react';
import { DOCUMENTS_LIBRARY, FAQ_ITEMS, NEWS_UPDATES } from '../data/yppData';
import { PageId } from '../types/ypp';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

interface SearchResult {
  id: string;
  type: 'Update' | 'Document' | 'FAQ';
  title: string;
  subtitle: string;
  targetPage: PageId;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const all: SearchResult[] = [
      ...NEWS_UPDATES.map((n) => ({
        id: `news-${n.id}`,
        type: 'Update' as const,
        title: n.title,
        subtitle: `${n.category} · ${n.verificationStatus}`,
        targetPage: 'home' as PageId,
      })),
      ...DOCUMENTS_LIBRARY.map((d) => ({
        id: `doc-${d.id}`,
        type: 'Document' as const,
        title: d.title,
        subtitle: `${d.category} · ${d.refCode}`,
        targetPage: 'resources' as PageId,
      })),
      ...FAQ_ITEMS.map((f) => ({
        id: `faq-${f.id}`,
        type: 'FAQ' as const,
        title: f.question,
        subtitle: f.confirmationNote,
        targetPage: 'resources' as PageId,
      })),
    ];

    if (!q) return all.slice(0, 8);
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    onClose();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getIcon = (type: SearchResult['type']) => {
    switch (type) {
      case 'Update':
        return <Newspaper className="h-4 w-4 text-[#123B70]" aria-hidden="true" />;
      case 'Document':
        return <FileText className="h-4 w-4 text-[#123B70]" aria-hidden="true" />;
      case 'FAQ':
        return <HelpCircle className="h-4 w-4 text-[#123B70]" aria-hidden="true" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B274D]/75 px-4 pt-16 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search BIFEPS YPP Portal"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-[#123B70]/20 bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#123B70]/10 bg-[#F2F5F9] px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#123B70]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search YPP announcements, documents, or FAQs..."
            autoFocus
            className="w-full bg-transparent text-sm text-[#263445] placeholder:text-[#263445]/50 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-[#263445] hover:bg-[#123B70]/10"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#263445]/70">
              No matching YPP updates, documents, or FAQs found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="divide-y divide-[#123B70]/10">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.targetPage)}
                    className="flex w-full items-center justify-between gap-4 px-3 py-3 text-left transition-colors hover:bg-[#F2F5F9]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 rounded bg-[#F2F5F9] p-2">
                        {getIcon(item.type)}
                      </span>
                      <div>
                        <p className="text-xs font-medium text-[#123B70]">
                          {item.type} <span aria-hidden="true">·</span> {item.subtitle}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#263445]">
                          {item.title}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#123B70]" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
