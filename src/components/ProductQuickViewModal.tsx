import React, { useEffect, useState } from 'react';
import { Check, MessageCircle, Minus, Plus, Sparkles, X } from 'lucide-react';
import { InquiryCartItem, ProductItem } from '../types/boutique';
import { buildSingleProductWhatsAppUrl, getProductShareUrl } from '../lib/whatsapp';
import { MediaFrame } from './MediaFrame';

interface ProductQuickViewModalProps {
  product: ProductItem | null;
  initialQuantity?: number;
  initialNote?: string;
  openedFromInquiryLink?: boolean;
  onClose: () => void;
  onAddToInquiryList: (entry: Omit<InquiryCartItem, 'id'>) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  initialQuantity = 1,
  initialNote = '',
  openedFromInquiryLink = false,
  onClose,
  onAddToInquiryList,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setQuantity(Math.max(1, initialQuantity || 1));
      setNote(initialNote || '');
      setAddedFeedback(false);
    }
  }, [product, initialQuantity, initialNote]);

  if (!product) return null;

  const productUrl = getProductShareUrl(product.mainSection, product.id, {
    quantity,
    note,
  });

  const whatsappUrl = buildSingleProductWhatsAppUrl({
    title: product.title,
    subcategory: product.subcategory,
    category: product.mainSection,
    priceLabel: product.priceLabel,
    turnaround: product.turnaround,
    quantity,
    productUrl,
    note,
  });

  const handleAdd = () => {
    onAddToInquiryList({
      productId: product.id,
      title: product.title,
      category: product.mainSection,
      productUrl,
      priceLabel: product.priceLabel,
      startingPrice: product.startingPrice,
      image: product.image,
      quantity,
      note,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Product details for ${product.title}`}
    >
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 bg-white w-full sm:max-w-4xl max-h-[92vh] overflow-y-auto border border-[#E5E5E5] grid grid-cols-1 md:grid-cols-12">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 bg-white border border-[#E5E5E5] hover:border-black p-2 text-black"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image (Compact on mobile so it doesn't cover the whole screen) */}
        <div className="md:col-span-5 bg-[#FAFAFA] border-b md:border-b-0 md:border-r border-[#E5E5E5] p-4 sm:p-6 flex flex-col justify-between">
          <MediaFrame
            src={product.image}
            alt={product.title}
            className="aspect-[4/3] max-h-[210px] sm:max-h-[280px] md:aspect-[4/5] md:max-h-[380px] w-full"
            fallbackLabel={product.title}
          />
          <div className="mt-3 pt-2.5 border-t border-[#E5E5E5] flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#555555]">
            <span>ET: {product.turnaround}</span>
            <span>Bespoke Fitting Available</span>
          </div>
        </div>

        {/* Right Controls */}
        <div className="md:col-span-7 p-5 sm:p-7 space-y-5">
          {openedFromInquiryLink && (
            <div className="border border-black bg-[#FAFAFA] px-3.5 py-2.5 space-y-1">
              <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] font-semibold text-black">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Opened from Customer WhatsApp Link</span>
              </p>
              <p className="text-[11px] text-[#444444]">
                Showing the exact design{quantity > 1 ? ` (Qty: ${quantity})` : ''} the customer
                clicked on.
              </p>
            </div>
          )}

          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#666666]">
              {product.subcategory ? `${product.mainSection} • ${product.subcategory}` : product.mainSection}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-black mt-1">
              {product.title}
            </h2>
            <p className="text-base font-semibold text-black mt-2">{product.priceLabel}</p>
            <p className="text-xs sm:text-sm text-[#444444] mt-3 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Quantity & Note */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#F0F0F0]">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#666666] mb-1.5">
                Quantity
              </label>
              <div className="inline-flex items-center border border-[#E5E5E5] h-10">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 h-full hover:bg-[#F5F5F5]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-sm font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3 h-full hover:bg-[#F5F5F5]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="quickview-note"
                className="block text-[11px] uppercase tracking-[0.16em] text-[#666666] mb-1.5"
              >
                Custom Note (Optional)
              </label>
              <input
                id="quickview-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Occasion date, sleeve length, neck pattern, or name..."
                className="w-full h-10 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none"
              />
            </div>
          </div>

          {/* WhatsApp Message Preview */}
          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-3 text-[11px] text-[#333333]">
            <p className="uppercase tracking-[0.14em] text-[#666666] font-medium mb-1">
              WhatsApp Summary Preview
            </p>
            <p>
              <strong>{product.title}</strong> • {product.priceLabel} • Qty: {quantity}
              {note.trim() ? ` • Note: ${note.trim()}` : ''}
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-2.5 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-black text-white py-3.5 px-5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#222222] transition-colors"
            >
              <MessageCircle className="w-4 h-4 stroke-[1.7]" />
              <span>
                {product.contactRedirectOnly
                  ? 'Contact Us on WhatsApp'
                  : 'Buy / Inquire on WhatsApp'}
              </span>
            </a>
            {!product.contactRedirectOnly && (
              <button
                type="button"
                onClick={handleAdd}
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-black border border-black py-3 px-5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#F5F5F5] transition-colors"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Inquiry List</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to Inquiry List</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
