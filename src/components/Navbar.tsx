import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LuxeLogo } from './LuxeLogo';
import type { CategoryId, PageRoute } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigateHome: () => void;
  onOpenCategory: (category: CategoryId) => void;
  onOpenAssistant: () => void;
}

const NAV_ITEMS: Array<{ label: string; category?: CategoryId; isHome?: boolean }> = [
  { label: 'Home', isHome: true },
  { label: 'Luxury Bags', category: 'bags' },
  { label: 'Makeup', category: 'makeup' },
  { label: 'Beauty', category: 'beauty' },
  { label: 'Perfumes', category: 'perfumes' },
];

export function Navbar({
  currentPage,
  onNavigateHome,
  onOpenCategory,
  onOpenAssistant,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileOpen(false);
    if (item.isHome) {
      onNavigateHome();
    } else if (item.category) {
      onOpenCategory(item.category);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFDF8]/92 backdrop-blur-md border-b border-[#E8D9C3]/80">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark only */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome();
          }}
          aria-label="LUXEBOT Home"
          className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFFDF8] rounded-sm shrink-0"
        >
          <LuxeLogo size="md" />
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.isHome && currentPage === 'home';
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative py-1 text-[14px] tracking-[0.02em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFFDF8] rounded-sm ${
                  isActive
                    ? 'text-[#59483F] font-medium after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1px] after:bg-[#B76E79]'
                    : 'text-[#6F5C52] hover:text-[#59483F] after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1px] after:bg-[#B76E79] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAssistant();
            }}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] rounded-full whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF8] ${
              currentPage === 'assistant'
                ? 'bg-[#9C5661] text-[#FFFDF8] shadow-sm'
                : 'bg-[#B76E79] text-[#FFFDF8] hover:bg-[#9C5661]'
            }`}
          >
            AI Assistant
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E8D9C3] text-[#59483F] hover:bg-[#F3E9D9]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E8D9C3] bg-[#FFFDF8] px-5 pb-6 pt-3 animate-soft-fade">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#F0E5D5]">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className="text-left py-3.5 text-[15px] font-medium text-[#59483F] hover:text-[#9C5661] transition-colors cursor-pointer min-h-[44px]"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAssistant();
            }}
            className="mt-4 w-full py-3.5 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[14px] font-medium tracking-[0.04em] transition-colors cursor-pointer min-h-[44px]"
          >
            AI Assistant
          </button>
        </div>
      )}
    </header>
  );
}
