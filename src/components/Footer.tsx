import { LuxeLogo } from './LuxeLogo';
import type { CategoryId } from '../types';

interface FooterProps {
  onNavigateHome: () => void;
  onOpenCategory: (category: CategoryId) => void;
  onOpenAssistant: (prompt?: string) => void;
}

export function Footer({ onNavigateHome, onOpenCategory, onOpenAssistant }: FooterProps) {
  return (
    <footer className="bg-[#F3E9D9] border-t border-[#E5D4BA] text-[#59483F]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={onNavigateHome}
              className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] rounded-sm"
            >
              <LuxeLogo size="md" />
            </button>
            <p className="mt-3 font-editorial italic text-[20px] text-[#7D4B54]">
              Where Luxury Meets Intelligence.
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-[#6E5C52] max-w-sm">
              Your private digital salon for exploring iconic handbags, luminous artistry,
              restorative skincare rituals, and haute parfumerie houses from around the world.
            </p>
          </div>

          {/* Collections Column */}
          <div className="md:col-span-3">
            <h3 className="font-editorial text-[20px] font-semibold text-[#59483F]">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#6E5C52]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCategory('bags')}
                  className="hover:text-[#9C5661] transition-colors cursor-pointer"
                >
                  Luxury Bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCategory('makeup')}
                  className="hover:text-[#9C5661] transition-colors cursor-pointer"
                >
                  Makeup
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCategory('beauty')}
                  className="hover:text-[#9C5661] transition-colors cursor-pointer"
                >
                  Beauty
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCategory('perfumes')}
                  className="hover:text-[#9C5661] transition-colors cursor-pointer"
                >
                  Perfumes
                </button>
              </li>
            </ul>
          </div>

          {/* Private Concierge Column */}
          <div className="md:col-span-4">
            <h3 className="font-editorial text-[20px] font-semibold text-[#59483F]">
              Personal Concierge
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#6E5C52]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenAssistant()}
                  className="hover:text-[#9C5661] transition-colors cursor-pointer"
                >
                  Open AI Assistant
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenAssistant(
                      'Compare timeless neutral investment handbags from Hermès, Chanel, and Dior.'
                    )
                  }
                  className="hover:text-[#9C5661] transition-colors cursor-pointer"
                >
                  Handbag Investment Guidance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenAssistant(
                      'Help me build a refined luxury skincare and soft-glow makeup capsule.'
                    )
                  }
                  className="hover:text-[#9C5661] transition-colors cursor-pointer"
                >
                  Beauty & Shade Pairing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenAssistant(
                      'Recommend a signature feminine eau de parfum with floral and warm amber notes.'
                    )
                  }
                  className="hover:text-[#9C5661] transition-colors cursor-pointer"
                >
                  Signature Fragrance Profiling
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E0CEB3] flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#78665C]">
          <p>© {new Date().getFullYear()} LUXEBOT. All rights reserved.</p>
          <p>Paris · Milan · London · New York</p>
        </div>
      </div>
    </footer>
  );
}
