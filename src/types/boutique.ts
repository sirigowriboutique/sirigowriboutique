export const SECTION_SLUGS = [
  { slug: 'home', label: 'Home', path: '/' },
  { slug: 'combopacks', label: 'Combopacks', path: '/section/combopacks' },
  { slug: 'kids-wear', label: 'Kids Wear', path: '/section/kids-wear' },
  { slug: 'blouses', label: 'Blouses', path: '/section/blouses' },
  { slug: 'designer-work', label: 'Designer Work', path: '/section/designer-work' },
  { slug: 'lehenga', label: 'Lehenga', path: '/section/lehenga' },
  { slug: 'bridal-customize', label: 'Bridal Customize', path: '/section/bridal-customize' },
  { slug: 'contact', label: 'Contact', path: '/section/contact' },
] as const;

export const MAIN_SECTIONS = [
  'Combopacks',
  'Kids Wear',
  'Blouses',
  'Designer Work',
  'Lehenga',
  'Bridal Customize',
] as const;

export type MainSection = (typeof MAIN_SECTIONS)[number];

export const SECTION_SUBCATEGORIES: Record<MainSection, string[]> = {
  Combopacks: [],
  'Kids Wear': ['Frocks', 'Baby Lehenga Blouse'],
  Blouses: ['Normal Blouse', 'Pattern Blouse', 'ZigZag & Fall'],
  'Designer Work': ['Machine Embroidery', 'Aari Work', 'Kuchhu'],
  Lehenga: ['Lehenga Blouse', 'Gowns', 'Chudidars', 'Cancan (with Material)'],
  'Bridal Customize': ['Bridal Dress Customization'],
};

export function sectionHasSubcategories(section: MainSection): boolean {
  return (SECTION_SUBCATEGORIES[section] || []).length > 0;
}

export const CATEGORIES = [
  'Customized blouses',
  'Bridal customization',
  'Ladies wear',
  'Blouse stitching',
  'Kids wear',
  'Machine embroidery',
  'Aari work',
  'Saree Kuchu',
  'Saree prepleeting',
  'Chudidars',
  'Lahenga',
  'Gowns',
  'Maxies',
] as const;

export type BoutiqueCategory = (typeof CATEGORIES)[number];

export interface ProductItem {
  id: string;
  title: string; // Design title or auto-generated ID tag like SG-4821
  subcategory: string; // Subcategory heading, e.g. "Frocks", "Baby Lehenga Blouse"
  mainSection: MainSection; // Maps directly to Sidebar designated layouts
  category: BoutiqueCategory; // Legacy category tag
  startingPrice: number; // 0 if Contact on WhatsApp
  priceLabel: string; // e.g., "Starting at ₹499" or "Contact Us on WhatsApp"
  description: string;
  badge?: string;
  turnaround: string; // Estimated Time (ET), e.g., "2–7 days", "7–15 days"
  image: string;
  featured?: boolean;
  active?: boolean;
  contactRedirectOnly?: boolean; // For Bridal Customize "Contact Us" style redirect
}

export interface InquiryCartItem {
  id: string;
  productId: string;
  title: string;
  category: string;
  productUrl?: string;
  priceLabel: string;
  startingPrice: number;
  image: string;
  quantity: number;
  note?: string;
}

export interface DiscoveredMediaAsset {
  key: string;
  folder: 'logo' | 'hero' | 'shop' | 'products' | 'making-process' | 'photos' | 'other';
  filename: string;
  url: string;
  kind: 'image' | 'video';
}
