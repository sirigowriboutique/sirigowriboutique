import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { getHeroAssets, getShopAssets } from '../lib/mediaRegistry';
import { buildWhatsAppLink } from '../lib/whatsapp';
import { MediaFrame } from './MediaFrame';

export const HeroSection: React.FC = () => {
  const heroAssets = getHeroAssets();
  const shopAssets = getShopAssets();

  const primaryHero = heroAssets[0]?.key || 'media/hero/hero-bridal.jpg';
  const secondaryStudio =
    shopAssets.find((s) => s.filename.includes('entrance'))?.key ||
    'media/products/custom-blouses-collection.jpeg';

  const generalWhatsAppUrl = buildWhatsAppLink(
    'Hello Siri Gowri Boutique! I visited your website and would like to inquire about custom stitching / bridal designs.'
  );

  return (
    <section id="top" className="bg-white border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2.5 border border-[#E5E5E5] px-3.5 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-black" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#333333] font-medium">
                Bespoke Indian Wear • Anekal
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[64px] font-medium tracking-[-0.02em] text-black leading-[1.03]">
                Siri Gowri Boutique
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-[#222222] leading-relaxed max-w-xl font-normal">
                Custom Bridal Blouses, Custom Stitching &amp; Machine Embroidery &amp; Aariwork |
                Saree Kuchhu &amp; Saree Prepleeting
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <a
                href="#specialties"
                className="inline-flex items-center justify-center gap-2.5 bg-black text-white px-7 py-4 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#222222] transition-colors"
              >
                <span>Browse Designs</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </a>

              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white text-black border border-black px-7 py-4 text-xs uppercase tracking-[0.18em] font-medium hover:bg-black hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.5]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Minimal Editorial Key Specs */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E5E5E5]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#666666]">
                  Blouse Stitching
                </p>
                <p className="font-editorial text-xl sm:text-2xl font-semibold text-black mt-0.5">
                  From ₹399
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#666666]">
                  Aari Work
                </p>
                <p className="font-editorial text-xl sm:text-2xl font-semibold text-black mt-0.5">
                  From ₹1,499
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#666666]">
                  Turnaround
                </p>
                <p className="font-editorial text-xl sm:text-2xl font-semibold text-black mt-0.5">
                  2–15 Days
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Lookbook Visual Column */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end">
              <div className="col-span-8">
                <div className="border border-[#E5E5E5] p-1.5 bg-white">
                  <MediaFrame
                    src={primaryHero}
                    alt="Siri Gowri Boutique custom bridal blouse and silk saree lookbook"
                    className="aspect-[4/3] max-h-[250px] sm:max-h-[340px] lg:aspect-[3/4] lg:max-h-none w-full"
                    fallbackLabel="Bridal Lookbook Hero"
                  />
                </div>
              </div>
              <div className="col-span-4 space-y-3">
                <div className="border border-[#E5E5E5] p-1.5 bg-white">
                  <MediaFrame
                    src={secondaryStudio}
                    alt="Siri Gowri Boutique studio showcase in Anekal"
                    className="aspect-[4/3] max-h-[150px] sm:max-h-[220px] lg:aspect-[3/4] lg:max-h-none w-full"
                    fallbackLabel="Studio Preview"
                  />
                </div>
                <div className="border border-[#E5E5E5] p-3 bg-white">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#666666]">
                    How Ordering Works
                  </p>
                  <p className="text-xs text-[#111111] mt-1 leading-relaxed">
                    Use the 3-line menu to explore sections and inquire directly via WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
