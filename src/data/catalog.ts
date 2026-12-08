import { MainSection, ProductItem } from '../types/boutique';

export interface SectionMetadata {
  section: MainSection;
  slug: string;
  eyebrow: string;
  headline: string;
  description: string;
  bannerImage: string;
}

export const SECTION_METADATA: Record<string, SectionMetadata> = {
  combopacks: {
    section: 'Combopacks',
    slug: 'combopacks',
    eyebrow: 'Value Bundles',
    headline: 'Combopacks',
    description:
      'Curated tailoring & saree finishing bundles designed for weddings, festivals, and family occasions.',
    bannerImage: 'media/products/custom-blouses-collection.jpeg',
  },
  'kids-wear': {
    section: 'Kids Wear',
    slug: 'kids-wear',
    eyebrow: 'Little Heritage',
    headline: 'Kids Wear',
    description:
      'Soft-lined custom frocks and traditional silk baby lehenga blouses tailored for comfort and festive charm.',
    bannerImage: 'media/products/kids-pattu-pavadai.jpg',
  },
  blouses: {
    section: 'Blouses',
    slug: 'blouses',
    eyebrow: 'Precision Fit',
    headline: 'Blouses',
    description:
      'Everyday cotton-lined normal blouses, designer pattern blouses, and neat saree ZigZag & Fall finishing.',
    bannerImage: 'media/products/custom-blouses-collection.jpeg',
  },
  'designer-work': {
    section: 'Designer Work',
    slug: 'designer-work',
    eyebrow: 'Hand & Machine Craft',
    headline: 'Designer Work',
    description:
      'Computerized machine embroidery, hand Aari & maggam work, and hand-knotted Saree Kuchhu tassels.',
    bannerImage: 'media/products/aari-bridal-blouse.jpg',
  },
  lehenga: {
    section: 'Lehenga',
    slug: 'lehenga',
    eyebrow: 'Ethnic Silhouettes',
    headline: 'Lehenga',
    description:
      'Bespoke lehenga blouses, reception gowns, tailored chudidars, and structured cancan with material.',
    bannerImage: 'media/products/ivory-pink-lehenga-studio.jpeg',
  },
  'bridal-customize': {
    section: 'Bridal Customize',
    slug: 'bridal-customize',
    eyebrow: 'Bespoke Bridal Atelier',
    headline: 'Bridal Customize',
    description:
      'End-to-end bridal customization for muhurtham blouses, heirloom saree conversions, and reception ensembles — direct WhatsApp consultation.',
    bannerImage: 'media/hero/hero-bridal.jpg',
  },
};

export const TOP_SPECIALTIES = [
  {
    id: 'spec-bridal',
    label: 'Bridal dress customization',
    subtitle: 'Bespoke bridal silhouettes & zari detailing',
    filterCategory: 'Bridal customization' as const,
    sectionPath: '/section/bridal-customize',
    image: 'media/hero/hero-bridal.jpg',
    startingAt: 'Contact Us',
  },
  {
    id: 'spec-kids',
    label: 'Kid wear',
    subtitle: 'Frocks & baby lehenga blouses (2–7 days)',
    filterCategory: 'Kids wear' as const,
    sectionPath: '/section/kids-wear',
    image: 'media/products/kids-pattu-pavadai.jpg',
    startingAt: 'From ₹499',
  },
  {
    id: 'spec-aari',
    label: 'Aari work',
    subtitle: 'Hand-crafted maggam, zardozi & beadwork',
    filterCategory: 'Aari work' as const,
    sectionPath: '/section/designer-work',
    image: 'media/products/aari-bridal-blouse.jpg',
    startingAt: 'From ₹1,499',
  },
  {
    id: 'spec-gowns',
    label: 'Gowns',
    subtitle: 'Reception, sangeet & Indo-western gowns',
    filterCategory: 'Gowns' as const,
    sectionPath: '/section/lehenga',
    image: 'media/products/designer-gown.jpg',
    startingAt: 'From ₹799',
  },
  {
    id: 'spec-kuchhu',
    label: 'Saree kuchhu',
    subtitle: 'Hand-knotted silk tassels, beads & pearls',
    filterCategory: 'Saree Kuchu' as const,
    sectionPath: '/section/designer-work',
    image: 'media/products/saree-kuchhu-craft.jpeg',
    startingAt: 'From ₹299',
  },
];

export const DEFAULT_CATALOG: ProductItem[] = [
  // ================= KIDS WEAR -> Frocks =================
  {
    id: 'sg-kids-frock-01',
    title: 'Festive Silk Pleated Frock',
    subcategory: 'Frocks',
    mainSection: 'Kids Wear',
    category: 'Kids wear',
    startingPrice: 499,
    priceLabel: 'Starting at ₹499',
    description:
      'Custom-stitched girls festive frock with soft cotton lining, flared pleats, and adjustable back bow.',
    badge: 'ET: 2–7 days',
    turnaround: '2–7 days',
    image: 'media/products/kids-pattu-pavadai.jpg',
    featured: true,
    active: true,
  },
  {
    id: 'sg-kids-frock-02',
    title: 'Floral Cotton-Silk Tiered Frock',
    subcategory: 'Frocks',
    mainSection: 'Kids Wear',
    category: 'Kids wear',
    startingPrice: 499,
    priceLabel: 'Starting at ₹499',
    description:
      'Breathable soft cotton-silk tiered frock with gentle puff sleeves and delicate neckline piping.',
    badge: 'ET: 2–7 days',
    turnaround: '2–7 days',
    image: 'media/products/maxi-dress.jpg',
    featured: false,
    active: true,
  },
  {
    id: 'sg-kids-frock-03',
    title: 'Organza Party Flare Frock',
    subcategory: 'Frocks',
    mainSection: 'Kids Wear',
    category: 'Kids wear',
    startingPrice: 699,
    priceLabel: 'Starting at ₹699',
    description:
      'Lightweight organza birthday & reception frock with pure cotton inner lining and neat back zip.',
    badge: 'ET: 2–7 days',
    turnaround: '2–7 days',
    image: 'media/products/designer-gown.jpg',
    featured: false,
    active: true,
  },

  // ================= KIDS WEAR -> Baby Lehenga Blouse =================
  {
    id: 'sg-kids-lehenga-01',
    title: 'Traditional Pattu Pavadai Set',
    subcategory: 'Baby Lehenga Blouse',
    mainSection: 'Kids Wear',
    category: 'Kids wear',
    startingPrice: 599,
    priceLabel: 'Starting at ₹599',
    description:
      'Classic South Indian silk Pattu Pavadai & choli tailored for comfort with golden zari border finish.',
    badge: 'ET: 2–7 days',
    turnaround: '2–7 days',
    image: 'media/products/kids-pattu-pavadai.jpg',
    featured: true,
    active: true,
  },
  {
    id: 'sg-kids-lehenga-02',
    title: 'Ivory & Blush Baby Half-Saree Lehenga',
    subcategory: 'Baby Lehenga Blouse',
    mainSection: 'Kids Wear',
    category: 'Kids wear',
    startingPrice: 799,
    priceLabel: 'Starting at ₹799',
    description:
      'Pleated zari-border baby lehenga paired with a tailored choli and lightweight organza dupatta.',
    badge: 'ET: 2–7 days',
    turnaround: '2–7 days',
    image: 'media/products/ivory-pink-lehenga-studio.jpeg',
    featured: false,
    active: true,
  },

  // ================= BLOUSES -> Normal Blouse =================
  {
    id: 'sg-blouse-normal-01',
    title: 'Classic Cotton-Lined Saree Blouse',
    subcategory: 'Normal Blouse',
    mainSection: 'Blouses',
    category: 'Blouse stitching',
    startingPrice: 399,
    priceLabel: 'Starting at ₹399',
    description:
      'Precision daily-wear & festive lined saree blouse stitching with pure cotton lining and clean hemming.',
    badge: 'ET: 2–7 days',
    turnaround: '2–7 days',
    image: 'media/products/custom-blouses-collection.jpeg',
    featured: true,
    active: true,
  },

  // ================= BLOUSES -> Pattern Blouse =================
  {
    id: 'sg-blouse-pattern-01',
    title: 'Princess-Cut & Boat-Neck Pattern Blouse',
    subcategory: 'Pattern Blouse',
    mainSection: 'Blouses',
    category: 'Customized blouses',
    startingPrice: 499,
    priceLabel: 'Starting at ₹499',
    description:
      'Designer princess-cut, boat-neck, sweetheart, pot-neck, puff sleeve, and dori back pattern blouses.',
    badge: 'ET: 2–7 days',
    turnaround: '2–7 days',
    image: 'media/products/custom-blouses-collection.jpeg',
    featured: true,
    active: true,
  },

  // ================= BLOUSES -> ZigZag & Fall =================
  {
    id: 'sg-blouse-zigzag-01',
    title: 'Saree ZigZag (Pico) & Fall Finishing',
    subcategory: 'ZigZag & Fall',
    mainSection: 'Blouses',
    category: 'Saree prepleeting',
    startingPrice: 100,
    priceLabel: 'Starting at ₹100',
    description:
      'Precision saree pico/zigzag edging and neat matching saree fall stitching for crisp drapes.',
    badge: 'Quick Finish',
    turnaround: '1–2 days',
    image: 'media/products/saree-prepleeting.jpg',
    featured: false,
    active: true,
  },

  // ================= DESIGNER WORK -> Machine Embroidery =================
  {
    id: 'sg-designer-machine-01',
    title: 'Peacock & Floral Machine Embroidery Blouse',
    subcategory: 'Machine Embroidery',
    mainSection: 'Designer Work',
    category: 'Machine embroidery',
    startingPrice: 599,
    priceLabel: 'Starting at ₹599',
    description:
      'Computerized multi-head machine embroidery featuring floral vines, peacock motifs, and sleeve borders.',
    badge: 'ET: 7–15 days',
    turnaround: '7–15 days',
    image: 'media/products/machine-embroidery.jpg',
    featured: true,
    active: true,
  },

  // ================= DESIGNER WORK -> Aari Work =================
  {
    id: 'sg-designer-aari-01',
    title: 'Emerald Maggam & Zardozi Aari Blouse',
    subcategory: 'Aari Work',
    mainSection: 'Designer Work',
    category: 'Aari work',
    startingPrice: 1499,
    priceLabel: 'Starting at ₹1,499',
    description:
      'Hand-worked Aari and maggam embroidery with zardozi, sugar beads, French knots, and dori tassels.',
    badge: 'ET: 7–15 days',
    turnaround: '7–15 days',
    image: 'media/products/aari-bridal-blouse.jpg',
    featured: true,
    active: true,
  },

  // ================= DESIGNER WORK -> Kuchhu =================
  {
    id: 'sg-designer-kuchhu-01',
    title: 'Hand-Knotted Silk Saree Kuchhu Tassels',
    subcategory: 'Kuchhu',
    mainSection: 'Designer Work',
    category: 'Saree Kuchu',
    startingPrice: 299,
    priceLabel: 'Starting at ₹299',
    description:
      'Handmade silk thread kuchhu tassels customized with antique gold beads and pearls matched to your pallu.',
    badge: 'ET: 2–7 days',
    turnaround: '2–7 days',
    image: 'media/products/saree-kuchhu-craft.jpeg',
    featured: true,
    active: true,
  },

  // ================= LEHENGA -> Lehenga Blouse =================
  {
    id: 'sg-lehenga-blouse-01',
    title: 'Ivory & Blush Half-Saree Lehenga Set',
    subcategory: 'Lehenga Blouse',
    mainSection: 'Lehenga',
    category: 'Lahenga',
    startingPrice: 1199,
    priceLabel: 'Starting at ₹1,199',
    description:
      'Tailored flared lehenga skirt & structured blouse set with crisp pleats and matching dupatta finishing.',
    badge: 'ET: 2–7 days',
    turnaround: '2–7 days',
    image: 'media/products/ivory-pink-lehenga-studio.jpeg',
    featured: true,
    active: true,
  },

  // ================= LEHENGA -> Gowns =================
  {
    id: 'sg-lehenga-gowns-01',
    title: 'Champagne Organza Custom Gown',
    subcategory: 'Gowns',
    mainSection: 'Lehenga',
    category: 'Gowns',
    startingPrice: 799,
    priceLabel: 'Starting at ₹799',
    description:
      'Floor-length flared Indo-western and festive custom gowns with structured bodice and breathable lining.',
    badge: 'ET: 2–7 days',
    turnaround: '2–7 days',
    image: 'media/products/designer-gown.jpg',
    featured: true,
    active: true,
  },

  // ================= LEHENGA -> Chudidars =================
  {
    id: 'sg-lehenga-chudidars-01',
    title: 'Chanderi Silk Anarkali & Chudidar',
    subcategory: 'Chudidars',
    mainSection: 'Lehenga',
    category: 'Chudidars',
    startingPrice: 699,
    priceLabel: 'Starting at ₹699',
    description:
      'Bespoke stitched Chudidar and Anarkali kurta sets with malmal lining, clean necklines, and custom fit.',
    badge: 'ET: 2–7 days',
    turnaround: '2–7 days',
    image: 'media/products/chudidar-maxi-ensemble.jpg',
    featured: false,
    active: true,
  },

  // ================= LEHENGA -> Cancan (with Material) =================
  {
    id: 'sg-lehenga-cancan-01',
    title: 'Structured Cancan Underskirt (with Material)',
    subcategory: 'Cancan (with Material)',
    mainSection: 'Lehenga',
    category: 'Ladies wear',
    startingPrice: 499,
    priceLabel: 'Starting at ₹499',
    description:
      'Bridal & festive cancan volume underskirt stitched with quality stiff net material included.',
    badge: 'Material Included',
    turnaround: '2–7 days',
    image: 'media/products/ivory-pink-lehenga-studio.jpeg',
    featured: false,
    active: true,
  },

  // ================= BRIDAL CUSTOMIZE =================
  {
    id: 'sg-bridal-customize-01',
    title: 'Bridal Customization — Contact Us',
    subcategory: 'Bridal Dress Customization',
    mainSection: 'Bridal Customize',
    category: 'Bridal customization',
    startingPrice: 0,
    priceLabel: 'Contact Us on WhatsApp',
    description:
      'Full bespoke bridal customization: Muhurtham Aari blouses, heirloom saree-to-lehenga conversions, and reception gowns tailored to your wedding calendar.',
    badge: 'WhatsApp Consultation',
    turnaround: 'Custom Timeline',
    image: 'media/hero/hero-bridal.jpg',
    featured: true,
    active: true,
    contactRedirectOnly: true,
  },

  // ================= COMBOPACKS =================
  {
    id: 'sg-combo-saree-ready',
    title: 'Blouse + Kuchhu + ZigZag & Fall Combo',
    subcategory: '',
    mainSection: 'Combopacks',
    category: 'Saree prepleeting',
    startingPrice: 749,
    priceLabel: 'Combo at ₹749',
    description:
      'Complete saree preparation bundle: Normal lined blouse stitching + ZigZag & Fall + hand-knotted Saree Kuchhu.',
    badge: 'Value Combo',
    turnaround: '3–7 days',
    image: 'media/products/saree-kuchhu-craft.jpeg',
    featured: false,
    active: true,
  },
  {
    id: 'sg-combo-mom-daughter',
    title: 'Mother & Daughter Twinning Pack',
    subcategory: '',
    mainSection: 'Combopacks',
    category: 'Maxies',
    startingPrice: 1399,
    priceLabel: 'Combo from ₹1,399',
    description:
      'Coordinated custom maxi or lehenga blouse for mom paired with a matching kids frock or baby lehenga blouse.',
    badge: 'Festive Combo',
    turnaround: '5–7 days',
    image: 'media/products/maxi-dress.jpg',
    featured: false,
    active: true,
  },
];
