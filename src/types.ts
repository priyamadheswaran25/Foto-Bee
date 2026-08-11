export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  cardImage: string;
  galleryImages: string[];
  keyFeatures: string[];
  whyChooseReasons: { title: string; desc: string }[];
  deliverables: string[];
  idealFor: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'WEDDINGS' | 'PRE-WEDDING' | 'EVENTS' | 'FASHION' | 'PRODUCT' | 'PORTRAITS' | 'CANDID' | 'CINEMATIC';
  serviceSlug: string;
  image: string;
  aspectRatio?: 'portrait' | 'landscape' | 'square' | 'tall';
  location: string;
  year: string;
  description: string;
  cameraDetails?: string;
}

export interface PackageItem {
  id: string;
  name: string;
  tagline: string;
  isPopular?: boolean;
  description: string;
  coverage: string;
  deliverables: string[];
  features: string[];
  idealFor: string;
  priceNote: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  eventType: string;
  review: string;
  rating: number;
  location: string;
  image?: string;
}

export interface EnquiryFormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  eventDate: string;
  location: string;
  budgetRange: string;
  message: string;
}
