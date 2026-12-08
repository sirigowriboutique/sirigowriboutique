import React from 'react';
import { Clock, ExternalLink, Instagram, Lock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getLogoAsset, getShopAssets } from '../lib/mediaRegistry';
import {
  BOUTIQUE_PHONE_DISPLAY,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  SHOP_ADDRESS,
  buildWhatsAppLink,
} from '../lib/whatsapp';
import { MediaFrame } from './MediaFrame';

export const VisitAndFooterSection: React.FC = () => {
  const logo = getLogoAsset();
  const shopAssets = getShopAssets();
  const storefrontPhoto =
    shopAssets.find((s) => s.filename.includes('storefront'))?.key ||
    shopAssets[0]?.key;

  const visitWhatsApp = buildWhatsAppLink(
    'Hello Siri Gowri Boutique! I would like directions or to book a visit to your Anekal boutique.'
  );

  return (
    <>
      {/* Store Visit, Timings & Inquiry Block */}
      <section id="visit" className="bg-white border-b border-[#E5E5E5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#555555]">
              Visit Our Atelier
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-black mt-2">
              Store Visit, Timings &amp; Inquiry
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Address, Timings & Direct Contact */}
            <div className="lg:col-span-6 border border-[#E5E5E5] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-black shrink-0 mt-0.5 stroke-[1.5]" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#666666]">
                      Boutique Address
                    </p>
                    <p className="text-sm sm:text-base text-black font-medium mt-1 leading-relaxed">
                      {SHOP_ADDRESS}
                    </p>
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-black underline underline-offset-4 mt-2 hover:text-[#444444]"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#F0F0F0] pt-5">
                  <Clock className="w-5 h-5 text-black shrink-0 mt-0.5 stroke-[1.5]" />
                  <div className="w-full">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#666666]">
                      Opening &amp; Closing Timings
                    </p>
                    <div className="mt-2 space-y-1.5 text-sm text-[#111111]">
                      <div className="flex justify-between gap-4">
                        <span>Monday to Saturday</span>
                        <span className="font-medium text-black">9:00 AM – 8:00 PM</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span>Sunday</span>
                        <span className="font-medium text-black">1:00 PM – 5:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#F0F0F0] pt-5">
                  <Phone className="w-5 h-5 text-black shrink-0 mt-0.5 stroke-[1.5]" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#666666]">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href="tel:+919916026326"
                      className="text-base font-medium text-black hover:underline block mt-1"
                    >
                      {BOUTIQUE_PHONE_DISPLAY}
                    </a>
                    <p className="text-xs text-[#666666] mt-0.5">
                      Call or message us for fittings, fabrics &amp; status updates
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E5E5E5]">
                <a
                  href={visitWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-black text-white py-3.5 px-5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222222] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Boutique</span>
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-black bg-white text-black py-3.5 px-5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-black hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram Page</span>
                </a>
              </div>
            </div>

            {/* Google Map + Storefront Photo */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Verified Google Maps Card */}
              <div className="border border-[#E5E5E5] bg-white p-2 flex flex-col justify-between min-h-[300px]">
                <div className="relative flex-1 min-h-[220px] bg-[#FAFAFA] border border-[#E5E5E5] overflow-hidden">
                  <iframe
                    title="Siri Gowri Boutique on Google Maps"
                    src="https://www.google.com/maps?q=Siri+Gowri+Boutique,+Thimmaraya+Swamy+Temple+Main+Road,+Anekal+562106&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full min-h-[220px] border-0"
                    allowFullScreen
                  />
                </div>

                <div className="pt-3 px-1 space-y-2">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#444444]">
                    <span className="inline-flex items-center gap-1.5 text-black font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Verified Location</span>
                    </span>
                    <span>Anekal</span>
                  </div>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 bg-black text-white py-2.5 px-4 text-[11px] uppercase tracking-[0.15em] hover:bg-[#222222] transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Get Directions on Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Real Boutique Storefront Photo */}
              <div className="border border-[#E5E5E5] bg-white p-2 flex flex-col justify-between">
                <MediaFrame
                  src={storefrontPhoto}
                  alt="Siri Gowri Boutique storefront in Anekal"
                  className="aspect-[4/3] max-h-[230px] sm:aspect-[3/4] sm:max-h-none w-full flex-1"
                  fallbackLabel="Storefront Photo"
                />
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#444444] pt-2.5 px-1">
                  Siri Gowri Boutique • Anekal Main Road
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="bg-white py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#E5E5E5]">
            <div className="flex items-center gap-4">
              {logo ? (
                <img
                  src={logo.url}
                  alt="Siri Gowri Boutique Logo"
                  className="w-14 h-14 rounded-full object-cover border border-[#E5E5E5]"
                />
              ) : (
                <div className="w-14 h-14 rounded-full border border-black flex items-center justify-center font-editorial text-xl">
                  SG
                </div>
              )}
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-black">
                  Siri Gowri Boutique
                </h3>
                <p className="text-xs text-[#555555] mt-0.5 max-w-md">
                  Custom Bridal Blouses, Custom Stitching, Machine Embroidery, Aari Work, Saree
                  Kuchhu &amp; Saree Prepleeting.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.14em]">
              <Link to="/" className="text-[#333333] hover:text-black">
                Home
              </Link>
              <Link to="/section/combopacks" className="text-[#333333] hover:text-black">
                Combopacks
              </Link>
              <Link to="/section/kids-wear" className="text-[#333333] hover:text-black">
                Kids Wear
              </Link>
              <Link to="/section/blouses" className="text-[#333333] hover:text-black">
                Blouses
              </Link>
              <Link to="/section/designer-work" className="text-[#333333] hover:text-black">
                Designer Work
              </Link>
              <Link to="/section/lehenga" className="text-[#333333] hover:text-black">
                Lehenga
              </Link>
              <Link to="/section/bridal-customize" className="text-[#333333] hover:text-black">
                Bridal Customize
              </Link>
              <Link to="/section/contact" className="text-[#333333] hover:text-black">
                Contact
              </Link>
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 text-[#555555] hover:text-black border border-[#E5E5E5] px-3 py-1.5"
              >
                <Lock className="w-3 h-3" />
                <span>Admin Login</span>
              </Link>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#666666]">
            <p>© {new Date().getFullYear()} Siri Gowri Boutique, Anekal. All rights reserved.</p>
            <p>Orders &amp; measurements confirmed via WhatsApp ({BOUTIQUE_PHONE_DISPLAY})</p>
          </div>
        </div>
      </footer>
    </>
  );
};
