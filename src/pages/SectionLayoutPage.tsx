import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, ArrowLeft, MessageCircle, RefreshCw, Sparkles } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { SECTION_METADATA } from '../data/catalog';
import {
  ProductItem,
  SECTION_SLUGS,
  sectionHasSubcategories,
} from '../types/boutique';
import { useBoutiqueStore } from '../hooks/useBoutiqueStore';
import {
  buildSingleProductWhatsAppUrl,
  buildWhatsAppLink,
  getProductShareUrl,
} from '../lib/whatsapp';
import { AnnouncementAndHeader } from '../components/AnnouncementAndHeader';
import { HorizontalProductSlider } from '../components/HorizontalProductSlider';
import { ProductQuickViewModal } from '../components/ProductQuickViewModal';
import { InquiryDrawer } from '../components/InquiryDrawer';
import { CustomStitchingSection } from '../components/CustomStitchingSection';
import { VisitAndFooterSection } from '../components/VisitAndFooterSection';

export const SectionLayoutPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const highlightedProductId = searchParams.get('product');
  const rawLinkedQty = Number(searchParams.get('qty') || '1');
  const linkedQuantity =
    Number.isFinite(rawLinkedQty) && rawLinkedQty >= 1 ? Math.floor(rawLinkedQty) : 1;
  const linkedNote = searchParams.get('note') || '';

  const {
    products,
    loading,
    error,
    refreshProducts,
    inquiryCart,
    totalInquiryCount,
    addToInquiryCart,
    updateCartItemQuantity,
    removeFromInquiryCart,
    clearInquiryCart,
  } = useBoutiqueStore({ includeInactive: false, fetchCatalog: slug !== 'contact' });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickViewState, setQuickViewState] = useState<{
    product: ProductItem | null;
    quantity?: number;
    note?: string;
    openedFromInquiryLink?: boolean;
  }>({ product: null });
  const lastAutoOpenedRef = useRef<string | null>(null);

  // Dedicated Bridal Customize quick configurator state
  const [bridalStyle, setBridalStyle] = useState('Bridal Aari / Maggam Blouse');
  const [bridalDate, setBridalDate] = useState('');
  const [bridalNote, setBridalNote] = useState('');

  const meta = SECTION_METADATA[slug];

  const sectionItems = useMemo(() => {
    if (!meta) return [];
    return products.filter((p) => p.active !== false && p.mainSection === meta.section);
  }, [products, meta]);

  const linkedProductMatch = useMemo(() => {
    if (!highlightedProductId) return null;
    return (
      sectionItems.find((p) => p.id === highlightedProductId) ||
      products.find((p) => p.id === highlightedProductId && p.active !== false) ||
      null
    );
  }, [highlightedProductId, sectionItems, products]);

  // Auto-open QuickView + highlight card when opened from a customer's WhatsApp link
  useEffect(() => {
    if (!highlightedProductId || loading) return;

    const timer = setTimeout(() => {
      const el = document.getElementById(`product-${highlightedProductId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      }
    }, 150);

    const openKey = `${slug}?${searchParams.toString()}`;
    if (linkedProductMatch && lastAutoOpenedRef.current !== openKey) {
      lastAutoOpenedRef.current = openKey;

      setQuickViewState({
        product: linkedProductMatch,
        quantity: linkedQuantity,
        note: linkedNote,
        openedFromInquiryLink: true,
      });
    }

    return () => clearTimeout(timer);
  }, [
    highlightedProductId,
    slug,
    loading,
    linkedProductMatch,
    searchParams,
    linkedQuantity,
    linkedNote,
  ]);

  // Group items by Subcategory (Combopacks list directly without subcategories)
  const subcategoryGroups = useMemo(() => {
    if (!meta || sectionItems.length === 0) return [];

    if (!sectionHasSubcategories(meta.section)) {
      return [[meta.headline, sectionItems] as [string, ProductItem[]]];
    }

    const map = new Map<string, ProductItem[]>();
    sectionItems.forEach((item) => {
      const groupName = (item.subcategory || meta.headline).trim();
      const existing = map.get(groupName) || [];
      existing.push(item);
      map.set(groupName, existing);
    });
    return Array.from(map.entries());
  }, [sectionItems, meta]);

  // Contact designated layout
  if (slug === 'contact') {
    return (
      <div className="min-h-screen bg-white text-[#111111]">
        <AnnouncementAndHeader
          inquiryCount={totalInquiryCount}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        <div className="border-b border-[#E5E5E5] bg-[#FAFAFA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#444444] hover:text-black"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
              <span className="text-[#999999]">/</span>
              <span className="text-black font-semibold">Contact</span>
            </Link>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {SECTION_SLUGS.filter((s) => s.slug !== 'home').map((item) => {
                const active = item.slug === slug;
                return (
                  <Link
                    key={item.slug}
                    to={item.path}
                    className={`px-3 py-1 text-[10px] uppercase tracking-[0.14em] border whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-black text-white border-black font-medium'
                        : 'bg-white text-[#333333] border-[#E5E5E5] hover:border-black'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <main>
          <CustomStitchingSection />
          <VisitAndFooterSection />
        </main>

        <InquiryDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          items={inquiryCart}
          onUpdateQty={updateCartItemQuantity}
          onRemoveItem={removeFromInquiryCart}
          onClearAll={clearInquiryCart}
        />
      </div>
    );
  }

  if (!meta) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-editorial text-4xl font-medium text-black">Section Not Found</h1>
        <p className="text-sm text-[#555555] mt-2">
          Use the 3-line menu or return to the Home showcase.
        </p>
        <Link
          to="/"
          className="mt-6 bg-black text-white px-6 py-3 text-xs uppercase tracking-[0.16em]"
        >
          Go to Home
        </Link>
      </div>
    );
  }

  const bridalCombinedNote = [bridalDate ? `Wedding Date: ${bridalDate}` : '', bridalNote]
    .filter(Boolean)
    .join(' | ');

  const bridalWhatsAppUrl = buildSingleProductWhatsAppUrl({
    title: `Bridal Customize — ${bridalStyle}`,
    subcategory: 'Bridal Dress Customization',
    category: 'Bridal Customize',
    priceLabel: 'Contact Us on WhatsApp (Custom Bridal Quote)',
    turnaround: 'Custom Timeline',
    quantity: 1,
    productUrl: getProductShareUrl('Bridal Customize', 'sg-bridal-customize-01', {
      quantity: 1,
      note: bridalCombinedNote,
    }),
    note: bridalCombinedNote,
  });

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <AnnouncementAndHeader
        inquiryCount={totalInquiryCount}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main>
        {/* Folder-Styled Section Bar Below Header */}
        <div className="border-b border-[#E5E5E5] bg-[#FAFAFA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#444444] hover:text-black"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
              <span className="text-[#999999]">/</span>
              <span className="text-black font-semibold">{meta.headline}</span>
            </Link>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {SECTION_SLUGS.filter((s) => s.slug !== 'home').map((item) => {
                const active = item.slug === slug;
                return (
                  <Link
                    key={item.slug}
                    to={item.path}
                    className={`px-3 py-1 text-[10px] uppercase tracking-[0.14em] border whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-black text-white border-black font-medium'
                        : 'bg-white text-[#333333] border-[#E5E5E5] hover:border-black'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean Section Title + Tagline */}
        <section className="border-b border-[#E5E5E5] py-10 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#555555]">
              {meta.eyebrow}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-black mt-1.5">
              {meta.headline}
            </h1>
            <p className="text-xs sm:text-sm text-[#444444] mt-2.5 max-w-2xl leading-relaxed">
              {meta.description}
            </p>

            {/* Bridal Customize Direct WhatsApp Configurator */}
            {slug === 'bridal-customize' && (
              <div className="mt-8 border border-black bg-[#FAFAFA] p-5 sm:p-6 space-y-4 max-w-3xl">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-black font-semibold">
                  <Sparkles className="w-4 h-4" />
                  <span>Direct Bridal Customization — Redirects to WhatsApp</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.14em] text-[#555555] mb-1">
                      Bridal Requirement
                    </label>
                    <select
                      value={bridalStyle}
                      onChange={(e) => setBridalStyle(e.target.value)}
                      className="w-full h-10 px-3 text-xs border border-[#E5E5E5] bg-white"
                    >
                      <option>Bridal Aari / Maggam Blouse</option>
                      <option>Full Bridal Lehenga &amp; Blouse Customization</option>
                      <option>Heirloom Saree to Bridal Lehenga Conversion</option>
                      <option>Reception Gown &amp; Sangeet Outfit</option>
                      <option>Bridal Saree Prepleeting &amp; Kuchhu</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.14em] text-[#555555] mb-1">
                      Wedding / Muhurtham Date
                    </label>
                    <input
                      type="date"
                      value={bridalDate}
                      onChange={(e) => setBridalDate(e.target.value)}
                      className="w-full h-10 px-3 text-xs border border-[#E5E5E5] bg-white"
                    />
                  </div>
                </div>
                <input
                  type="text"
                  value={bridalNote}
                  onChange={(e) => setBridalNote(e.target.value)}
                  placeholder="Share sleeve style, bridal motif preference, or budget notes..."
                  className="w-full h-10 px-3 text-xs border border-[#E5E5E5] bg-white"
                />
                <a
                  href={bridalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-black text-white py-3.5 px-5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#222222] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Contact Us on WhatsApp for Bridal Customization</span>
                </a>
              </div>
            )}
          </div>
        </section>

        {/* Subcategory Headings -> Stacked Swipe Deck (Mobile) / Smooth Slider (Desktop) */}
        <section className="py-10 sm:py-14 border-b border-[#E5E5E5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {!loading && !error && highlightedProductId && !linkedProductMatch && (
              <div className="border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>
                  The design linked from WhatsApp (<code>{highlightedProductId}</code>) is currently
                  hidden or removed. Check <code>/admin</code> or browse similar designs below.
                </span>
              </div>
            )}

            {loading ? (
              <div className="space-y-6">
                <div className="h-8 w-56 bg-[#F0F0F0] animate-pulse" />
                <div className="flex gap-5 overflow-hidden">
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="shrink-0 w-full md:w-[47%] lg:w-[31.8%] border border-[#E5E5E5] bg-white animate-pulse"
                    >
                      <div className="aspect-[4/3] max-h-[220px] w-full bg-[#F3F3F3]" />
                      <div className="p-4 space-y-3">
                        <div className="h-5 bg-[#F0F0F0] w-3/4" />
                        <div className="h-3 bg-[#F0F0F0] w-1/2" />
                        <div className="h-9 bg-[#F0F0F0] w-full" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : error ? (
              <div className="border border-red-200 bg-red-50 py-10 px-6 text-center max-w-xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 text-red-800 text-xs uppercase tracking-[0.16em] font-medium">
                  <AlertCircle className="w-4 h-4" />
                  <span>Unable to Load Collection</span>
                </div>
                <p className="text-xs text-red-900/80">{error}</p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => void refreshProducts()}
                    className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 text-xs uppercase tracking-[0.15em]"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retry</span>
                  </button>
                  <a
                    href={buildWhatsAppLink(
                      `Hello Siri Gowri Boutique! I would like to inquire about ${meta.headline}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-black bg-white text-black px-5 py-2.5 text-xs uppercase tracking-[0.15em]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : subcategoryGroups.length > 0 ? (
              subcategoryGroups.map(([subcategoryName, items]) => (
                <HorizontalProductSlider
                  key={subcategoryName}
                  subcategoryName={subcategoryName}
                  items={items}
                  highlightedProductId={highlightedProductId}
                  onQuickView={(p) => setQuickViewState({ product: p })}
                  onAddToInquiryList={addToInquiryCart}
                />
              ))
            ) : (
              <div className="border border-[#E5E5E5] bg-[#FAFAFA] py-14 px-6 text-center max-w-xl mx-auto">
                <h3 className="font-editorial text-2xl font-medium text-black">
                  No items listed in {meta.headline} yet
                </h3>
                <p className="text-xs text-[#555555] mt-2">
                  The boutique owner can add items, subcategories, prices, and estimated times in{' '}
                  <code>/admin</code>, or you can message us directly on WhatsApp.
                </p>
                <a
                  href={buildWhatsAppLink(
                    `Hello Siri Gowri Boutique! I would like to inquire about ${meta.headline}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 bg-black text-white px-6 py-3 text-xs uppercase tracking-[0.16em]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </section>

        <VisitAndFooterSection />
      </main>

      <ProductQuickViewModal
        product={quickViewState.product}
        initialQuantity={quickViewState.quantity}
        initialNote={quickViewState.note}
        openedFromInquiryLink={quickViewState.openedFromInquiryLink}
        onClose={() => setQuickViewState({ product: null })}
        onAddToInquiryList={addToInquiryCart}
      />

      <InquiryDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={inquiryCart}
        onUpdateQty={updateCartItemQuantity}
        onRemoveItem={removeFromInquiryCart}
        onClearAll={clearInquiryCart}
      />
    </div>
  );
};
