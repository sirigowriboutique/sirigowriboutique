import React, { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { InquiryCartItem } from '../types/boutique';
import { buildMultiItemWhatsAppUrl } from '../lib/whatsapp';
import { MediaFrame } from './MediaFrame';

interface InquiryDrawerProps {
  open: boolean;
  onClose: () => void;
  items: InquiryCartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export const InquiryDrawer: React.FC<InquiryDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearAll,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [preferredCallTime, setPreferredCallTime] = useState('');
  const [overallNote, setOverallNote] = useState('');

  if (!open) return null;

  const whatsappUrl = buildMultiItemWhatsAppUrl(items, {
    customerName,
    customerPhone,
    preferredCallTime,
    overallNote,
  });

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Inquiry List Drawer"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-white h-full border-l border-[#E5E5E5] flex flex-col">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#666666]">
              WhatsApp Selection
            </p>
            <h2 className="font-editorial text-2xl font-medium text-black">
              Inquiry List ({totalUnits})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry drawer"
            className="p-2 border border-[#E5E5E5] hover:border-black text-black"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-12 h-12 border border-[#E5E5E5] flex items-center justify-center mb-4">
                <ShoppingBag className="w-5 h-5 text-[#555555] stroke-[1.5]" />
              </div>
              <h3 className="font-editorial text-2xl font-medium text-black">
                Your inquiry list is empty
              </h3>
              <p className="text-xs text-[#666666] mt-2 max-w-xs leading-relaxed">
                Select a color and size on any design in our catalog and add it here to send
                multiple outfits together on WhatsApp.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 bg-black text-white px-6 py-3 text-xs uppercase tracking-[0.16em]"
              >
                Browse Designs
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="border border-[#E5E5E5] p-3.5 flex gap-3.5 bg-white"
                  >
                    <MediaFrame
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-24 shrink-0"
                      fallbackLabel={item.category}
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-editorial text-lg font-medium text-black leading-snug truncate">
                            {item.title}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.title}`}
                            className="text-[#777777] hover:text-black p-1 shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#555555]">{item.priceLabel}</p>

                        {item.note && (
                          <p className="text-[11px] text-[#555555] mt-1 italic">
                            Note: {item.note}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#F4F4F4]">
                        <div className="inline-flex items-center border border-[#E5E5E5]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="px-2 py-1 hover:bg-[#F5F5F5]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label="Increase quantity"
                            className="px-2 py-1 hover:bg-[#F5F5F5]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-[#666666]">
                          {item.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Optional Customer Details for Callback */}
              <div className="border-t border-[#E5E5E5] pt-4 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-black font-medium">
                  Your Details (Optional — For Quick Callback)
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Name"
                    className="h-9 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="h-9 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={preferredCallTime}
                  onChange={(e) => setPreferredCallTime(e.target.value)}
                  placeholder="Preferred call time (e.g., Evening 5–7 PM)"
                  className="w-full h-9 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none"
                />
                <textarea
                  rows={2}
                  value={overallNote}
                  onChange={(e) => setOverallNote(e.target.value)}
                  placeholder="Occasion date or overall stitching preferences..."
                  className="w-full p-2.5 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none resize-none"
                />
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-[#E5E5E5] bg-white space-y-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-black text-white py-3.5 px-5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222222] transition-colors"
            >
              <MessageCircle className="w-4 h-4 stroke-[1.7]" />
              <span>Send {totalUnits} {totalUnits === 1 ? 'Item' : 'Items'} on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onClearAll}
              className="w-full py-2 text-[11px] uppercase tracking-[0.16em] text-[#666666] hover:text-black transition-colors"
            >
              Clear Inquiry List
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
