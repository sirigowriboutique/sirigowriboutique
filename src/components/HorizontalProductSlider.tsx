import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { InquiryCartItem, ProductItem } from '../types/boutique';
import { ProductCard } from './ProductCard';

interface HorizontalProductSliderProps {
  subcategoryName: string;
  items: ProductItem[];
  highlightedProductId: string | null;
  onQuickView: (product: ProductItem) => void;
  onAddToInquiryList: (entry: Omit<InquiryCartItem, 'id'>) => void;
}

interface ExitingCardState {
  item: ProductItem;
  startX: number;
  direction: 'left' | 'right';
  animateExit: boolean;
}

export const HorizontalProductSlider: React.FC<HorizontalProductSliderProps> = ({
  subcategoryName,
  items,
  highlightedProductId,
  onQuickView,
  onAddToInquiryList,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Mobile Stacked Swipe Deck state
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [exitingCard, setExitingCard] = useState<ExitingCardState | null>(null);

  const touchStartRef = useRef<{ x: number; y: number; lockedAxis: 'x' | 'y' | null } | null>(
    null
  );
  const dragXRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  // Keep activeIndex valid when items list changes
  useEffect(() => {
    if (items.length === 0) {
      setActiveIndex(0);
      return;
    }
    if (activeIndex >= items.length) {
      setActiveIndex(0);
    }
  }, [items.length, activeIndex]);

  // Jump mobile stacked deck to highlighted product if opened via WhatsApp link
  useEffect(() => {
    if (!highlightedProductId) return;
    const idx = items.findIndex((p) => p.id === highlightedProductId);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  }, [highlightedProductId, items]);

  // Cleanup pending timers / animation frames
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(maxScroll > 8 && el.scrollLeft < maxScroll - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateScrollButtons();

    const handleScroll = () => updateScrollButtons();
    el.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new ResizeObserver(() => updateScrollButtons());
    observer.observe(el);

    return () => {
      el.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [items.length, updateScrollButtons]);

  // Smoothly scroll highlighted product into view horizontally on desktop slider
  useEffect(() => {
    if (!highlightedProductId || !trackRef.current) return;
    const target = trackRef.current.querySelector<HTMLElement>(
      `#product-${CSS.escape(highlightedProductId)}`
    );
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [highlightedProductId]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({
      left: direction * Math.max(cardWidth, el.clientWidth * 0.65),
      behavior: 'smooth',
    });
  };

  const triggerCardExit = useCallback(
    (step: 1 | -1, swipeDirection: 'left' | 'right', startX: number) => {
      if (items.length <= 1) return;

      const current = items[activeIndex];
      if (!current) return;

      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }

      // Immediately promote the underlying card from back to front (no horizontal slide-in!)
      setActiveIndex((prev) => (prev + step + items.length) % items.length);
      dragXRef.current = 0;
      setDragX(0);
      setIsDragging(false);

      // Fly the previous top card cleanly out in the swipe direction
      setExitingCard({
        item: current,
        startX,
        direction: swipeDirection,
        animateExit: false,
      });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setExitingCard((prev) => (prev ? { ...prev, animateExit: true } : null));
        });
      });

      exitTimerRef.current = window.setTimeout(() => {
        setExitingCard(null);
      }, 240);
    },
    [activeIndex, items]
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    if (items.length <= 1) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, lockedAxis: null };
    dragXRef.current = 0;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    if (!start || items.length <= 1) return;

    const touch = e.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (!start.lockedAxis) {
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        start.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }
    }

    if (start.lockedAxis === 'x') {
      dragXRef.current = dx;
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          setDragX(dragXRef.current);
        });
      }
    }
  };

  const handleTouchEnd = () => {
    const start = touchStartRef.current;
    touchStartRef.current = null;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const finalDx = dragXRef.current;

    if (!start || start.lockedAxis !== 'x') {
      dragXRef.current = 0;
      setDragX(0);
      setIsDragging(false);
      return;
    }

    if (finalDx <= -50) {
      triggerCardExit(1, 'left', finalDx);
    } else if (finalDx >= 50) {
      triggerCardExit(-1, 'right', finalDx);
    } else {
      dragXRef.current = 0;
      setDragX(0);
      setIsDragging(false);
    }
  };

  const currentItem = items[activeIndex] || items[0];
  const nextItem = items.length > 1 ? items[(activeIndex + 1) % items.length] : null;
  const thirdItem = items.length > 2 ? items[(activeIndex + 2) % items.length] : null;

  // Don't show a back card while that same item is still flying off-screen (2-item edge case)
  const visibleNextItem =
    nextItem && exitingCard?.item.id !== nextItem.id ? nextItem : null;
  const visibleThirdItem =
    thirdItem && exitingCard?.item.id !== thirdItem.id ? thirdItem : null;

  // Reveal progress (0 -> 1) as user drags left/right so the back card scales smoothly forward
  const dragProgress = Math.min(1, Math.abs(dragX) / 140);

  return (
    <div className="space-y-6">
      {/* Underlined Subcategory Heading + Desktop Slider Controls */}
      <div className="border-b border-[#E5E5E5] pb-3 flex items-baseline justify-between gap-4">
        <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-black border-b-2 border-black pb-3 -mb-[13px]">
          {subcategoryName}
        </h2>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#666666]">
            {items.length} {items.length === 1 ? 'design' : 'designs'}
          </span>

          {(canScrollLeft || canScrollRight) && (
            <div className="hidden md:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canScrollLeft}
                aria-label={`Scroll ${subcategoryName} left`}
                className="w-8 h-8 border border-[#E5E5E5] hover:border-black bg-white text-black flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canScrollRight}
                aria-label={`Scroll ${subcategoryName} right`}
                className="w-8 h-8 border border-[#E5E5E5] hover:border-black bg-white text-black flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE: Stacked Swipe Deck (GPU-composited back-to-front card promotion) */}
      <div className="md:hidden">
        <div
          className={`relative overflow-x-clip ${
            items.length > 2 ? 'pb-7' : items.length > 1 ? 'pb-4' : ''
          }`}
          style={{ touchAction: 'pan-y' }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* 3rd card faint depth layer */}
          {visibleThirdItem && (
            <div
              key={visibleThirdItem.id}
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-0 z-0 will-change-transform transition-all duration-200 ease-out"
              style={{
                transform: 'translate3d(0, 20px, 0) scale(0.90)',
                opacity: 0.35,
              }}
            >
              <div className="relative">
                <ProductCard
                  product={visibleThirdItem}
                  onQuickView={() => {}}
                  onAddToInquiryList={() => {}}
                />
                <div className="absolute inset-0 bg-[#E5E5E5]/70" />
              </div>
            </div>
          )}

          {/* 2nd card (Next item greyed-out underneath, rises forward on swipe) */}
          {visibleNextItem && (
            <div
              key={visibleNextItem.id}
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-0 z-10 will-change-transform"
              style={{
                transform: `translate3d(0, ${11 * (1 - dragProgress)}px, 0) scale(${
                  0.95 + 0.05 * dragProgress
                })`,
                opacity: 0.65 + 0.35 * dragProgress,
                transition: isDragging
                  ? 'none'
                  : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease',
              }}
            >
              <div className="relative grayscale">
                <ProductCard
                  product={visibleNextItem}
                  onQuickView={() => {}}
                  onAddToInquiryList={() => {}}
                />
                <div
                  className="absolute inset-0 bg-[#EAEAEA]/55 pointer-events-none"
                  style={{ opacity: 1 - dragProgress }}
                />
              </div>
            </div>
          )}

          {/* Active Front Card (keyed by item.id so promoted card rises in-place from back to front!) */}
          {currentItem && (
            <div
              key={currentItem.id}
              className="relative z-20 will-change-transform"
              style={{
                transform: `translate3d(${dragX}px, 0, 0) rotate(${dragX * 0.025}deg) scale(1)`,
                opacity: isDragging ? Math.max(0.45, 1 - Math.abs(dragX) / 280) : 1,
                transition: isDragging
                  ? 'none'
                  : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease',
              }}
            >
              <ProductCard
                product={currentItem}
                highlighted={highlightedProductId === currentItem.id}
                onQuickView={onQuickView}
                onAddToInquiryList={onAddToInquiryList}
              />
            </div>
          )}

          {/* Exiting Top Card Overlay (flies off-screen in swipe direction and vanishes) */}
          {exitingCard && (
            <div
              key={`exit-${exitingCard.item.id}`}
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-0 z-30 will-change-transform"
              style={{
                transform: exitingCard.animateExit
                  ? `translate3d(${
                      exitingCard.direction === 'left' ? '-115%' : '115%'
                    }, 0, 0) rotate(${exitingCard.direction === 'left' ? '-7deg' : '7deg'})`
                  : `translate3d(${exitingCard.startX}px, 0, 0) rotate(${
                      exitingCard.startX * 0.025
                    }deg)`,
                opacity: exitingCard.animateExit ? 0 : 0.95,
                transition:
                  'transform 230ms cubic-bezier(0.22, 1, 0.36, 1), opacity 210ms ease-out',
              }}
            >
              <ProductCard
                product={exitingCard.item}
                onQuickView={() => {}}
                onAddToInquiryList={() => {}}
              />
            </div>
          )}
        </div>

        {/* Mobile Deck Controls & Swipe Hint */}
        {items.length > 1 && (
          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => triggerCardExit(-1, 'right', 0)}
              className="inline-flex items-center gap-1 border border-[#E5E5E5] hover:border-black px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-black"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>

            <span className="text-[10px] uppercase tracking-[0.16em] text-[#666666]">
              {activeIndex + 1} / {items.length} • Swipe to browse
            </span>

            <button
              type="button"
              onClick={() => triggerCardExit(1, 'left', 0)}
              className="inline-flex items-center gap-1 border border-black bg-black text-white px-3 py-1.5 text-[10px] uppercase tracking-[0.14em]"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* DESKTOP / TABLET: Smooth Horizontal Scroll-Snap Slider */}
      <div className="hidden md:block relative">
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar smooth-slider snap-x snap-mandatory pb-2"
        >
          {items.map((product) => (
            <div
              key={product.id}
              className="snap-start shrink-0 w-[47%] lg:w-[31.8%] flex flex-col"
            >
              <div className="h-full [&>article]:h-full">
                <ProductCard
                  product={product}
                  highlighted={highlightedProductId === product.id}
                  onQuickView={onQuickView}
                  onAddToInquiryList={onAddToInquiryList}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
