import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Instagram, Sparkles } from 'lucide-react';
import { getMakingProcessAssets, getShopAssets } from '../lib/mediaRegistry';
import { INSTAGRAM_URL } from '../lib/whatsapp';
import { DiscoveredMediaAsset } from '../types/boutique';
import { MediaFrame } from './MediaFrame';

interface LazyReelCardProps {
  video: DiscoveredMediaAsset;
}

const LazyReelCard: React.FC<LazyReelCardProps> = ({ video }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          setShouldLoad(true);
          const vid = videoRef.current;
          if (vid && vid.paused) {
            vid.muted = true;
            vid.play().catch(() => {});
          }
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !shouldLoad) return;

    vid.defaultMuted = true;
    vid.muted = true;
    vid.volume = 0;

    const tryPlay = () => {
      vid.muted = true;
      vid.volume = 0;
      if (vid.paused) {
        vid.play().catch(() => {});
      }
    };

    tryPlay();
    vid.addEventListener('canplay', tryPlay);
    return () => {
      vid.removeEventListener('canplay', tryPlay);
    };
  }, [shouldLoad, video.url]);

  return (
    <div
      ref={containerRef}
      className="snap-start shrink-0 w-[72%] sm:w-[44%] md:w-[30%] lg:w-[22.5%] rounded-2xl overflow-hidden bg-[#111111]"
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#111111]">
        {shouldLoad ? (
          <video
            ref={videoRef}
            src={video.url}
            autoPlay
            muted
            playsInline
            loop
            preload="auto"
            disablePictureInPicture
            controls={false}
            onVolumeChange={(e) => {
              const target = e.currentTarget;
              if (!target.muted || target.volume !== 0) {
                target.muted = true;
                target.volume = 0;
              }
            }}
            className="w-full h-full object-cover pointer-events-none select-none"
          />
        ) : (
          <div className="w-full h-full bg-[#F3F3F3] animate-pulse" />
        )}
      </div>
    </div>
  );
};

export const MakingProcessSection: React.FC = () => {
  const { images, videos } = getMakingProcessAssets();
  const shopPhotos = getShopAssets();

  const studioShowcase = [
    ...images,
    ...shopPhotos.filter((s) => s.filename.includes('entrance')),
  ].slice(0, 4);

  const reels = videos;
  const reelsTrackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateReelButtons = useCallback(() => {
    const el = reelsTrackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(maxScroll > 8 && el.scrollLeft < maxScroll - 8);
  }, []);

  useEffect(() => {
    const el = reelsTrackRef.current;
    if (!el) return;
    updateReelButtons();
    const onScroll = () => updateReelButtons();
    el.addEventListener('scroll', onScroll, { passive: true });
    const observer = new ResizeObserver(() => updateReelButtons());
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [reels.length, updateReelButtons]);

  const scrollReels = (direction: -1 | 1) => {
    const el = reelsTrackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.max(260, el.clientWidth * 0.7),
      behavior: 'smooth',
    });
  };

  return (
    <section id="making-process" className="bg-white border-b border-[#E5E5E5] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#555555]">
              Behind The Seams
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-black mt-2">
              Making Process &amp; Studio Reels
            </h2>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-black px-5 py-3 text-xs uppercase tracking-[0.16em] text-black hover:bg-black hover:text-white transition-colors self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4 stroke-[1.5]" />
            <span>Follow @sirigowriboutique</span>
          </a>
        </div>

        {/* Studio Photos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {studioShowcase.map((asset, idx) => (
            <div
              key={asset.key}
              className={`border border-[#E5E5E5] bg-white p-2 flex flex-col ${
                idx === 0 ? 'md:col-span-6' : 'md:col-span-3'
              }`}
            >
              <MediaFrame
                src={asset.key}
                alt={`Siri Gowri Boutique craft studio — ${asset.filename}`}
                className="aspect-[4/3] max-h-[210px] sm:max-h-[260px] md:max-h-none md:aspect-auto md:h-[340px] lg:h-[400px] md:flex-1 w-full"
                fallbackLabel="Studio Craft Photo"
              />
              <div className="pt-3 px-1 pb-1 flex items-center justify-between gap-2 text-[11px] text-[#444444]">
                <span className="uppercase tracking-[0.14em] text-black font-medium">
                  {idx === 0
                    ? 'Anekal Tailoring Desk & Workshop'
                    : idx === 1
                    ? 'Finished Custom Blouses'
                    : 'Studio Display & Fittings'}
                </span>
                <span className="text-[10px] text-[#777777] shrink-0">Real Studio</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated 5–6 Mobile-Friendly Vertical Reels Strip */}
        <div className="pt-6 border-t border-[#E5E5E5] space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                Aari Work • Embroidery • Stitching Reels
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-black mt-1">
                Craft in Motion
              </h3>
            </div>

            {reels.length > 0 && (canScrollLeft || canScrollRight) && (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollReels(-1)}
                  disabled={!canScrollLeft}
                  aria-label="Previous reels"
                  className="w-8 h-8 border border-[#E5E5E5] hover:border-black bg-white text-black flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReels(1)}
                  disabled={!canScrollRight}
                  aria-label="Next reels"
                  className="w-8 h-8 border border-[#E5E5E5] hover:border-black bg-white text-black flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>
            )}
          </div>

          {reels.length > 0 ? (
            <div>
              <div
                ref={reelsTrackRef}
                className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar smooth-slider snap-x snap-mandatory pb-2"
              >
                {reels.map((vid) => (
                  <LazyReelCard key={vid.key} video={vid} />
                ))}
              </div>
              {canScrollRight && (
                <p className="sm:hidden text-[10px] uppercase tracking-[0.16em] text-[#777777] mt-2 text-right">
                  Swipe sideways for more reels →
                </p>
              )}
            </div>
          ) : (
            <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#555555]">
                  <Film className="w-3.5 h-3.5 text-black" />
                  <span>Reels Showcase Ready (Up to 6 MP4s)</span>
                </div>
                <h4 className="font-editorial text-2xl font-medium text-black">
                  Hand Aari &amp; Machine Embroidery in Action
                </h4>
                <p className="text-xs text-[#555555] leading-relaxed">
                  Drop 5–6 compressed vertical <code>.mp4</code> reels (720p, under 15–20s, 2–4 MB
                  each) into <code>media/making-process/</code> to show them here automatically as a
                  smooth mobile swipe strip. Until then, visitors can watch your latest reels on
                  Instagram.
                </p>
              </div>

              <div className="shrink-0 space-y-2">
                <div className="flex items-center gap-2 text-[11px] text-[#333333]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>@sirigowriboutique</span>
                </div>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-black text-white py-3 px-5 text-[11px] uppercase tracking-[0.16em] hover:bg-[#222222] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Watch Reels on Instagram</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
