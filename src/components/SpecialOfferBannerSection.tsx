import React from 'react';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsAppLink } from '../lib/whatsapp';

export const SpecialOfferBannerSection: React.FC = () => {
  const offerWhatsAppUrl = buildWhatsAppLink(
    'Hello Siri Gowri Boutique! I saw your Special Offer (Stitch 5 Blouses & Get the 6th Blouse Stitching FREE) and would like to book.'
  );

  return (
    <section
      id="special-offer"
      className="bg-[#111111] text-white border-b border-[#2A2A2A] py-8 sm:py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-white/25 bg-[#181818] p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-white/30 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Special Studio Offer • Blouse Stitching Deal</span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-medium text-white leading-tight">
              Stitch 5 Blouses &amp; Get the 6th Blouse Stitching FREE
            </h2>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Bring 5 blouses for stitching at Siri Gowri Boutique, Anekal, and get your 6th blouse
              stitching completely free of cost. Ideal for weddings, festivals, and wardrobe
              refreshes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={offerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#EFEFEF] transition-colors"
            >
              <MessageCircle className="w-4 h-4 stroke-[1.7]" />
              <span>Claim Offer on WhatsApp</span>
            </a>

            <Link
              to="/section/blouses"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-2 border border-white/40 text-white px-5 py-3.5 text-xs uppercase tracking-[0.16em] hover:bg-white hover:text-black transition-colors"
            >
              <span>View Blouses</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
