import React, { useState } from 'react';
import { ChevronRight, Lock, Menu, ShoppingBag, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { SECTION_SLUGS } from '../types/boutique';
import { getLogoAsset } from '../lib/mediaRegistry';

interface AnnouncementAndHeaderProps {
  inquiryCount: number;
  onOpenDrawer: () => void;
}

export const AnnouncementAndHeader: React.FC<AnnouncementAndHeaderProps> = ({
  inquiryCount,
  onOpenDrawer,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const logo = getLogoAsset();

  return (
    <>
      {/* Top Announcement Bar (Right-to-Left Marquee) */}
      <div className="bg-black text-white text-[11px] sm:text-xs tracking-[0.08em] py-2.5 overflow-hidden font-normal">
        <div className="animate-marquee-rtl whitespace-nowrap">
          <span className="inline-flex items-center gap-6 px-6">
            <span>Blouse Stitching from ₹399 • Aari Work from ₹1,499 • Open Mon–Sat 9 AM – 8 PM</span>
            <span className="text-white/50">|</span>
            <span className="font-semibold uppercase tracking-[0.12em]">
              ★ Special Offer: Stitch 5 Blouses &amp; Get the 6th Blouse Stitching FREE of Cost!
            </span>
          </span>
          <span className="inline-flex items-center gap-6 px-6" aria-hidden="true">
            <span>Blouse Stitching from ₹399 • Aari Work from ₹1,499 • Open Mon–Sat 9 AM – 8 PM</span>
            <span className="text-white/50">|</span>
            <span className="font-semibold uppercase tracking-[0.12em]">
              ★ Special Offer: Stitch 5 Blouses &amp; Get the 6th Blouse Stitching FREE of Cost!
            </span>
          </span>
        </div>
      </div>

      {/* Sticky White Header: Clean 3-Line Menu + Un-squeezed Logo + Inquiry List */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Left: 3-Line Sidebar Toggle + Full Brand Logo (never squeezed) */}
          <div className="flex items-center gap-3.5 sm:gap-5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open category sidebar menu"
              className="p-2.5 border border-[#E5E5E5] hover:border-black text-black hover:bg-[#F7F7F7] transition-colors inline-flex items-center gap-2 shrink-0"
            >
              <Menu className="w-5 h-5 stroke-[1.6]" />
              <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em] font-medium pr-0.5">
                Menu
              </span>
            </button>

            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3 shrink-0 group"
            >
              {logo ? (
                <img
                  src={logo.url}
                  alt="Siri Gowri Boutique Logo"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-[#E5E5E5] shrink-0"
                />
              ) : (
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-black flex items-center justify-center font-editorial text-lg font-semibold shrink-0">
                  SG
                </div>
              )}
              <div className="whitespace-nowrap">
                <span className="font-editorial text-lg sm:text-2xl font-semibold tracking-tight text-black block leading-none">
                  Siri Gowri Boutique
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#555555] block mt-1">
                  Anekal • Bespoke Studio
                </span>
              </div>
            </Link>
          </div>

          {/* Right: Inquiry Bag */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label={`Open Inquiry List with ${inquiryCount} items`}
              className="relative flex items-center gap-2 border border-black px-3 sm:px-4 py-2 text-xs uppercase tracking-[0.14em] text-black hover:bg-black hover:text-white transition-colors whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
              <span className="hidden sm:inline">Inquiry List</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 text-[11px] font-semibold bg-black text-white rounded-full">
                {inquiryCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out 3-Line Navigation Sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Boutique Sections Sidebar"
        >
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-80 sm:w-96 max-w-[88vw] bg-white h-full z-10 flex flex-col justify-between border-r border-[#E5E5E5] overflow-y-auto">
            <div>
              {/* Sidebar Top */}
              <div className="px-6 py-5 border-b border-[#E5E5E5] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {logo && (
                    <img
                      src={logo.url}
                      alt="Siri Gowri Boutique"
                      className="w-9 h-9 rounded-full object-cover border border-[#E5E5E5]"
                    />
                  )}
                  <div>
                    <span className="font-editorial text-xl font-semibold text-black block leading-none">
                      Siri Gowri Boutique
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#666666]">
                      Collections &amp; Services
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close sidebar"
                  className="p-2 border border-[#E5E5E5] hover:border-black text-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Designated Section Links */}
              <nav className="px-4 py-5 space-y-1" aria-label="Sidebar Section List">
                {SECTION_SLUGS.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.slug}
                      to={item.path}
                      onClick={() => {
                        setSidebarOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`flex items-center justify-between px-4 py-3.5 text-xs uppercase tracking-[0.18em] border transition-colors ${
                        isActive
                          ? 'bg-black text-white border-black font-semibold'
                          : 'bg-white text-[#111111] border-transparent hover:border-[#E5E5E5] hover:bg-[#FAFAFA]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight
                        className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#888888]'}`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Sidebar Footer */}
            <div className="p-6 border-t border-[#E5E5E5] bg-[#FAFAFA] space-y-4">
              <div className="text-xs text-[#444444] space-y-1">
                <p className="uppercase tracking-[0.16em] text-black font-medium text-[11px]">
                  Store Timings (Anekal)
                </p>
                <p>Mon – Sat: 9:00 AM – 8:00 PM</p>
                <p>Sunday: 1:00 PM – 5:00 PM</p>
              </div>

              <Link
                to="/admin"
                onClick={() => setSidebarOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 border border-black bg-white text-black py-2.5 px-4 text-[11px] uppercase tracking-[0.16em] hover:bg-black hover:text-white transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin Login</span>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
