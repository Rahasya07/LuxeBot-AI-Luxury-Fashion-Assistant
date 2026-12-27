import { useState } from 'react';
import { ExternalLink, Scale } from 'lucide-react';
import type { CatalogProduct } from '../types';

interface ProductCardProps {
  product: CatalogProduct;
  onViewProduct: (product: CatalogProduct) => void;
  onCompareProduct?: (product: CatalogProduct) => void;
}

function CategoryEmblem({ category }: { category: CatalogProduct['category'] }) {
  if (category === 'Luxury Handbag') {
    return (
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="text-[#B76E79]"
      >
        <path
          d="M12.5 14V10.5C12.5 7.46 14.96 5 18 5C21.04 5 23.5 7.46 23.5 10.5V14"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M7 14H29L27.2 29.5H8.8L7 14Z"
          stroke="#59483F"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="20" r="1.5" fill="#D6B879" />
      </svg>
    );
  }
  if (category === 'Perfume') {
    return (
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="text-[#B76E79]"
      >
        <rect
          x="14"
          y="5.5"
          width="8"
          height="5"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path d="M15.5 10.5V13H20.5V10.5" stroke="#D6B879" strokeWidth="1.3" />
        <rect
          x="9"
          y="13"
          width="18"
          height="17.5"
          rx="3"
          stroke="#59483F"
          strokeWidth="1.3"
        />
        <rect
          x="13"
          y="18"
          width="10"
          height="7.5"
          stroke="#D6B879"
          strokeWidth="1.1"
        />
      </svg>
    );
  }
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="text-[#B76E79]"
    >
      <path
        d="M14.5 14L19.5 6.5C20.2 5.6 21.5 6.1 21.5 7.2V14"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <rect x="13" y="14" width="10" height="5.5" stroke="#D6B879" strokeWidth="1.3" />
      <rect
        x="11.5"
        y="19.5"
        width="13"
        height="11"
        rx="1.5"
        stroke="#59483F"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function ProductCard({
  product,
  onViewProduct,
  onCompareProduct,
}: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const showRealImage = Boolean(product.imageUrl) && !imageError;

  return (
    <article className="group flex flex-col h-full rounded-[20px] bg-[#FFFFFF] border border-[#E6D6BC] overflow-hidden luxe-card-shadow hover:luxe-card-shadow-hover hover:-translate-y-0.5 hover:border-[#D6B879] transition-all duration-300">
      {/* Authentic Product Image or Refined Maison Plate Fallback */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#F1E6D6] bg-[#FAF6EF]">
        {showRealImage ? (
          <img
            src={product.imageUrl}
            alt={product.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.04] ${
              product.imageFit === 'cover' ? 'object-cover' : 'object-contain p-3 bg-[#FFFFFF]'
            }`}
          />
        ) : (
          <div className="w-full h-full p-4 bg-gradient-to-br from-[#FFFDF8] via-[#FCF3F3] to-[#F3E9D9]/75 flex items-center justify-center">
            <div className="w-full h-full rounded-xl border border-[#E4D3B9] bg-[#FFFDF8]/70 flex flex-col items-center justify-center text-center px-4 py-3">
              <CategoryEmblem category={product.category} />
              <span className="mt-2 font-editorial text-[21px] font-semibold tracking-[0.06em] text-[#59483F] leading-tight">
                {product.brand}
              </span>
              <span className="mt-1 text-[10.5px] tracking-[0.08em] text-[#8A766B]">
                Official Maison Listing
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-1 gap-2.5">
        <div className="flex items-baseline justify-between gap-2 text-[11px] tracking-[0.06em]">
          <span className="font-semibold text-[#9C5661] truncate">{product.brand}</span>
          <span className="text-[#8A766B] whitespace-nowrap shrink-0">{product.category}</span>
        </div>

        <h5 className="font-editorial text-[21px] font-semibold leading-snug text-[#59483F]">
          {product.name}
        </h5>

        <p className="text-[12.5px] leading-relaxed text-[#6E5C52] line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Estimated Price with Currency & Region */}
        <div className="pt-2.5 border-t border-[#F1E6D6]">
          <p className="text-[12.5px] font-semibold text-[#59483F] tabular-nums">
            {product.estimatedPrice}
          </p>
          <p className="text-[10.5px] text-[#8A766B]">
            Estimated · {product.region}
          </p>
        </div>

        {/* Actions */}
        <div className="pt-1 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onViewProduct(product)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[12px] font-medium tracking-[0.02em] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>View Product</span>
            <ExternalLink className="w-3 h-3" />
          </button>

          {onCompareProduct && (
            <button
              type="button"
              onClick={() => onCompareProduct(product)}
              aria-label={`Compare ${product.name}`}
              className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full border border-[#E2D1B8] bg-[#FFFDF8] hover:bg-[#F3E9D9]/60 hover:border-[#D6B879] text-[#59483F] text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Scale className="w-3 h-3 text-[#9C5661]" />
              <span className="hidden sm:inline">Compare</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
