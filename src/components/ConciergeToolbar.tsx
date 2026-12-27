import { useState } from 'react';
import {
  ArrowRight,
  Crown,
  IndianRupee,
  Palette,
  Scale,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import { FEATURED_BRANDS } from '../data/luxuryData';
import type { BrandGroup, LuxuryToolId } from '../types';

interface ConciergeToolbarProps {
  disabled: boolean;
  onSubmitPrompt: (prompt: string) => void;
}

const TOOL_BUTTONS: Array<{
  id: LuxuryToolId;
  label: string;
  icon: typeof Sparkles;
}> = [
  { id: 'recommend', label: 'Recommendations', icon: Sparkles },
  { id: 'compare', label: 'Compare', icon: Scale },
  { id: 'budget', label: 'Budget (₹)', icon: IndianRupee },
  { id: 'beauty', label: 'Beauty Consultant', icon: Palette },
  { id: 'perfume', label: 'Perfume Finder', icon: Wind },
  { id: 'brands', label: 'Brand Explorer', icon: Crown },
];

const OCCASIONS = [
  'Everyday Elegance',
  'Work & Meetings',
  'Wedding & Festive',
  'Evening Dinner',
  'Travel & Weekend',
  'Luxury Gift',
];

const FRAGRANCE_NOTES = ['Floral', 'Woody', 'Fresh', 'Fruity', 'Oriental'];

const SKIN_TYPES = [
  'Not sure yet — ask me',
  'Dry',
  'Oily',
  'Combination',
  'Normal',
  'Sensitive',
];

const FINISHES = [
  'Natural Satin',
  'Luminous / Dewy',
  'Soft Velvet Matte',
  'Long-wear Full Coverage',
];

const BUDGET_PRESETS = ['3500', '8000', '20000', '50000', '150000'];

const COMPARE_EXAMPLES = [
  {
    label: 'Chanel Classic Flap vs Dior Lady Dior',
    type: 'Handbags' as const,
    a: 'Chanel Classic Flap Medium',
    b: 'Dior Lady Dior Medium',
  },
  {
    label: 'Prada Galleria vs YSL Sac de Jour',
    type: 'Handbags' as const,
    a: 'Prada Galleria',
    b: 'YSL Sac de Jour',
  },
  {
    label: 'NARS vs Huda Beauty Concealer',
    type: 'Makeup' as const,
    a: 'NARS Radiant Creamy Concealer',
    b: 'Huda Beauty FauxFilter Concealer',
  },
  {
    label: 'MAC vs Charlotte Tilbury Lipstick',
    type: 'Makeup' as const,
    a: 'MAC Velvet Teddy Lipstick',
    b: 'Charlotte Tilbury Pillow Talk Lipstick',
  },
];

export function ConciergeToolbar({ disabled, onSubmitPrompt }: ConciergeToolbarProps) {
  const [openTool, setOpenTool] = useState<LuxuryToolId | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Smart Recommendations state
  const [recCategory, setRecCategory] = useState('Luxury Handbags');
  const [recOccasion, setRecOccasion] = useState('Everyday Elegance');
  const [recBudget, setRecBudget] = useState('');
  const [recPrefs, setRecPrefs] = useState('');

  // Comparison state
  const [cmpType, setCmpType] = useState<'Handbags' | 'Makeup'>('Handbags');
  const [cmpA, setCmpA] = useState('');
  const [cmpB, setCmpB] = useState('');

  // Budget Assistant state
  const [inrBudget, setInrBudget] = useState('15000');
  const [budgetCategory, setBudgetCategory] = useState('Any Luxury Category');
  const [budgetNote, setBudgetNote] = useState('');

  // Beauty Consultant state
  const [skinType, setSkinType] = useState('Not sure yet — ask me');
  const [finish, setFinish] = useState('Natural Satin');
  const [beautyOccasion, setBeautyOccasion] = useState('Everyday Elegance');
  const [beautyFocus, setBeautyFocus] = useState('');

  // Perfume Finder state
  const [selectedNotes, setSelectedNotes] = useState<string[]>(['Floral']);
  const [perfumeOccasion, setPerfumeOccasion] = useState('Day to Evening');

  // Brand Explorer state
  const [brandGroup, setBrandGroup] = useState<BrandGroup>('all');

  const toggleTool = (id: LuxuryToolId) => {
    setFormError(null);
    setOpenTool((prev) => (prev === id ? null : id));
  };

  const toggleNote = (note: string) => {
    setFormError(null);
    setSelectedNotes((prev) =>
      prev.includes(note) ? prev.filter((n) => n !== note) : [...prev, note]
    );
  };

  const closeAndSend = (prompt: string) => {
    setFormError(null);
    setOpenTool(null);
    onSubmitPrompt(prompt);
  };

  const handleRecommendSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const budgetPart = recBudget.trim()
      ? `My budget is approximately ₹${recBudget.trim()} INR.`
      : 'My budget is flexible — please share thoughtful options across accessible to investment tiers.';
    const prefPart = recPrefs.trim()
      ? `My preferences: ${recPrefs.trim()}.`
      : 'Please recommend timeless, refined choices.';
    closeAndSend(
      `Recommend ${recCategory} for ${recOccasion}. ${budgetPart} ${prefPart} Include curated product cards with reliable approximate prices only.`
    );
  };

  const handleCompareSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmpA.trim() || !cmpB.trim()) {
      setFormError('Please enter both products you would like to compare.');
      return;
    }
    closeAndSend(
      `Compare these two luxury ${cmpType.toLowerCase()} side by side in a clear Markdown comparison table: "${cmpA.trim()}" versus "${cmpB.trim()}". Cover brand, silhouette/formula, key materials or finish, ideal occasion, approximate price range (only if reliable), and pros/considerations.`
    );
  };

  const handleBudgetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(inrBudget.replace(/[^\d]/g, ''));
    if (!numeric || numeric < 500) {
      setFormError('Please enter a valid budget of at least ₹500 INR.');
      return;
    }
    const formatted = numeric.toLocaleString('en-IN');
    const extra = budgetNote.trim() ? ` Preference: ${budgetNote.trim()}.` : '';
    closeAndSend(
      `My budget is ₹${formatted} (Indian Rupees). Recommend suitable authentic luxury products in ${budgetCategory} that realistically fit within or near ₹${formatted}.${extra} Be honest if any house or category typically exceeds this budget, and share product cards with approximate INR ranges only when reliable.`
    );
  };

  const handleBeautySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const skinClause =
      skinType === 'Not sure yet — ask me'
        ? 'I have not specified my skin type yet — please ask me about my skin type before locking in skin-type-specific complexion picks.'
        : `My skin type is ${skinType}.`;
    const focusClause = beautyFocus.trim()
      ? ` Products or brands I prefer: ${beautyFocus.trim()}.`
      : '';
    closeAndSend(
      `I would like a luxury Beauty Consultation. ${skinClause} Desired finish: ${finish}. Occasion: ${beautyOccasion}.${focusClause} Tailor suggestions from Chanel, Dior, YSL, MAC, Huda Beauty, NARS, Fenty Beauty, or Charlotte Tilbury as appropriate.`
    );
  };

  const handlePerfumeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedNotes.length === 0) {
      setFormError('Please select at least one fragrance family preference.');
      return;
    }
    closeAndSend(
      `Recommend luxury perfumes matching these fragrance preferences: ${selectedNotes.join(', ')}. Occasion / wear style: ${perfumeOccasion}. Describe top, heart, and base notes cleanly and include curated product cards with approximate prices only when reliable.`
    );
  };

  const filteredBrands =
    brandGroup === 'all'
      ? FEATURED_BRANDS
      : FEATURED_BRANDS.filter((b) => b.group === brandGroup);

  return (
    <div className="space-y-2.5 mb-2.5">
      {/* Compact single-row horizontal scroll toolbar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
        {TOOL_BUTTONS.map((tool) => {
          const Icon = tool.icon;
          const active = openTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              disabled={disabled}
              onClick={() => toggleTool(tool.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer disabled:opacity-50 ${
                active
                  ? 'bg-[#B76E79] border-[#B76E79] text-[#FFFDF8]'
                  : 'bg-[#FFFFFF] border-[#E4D3B9] text-[#59483F] hover:border-[#B76E79] hover:bg-[#FCF3F3]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              {tool.label}
            </button>
          );
        })}
      </div>

      {/* Expandable Tool Card */}
      {openTool && (
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5D4BA] p-4 sm:p-5 luxe-card-shadow animate-soft-fade">
          <div className="flex items-center justify-between gap-3 pb-3 mb-3.5 border-b border-[#F1E6D6]">
            <h3 className="font-editorial text-[21px] font-semibold text-[#59483F]">
              {openTool === 'recommend' && 'Smart Product Recommendations'}
              {openTool === 'compare' && 'Compare Two Luxury Pieces'}
              {openTool === 'budget' && 'Budget Assistant (INR ₹)'}
              {openTool === 'beauty' && 'Personal Beauty Consultant'}
              {openTool === 'perfume' && 'Perfume Finder'}
              {openTool === 'brands' && 'Luxury Brand Explorer'}
            </h3>
            <button
              type="button"
              onClick={() => {
                setFormError(null);
                setOpenTool(null);
              }}
              aria-label="Close tool panel"
              className="w-8 h-8 rounded-full border border-[#E8D9C3] inline-flex items-center justify-center text-[#78665C] hover:bg-[#F3E9D9]/60 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {formError && (
            <p className="mb-3 rounded-xl bg-[#FCF3F3] border border-[#E6C3C9] px-3.5 py-2 text-[12.5px] text-[#8F3F4C]">
              {formError}
            </p>
          )}

          {/* 1. Smart Recommendations */}
          {openTool === 'recommend' && (
            <form onSubmit={handleRecommendSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-[11.5px] text-[#78665C]">Category</span>
                  <select
                    value={recCategory}
                    onChange={(e) => setRecCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] focus:outline-none focus:border-[#B76E79]"
                  >
                    <option>Luxury Handbags</option>
                    <option>Luxury Makeup</option>
                    <option>Skincare &amp; Beauty</option>
                    <option>Perfumes &amp; Fragrances</option>
                    <option>Complete Look Pairing</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11.5px] text-[#78665C]">Occasion</span>
                  <select
                    value={recOccasion}
                    onChange={(e) => setRecOccasion(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] focus:outline-none focus:border-[#B76E79]"
                  >
                    {OCCASIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11.5px] text-[#78665C]">Budget (₹ optional)</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={recBudget}
                    onChange={(e) => setRecBudget(e.target.value)}
                    placeholder="e.g. 25,000"
                    className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] placeholder:text-[#9A887E] focus:outline-none focus:border-[#B76E79]"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-[11.5px] text-[#78665C]">Style Preferences</span>
                <input
                  type="text"
                  value={recPrefs}
                  onChange={(e) => setRecPrefs(e.target.value)}
                  placeholder="Neutral tones, rose gold hardware, lightweight, preferred houses…"
                  className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] placeholder:text-[#9A887E] focus:outline-none focus:border-[#B76E79]"
                />
              </label>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[13px] font-medium cursor-pointer"
                >
                  Get Recommendations
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {/* 2. Product Comparison */}
          {openTool === 'compare' && (
            <form onSubmit={handleCompareSubmit} className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {(['Handbags', 'Makeup'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setCmpType(t)}
                    className={`px-3 py-1 rounded-full text-[12px] font-medium border cursor-pointer transition-colors ${
                      cmpType === t
                        ? 'bg-[#F3E9D9] border-[#D6B879] text-[#59483F]'
                        : 'bg-[#FFFDF8] border-[#E8D9C3] text-[#78665C]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-[11.5px] text-[#78665C]">First Product</span>
                  <input
                    type="text"
                    value={cmpA}
                    onChange={(e) => {
                      setFormError(null);
                      setCmpA(e.target.value);
                    }}
                    placeholder={
                      cmpType === 'Handbags'
                        ? 'e.g. Chanel Classic Flap'
                        : 'e.g. NARS Radiant Creamy Concealer'
                    }
                    className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] placeholder:text-[#9A887E] focus:outline-none focus:border-[#B76E79]"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[11.5px] text-[#78665C]">Second Product</span>
                  <input
                    type="text"
                    value={cmpB}
                    onChange={(e) => {
                      setFormError(null);
                      setCmpB(e.target.value);
                    }}
                    placeholder={
                      cmpType === 'Handbags'
                        ? 'e.g. Dior Lady Dior Medium'
                        : 'e.g. Huda Beauty FauxFilter Concealer'
                    }
                    className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] placeholder:text-[#9A887E] focus:outline-none focus:border-[#B76E79]"
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {COMPARE_EXAMPLES.map((ex) => (
                  <button
                    key={ex.label}
                    type="button"
                    onClick={() => {
                      setFormError(null);
                      setCmpType(ex.type);
                      setCmpA(ex.a);
                      setCmpB(ex.b);
                    }}
                    className="text-[11.5px] px-2.5 py-1 rounded-full border border-[#EFE3D2] bg-[#FCF8F0] text-[#6E5C52] hover:border-[#D6B879] hover:text-[#59483F] cursor-pointer"
                  >
                    {ex.label}
                  </button>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[13px] font-medium cursor-pointer"
                >
                  Compare in Table
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {/* 3. Budget Assistant (INR) */}
          {openTool === 'budget' && (
            <form onSubmit={handleBudgetSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-[11.5px] text-[#78665C]">Budget in Indian Rupees (₹)</span>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[13px] font-medium text-[#9C5661]">
                      ₹
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={inrBudget}
                      onChange={(e) => {
                        setFormError(null);
                        setInrBudget(e.target.value.replace(/[^\d]/g, ''));
                      }}
                      placeholder="15000"
                      className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] pl-7 pr-3 py-2 text-[13px] text-[#59483F] tabular-nums focus:outline-none focus:border-[#B76E79]"
                    />
                  </div>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11.5px] text-[#78665C]">Category</span>
                  <select
                    value={budgetCategory}
                    onChange={(e) => setBudgetCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] focus:outline-none focus:border-[#B76E79]"
                  >
                    <option>Any Luxury Category</option>
                    <option>Luxury Makeup &amp; Lipsticks</option>
                    <option>Luxury Skincare</option>
                    <option>Perfumes &amp; Fragrances</option>
                    <option>Small Leather Goods &amp; Bags</option>
                  </select>
                </label>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {BUDGET_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setFormError(null);
                      setInrBudget(preset);
                    }}
                    className={`px-3 py-1 rounded-full text-[12px] tabular-nums border cursor-pointer transition-colors ${
                      inrBudget === preset
                        ? 'bg-[#F8E8E8] border-[#B76E79] text-[#59483F] font-medium'
                        : 'bg-[#FCF8F0] border-[#E8D9C3] text-[#6E5C52] hover:border-[#D6B879]'
                    }`}
                  >
                    ₹{Number(preset).toLocaleString('en-IN')}
                  </button>
                ))}
              </div>

              <label className="block space-y-1">
                <span className="text-[11.5px] text-[#78665C]">Optional Note</span>
                <input
                  type="text"
                  value={budgetNote}
                  onChange={(e) => setBudgetNote(e.target.value)}
                  placeholder="e.g. bridal gift, everyday office lipstick, long-lasting perfume…"
                  className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] placeholder:text-[#9A887E] focus:outline-none focus:border-[#B76E79]"
                />
              </label>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[13px] font-medium cursor-pointer"
                >
                  Find Within Budget
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {/* 4. Beauty Consultant */}
          {openTool === 'beauty' && (
            <form onSubmit={handleBeautySubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-[11.5px] text-[#78665C]">Skin Type</span>
                  <select
                    value={skinType}
                    onChange={(e) => setSkinType(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] focus:outline-none focus:border-[#B76E79]"
                  >
                    {SKIN_TYPES.map((st) => (
                      <option key={st}>{st}</option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11.5px] text-[#78665C]">Desired Finish</span>
                  <select
                    value={finish}
                    onChange={(e) => setFinish(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] focus:outline-none focus:border-[#B76E79]"
                  >
                    {FINISHES.map((f) => (
                      <option key={f}>{f}</option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11.5px] text-[#78665C]">Occasion</span>
                  <select
                    value={beautyOccasion}
                    onChange={(e) => setBeautyOccasion(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] focus:outline-none focus:border-[#B76E79]"
                  >
                    {OCCASIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-[11.5px] text-[#78665C]">Product Preferences</span>
                <input
                  type="text"
                  value={beautyFocus}
                  onChange={(e) => setBeautyFocus(e.target.value)}
                  placeholder="Foundation, concealer, blush, dusty rose lipstick, Charlotte Tilbury, NARS…"
                  className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] placeholder:text-[#9A887E] focus:outline-none focus:border-[#B76E79]"
                />
              </label>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[11.5px] text-[#8A766B]">
                  LUXEBOT never assumes your skin type.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[13px] font-medium cursor-pointer shrink-0"
                >
                  Consult Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {/* 5. Perfume Finder */}
          {openTool === 'perfume' && (
            <form onSubmit={handlePerfumeSubmit} className="space-y-3">
              <div>
                <span className="block text-[11.5px] text-[#78665C] mb-2">
                  Choose Fragrance Preferences
                </span>
                <div className="flex flex-wrap gap-2">
                  {FRAGRANCE_NOTES.map((note) => {
                    const active = selectedNotes.includes(note);
                    return (
                      <button
                        key={note}
                        type="button"
                        onClick={() => toggleNote(note)}
                        className={`px-4 py-1.5 rounded-full text-[13px] font-medium border cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#B76E79] border-[#B76E79] text-[#FFFDF8]'
                            : 'bg-[#FFFDF8] border-[#E2D1B8] text-[#59483F] hover:border-[#D6B879] hover:bg-[#FCF3F3]'
                        }`}
                      >
                        {note}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block space-y-1 max-w-xs">
                <span className="text-[11.5px] text-[#78665C]">Occasion / Wear</span>
                <select
                  value={perfumeOccasion}
                  onChange={(e) => setPerfumeOccasion(e.target.value)}
                  className="w-full rounded-xl border border-[#E2D1B8] bg-[#FFFDF8] px-3 py-2 text-[13px] text-[#59483F] focus:outline-none focus:border-[#B76E79]"
                >
                  <option>Day to Evening</option>
                  <option>Fresh Daytime &amp; Office</option>
                  <option>Romantic Evening &amp; Gala</option>
                  <option>Wedding &amp; Festive</option>
                  <option>Warm Winter Comfort</option>
                </select>
              </label>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[13px] font-medium cursor-pointer"
                >
                  Discover Fragrances
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {/* 6. Brand Explorer */}
          {openTool === 'brands' && (
            <div className="space-y-3">
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'all' as const, label: 'All 12 Brands' },
                  { id: 'fashion' as const, label: 'Fashion & Bags' },
                  { id: 'beauty' as const, label: 'Beauty & Makeup' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setBrandGroup(tab.id)}
                    className={`px-3 py-1 rounded-full text-[12px] font-medium border cursor-pointer transition-colors ${
                      brandGroup === tab.id
                        ? 'bg-[#F3E9D9] border-[#D6B879] text-[#59483F]'
                        : 'bg-[#FFFDF8] border-[#E8D9C3] text-[#78665C]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[260px] overflow-y-auto pr-1">
                {filteredBrands.map((brand) => (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => closeAndSend(brand.prompt)}
                    className="text-left rounded-xl border border-[#E8D9C3] bg-[#FFFDF8] hover:border-[#B76E79] hover:bg-[#FCF3F3]/60 p-3 transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-editorial text-[19px] font-semibold text-[#59483F]">
                        {brand.name}
                      </span>
                      <span className="text-[10.5px] text-[#8A766B]">{brand.city}</span>
                    </div>
                    <p className="mt-1 text-[11.5px] leading-snug text-[#6E5C52] line-clamp-2">
                      {brand.story}
                    </p>
                    <p className="mt-1.5 text-[11px] font-medium text-[#9C5661]">
                      {brand.popularCategories.join(' · ')}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
