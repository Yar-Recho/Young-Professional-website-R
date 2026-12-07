import React, { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/yppData';
import { PageId } from '../types/ypp';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenSearch,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Non-sticky institutional identification ribbon */}
      <div className="border-b border-[#123B70]/10 bg-[#F2F5F9] text-[#263445]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {/* Government of South Sudan Emblem Placeholder */}
            <span className="inline-flex items-center gap-2 font-semibold text-[#123B70]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <circle cx="12" cy="12" r="10" stroke="#123B70" strokeWidth="1.75" />
                <polygon points="12,5 14.2,10 19.5,10 15.2,13.2 16.8,18.4 12,15.2 7.2,18.4 8.8,13.2 4.5,10 9.8,10" fill="#F5C400" stroke="#123B70" strokeWidth="1" />
              </svg>
              <span>Government of South Sudan</span>
            </span>
            <span aria-hidden="true" className="text-[#123B70]/35">/</span>
            <span className="font-medium text-[#263445]">
              Ministry of Public Service &amp; Human Resource Development (MoPS&amp;HRD)
            </span>
          </div>
          <div className="text-[#263445]/80">
            <span>Parent Project: </span>
            <span className="font-semibold text-[#123B70]">BIFEPS</span>
            <span aria-hidden="true" className="mx-2 text-[#123B70]/35">·</span>
            <span>Funded by the World Bank</span>
          </div>
        </div>
      </div>

      {/* Sticky 3-Zone Institutional Navigation Header */}
      <header className="sticky top-0 z-40 h-16 border-b border-white/15 bg-[#123B70] text-white shadow-sm">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark + YPP Emblem */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex shrink-0 items-center gap-2.5 text-left text-base font-semibold tracking-tight text-white whitespace-nowrap transition-opacity hover:opacity-90"
            aria-label="Young Professionals Program Home"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="32" height="32" rx="4" fill="#F5C400" />
              <path
                d="M8.5 9.5L13.5 17V22.5H16.5V17L21.5 9.5H18.1L15 14.4L11.9 9.5H8.5Z"
                fill="#123B70"
              />
              <rect x="22.5" y="9.5" width="2.5" height="13" rx="1" fill="#123B70" opacity="0.35" />
            </svg>
            <span className="font-editorial text-lg font-bold tracking-tight whitespace-nowrap shrink-0">
              YPP
            </span>
          </button>

          {/* Zone 2: 5 Single-line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden h-full items-center gap-6 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex h-full shrink-0 items-center text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? 'text-[#F5C400]'
                      : 'text-white/90 hover:text-[#F5C400]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[3px] bg-[#F5C400]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex shrink-0 items-center gap-2 rounded bg-[#F5C400] px-4 py-2 text-xs font-semibold text-[#123B70] whitespace-nowrap transition-colors duration-150 hover:bg-[#E0B200]"
              aria-label="Search YPP portal"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Search Portal</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/25 text-white transition-colors hover:bg-white/10 lg:hidden"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/15 bg-[#0B274D] px-4 py-4 shadow-lg lg:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#123B70] text-[#F5C400]'
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#F5C400]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
