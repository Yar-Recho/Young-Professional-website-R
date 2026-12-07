import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed right-5 bottom-5 z-30 inline-flex h-11 items-center gap-2 rounded bg-[#123B70] px-4 text-xs font-semibold text-white shadow-lg ring-2 ring-[#F5C400] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#0B274D]"
    >
      <ArrowUp className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
      <span className="hidden sm:inline">Top</span>
    </button>
  );
};
