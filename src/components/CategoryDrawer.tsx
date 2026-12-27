import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { PRODUCT_CATALOG } from '../data/productCatalog';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';
import type { CatalogProduct, CategoryItem } from '../types';

interface CategoryDrawerProps {
  category: CategoryItem | null;
  onClose: () => void;
  onAskAssistant: (prompt: string) => void;
  onViewProduct: (product: CatalogProduct) => void;
}

export function CategoryDrawer({
  category,
  onClose,
  onAskAssistant,
  onViewProduct,
}: CategoryDrawerProps) {
  useEffect(() => {
    if (!category) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [category, onClose]);

  if (!category) return null;

  const matchingCatalog = PRODUCT_CATALOG.filter((p) =>
    category.id === 'beauty'
      ? p.categoryGroup === 'makeup' || p.categoryGroup === 'perfumes'
      : p.categoryGroup === category.id
  ).slice(0, 6);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-drawer-title"
    >
      {/* Warm translucent veil — never black */}
      <div
        className="absolute inset-0 bg-[#59483F]/28 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-[640px] h-full bg-[#FFFDF8] border-l border-[#E8D9C3] shadow-2xl overflow-y-auto flex flex-col animate-soft-fade">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5 bg-[#FFFDF8]/95 backdrop-blur-sm border-b border-[#EFE3D2]">
          <span className="text-[12px] tracking-[0.12em] text-[#7D6A5F]">
            {category.kicker}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close collection guide"
            className="w-10 h-10 rounded-full border border-[#E8D9C3] inline-flex items-center justify-center text-[#59483F] hover:bg-[#F3E9D9]/70 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 flex-1 flex flex-col">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#E8D9C3] bg-[#F3E9D9]/40">
            <ResilientImage
              src={category.image}
              alt={category.imageAlt}
              fallbackLabel={category.title}
              className="w-full h-full object-cover"
            />
          </div>

          <h2
            id="category-drawer-title"
            className="mt-6 font-editorial text-[36px] leading-[1.08] font-medium text-[#59483F]"
          >
            {category.title}
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#6E5C52]">
            {category.editorialNote}
          </p>

          {/* Verified Catalog Product Cards */}
          {matchingCatalog.length > 0 && (
            <div className="mt-7 pt-6 border-t border-[#EFE3D2]">
              <h3 className="font-editorial text-[24px] font-medium text-[#59483F] mb-4">
                Featured Collection
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matchingCatalog.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewProduct={(item) => onViewProduct(item)}
                    onCompareProduct={(item) => {
                      onClose();
                      onAskAssistant(
                        `Compare the ${item.brand} ${item.name} with its closest luxury alternative in a clear comparison table.`
                      );
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Signature editorial notes */}
          <div className="mt-8 pt-6 border-t border-[#EFE3D2]">
            <h3 className="font-editorial text-[22px] font-medium text-[#59483F]">
              Ask the Concierge
            </h3>
            <div className="mt-3 divide-y divide-[#F0E5D5]">
              {category.curatedPieces.map((piece) => (
                <div key={piece.name} className="py-3 flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-editorial text-[19px] font-semibold text-[#59483F]">
                      {piece.name}
                    </span>
                    <span className="text-[11.5px] tracking-[0.06em] text-[#8C505B] whitespace-nowrap shrink-0">
                      {piece.brand}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onAskAssistant(piece.prompt);
                    }}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#9C5661] hover:text-[#7D404A] transition-colors w-fit cursor-pointer"
                  >
                    Ask LUXEBOT about this piece
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-8">
            <button
              type="button"
              onClick={() => {
                onClose();
                onAskAssistant(category.starterPrompt);
              }}
              className="w-full py-3.5 px-6 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[14px] font-medium tracking-[0.04em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Consult AI Assistant on {category.title}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
