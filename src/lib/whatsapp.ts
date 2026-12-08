import { InquiryCartItem, MainSection, SECTION_SLUGS } from '../types/boutique';

export const WHATSAPP_NUMBER = '919916026326';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const BOUTIQUE_PHONE_DISPLAY = '+91 9916026326';
export const INSTAGRAM_URL = 'https://www.instagram.com/sirigowriboutique/';
export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/u4LFdiViYFX7CgXC9';
export const SHOP_ADDRESS =
  'Thimmaraya Swamy Temple Main Road, Near Mahadeshwara Temple, ANEKAL - 562 106';

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function getSectionSlug(section: MainSection | string): string {
  const match = SECTION_SLUGS.find(
    (s) => s.label.toLowerCase() === section.toLowerCase()
  );
  if (match) return match.slug;
  return section.toLowerCase().replace(/\s+/g, '-');
}

export interface ProductShareSelection {
  quantity?: number;
  note?: string;
}

export function getProductShareUrl(
  section: MainSection | string,
  productId: string,
  selection?: ProductShareSelection
): string {
  const slug = getSectionSlug(section);
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://sirigowriboutique.com';

  const params = new URLSearchParams();
  params.set('product', productId);

  if (selection?.quantity && selection.quantity > 1) {
    params.set('qty', String(selection.quantity));
  }
  if (selection?.note && selection.note.trim()) {
    params.set('note', selection.note.trim());
  }

  return `${origin}/section/${slug}?${params.toString()}`;
}

export interface SingleProductInquiryParams {
  title: string;
  subcategory?: string;
  category: string;
  priceLabel: string;
  turnaround?: string;
  quantity: number;
  productUrl?: string;
  note?: string;
}

export function buildSingleProductWhatsAppUrl(params: SingleProductInquiryParams): string {
  const lines = [
    'Hello Siri Gowri Boutique! I would like to order / inquire about:',
    '',
    `• Product: ${params.title}`,
  ];

  if (params.subcategory) {
    lines.push(`• Subcategory: ${params.subcategory}`);
  }
  lines.push(`• Section: ${params.category}`);
  lines.push(`• Price: ${params.priceLabel}`);
  if (params.turnaround) {
    lines.push(`• Estimated Time (ET): ${params.turnaround}`);
  }
  lines.push(`• Quantity: ${params.quantity}`);

  if (params.productUrl) {
    lines.push(`• Product Link: ${params.productUrl}`);
  }

  if (params.note && params.note.trim()) {
    lines.push(`• Customer Note / Occasion / Measurements: ${params.note.trim()}`);
  }

  lines.push('', 'Please share availability, fitting details, and next steps. Thank you!');
  return buildWhatsAppLink(lines.join('\n'));
}

export interface CustomerInquiryMeta {
  customerName?: string;
  customerPhone?: string;
  preferredCallTime?: string;
  overallNote?: string;
}

export function buildMultiItemWhatsAppUrl(
  items: InquiryCartItem[],
  meta: CustomerInquiryMeta = {}
): string {
  const lines = [
    `Hello Siri Gowri Boutique! I have shortlisted ${items.length} ${
      items.length === 1 ? 'design' : 'designs'
    } for inquiry:`,
    '',
  ];

  items.forEach((item, index) => {
    const shareUrl = getProductShareUrl(item.category, item.productId, {
      quantity: item.quantity,
      note: item.note,
    });
    lines.push(`${index + 1}. ${item.title} (${item.category})`);
    lines.push(`   - Price: ${item.priceLabel}`);
    lines.push(`   - Qty: ${item.quantity}`);
    lines.push(`   - Link: ${shareUrl}`);
    if (item.note && item.note.trim()) {
      lines.push(`   - Note: ${item.note.trim()}`);
    }
    lines.push('');
  });

  if (meta.customerName?.trim()) {
    lines.push(`Customer Name: ${meta.customerName.trim()}`);
  }
  if (meta.customerPhone?.trim()) {
    lines.push(`Contact Phone: ${meta.customerPhone.trim()}`);
  }
  if (meta.preferredCallTime?.trim()) {
    lines.push(`Preferred Call Time: ${meta.preferredCallTime.trim()}`);
  }
  if (meta.overallNote?.trim()) {
    lines.push(`Additional Note: ${meta.overallNote.trim()}`);
  }

  lines.push('', 'Please review my selections and call/message me to confirm. Thank you!');
  return buildWhatsAppLink(lines.join('\n'));
}

export interface CustomStitchingFormParams {
  serviceType: string;
  occasionDate?: string;
  customerName?: string;
  customerPhone?: string;
  notes?: string;
}

export function buildCustomStitchingWhatsAppUrl(form: CustomStitchingFormParams): string {
  const lines = [
    'Hello Siri Gowri Boutique! I would like to book a Custom Stitching / Consultation inquiry:',
    '',
    `• Service Requested: ${form.serviceType}`,
  ];

  if (form.occasionDate?.trim()) {
    lines.push(`• Target Occasion / Delivery Date: ${form.occasionDate.trim()}`);
  }
  if (form.customerName?.trim()) {
    lines.push(`• Name: ${form.customerName.trim()}`);
  }
  if (form.customerPhone?.trim()) {
    lines.push(`• Phone: ${form.customerPhone.trim()}`);
  }
  if (form.notes?.trim()) {
    lines.push(`• Design & Measurement Notes: ${form.notes.trim()}`);
  }

  lines.push('', 'Looking forward to your call/reply!');
  return buildWhatsAppLink(lines.join('\n'));
}
