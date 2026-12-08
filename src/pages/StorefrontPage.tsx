import React, { useState } from 'react';
import { useBoutiqueStore } from '../hooks/useBoutiqueStore';
import { AnnouncementAndHeader } from '../components/AnnouncementAndHeader';
import { HeroSection } from '../components/HeroSection';
import { SpecialOfferBannerSection } from '../components/SpecialOfferBannerSection';
import { TopSpecialtiesSection } from '../components/TopSpecialtiesSection';
import { CustomStitchingSection } from '../components/CustomStitchingSection';
import { MakingProcessSection } from '../components/MakingProcessSection';
import { VisitAndFooterSection } from '../components/VisitAndFooterSection';
import { InquiryDrawer } from '../components/InquiryDrawer';

export const StorefrontPage: React.FC = () => {
  const {
    inquiryCart,
    totalInquiryCount,
    updateCartItemQuantity,
    removeFromInquiryCart,
    clearInquiryCart,
  } = useBoutiqueStore({ fetchCatalog: false });

  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <AnnouncementAndHeader
        inquiryCount={totalInquiryCount}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main>
        <HeroSection />
        <SpecialOfferBannerSection />
        <TopSpecialtiesSection />
        <CustomStitchingSection />
        <MakingProcessSection />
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
};
