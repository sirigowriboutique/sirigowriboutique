import React, { useState } from 'react';
import { Check, Clock, Eye, MessageCircle, Plus } from 'lucide-react';
import { InquiryCartItem, ProductItem } from '../types/boutique';
import { buildSingleProductWhatsAppUrl, getProductShareUrl } from '../lib/whatsapp';
import { MediaFrame } from './MediaFrame';

interface ProductCardProps {
  product: ProductItem;
  highlighted?: boolean;
  onQuickView: (product: ProductItem) => void;
  onAddToInquiryList: (entry: Omit<InquiryCartItem, 'id'>) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  highlighted = false,
  onQuickView,
  onAddToInquiryList,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const productUrl = getProductShareUrl(product.mainSection, product.id, {
    quantity: 1,
  });

  const whatsappUrl = buildSingleProductWhatsAppUrl({
    title: product.title,
    subcategory: product.subcategory,
    category: product.mainSection,
    priceLabel: product.priceLabel,
    turnaround: product.turnaround,
    quantity: 1,
    productUrl,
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
      quantity: 1,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <article
      id={`product-${product.id}`}
      className={`bg-white flex flex-col justify-between group transition-colors border ${
        highlighted ? 'border-black ring-1 ring-black' : 'border-[#E5E5E5] hover:border-black'
      }`}
    >
      {/* Compact Photo + Title + Price + ET */}
      <div>
        <div className="relative">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="block w-full text-left overflow-hidden focus:outline-none"
            aria-label={`Quick view ${product.title}`}
          >
            <MediaFrame
              src={product.image}
              alt={product.title}
              className="aspect-[4/3] max-h-[210px] sm:max-h-[240px] w-full"
              imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              fallbackLabel={product.subcategory || product.title}
            />
          </button>

          {product.badge && (
            <span className="absolute top-2.5 left-2.5 bg-white/95 border border-[#E5E5E5] px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-black font-medium">
              {product.badge}
            </span>
          )}

          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute bottom-2.5 right-2.5 bg-white/95 border border-[#E5E5E5] hover:border-black px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-black flex items-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Quick View</span>
          </button>
        </div>

        <div className="p-4 pb-3">
          <h4 className="font-editorial text-xl font-medium text-black leading-snug">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="text-left hover:underline underline-offset-4"
            >
              {product.title}
            </button>
          </h4>

          {product.description && (
            <p className="text-xs text-[#555555] mt-1.5 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          )}

          <div className="flex items-center justify-between gap-2 mt-2.5 text-xs">
            <span className="font-semibold text-black">{product.priceLabel}</span>
            <span className="inline-flex items-center gap-1 text-[11px] text-[#555555]">
              <Clock className="w-3 h-3" />
              ET: {product.turnaround}
            </span>
          </div>
        </div>
      </div>

      {/* Buy / WhatsApp Button */}
      <div className="px-4 pb-4 space-y-2 pt-2.5 border-t border-[#F3F3F3]">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-black text-white py-2.5 px-3 text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-[#222222] transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5 stroke-[1.7]" />
          <span>
            {product.contactRedirectOnly ? 'Contact Us on WhatsApp' : 'Buy / Inquire on WhatsApp'}
          </span>
        </a>

        {!product.contactRedirectOnly && (
          <button
            type="button"
            onClick={handleAdd}
            className="w-full inline-flex items-center justify-center gap-1.5 bg-white text-black border border-[#D4D4D4] hover:border-black py-2 px-3 text-[11px] uppercase tracking-[0.14em] transition-colors"
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added to Inquiry List</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Add to Inquiry List</span>
              </>
            )}
          </button>
        )}
      </div>
    </article>
  );
};
