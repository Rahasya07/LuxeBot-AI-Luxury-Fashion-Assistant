import type { BrandItem, CategoryItem, SuggestedPrompt } from '../types';

export const HERO_MEDIA = {
  handbag: {
    src: '/src/assets/images/hero_luxury_handbag_1798350554239.jpg',
    alt: 'Quilted warm ivory calfskin luxury handbag with brushed champagne gold clasp and blush silk scarf on travertine',
  },
  makeup: {
    src: '/src/assets/images/hero_luxury_makeup_1798350554292.jpg',
    alt: 'Rose-gold lipstick case, frosted ivory serum foundation bottle, and champagne compact on cream marble',
  },
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'bags',
    title: 'Luxury Bags',
    kicker: 'Leather Goods · Icons',
    description:
      'Timeless silhouettes, heritage leathers, and enduring investment craftsmanship across Parisian and Italian houses.',
    image: '/src/assets/images/category_luxury_bags_1798350552261.jpg',
    imageAlt: 'Structured taupe-beige leather top-handle designer tote handbag with champagne gold hardware',
    editorialNote:
      'From Togo and Epsom calfskin to Caviar quilting, choosing a house icon begins with how you live, travel, and carry.',
    starterPrompt:
      'Help me choose a timeless luxury handbag based on my lifestyle, occasion, and budget. Ask me any helpful preferences if needed.',
    curatedPieces: [
      {
        brand: 'Hermès',
        name: 'Kelly 25 Sellier',
        detail: 'Epsom leather · Structured top-handle architecture',
        prompt: 'Compare the Hermès Kelly 25 Sellier versus Retourne in a table for everyday elegance, structure, and long-term wear.',
      },
      {
        brand: 'Chanel',
        name: 'Classic Flap Medium',
        detail: 'Caviar leather · Light gold woven chain hardware',
        prompt: 'Compare Caviar versus Lambskin leather for a Chanel Classic Flap in neutral beige or ivory in a comparison table.',
      },
      {
        brand: 'Dior',
        name: 'Lady Dior Medium',
        detail: 'Cannage lambskin · Signature sculptural charms',
        prompt: 'Guide me through styling and caring for a light-colored Lady Dior bag so it stays pristine.',
      },
    ],
  },
  {
    id: 'makeup',
    title: 'Makeup',
    kicker: 'Color · Artistry',
    description:
      'Luminous complexions, velvet rose lipsticks, and bespoke shade pairings tailored precisely to your undertone and skin type.',
    image: '/src/assets/images/category_makeup_1798350554230.jpg',
    imageAlt: 'Sculptural rose-gold velvet matte lipsticks in dusty rose and mauve beside a champagne compact',
    editorialNote:
      'Modern luxury artistry favors quiet luminosity — weightless silk foundations balanced with softly sculpted rose and champagne hues.',
    starterPrompt:
      'I would love a personalized everyday luxury makeup recommendation. Please ask about my skin type and finish preference first.',
    curatedPieces: [
      {
        brand: 'Charlotte Tilbury',
        name: 'Pillow Talk Lipstick',
        detail: 'Cashmere-soft nude-pink · Universally flattering satin matte',
        prompt: 'Recommend lip liners and blushes from Charlotte Tilbury, MAC, and NARS that pair gracefully with Pillow Talk.',
      },
      {
        brand: 'NARS',
        name: 'Radiant Creamy Concealer',
        detail: 'Luminous medium buildable coverage · Natural crease-resistant veil',
        prompt: 'Compare NARS Radiant Creamy Concealer and Huda Beauty FauxFilter Concealer in a clear comparison table.',
      },
      {
        brand: 'Fenty Beauty',
        name: 'Gloss Bomb Lip Luminizer',
        detail: 'Mirror-shine conditioning gloss · Subtle universal shimmer',
        prompt: 'Suggest the best everyday lip products from Fenty Beauty, YSL, and Dior for a soft radiant finish.',
      },
    ],
  },
  {
    id: 'beauty',
    title: 'Beauty',
    kicker: 'Skincare · Rituals',
    description:
      'Barrier-restoring serums, botanical emulsions, and curated morning-to-evening rituals crafted for enduring radiance.',
    image: '/src/assets/images/category_beauty_skincare_1798350555498.jpg',
    imageAlt: 'Frosted ivory glass facial serum dropper bottle and matte porcelain moisturizer jar with champagne gold lid',
    editorialNote:
      'True glow rests on patience and layering — pairing gentle fermented essences with targeted peptides and lipid-rich creams.',
    starterPrompt:
      'Help me build a luxury morning and evening skincare routine focused on natural glow. Please ask about my skin type first.',
    curatedPieces: [
      {
        brand: 'Dior',
        name: 'Capture Totale Serum',
        detail: 'Botanical revitalizing serum · Luminous firming comfort',
        prompt: 'Compare luxury hydrating serums from Dior and Chanel in a table and ask about my skin type before recommending one.',
      },
      {
        brand: 'Charlotte Tilbury',
        name: 'Magic Cream',
        detail: 'Plumping peptide moisturizer · Radiance-priming base',
        prompt: 'Is Charlotte Tilbury Magic Cream suitable for preparing skin before wedding makeup? Please ask my skin type first.',
      },
      {
        brand: 'Chanel',
        name: 'Hydra Beauty Camellia Serum',
        detail: 'Micro-droplet hydration · Delicate fresh finish',
        prompt: 'What is the ideal layering order for essence, luxury serum, eye cream, and moisturizer at night?',
      },
    ],
  },
  {
    id: 'perfumes',
    title: 'Perfumes',
    kicker: 'Haute Parfumerie · Scents',
    description:
      'Rare damascena rose, luminous bergamot, powdery iris, fruity accords, and warm oriental amber compositions.',
    image: '/src/assets/images/category_perfumes_1798350551956.jpg',
    imageAlt: 'Faceted crystal perfume flacon with golden champagne liquid and sculpted rose-gold cap on ivory silk',
    editorialNote:
      'A signature fragrance lingers softly like cashmere — layered across sunlit top notes, a floral heart, and warm skin-musk base.',
    starterPrompt:
      'Help me discover a signature perfume across floral, woody, fresh, fruity, or oriental notes. Please recommend refined options.',
    curatedPieces: [
      {
        brand: 'YSL',
        name: 'Libre Eau de Parfum',
        detail: 'Floral · Lavender, orange blossom & warm vanilla base',
        prompt: 'Compare YSL Libre Eau de Parfum with Dior J’adore in a clear fragrance comparison table.',
      },
      {
        brand: 'Dior',
        name: 'Miss Dior Eau de Parfum',
        detail: 'Floral-Fruity · Velvet rose, lily of the valley & soft wood',
        prompt: 'Recommend three timeless floral and fruity luxury perfumes suitable for daytime elegance.',
      },
      {
        brand: 'Gucci',
        name: 'Bloom Eau de Parfum',
        detail: 'Floral · Jasmine bud, tuberose & Rangoon creeper',
        prompt: 'Suggest refined woody and oriental luxury fragrances for evening events and cooler seasons.',
      },
    ],
  },
];

export const FEATURED_BRANDS: BrandItem[] = [
  {
    id: 'chanel',
    name: 'Chanel',
    founded: '1910',
    city: 'Paris',
    group: 'fashion',
    discipline: 'Handbags · Beauty · Fragrance',
    popularCategories: ['Handbags', 'Makeup', 'Skincare', 'Perfumes'],
    signatureIcons: 'Classic Flap · 2.55 Reissue · Rouge Coco · Coco Mademoiselle',
    story:
      'Quietly architectural elegance anchored in diamond quilting, camellia skincare rituals, luminous couture makeup, and iconic French perfumery.',
    prompt:
      'Explore Chanel for me: recommend standout picks across handbags, makeup, and fragrance with approximate prices only when reliable.',
  },
  {
    id: 'gucci',
    name: 'Gucci',
    founded: '1921',
    city: 'Florence',
    group: 'fashion',
    discipline: 'Leather Goods · Beauty · Fragrance',
    popularCategories: ['Handbags', 'Accessories', 'Lipsticks', 'Perfumes'],
    signatureIcons: 'Jackie 1961 · Horsebit 1955 · Rouge à Lèvres · Flora Gorgeous',
    story:
      'Italian heritage expressed through equestrian brass hardware, richly pigmented vintage-inspired lipstick bullets, and lush romantic florals.',
    prompt:
      'Guide me on choosing between the Gucci Jackie 1961 and Horsebit 1955 handbags in a clear comparison table.',
  },
  {
    id: 'louis-vuitton',
    name: 'Louis Vuitton',
    founded: '1854',
    city: 'Paris',
    group: 'fashion',
    discipline: 'Travel · Leather Goods · Fragrance',
    popularCategories: ['Handbags', 'Travel Totes', 'Small Leather Goods', 'Perfumes'],
    signatureIcons: 'Capucines · Alma BB · Neverfull · Attrape-Rêves',
    story:
      'Born from bespoke Parisian trunkmaking, uniting resilient coated canvas and supple Taurillon leather with timeless travel elegance.',
    prompt:
      'Recommend understated Louis Vuitton leather handbags suited for work and travel, with product cards.',
  },
  {
    id: 'prada',
    name: 'Prada',
    founded: '1913',
    city: 'Milan',
    group: 'fashion',
    discipline: 'Leather Goods · Ready-to-Wear · Fragrance',
    popularCategories: ['Handbags', 'Re-Nylon Totes', 'Beauty', 'Perfumes'],
    signatureIcons: 'Galleria · Cleo · Prada Paradoxe · Soft Matte Lip',
    story:
      'Minimalist Milanese sophistication celebrated for architectural Saffiano leather, sleek curved shoulder bags, and luminous floral-amber scents.',
    prompt:
      'Compare the Prada Galleria and Prada Cleo handbags in a comparison table covering silhouette, leather, and versatility.',
  },
  {
    id: 'dior',
    name: 'Dior',
    founded: '1946',
    city: 'Paris',
    group: 'fashion',
    discipline: 'Couture Bags · Color · Haute Parfumerie',
    popularCategories: ['Handbags', 'Makeup', 'Skincare', 'Perfumes'],
    signatureIcons: 'Lady Dior · Book Tote · Lip Glow Oil · Miss Dior',
    story:
      'Feminine grace expressed through Cannage stitching, petal-soft complexion artistry, revitalizing skincare, and poetic floral compositions.',
    prompt:
      'Recommend a feminine Dior pairing of handbag, lip product, and perfume for a wedding or celebration.',
  },
  {
    id: 'hermes',
    name: 'Hermès',
    founded: '1837',
    city: 'Paris',
    group: 'fashion',
    discipline: 'Leather Goods · Silk · Perfumery',
    popularCategories: ['Handbags', 'Silk Scarves', 'Lipstick & Beauty', 'Perfumes'],
    signatureIcons: 'Birkin · Kelly · Constance · Twilly d’Hermès',
    story:
      'Celebrated worldwide for hand-stitched saddle craftsmanship, prized natural leathers, collectible silk scarves, and understated maison fragrances.',
    prompt:
      'Explain the differences between Hermès Togo, Clemence, and Epsom leathers in a clear comparison table.',
  },
  {
    id: 'ysl',
    name: 'YSL',
    founded: '1961',
    city: 'Paris',
    group: 'fashion',
    discipline: 'Bags · Makeup · Perfume',
    popularCategories: ['Handbags', 'Lipsticks', 'Complexion', 'Perfumes'],
    signatureIcons: 'LouLou · Sac de Jour · Touche Éclat · Libre',
    story:
      'Sleek Parisian tailoring softened with glowing satin lipsticks, radiant complexion illuminators, sculpted quilted bags, and warm amber florals.',
    prompt:
      'Recommend signature YSL beauty and handbag icons for polished day-to-evening dressing.',
  },
  {
    id: 'mac',
    name: 'MAC',
    founded: '1984',
    city: 'Toronto',
    group: 'beauty',
    discipline: 'Professional Makeup Artistry',
    popularCategories: ['Lipsticks', 'Foundations', 'Blush & Setting', 'Eye Makeup'],
    signatureIcons: 'Ruby Woo · Velvet Teddy · Studio Fix · Fix+ Mist',
    story:
      'Stage-born professional color artistry admired for inclusive shade ranges, iconic bullet lipsticks, and dependable long-wear complexion formulas.',
    prompt:
      'Suggest versatile everyday nude and rose MAC lipsticks suited for Indian and warm-neutral undertones.',
  },
  {
    id: 'huda-beauty',
    name: 'Huda Beauty',
    founded: '2013',
    city: 'Dubai',
    group: 'beauty',
    discipline: 'Glamour & Complexion Makeup',
    popularCategories: ['Eyeshadow Palettes', 'Setting Powders', 'Concealers', 'Lip Liners'],
    signatureIcons: 'Easy Bake Powder · FauxFilter · Empowered Palette · Lip Contour',
    story:
      'Known for high-payoff rose-gold eyeshadow palettes, finely milled soft-focus setting powders, and luminous full-coverage artistry staples.',
    prompt:
      'Recommend standout Huda Beauty products for a festive evening look. Please ask about my skin type before suggesting complexion products.',
  },
  {
    id: 'nars',
    name: 'NARS',
    founded: '1994',
    city: 'New York',
    group: 'beauty',
    discipline: 'Complexion & Editorial Color',
    popularCategories: ['Blush', 'Concealers', 'Foundations', 'Lip Products'],
    signatureIcons: 'Orgasm Blush · Radiant Creamy Concealer · Light Reflecting Foundation',
    story:
      'Modern editorial makeup praised for featherlight radiant complexion formulas, effortlessly flattering cheeks, and rich pigment payoff.',
    prompt:
      'Compare NARS Light Reflecting Foundation and Sheer Glow Foundation in a table, and ask my skin type if needed.',
  },
  {
    id: 'fenty-beauty',
    name: 'Fenty Beauty',
    founded: '2017',
    city: 'San Francisco',
    group: 'beauty',
    discipline: 'Inclusive Luxury Artistry',
    popularCategories: ['Foundations', 'Lip Glosses', 'Highlighters', 'Blush'],
    signatureIcons: 'Gloss Bomb · Pro Filt’r · Eaze Drop · Killawatt',
    story:
      'Celebrated for groundbreaking undertone inclusivity, effortless skin-like tints, radiant champagne highlighters, and mirror-shine lip formulas.',
    prompt:
      'Recommend Fenty Beauty essentials for a radiant everyday look, asking about my skin type before choosing a base.',
  },
  {
    id: 'charlotte-tilbury',
    name: 'Charlotte Tilbury',
    founded: '2013',
    city: 'London',
    group: 'beauty',
    discipline: 'Red-Carpet Skincare & Makeup',
    popularCategories: ['Lipsticks', 'Complexion Boosters', 'Skincare', 'Palettes'],
    signatureIcons: 'Pillow Talk · Flawless Filter · Magic Cream · Airbrush Powder',
    story:
      'Timeless red-carpet radiance built around rose-gold packaging, soft-focus champagne glow boosters, and beloved cashmere-matte lip tones.',
    prompt:
      'Curate a soft-glow Charlotte Tilbury capsule for a wedding guest look, asking about my skin type before picking a base.',
  },
];

export const SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    id: 'p1',
    category: 'bags',
    label: 'Occasion Bag Pick',
    question:
      'Recommend an elegant handbag for evening dinners and festive weddings from Dior, YSL, or Prada.',
  },
  {
    id: 'p2',
    category: 'compare',
    label: 'Handbag Comparison',
    question:
      'Compare the Chanel Classic Flap and the Dior Lady Dior Medium in a clear comparison table.',
  },
  {
    id: 'p3',
    category: 'budget',
    label: 'Under ₹5,000 Beauty',
    question:
      'Suggest the best luxury lipsticks and makeup icons available under ₹5,000 in India.',
  },
  {
    id: 'p4',
    category: 'budget',
    label: '₹15,000 Gift Edit',
    question:
      'My budget is ₹15,000. Recommend thoughtful luxury perfume or beauty gift options within my budget.',
  },
  {
    id: 'p5',
    category: 'makeup',
    label: 'Beauty Consultation',
    question:
      'I want a natural glowing makeup routine for a daytime celebration using Charlotte Tilbury, NARS, or MAC.',
  },
  {
    id: 'p6',
    category: 'compare',
    label: 'Concealer Showdown',
    question:
      'Compare NARS Radiant Creamy Concealer and Huda Beauty FauxFilter Concealer in a table.',
  },
  {
    id: 'p7',
    category: 'perfumes',
    label: 'Floral & Fruity Scent',
    question:
      'Recommend refined floral and fruity luxury perfumes suitable for spring and daytime wear.',
  },
  {
    id: 'p8',
    category: 'perfumes',
    label: 'Woody & Oriental',
    question:
      'Suggest sophisticated woody and oriental perfumes with warm amber notes for evening occasions.',
  },
];

export const ASSISTANT_PREVIEW_EXCHANGE = {
  user: 'I am attending an evening garden wedding in Florence. Could you suggest a neutral handbag and a soft rose fragrance?',
  assistant: [
    'For an evening in Florence, pair quiet architectural warmth with a breezy, sunlit floral trail:',
    'Carry a **Dior Lady Dior Mini** in powder beige or a **Gucci Jackie 1961** in neutral leather for effortless candlelit grace.',
    'Finish with **Dior Miss Dior Eau de Parfum** or **YSL Libre** — both float delicately over silk without overwhelming warm air.',
  ],
};
