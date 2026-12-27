export type PageRoute = 'home' | 'assistant';

export type CategoryId = 'bags' | 'makeup' | 'beauty' | 'perfumes';

export type BrandGroup = 'all' | 'fashion' | 'beauty';

export type LuxuryToolId =
  | 'recommend'
  | 'compare'
  | 'budget'
  | 'beauty'
  | 'perfume'
  | 'brands';

export type PromptCategory =
  | 'all'
  | 'bags'
  | 'makeup'
  | 'beauty'
  | 'perfumes'
  | 'compare'
  | 'budget';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  error?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface CuratedPiece {
  brand: string;
  name: string;
  detail: string;
  prompt: string;
}

export interface CategoryItem {
  id: CategoryId;
  title: string;
  kicker: string;
  description: string;
  image: string;
  imageAlt: string;
  editorialNote: string;
  curatedPieces: CuratedPiece[];
  starterPrompt: string;
}

export interface BrandItem {
  id: string;
  name: string;
  founded: string;
  city: string;
  group: 'fashion' | 'beauty';
  discipline: string;
  popularCategories: string[];
  signatureIcons: string;
  story: string;
  prompt: string;
}

export interface SuggestedPrompt {
  id: string;
  category: Exclude<PromptCategory, 'all'>;
  label: string;
  question: string;
}

export interface ProductCardItem {
  name: string;
  brand: string;
  category: string;
  description: string;
  approxPrice?: string;
}

export interface CatalogProduct {
  id: string;
  brand: string;
  name: string;
  category: 'Luxury Handbag' | 'Makeup' | 'Perfume';
  categoryGroup: CategoryId;
  description: string;
  estimatedPrice: string;
  currency: string;
  region: string;
  priceNote: string;
  imageUrl?: string;
  imageAlt: string;
  imageFit?: 'contain' | 'cover';
  imageSource?: string;
  officialUrl: string;
  officialLabel: string;
  tags: string[];
}
