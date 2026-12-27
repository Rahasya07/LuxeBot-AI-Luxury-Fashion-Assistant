import { useState } from 'react';
import { ArrowRight, MessageSquareText } from 'lucide-react';
import {
  ASSISTANT_PREVIEW_EXCHANGE,
  CATEGORIES,
  FEATURED_BRANDS,
  HERO_MEDIA,
} from '../data/luxuryData';
import { LuxeLogo } from './LuxeLogo';
import { ResilientImage } from './ResilientImage';
import { RichMessage } from './RichMessage';
import type { BrandGroup, BrandItem, CategoryId } from '../types';

interface HomePageProps {
  onOpenCategory: (category: CategoryId) => void;
  onOpenAssistant: (prompt?: string) => void;
}

export function HomePage({ onOpenCategory, onOpenAssistant }: HomePageProps) {
  const [brandGroup, setBrandGroup] = useState<BrandGroup>('all');
  const [selectedBrand, setSelectedBrand] = useState<BrandItem>(FEATURED_BRANDS[0]);

  const visibleBrands =
    brandGroup === 'all'
      ? FEATURED_BRANDS
      : FEATURED_BRANDS.filter((b) => b.group === brandGroup);

  const handleGroupChange = (next: BrandGroup) => {
    setBrandGroup(next);
    const list =
      next === 'all' ? FEATURED_BRANDS : FEATURED_BRANDS.filter((b) => b.group === next);
    if (!list.some((b) => b.id === selectedBrand.id) && list[0]) {
      setSelectedBrand(list[0]);
    }
  };

  const scrollToCollections = () => {
    const el = document.getElementById('collections');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="w-full bg-[#FFFDF8]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#EFE3D2]/80">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 pt-10 pb-16 lg:pt-14 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-[12px] tracking-[0.16em] text-[#8A515B]">
                Where Luxury Meets Intelligence
              </p>
              <h1 className="mt-4 font-editorial font-medium text-[#59483F] leading-[1.03] text-balance text-[clamp(2.85rem,5vw,4.35rem)]">
                Elegance Begins With You.
              </h1>
              <p className="mt-6 text-[16px] leading-[1.7] text-[#6E5C52] max-w-[46ch]">
                Discover iconic handbags, premium beauty products and timeless luxury brands
                with your personal AI assistant.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToCollections}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[14px] font-medium tracking-[0.04em] transition-all duration-200 cursor-pointer shadow-[0_8px_22px_-10px_rgba(183,110,121,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF8]"
                >
                  Explore Now
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAssistant()}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[#D8C5A9] bg-[#FFFDF8] hover:bg-[#F3E9D9]/70 text-[#59483F] text-[14px] font-medium tracking-[0.03em] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  Consult AI Assistant
                </button>
              </div>

              <div className="mt-10 pt-6 border-t border-[#EFE3D2] flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#78665C]">
                <span>Handbags &amp; Leather Goods</span>
                <span aria-hidden="true" className="text-[#D6B879]">
                  ·
                </span>
                <span>Beauty &amp; Artistry</span>
                <span aria-hidden="true" className="text-[#D6B879]">
                  ·
                </span>
                <span>Fine Fragrances</span>
              </div>
            </div>

            {/* Luxury Handbag & Makeup Imagery Diptych */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              <div className="sm:col-span-7 flex flex-col">
                <div className="relative flex-1 overflow-hidden rounded-[26px] border border-[#E8D9C3] bg-[#F3E9D9]/40 luxe-card-shadow min-h-[280px]">
                  <ResilientImage
                    src={HERO_MEDIA.handbag.src}
                    alt={HERO_MEDIA.handbag.alt}
                    fallbackLabel="Iconic Handbags"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between px-1">
                  <span className="font-editorial text-[19px] text-[#59483F]">
                    Signature Leather Goods
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenCategory('bags')}
                    className="text-[12px] text-[#9C5661] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    View edit
                  </button>
                </div>
              </div>

              <div className="sm:col-span-5 flex flex-col sm:pt-10">
                <div className="relative flex-1 overflow-hidden rounded-[26px] border border-[#EDD8D8] bg-[#F8E8E8]/55 luxe-card-shadow min-h-[240px]">
                  <ResilientImage
                    src={HERO_MEDIA.makeup.src}
                    alt={HERO_MEDIA.makeup.alt}
                    fallbackLabel="Beauty & Makeup"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between px-1">
                  <span className="font-editorial text-[19px] text-[#59483F]">
                    Luminous Artistry
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenCategory('makeup')}
                    className="text-[12px] text-[#9C5661] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    View edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORY CARDS */}
      <section id="collections" className="scroll-mt-20 py-18 lg:py-24 bg-[#FFFDF8]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#EFE3D2]">
            <div className="max-w-xl">
              <p className="text-[12px] tracking-[0.14em] text-[#8A515B]">Curated Worlds</p>
              <h2 className="mt-2 font-editorial text-[clamp(2.1rem,3.4vw,3rem)] font-medium leading-[1.08] text-[#59483F]">
                Explore the Collections
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#6E5C52] max-w-md">
              Select a discipline to explore iconic silhouettes, hero formulations, and
              tailored guidance from LUXEBOT.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {CATEGORIES.map((category) => (
              <article
                key={category.id}
                onClick={() => onOpenCategory(category.id)}
                className="group flex flex-col h-full rounded-[22px] bg-[#FFFFFF] border border-[#E8D9C3] overflow-hidden luxe-card-shadow hover:luxe-card-shadow-hover hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3E9D9]/45">
                  <ResilientImage
                    src={category.image}
                    alt={category.imageAlt}
                    fallbackLabel={category.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[12px] tracking-[0.06em] text-[#8A766B]">
                    {category.kicker}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-[28px] font-medium leading-tight text-[#59483F]">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E5C52] flex-1">
                    {category.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#F2E8D8] flex items-center justify-between text-[13px] font-medium text-[#9C5661]">
                    <span>Explore {category.title}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LUXURY BRAND EXPLORER SECTION */}
      <section id="brands" className="scroll-mt-20 py-18 lg:py-24 bg-[#F3E9D9]/60 border-y border-[#E7D8C0]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-[12px] tracking-[0.14em] text-[#8A515B]">
                Luxury Brand Explorer
              </p>
              <h2 className="mt-2 font-editorial text-[clamp(2.1rem,3.4vw,3rem)] font-medium leading-[1.08] text-[#59483F]">
                Timeless Luxury Maisons
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#6E5C52]">
                Explore twelve iconic fashion and beauty houses — view each brand’s story,
                popular product categories, and consult LUXEBOT on their signature icons.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-full bg-[#FFFDF8] border border-[#E5D4BA] w-fit shrink-0">
              {(
                [
                  { id: 'all', label: 'All 12' },
                  { id: 'fashion', label: 'Fashion & Bags' },
                  { id: 'beauty', label: 'Beauty & Makeup' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleGroupChange(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    brandGroup === tab.id
                      ? 'bg-[#B76E79] text-[#FFFDF8]'
                      : 'text-[#6E5C52] hover:text-[#59483F]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* 12-Brand Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {visibleBrands.map((brand) => {
                const isSelected = selectedBrand.id === brand.id;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => setSelectedBrand(brand)}
                    className={`group rounded-2xl px-3.5 py-5 text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center min-h-[112px] border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] ${
                      isSelected
                        ? 'bg-[#FFFDF8] border-[#B76E79] luxe-card-shadow'
                        : 'bg-[#FFFDF8]/78 border-[#E6D6BC] hover:bg-[#FFFDF8] hover:border-[#D6B879]'
                    }`}
                  >
                    <span className="font-editorial text-[20px] font-semibold leading-tight text-[#59483F]">
                      {brand.name}
                    </span>
                    <span className="mt-1 text-[11px] tracking-[0.04em] text-[#877468] tabular-nums">
                      {brand.city} · {brand.founded}
                    </span>
                    <span className="mt-1.5 text-[10.5px] text-[#9C5661] leading-snug line-clamp-1">
                      {brand.popularCategories.slice(0, 2).join(' · ')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Maison Spotlight Card */}
            <div className="lg:col-span-5 rounded-[24px] bg-[#FFFFFF] border border-[#E6D6BC] p-7 sm:p-8 flex flex-col justify-between luxe-card-shadow">
              <div>
                <div className="flex items-baseline justify-between gap-4 text-[12px] text-[#8A766B]">
                  <span>{selectedBrand.discipline}</span>
                  <span className="tabular-nums whitespace-nowrap shrink-0">
                    {selectedBrand.city} · {selectedBrand.founded}
                  </span>
                </div>
                <h3 className="mt-3 font-editorial text-[36px] font-medium leading-tight text-[#59483F]">
                  {selectedBrand.name}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#6E5C52]">
                  {selectedBrand.story}
                </p>

                <div className="mt-5 pt-4 border-t border-[#F1E6D6]">
                  <p className="text-[12px] tracking-[0.06em] text-[#8A766B]">
                    Popular Product Categories
                  </p>
                  <p className="mt-1.5 text-[13.5px] font-medium text-[#9C5661]">
                    {selectedBrand.popularCategories.join('  ·  ')}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#F1E6D6]">
                  <p className="text-[12px] tracking-[0.06em] text-[#8A766B]">
                    Signature Icons
                  </p>
                  <p className="mt-1 font-editorial text-[20px] text-[#59483F]">
                    {selectedBrand.signatureIcons}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenAssistant(selectedBrand.prompt)}
                className="mt-7 w-full py-3.5 px-6 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[14px] font-medium tracking-[0.03em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Ask LUXEBOT about {selectedBrand.name}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AI ASSISTANT INTRODUCTION SECTION */}
      <section className="py-18 lg:py-24 bg-[#FCF3F3]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Editorial Introduction */}
            <div className="lg:col-span-5">
              <p className="text-[12px] tracking-[0.14em] text-[#8A515B]">
                Personal AI Concierge
              </p>
              <h2 className="mt-2 font-editorial text-[clamp(2.2rem,3.6vw,3.1rem)] font-medium leading-[1.06] text-[#59483F] text-balance">
                Thoughtful Advice, Tailored to Your Style.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.75] text-[#6E5C52]">
                Whether you are comparing investment handbag leathers, matching a luminous
                foundation to your undertone, refining a night skincare ritual, or choosing a
                signature rose fragrance, LUXEBOT offers calm, personalized guidance in real
                time.
              </p>

              <div className="mt-7 space-y-4 border-t border-[#EED9D9] pt-6">
                <div className="flex items-start justify-between gap-4 text-[14px]">
                  <span className="font-editorial text-[20px] font-semibold text-[#59483F] shrink-0">
                    01.
                  </span>
                  <p className="flex-1 text-[#6E5C52] leading-relaxed">
                    Side-by-side comparisons of iconic handbags, leather durability, and care
                    rituals.
                  </p>
                </div>
                <div className="flex items-start justify-between gap-4 text-[14px]">
                  <span className="font-editorial text-[20px] font-semibold text-[#59483F] shrink-0">
                    02.
                  </span>
                  <p className="flex-1 text-[#6E5C52] leading-relaxed">
                    Undertone-aware makeup curation and balanced skincare layering sequences.
                  </p>
                </div>
                <div className="flex items-start justify-between gap-4 text-[14px]">
                  <span className="font-editorial text-[20px] font-semibold text-[#59483F] shrink-0">
                    03.
                  </span>
                  <p className="flex-1 text-[#6E5C52] leading-relaxed">
                    Fragrance discovery across floral, amber, iris, and warm cashmere accords.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenAssistant()}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[14px] font-medium tracking-[0.04em] transition-colors cursor-pointer shadow-[0_8px_22px_-10px_rgba(183,110,121,0.5)]"
                >
                  <MessageSquareText className="w-4 h-4" />
                  Launch AI Assistant
                </button>
              </div>
            </div>

            {/* White Salon Conversation Preview Card */}
            <div className="lg:col-span-7">
              <div className="rounded-[28px] bg-[#FFFFFF] border border-[#EBDAD8] p-6 sm:p-9 luxe-card-shadow">
                <div className="flex items-center justify-between pb-5 border-b border-[#F2E6E4]">
                  <LuxeLogo size="sm" />
                  <span className="text-[12px] tracking-[0.08em] text-[#8A766B]">
                    Private Consultation Preview
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  {/* Sample User Message */}
                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#F8E8E8] border border-[#EED9D9] px-5 py-3.5 text-[14px] leading-relaxed text-[#59483F]">
                      {ASSISTANT_PREVIEW_EXCHANGE.user}
                    </div>
                  </div>

                  {/* Sample Assistant Message */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F3E9D9] border border-[#E1CEB1] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="font-editorial text-[15px] font-semibold text-[#9C5661]">
                        L
                      </span>
                    </div>
                    <div className="flex-1 rounded-2xl rounded-tl-sm bg-[#FFFDF8] border border-[#EFE3D2] px-5 py-4 text-[14px] leading-relaxed text-[#59483F] space-y-2.5">
                      {ASSISTANT_PREVIEW_EXCHANGE.assistant.map((line, i) => (
                        <RichMessage key={i} content={line} />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#F2E6E4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-[13px] text-[#78665C]">
                    Saved conversation history stays gracefully organized for your return.
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenAssistant(ASSISTANT_PREVIEW_EXCHANGE.user)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#9C5661] hover:text-[#7D404A] whitespace-nowrap cursor-pointer shrink-0"
                  >
                    Try this question
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
