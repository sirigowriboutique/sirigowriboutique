import React, { useState } from 'react';
import { Clock, MessageCircle, Ruler, Scissors, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../types/boutique';
import { buildCustomStitchingWhatsAppUrl } from '../lib/whatsapp';

export const CustomStitchingSection: React.FC = () => {
  const [serviceType, setServiceType] = useState<string>('Normal Blouse (Starting ₹399)');
  const [occasionDate, setOccasionDate] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildCustomStitchingWhatsAppUrl({
      serviceType,
      occasionDate,
      customerName,
      customerPhone,
      notes,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="custom-services" className="bg-white border-b border-[#E5E5E5] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Starting Prices & Timelines */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#555555]">
                Transparent Starting Rates
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-black mt-2">
                Custom Stitching &amp; Aari Craft
              </h2>
              <p className="text-xs sm:text-sm text-[#444444] mt-3 leading-relaxed">
                Every garment is individually cut, lined, and finished in our Anekal workshop.
                Confirm exact embroidery complexity, fabric yardage, and fitting slots directly on
                WhatsApp or call.
              </p>
            </div>

            {/* Highlighted Price Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="border border-black p-5 sm:p-6 bg-white flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#555555]">
                    <Scissors className="w-3.5 h-3.5" />
                    <span>Tailoring Base Rate • ET 2–7 Days</span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-black mt-1">
                    Blouse Stitching
                  </h3>
                  <p className="text-xs text-[#555555] mt-1">
                    Normal Blouse from ₹399 • Pattern Blouse from ₹499
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#666666] block">
                    Starting at
                  </span>
                  <span className="font-editorial text-3xl font-semibold text-black">₹399</span>
                </div>
              </div>

              <div className="border border-black p-5 sm:p-6 bg-white flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#555555]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Hand Embroidery • ET 7–15 Days</span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-black mt-1">
                    Aari Work
                  </h3>
                  <p className="text-xs text-[#555555] mt-1">
                    Machine Embroidery from ₹599 • Aari Work from ₹1,499
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#666666] block">
                    Starting at
                  </span>
                  <span className="font-editorial text-3xl font-semibold text-black">₹1,499</span>
                </div>
              </div>
            </div>

            {/* Delivery Timelines */}
            <div className="border border-[#E5E5E5] p-5 bg-[#FAFAFA] space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-black font-medium">
                <Clock className="w-4 h-4 stroke-[1.5]" />
                <span>Estimated Completion Times (ET)</span>
              </div>
              <ul className="text-xs text-[#333333] space-y-2 leading-relaxed">
                <li className="flex justify-between border-b border-[#EAEAEA] pb-1.5">
                  <span>ZigZag &amp; Fall / Kuchhu</span>
                  <span className="font-medium text-black">1 – 7 Days</span>
                </li>
                <li className="flex justify-between border-b border-[#EAEAEA] pb-1.5">
                  <span>Kids Wear, Blouses, Lehenga, Gowns &amp; Chudidars</span>
                  <span className="font-medium text-black">2 – 7 Days</span>
                </li>
                <li className="flex justify-between">
                  <span>Machine Embroidery &amp; Aari Work</span>
                  <span className="font-medium text-black">7 – 15 Days</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Quick Custom-Stitching / Measurement WhatsApp Inquiry Form */}
          <div className="lg:col-span-7 border border-[#E5E5E5] bg-white p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-2.5 mb-2">
              <Ruler className="w-4 h-4 text-black stroke-[1.5]" />
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#555555]">
                Instant Measurement &amp; Quote Request
              </span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-black mb-6">
              Book Custom Stitching via WhatsApp
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cs-service"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1.5"
                  >
                    Service / Outfit Type
                  </label>
                  <select
                    id="cs-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full h-11 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none bg-white text-black"
                  >
                    <option value="Normal Blouse (Starting ₹399)">
                      Normal Blouse (Starting ₹399)
                    </option>
                    <option value="Pattern Blouse (Starting ₹499)">
                      Pattern Blouse (Starting ₹499)
                    </option>
                    <option value="Aari Work (Starting ₹1,499)">
                      Aari Work (Starting ₹1,499)
                    </option>
                    <option value="Machine Embroidery (Starting ₹599)">
                      Machine Embroidery (Starting ₹599)
                    </option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cs-date"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1.5"
                  >
                    Occasion / Needed By Date
                  </label>
                  <input
                    id="cs-date"
                    type="date"
                    value={occasionDate}
                    onChange={(e) => setOccasionDate(e.target.value)}
                    className="w-full h-11 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cs-name"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="cs-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Divya"
                    className="w-full h-11 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cs-phone"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1.5"
                  >
                    Phone Number (for Call Back)
                  </label>
                  <input
                    id="cs-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g., +91 98..."
                    className="w-full h-11 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cs-notes"
                  className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1.5"
                >
                  Design, Sleeve, Neckline or Measurement Details
                </label>
                <textarea
                  id="cs-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share chest/waist measurements, elbow sleeve preference, padded/boat neck, or Aari work budget..."
                  className="w-full p-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-black text-white py-4 px-6 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#222222] transition-colors"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.7]" />
                <span>Send Custom Stitching Inquiry on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
