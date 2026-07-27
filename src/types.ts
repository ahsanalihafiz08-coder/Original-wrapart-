export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'wrap' | 'ppf' | 'tint' | 'commercial' | 'styling';
  priceFrom: string;
  duration: string;
  warranty: string;
  features: string[];
  image: string;
  popular?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  role?: string;
  reviewsCount?: string;
  photosCount?: string;
  rating: number;
  date: string;
  comment: string;
  highlightText?: string;
  ownerResponse?: string;
  verified: boolean;
  serviceType: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period?: string;
  tagline: string;
  popular?: boolean;
  features: string[];
  turnaround: string;
  suitableFor: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  vehicle: string;
  category: string;
  service: string;
  finish: string;
  beforeImg?: string;
  afterImg: string;
  description: string;
}

export interface VisualizerConfig {
  vehicleType: 'coupe' | 'sedan' | 'suv' | 'van';
  finishType: 'gloss' | 'matte' | 'satin' | 'colorshift' | 'chrome';
  colorHex: string;
  colorName: string;
  includeWindowTint: boolean;
  includeDechrome: boolean;
  includePPFFront: boolean;
  includeCeramicCoating: boolean;
}

export interface QuoteFormData {
  fullName: string;
  phone: string;
  email: string;
  vehicleReg: string;
  vehicleModel: string;
  serviceRequested: string;
  preferredFinish: string;
  estimatedBudget: string;
  comments: string;
  preferredDate: string;
}
