import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import type { CatalogProduct } from '../types';

interface ProductDetailModalProps {
  product: CatalogProduct | null;
  onClose: () => void;
  onAskAboutProduct?: (prompt: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAskAboutProduct,
}: ProductDetailModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [product, onClose]);

  if (!product) return null;

  const hasImage = Boolean(product.imageUrl) && !imgFailed;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      {/* Translucent warm veil — never black */}
      <div
        className="absolute inset-0 bg-[#59483F]/30 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-[740px] max-h-[90vh] overflow-y-auto rounded-[26px] bg-[#FFFDF8] border border-[#E6D6BC] shadow-2xl animate-soft-fade">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full border border-[#E5D4BA] bg-[#FFFDF8]/95 inline-flex items-center justify-center text-[#59483F] hover:bg-[#F3E9D9] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Image Column */}
          <div className="md:col-span-6 bg-[#FAF6EF] border-b md:border-b-0 md:border-r border-[#EFE3D2] flex flex-col justify-center min-h-[260px]">
            {hasImage ? (
              <div className="flex flex-col h-full">
                <div className="flex-1 flex items-center justify-center overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className={`w-full h-full max-h-[380px] ${
                      product.imageFit === 'cover'
                        ? 'object-cover'
                        : 'object-contain p-5 bg-[#FFFFFF]'
                    }`}
                  />
                </div>
                {product.imageSource && (
                  <p className="px-4 py-2 text-[10.5px] text-[#8A766B] bg-[#FAF6EF] border-t border-[#EFE3D2]">
                    Image source: {product.imageSource}
                  </p>
                )}
              </div>
            ) : (
              <div className="p-8 h-full flex items-center justify-center bg-gradient-to-br from-[#FFFDF8] via-[#FCF3F3] to-[#F3E9D9]/80">
                <div className="w-full h-full min-h-[210px] rounded-2xl border border-[#E4D3B9] bg-[#FFFDF8]/80 flex flex-col items-center justify-center text-center p-6">
                  <span className="font-editorial text-[32px] font-semibold tracking-[0.06em] text-[#59483F]">
                    {product.brand}
                  </span>
                  <span className="mt-1 text-[12px] tracking-[0.08em] text-[#9C5661]">
                    {product.category}
                  </span>
                  <p className="mt-4 text-[12px] leading-relaxed text-[#78665C] max-w-[22ch]">
                    View official imagery directly on the brand’s boutique website.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Info Column */}
          <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-[11.5px] tracking-[0.08em] text-[#8A766B] pr-8">
                <span className="font-semibold text-[#9C5661]">{product.brand}</span>
                <span aria-hidden="true" className="text-[#D6B879]">
                  ·
                </span>
                <span>{product.category}</span>
              </div>

              <h2
                id="product-modal-title"
                className="mt-2 font-editorial text-[30px] font-semibold leading-[1.1] text-[#59483F]"
              >
                {product.name}
              </h2>

              <p className="mt-3 text-[14px] leading-relaxed text-[#6E5C52]">
                {product.description}
              </p>

              <div className="mt-5 rounded-2xl bg-[#FCF8F0] border border-[#EBDDC8] p-4 space-y-1">
                <p className="text-[11px] tracking-[0.08em] text-[#8A766B]">
                  Estimated Price · {product.region}
                </p>
                <p className="text-[18px] font-semibold text-[#59483F] tabular-nums">
                  {product.estimatedPrice}
                </p>
                <p className="text-[11.5px] leading-snug text-[#78665C]">
                  {product.priceNote}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={product.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[13.5px] font-medium tracking-[0.03em] inline-flex items-center justify-center gap-2 transition-colors"
              >
                Visit {product.officialLabel}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {onAskAboutProduct && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onAskAboutProduct(
                      `Tell me more about the ${product.brand} ${product.name} — styling pairings, care or wear tips, and who it suits best.`
                    );
                  }}
                  className="w-full py-2.5 px-5 rounded-full border border-[#E2D1B8] bg-[#FFFFFF] hover:bg-[#F3E9D9]/60 text-[#59483F] text-[13px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  Ask LUXEBOT About This
                  <ArrowRight className="w-3.5 h-3.5 text-[#9C5661]" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
