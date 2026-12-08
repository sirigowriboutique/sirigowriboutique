import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { TOP_SPECIALTIES } from '../data/catalog';
import { BoutiqueCategory } from '../types/boutique';
import { MediaFrame } from './MediaFrame';

interface TopSpecialtiesSectionProps {
  onSelectCategory?: (category: BoutiqueCategory) => void;
}

export const TopSpecialtiesSection: React.FC<TopSpecialtiesSectionProps> = ({
  onSelectCategory,
}) => {
  const navigate = useNavigate();

  const handleSpecialtyClick = (spec: (typeof TOP_SPECIALTIES)[number]) => {
    if (spec.sectionPath) {
      navigate(spec.sectionPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    onSelectCategory?.(spec.filterCategory);
  };

  return (
    <section id="specialties" className="bg-white border-b border-[#E5E5E5] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#555555]">
              Curated Expertise
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-black mt-2">
              Top 5 Signature Specialties
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#444444] max-w-md leading-relaxed">
            Select any specialty to open its dedicated collection layout, check starting rates &amp;
            estimated completion time, and inquire on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {TOP_SPECIALTIES.map((spec, index) => (
            <button
              key={spec.id}
              type="button"
              onClick={() => handleSpecialtyClick(spec)}
              className={`group text-left border border-[#E5E5E5] bg-white hover:border-black transition-colors flex flex-col ${
                index === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="relative w-full overflow-hidden">
                <MediaFrame
                  src={spec.image}
                  alt={spec.label}
                  className="aspect-[4/3] max-h-[180px] sm:max-h-[220px] lg:aspect-[3/4] lg:max-h-none w-full"
                  imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  fallbackLabel={spec.label}
                />
                <span className="absolute top-2.5 left-2.5 bg-white/95 border border-[#E5E5E5] px-2 py-0.5 text-[10px] tracking-[0.16em] uppercase text-black">
                  0{index + 1}
                </span>
              </div>

              <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-editorial text-lg sm:text-xl font-medium text-black leading-snug">
                      {spec.label}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-black shrink-0 mt-1 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <p className="text-xs text-[#555555] mt-1 leading-relaxed">{spec.subtitle}</p>
                </div>
                <div className="pt-2 border-t border-[#F0F0F0] flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-black font-medium">
                  <span>{spec.startingAt}</span>
                  <span className="underline underline-offset-4">Open</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
