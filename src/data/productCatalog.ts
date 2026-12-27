import type { CatalogProduct } from '../types';

export const PRODUCT_CATALOG: CatalogProduct[] = [
  // ========================
  // LUXURY HANDBAGS (7)
  // ========================
  {
    id: 'hermes-birkin-30',
    brand: 'Hermès',
    name: 'Birkin 30 (Togo Leather)',
    category: 'Luxury Handbag',
    categoryGroup: 'bags',
    description:
      'Hand-stitched icon prized for soft grained Togo calfskin, structured top handles, and collector craftsmanship.',
    estimatedPrice: 'Approx. $14,900 USD',
    currency: 'USD',
    region: 'US / Global Retail',
    priceNote: 'Estimated boutique retail; availability varies by store and leather.',
    imageUrl: '/src/assets/catalog/hermes_birkin.jpg',
    imageAlt: 'Genuine pink Hermès Birkin leather handbag with top handles',
    imageFit: 'contain',
    imageSource: 'Wikimedia Commons (CC license)',
    officialUrl: 'https://www.hermes.com/us/en/story/106191-birkin/',
    officialLabel: 'Hermès Official',
    tags: ['handbag', 'investment', 'evening', 'togo', 'pink', 'leather', 'hermes'],
  },
  {
    id: 'chanel-classic-flap',
    brand: 'Chanel',
    name: 'Classic Flap Medium (11.12)',
    category: 'Luxury Handbag',
    categoryGroup: 'bags',
    description:
      'Signature diamond-quilted flap bag featuring the interwoven leather-and-chain strap and CC turn-lock.',
    estimatedPrice: 'Approx. $11,700 – $11,900 USD',
    currency: 'USD',
    region: 'US / Global Retail',
    priceNote: 'Estimated retail; varies by leather (Caviar/Lambskin) and regional taxes.',
    imageAlt: 'Chanel Classic Flap Medium quilted handbag',
    officialUrl: 'https://www.chanel.com/us/fashion/handbags/c/1x1x1/',
    officialLabel: 'Chanel Official',
    tags: ['handbag', 'investment', 'classic', 'evening', 'day-to-evening', 'quilted', 'chanel'],
  },
  {
    id: 'dior-lady-dior',
    brand: 'Dior',
    name: 'Lady Dior Medium',
    category: 'Luxury Handbag',
    categoryGroup: 'bags',
    description:
      'Architectural Cannage-stitched lambskin silhouette finished with sculptural pale gold Dior letter charms.',
    estimatedPrice: 'Approx. $6,500 – $6,700 USD',
    currency: 'USD',
    region: 'US / Global Retail',
    priceNote: 'Estimated retail; seasonal hardware or embroidery may differ.',
    imageAlt: 'Dior Lady Dior Medium Cannage handbag',
    officialUrl: 'https://www.dior.com/en_in/fashion/womens-fashion/bags/lady-dior',
    officialLabel: 'Dior Official',
    tags: ['handbag', 'wedding', 'feminine', 'evening', 'cannage', 'dior'],
  },
  {
    id: 'lv-neverfull-mm',
    brand: 'Louis Vuitton',
    name: 'Neverfull MM Tote',
    category: 'Luxury Handbag',
    categoryGroup: 'bags',
    description:
      'Supple coated-canvas everyday tote with leather side laces and spacious silhouette ideal for work and travel.',
    estimatedPrice: 'Approx. $1,950 – $2,160 USD',
    currency: 'USD',
    region: 'US / Global Retail',
    priceNote: 'Estimated retail for classic Monogram/Damier canvas; leather editions vary.',
    imageAlt: 'Louis Vuitton Neverfull MM tote handbag',
    officialUrl: 'https://in.louisvuitton.com/eng-in/stories/neverfull',
    officialLabel: 'Louis Vuitton Official',
    tags: ['handbag', 'tote', 'work', 'travel', 'everyday', 'canvas', 'louis vuitton'],
  },
  {
    id: 'gucci-jackie-1961',
    brand: 'Gucci',
    name: 'Jackie 1961 Medium Shoulder Bag',
    category: 'Luxury Handbag',
    categoryGroup: 'bags',
    description:
      'Curved Italian hobo silhouette anchored by Gucci’s heritage piston clasp and refined shoulder drop.',
    estimatedPrice: 'Approx. $3,980 – $4,100 USD',
    currency: 'USD',
    region: 'US / Global Retail',
    priceNote: 'Estimated retail; varies between smooth leather and GG canvas.',
    imageAlt: 'Gucci Jackie 1961 Medium shoulder bag',
    officialUrl: 'https://www.gucci.com/us/en/ca/women/handbags-c-women-handbags',
    officialLabel: 'Gucci Official',
    tags: ['handbag', 'shoulder', 'italian', 'classic', 'everyday', 'gucci'],
  },
  {
    id: 'prada-galleria',
    brand: 'Prada',
    name: 'Galleria Medium Saffiano Bag',
    category: 'Luxury Handbag',
    categoryGroup: 'bags',
    description:
      'Structured Milanese top-handle tote crafted in scratch-resistant crosshatched Saffiano leather.',
    estimatedPrice: 'Approx. $3,400 – $4,200 USD',
    currency: 'USD',
    region: 'US / Global Retail',
    priceNote: 'Estimated retail; varies by configuration and boutique.',
    imageAlt: 'Prada Galleria Medium Saffiano leather handbag',
    officialUrl: 'https://www.prada.com/us/en/womens/bags/c/10062US',
    officialLabel: 'Prada Official',
    tags: ['handbag', 'work', 'structured', 'saffiano', 'minimalist', 'prada'],
  },
  {
    id: 'ysl-loulou-medium',
    brand: 'YSL',
    name: 'Loulou Medium Shoulder Bag',
    category: 'Luxury Handbag',
    categoryGroup: 'bags',
    description:
      'Soft Y-quilted matelassé leather shoulder bag with tonal sliding chain strap and Cassandre monogram.',
    estimatedPrice: 'Approx. $3,100 – $3,500 USD',
    currency: 'USD',
    region: 'US / Global Retail',
    priceNote: 'Estimated retail; varies across lambskin, calfskin, and suede editions.',
    imageAlt: 'YSL Saint Laurent Loulou Medium quilted handbag',
    officialUrl: 'https://www.ysl.com/en-us/ca/shop-women/handbags',
    officialLabel: 'Saint Laurent Official',
    tags: ['handbag', 'quilted', 'evening', 'day-to-evening', 'ysl', 'saint laurent'],
  },

  // ========================
  // MAKEUP (8)
  // ========================
  {
    id: 'mac-velvet-teddy',
    brand: 'MAC',
    name: 'MACximal Silky Matte Lipstick',
    category: 'Makeup',
    categoryGroup: 'makeup',
    description:
      'Rich pigment bullet lipstick with comfortable silky-matte wear across iconic shades like Velvet Teddy and Ruby Woo.',
    estimatedPrice: 'Approx. ₹2,550 INR',
    currency: 'INR',
    region: 'India Retail',
    priceNote: 'Estimated India retail (full size); mini size approx. ₹1,150 INR.',
    imageUrl: '/src/assets/catalog/mac_lipstick.jpg',
    imageAlt: 'Genuine MAC bullet lipstick photographed on warm champagne background',
    imageFit: 'cover',
    imageSource: 'Wikimedia Commons (CC license)',
    officialUrl: 'https://www.maccosmetics.in/',
    officialLabel: 'MAC Cosmetics India',
    tags: ['makeup', 'lipstick', 'matte', 'everyday', 'under-5000', 'budget', 'mac'],
  },
  {
    id: 'fenty-gloss-bomb',
    brand: 'Fenty Beauty',
    name: 'Gloss Bomb Universal Lip Luminizer (Fenty Glow)',
    category: 'Makeup',
    categoryGroup: 'makeup',
    description:
      'Non-sticky high-shine rose-nude lip gloss enriched with conditioning shea butter for a full, radiant pout.',
    estimatedPrice: 'Approx. $23 USD / ₹2,525 INR',
    currency: 'USD / INR',
    region: 'US & India Retail',
    priceNote: 'US price verified at fentybeauty.com; India MRP approx. ₹2,525 INR.',
    imageUrl:
      'https://cdn.shopify.com/s/files/1/0341/3458/9485/files/FB3006_PROD_GLOSS_BOMB_FENTY_GLOW_CLOSED_72_1.jpg?v=1762198594',
    imageAlt: 'Fenty Beauty Gloss Bomb Universal Lip Luminizer in Fenty Glow',
    imageFit: 'contain',
    imageSource: 'Official Fenty Beauty',
    officialUrl:
      'https://fentybeauty.com/products/gloss-bomb-universal-lip-luminizer-fenty-glow',
    officialLabel: 'Fenty Beauty Official',
    tags: ['makeup', 'lip-gloss', 'dewy', 'luminous', 'everyday', 'under-5000', 'fenty'],
  },
  {
    id: 'fenty-eaze-drop',
    brand: 'Fenty Beauty',
    name: 'Eaze Drop Blurring Skin Tint',
    category: 'Makeup',
    categoryGroup: 'makeup',
    description:
      'Featherlight flexible light-to-medium skin tint with a soft blurred finish suited for effortless daily wear.',
    estimatedPrice: 'Approx. $41 USD',
    currency: 'USD',
    region: 'US Retail',
    priceNote: 'Estimated US retail from fentybeauty.com; India availability varies.',
    imageUrl:
      'https://cdn.shopify.com/s/files/1/0341/3458/9485/products/FB30031_FB020.jpg?v=1762198663',
    imageAlt: 'Fenty Beauty Eaze Drop Lightweight Blurring Skin Tint',
    imageFit: 'contain',
    imageSource: 'Official Fenty Beauty',
    officialUrl:
      'https://fentybeauty.com/products/eaze-drop-lightweight-blurring-skin-tint-20',
    officialLabel: 'Fenty Beauty Official',
    tags: ['makeup', 'foundation', 'skin-tint', 'natural', 'everyday', 'fenty'],
  },
  {
    id: 'fenty-pro-filtr',
    brand: 'Fenty Beauty',
    name: "Pro Filt'r Soft Matte Longwear Foundation",
    category: 'Makeup',
    categoryGroup: 'makeup',
    description:
      'Oil-free, humidity-resistant medium-to-full coverage foundation with a refined soft-matte finish.',
    estimatedPrice: 'Varies by shade / region (USD & INR)',
    currency: 'USD / INR',
    region: 'US & India Retail',
    priceNote: 'Check official boutique for current retail price in your shade.',
    imageUrl:
      'https://cdn.shopify.com/s/files/1/0341/3458/9485/products/44763_Foundation_Concrete_Open_1200x1500_RGB_185.jpg?v=1762198458',
    imageAlt: "Fenty Beauty Pro Filt'r Soft Matte Longwear Foundation",
    imageFit: 'contain',
    imageSource: 'Official Fenty Beauty',
    officialUrl:
      'https://fentybeauty.com/products/pro-filtr-soft-matte-longwear-foundation-185',
    officialLabel: 'Fenty Beauty Official',
    tags: ['makeup', 'foundation', 'matte', 'oily', 'combination', 'wedding', 'fenty'],
  },
  {
    id: 'huda-easy-bake',
    brand: 'Huda Beauty',
    name: 'Easy Bake Loose Baking & Setting Powder',
    category: 'Makeup',
    categoryGroup: 'makeup',
    description:
      'Ultra-finely milled loose powder that blurs pores, controls shine, and sets complexion makeup for long hours.',
    estimatedPrice: 'Approx. $40 USD / ₹3,250 INR',
    currency: 'USD / INR',
    region: 'US & India Retail',
    priceNote: 'US price verified at hudabeauty.com; India full-size approx. ₹3,250 INR.',
    imageUrl:
      'https://cdn.shopify.com/s/files/1/0959/8962/9206/files/PDP-SECTION1-EASYBAKELOOSEPOWDER-BANANABREAD-TILE1_a6995b11-65aa-41c9-8b8a-18540ef41440.webp?v=1759616885',
    imageAlt: 'Huda Beauty Easy Bake Loose Baking and Setting Powder',
    imageFit: 'contain',
    imageSource: 'Official Huda Beauty',
    officialUrl:
      'https://hudabeauty.com/products/easy-bake-loose-baking-setting-powder-hb00140m',
    officialLabel: 'Huda Beauty Official',
    tags: ['makeup', 'powder', 'setting', 'matte', 'wedding', 'under-5000', 'huda'],
  },
  {
    id: 'huda-fauxfilter-concealer',
    brand: 'Huda Beauty',
    name: '#FauxFilter Luminous Matte Concealer',
    category: 'Makeup',
    categoryGroup: 'makeup',
    description:
      'Crease-resistant medium-to-full coverage concealer enriched with sweet almond oil and vitamin E.',
    estimatedPrice: 'Approx. $31 USD',
    currency: 'USD',
    region: 'US Retail',
    priceNote: 'US price verified at hudabeauty.com; India pricing varies by retailer.',
    imageUrl:
      'https://cdn.shopify.com/s/files/1/0959/8962/9206/files/PDP-SECTION1-FFCONCEALER-GRAHAMCRACKER-TILE1_dbf38229-faea-48e6-bf08-76fb7fd7c070.webp?v=1759671989',
    imageAlt: 'Huda Beauty FauxFilter Luminous Matte Concealer',
    imageFit: 'contain',
    imageSource: 'Official Huda Beauty',
    officialUrl:
      'https://hudabeauty.com/products/fauxfilter-luminous-matte-concealer-hb00855m',
    officialLabel: 'Huda Beauty Official',
    tags: ['makeup', 'concealer', 'matte', 'luminous', 'wedding', 'huda'],
  },
  {
    id: 'ct-pillow-talk',
    brand: 'Charlotte Tilbury',
    name: 'Matte Revolution Lipstick (Pillow Talk)',
    category: 'Makeup',
    categoryGroup: 'makeup',
    description:
      'Cashmere-soft nude-pink matte lipstick housed in ribbed rose-gold packaging for timeless everyday polish.',
    estimatedPrice: 'Approx. ₹3,850 INR',
    currency: 'INR',
    region: 'India Retail',
    priceNote: 'Estimated India retail; promotional pricing may vary.',
    imageAlt: 'Charlotte Tilbury Matte Revolution Pillow Talk lipstick',
    officialUrl: 'https://www.charlottetilbury.com/uk',
    officialLabel: 'Charlotte Tilbury Official',
    tags: ['makeup', 'lipstick', 'matte', 'rose', 'wedding', 'under-5000', 'charlotte tilbury'],
  },
  {
    id: 'nars-radiant-concealer',
    brand: 'NARS',
    name: 'Radiant Creamy Concealer',
    category: 'Makeup',
    categoryGroup: 'makeup',
    description:
      'Multi-action hydrating concealer offering natural luminous medium-to-buildable coverage without settling.',
    estimatedPrice: 'Approx. ₹3,200 – ₹3,500 INR',
    currency: 'INR',
    region: 'India Retail',
    priceNote: 'Estimated India retail; varies by shade and retailer.',
    imageAlt: 'NARS Radiant Creamy Concealer',
    officialUrl: 'https://www.narscosmetics.com/',
    officialLabel: 'NARS Official',
    tags: ['makeup', 'concealer', 'luminous', 'hydrating', 'everyday', 'under-5000', 'nars'],
  },
  {
    id: 'dior-lip-glow-oil',
    brand: 'Dior Beauty',
    name: 'Dior Addict Lip Glow Oil',
    category: 'Makeup',
    categoryGroup: 'makeup',
    description:
      'Nourishing cherry-oil lip gloss that adapts subtly to lip color with a luminous mirror-like finish.',
    estimatedPrice: 'Approx. ₹4,800 INR',
    currency: 'INR',
    region: 'India Retail',
    priceNote: 'Estimated India retail; varies by shade and taxes.',
    imageAlt: 'Dior Addict Lip Glow Oil',
    officialUrl: 'https://www.dior.com/en_in/beauty/makeup/lips',
    officialLabel: 'Dior Beauty Official',
    tags: ['makeup', 'lip-oil', 'gloss', 'dewy', 'under-5000', 'dior'],
  },

  // ========================
  // PERFUMES (5)
  // ========================
  {
    id: 'chanel-no5-edp',
    brand: 'Chanel',
    name: 'N°5 Eau de Parfum',
    category: 'Perfume',
    categoryGroup: 'perfumes',
    description:
      'Timeless floral-aldehyde bouquet woven with May rose, jasmine, bright citrus, and soft bourbon vanilla.',
    estimatedPrice: 'Approx. ₹11,950+ INR (50ml)',
    currency: 'INR',
    region: 'India Retail',
    priceNote: 'Estimated starting price for Chanel classic 50ml EDP; varies by bottle size.',
    imageUrl: '/src/assets/catalog/chanel_no5.jpg',
    imageAlt: 'Genuine Chanel N°5 Eau de Parfum glass bottle',
    imageFit: 'contain',
    imageSource: 'Wikimedia Commons (CC license)',
    officialUrl: 'https://www.chanel.com/in/fragrance/women/c/7x1x1/',
    officialLabel: 'Chanel Official',
    tags: ['perfume', 'floral', 'classic', 'evening', 'chanel'],
  },
  {
    id: 'chanel-coco-mademoiselle',
    brand: 'Chanel',
    name: 'Coco Mademoiselle Eau de Parfum',
    category: 'Perfume',
    categoryGroup: 'perfumes',
    description:
      'Luminous amber-floral fragrance blending crisp orange, jasmine-rose heart, patchouli, and soft musk.',
    estimatedPrice: 'Approx. ₹11,950 INR (50ml) – ₹15,250+ INR',
    currency: 'INR',
    region: 'India Retail',
    priceNote: 'Estimated India boutique retail; varies by volume (50ml / 100ml).',
    imageAlt: 'Chanel Coco Mademoiselle Eau de Parfum',
    officialUrl: 'https://www.chanel.com/in/fragrance/women/c/7x1x1/',
    officialLabel: 'Chanel Official',
    tags: ['perfume', 'floral', 'oriental', 'fresh', 'day-to-evening', 'chanel'],
  },
  {
    id: 'miss-dior-edp',
    brand: 'Dior',
    name: 'Miss Dior Eau de Parfum',
    category: 'Perfume',
    categoryGroup: 'perfumes',
    description:
      'Romantic velvety rose, lily of the valley, peony, and tender creamy woods tied with a couture bow.',
    estimatedPrice: 'Approx. ₹12,650 – ₹18,600 INR',
    currency: 'INR',
    region: 'India Retail',
    priceNote: 'Estimated range across 50ml–100ml bottles. Photo shows historic Miss Dior Chérie flacon.',
    imageUrl: '/src/assets/catalog/miss_dior.jpg',
    imageAlt: 'Genuine Miss Dior Chérie perfume bottle with glass bow',
    imageFit: 'cover',
    imageSource: 'Wikimedia Commons (CC license)',
    officialUrl: 'https://www.dior.com/en_in/beauty/fragrance',
    officialLabel: 'Dior Official',
    tags: ['perfume', 'floral', 'fruity', 'romantic', 'wedding', 'dior'],
  },
  {
    id: 'gucci-bloom-edp',
    brand: 'Gucci',
    name: 'Bloom Eau de Parfum',
    category: 'Perfume',
    categoryGroup: 'perfumes',
    description:
      'Rich white floral garden composition of natural tuberose, jasmine bud extract, and Rangoon creeper.',
    estimatedPrice: 'Approx. ₹12,500 – ₹15,600 INR (100ml)',
    currency: 'INR',
    region: 'India Retail',
    priceNote: 'Estimated 100ml India retail; smaller volumes priced lower.',
    imageAlt: 'Gucci Bloom Eau de Parfum',
    officialUrl: 'https://www.gucci.com/us/en/ca/beauty/fragrances-c-beauty-fragrances',
    officialLabel: 'Gucci Official',
    tags: ['perfume', 'floral', 'daytime', 'spring', 'gucci'],
  },
  {
    id: 'ysl-libre-edp',
    brand: 'YSL',
    name: 'Libre Eau de Parfum',
    category: 'Perfume',
    categoryGroup: 'perfumes',
    description:
      'Bold yet graceful floral-amber blend pairing French lavender, Moroccan orange blossom, and warm vanilla.',
    estimatedPrice: 'Approx. ₹7,900 (30ml) – ₹14,500 INR (90ml)',
    currency: 'INR',
    region: 'India Retail',
    priceNote: 'Estimated India retail before seasonal promotions; varies by volume.',
    imageAlt: 'YSL Libre Eau de Parfum',
    officialUrl: 'https://www.yslbeautyus.com/',
    officialLabel: 'YSL Beauty Official',
    tags: ['perfume', 'floral', 'oriental', 'woody', 'evening', 'ysl'],
  },
];

export function findCatalogProductsByIds(ids: string[]): CatalogProduct[] {
  const byId = new Map(PRODUCT_CATALOG.map((p) => [p.id, p]));
  const result: CatalogProduct[] = [];
  const seen = new Set<string>();
  for (const id of ids) {
    const clean = id.trim();
    if (!seen.has(clean)) {
      const found = byId.get(clean);
      if (found) {
        seen.add(clean);
        result.push(found);
      }
    }
  }
  return result;
}

export function getCatalogSummaryForPrompt(): string {
  return PRODUCT_CATALOG.map(
    (p) =>
      `- id: "${p.id}" | ${p.brand} — ${p.name} | ${p.category} | ${p.estimatedPrice} (${p.region})`
  ).join('\n');
}
