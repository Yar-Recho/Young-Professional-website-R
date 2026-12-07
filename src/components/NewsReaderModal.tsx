import React from 'react';
import { X } from 'lucide-react';
import { NewsItem } from '../types/ypp';
import { InstitutionalPhoto } from './InstitutionalPhoto';

interface NewsReaderModalProps {
  article: NewsItem | null;
  onClose: () => void;
}

export const NewsReaderModal: React.FC<NewsReaderModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B274D]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#123B70]/10 bg-[#123B70] px-6 py-4 text-white">
          <p className="text-xs font-medium text-[#F5C400]">
            {article.category} <span aria-hidden="true">·</span> {article.verificationStatus}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded text-white hover:bg-white/10"
            aria-label="Close article"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="font-mono text-xs text-[#263445]/65">{article.dateLabel}</p>
          <h2 id="news-modal-title" className="mt-2 font-editorial text-2xl font-bold text-[#123B70]">
            {article.title}
          </h2>

          {article.image && (
            <div className="mt-5 overflow-hidden rounded">
              <InstitutionalPhoto
                src={article.image}
                alt={article.imageAlt || article.title}
                aspectClass="aspect-[16/9]"
              />
            </div>
          )}

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#263445]">
            {article.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-8 flex justify-end border-t border-[#123B70]/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded bg-[#123B70] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B274D]"
            >
              Close Article
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
