import React from 'react';
import { MessageCircle, RotateCcw, Search } from 'lucide-react';
import {
  BoutiqueCategory,
  CATEGORIES,
  InquiryCartItem,
  ProductItem,
} from '../types/boutique';
import { buildWhatsAppLink } from '../lib/whatsapp';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: ProductItem[];
  selectedCategory: 'All' | BoutiqueCategory;
  onSelectCategory: (cat: 'All' | BoutiqueCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onQuickView: (product: ProductItem) => void;
  onAddToInquiryList: (entry: Omit<InquiryCartItem, 'id'>) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onQuickView,
  onAddToInquiryList,
}) => {
  const activeProducts = products.filter((p) => p.active !== false);

  const filtered = activeProducts.filter((product) => {
    const matchesCat =
      selectedCategory === 'All' || product.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      product.title.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const getCountForCategory = (cat: BoutiqueCategory) =>
    activeProducts.filter((p) => p.category === cat).length;

  return (
    <section id="catalog" className="bg-white border-b border-[#E5E5E5] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#555555]">
              All 13 Boutique Offerings
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-black mt-2">
              Design &amp; Service Catalog
            </h2>
          </div>

          <div className="flex items-center gap-3 w-full lg:w-80">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#777777] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter by style or fabric..."
                aria-label="Search catalog"
                className="w-full pl-9 pr-3 py-2.5 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none bg-white text-black"
              />
            </div>
            {(selectedCategory !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('All');
                  onSearchChange('');
                }}
                className="inline-flex items-center gap-1.5 border border-[#E5E5E5] hover:border-black px-3 py-2.5 text-[11px] uppercase tracking-[0.14em] text-black shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Horizontal Scrollable / Wrapping 13-Category Filter Strip */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8 border-b border-[#E5E5E5]"
          role="tablist"
          aria-label="Product categories"
        >
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className={`px-4 py-2 text-[11px] uppercase tracking-[0.15em] border whitespace-nowrap transition-colors shrink-0 ${
              selectedCategory === 'All'
                ? 'bg-black text-white border-black font-medium'
                : 'bg-white text-[#222222] border-[#E5E5E5] hover:border-black'
            }`}
          >
            All ({activeProducts.length})
          </button>

          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            const count = getCountForCategory(category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.15em] border whitespace-nowrap transition-colors shrink-0 ${
                  isSelected
                    ? 'bg-black text-white border-black font-medium'
                    : 'bg-white text-[#222222] border-[#E5E5E5] hover:border-black'
                }`}
              >
                {category}
                {count > 0 ? ` (${count})` : ''}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                onAddToInquiryList={onAddToInquiryList}
              />
            ))}
          </div>
        ) : (
          <div className="border border-[#E5E5E5] bg-[#FAFAFA] py-16 px-6 text-center max-w-2xl mx-auto">
            <h3 className="font-editorial text-2xl font-medium text-black">
              No matching catalog designs found
            </h3>
            <p className="text-xs sm:text-sm text-[#555555] mt-2">
              Looking for a custom outfit in <strong>{selectedCategory}</strong>? Share your
              reference photo on WhatsApp and our master tailor will craft it for you.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('All');
                  onSearchChange('');
                }}
                className="border border-black bg-white text-black px-5 py-2.5 text-xs uppercase tracking-[0.16em]"
              >
                View All Designs
              </button>
              <a
                href={buildWhatsAppLink(
                  `Hello Siri Gowri Boutique! I am looking for custom work in "${selectedCategory}"${
                    searchQuery ? ` (${searchQuery})` : ''
                  }. Please share options.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 text-xs uppercase tracking-[0.16em]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
