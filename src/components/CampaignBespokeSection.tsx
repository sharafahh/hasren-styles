import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CAMPAIGN_PORTRAIT_IMAGE } from '../data/mockData';

interface CampaignBespokeSectionProps {
  onShopCampaign: () => void;
  onRequestCustomLook: () => void;
}

export const CampaignBespokeSection: React.FC<CampaignBespokeSectionProps> = ({
  onShopCampaign,
  onRequestCustomLook,
}) => {
  return (
    <section className="w-full py-16 sm:py-24 bg-[#FAF8F5] border-t border-[#EFE9E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Full-Height Portrait Editorial Photography */}
          <div className="lg:col-span-6 overflow-hidden">
            <div className="relative aspect-3/4 sm:aspect-4/5 lg:aspect-3/4 w-full bg-[#1C1B1F] shadow-sm overflow-hidden group">
              <img
                src={CAMPAIGN_PORTRAIT_IMAGE}
                alt="Made for the Moment Nocturne Capsule"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 pointer-events-none" />
              <div className="absolute bottom-4 left-4 text-white/70 text-[10px] tracking-[0.25em] font-mono uppercase">
                NOCTURNE COUTURE CAPSULE &bull; HASREN
              </div>
            </div>
          </div>

          {/* Right Column: Stacked Editorial Narrative & Bespoke Studio */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-12 lg:pl-4">
            
            {/* 1. Campaign Block */}
            <div className="flex flex-col items-start">
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#9E7D69] font-medium mb-2">
                CAMPAIGN
              </span>
              <h2
                id="campaign-moment-heading"
                className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-[0.1em] font-light text-[#2C2420] uppercase leading-tight mb-4"
              >
                MADE FOR THE <br />
                MOMENT
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#5A4D45] font-light leading-[1.75] max-w-lg mb-6">
                Discover our latest capsule collection designed for unforgettable evenings. A study in texture, shadow, and exquisite detailing.
              </p>
              <button
                id="campaign-shop-the-edit-btn"
                type="button"
                onClick={onShopCampaign}
                className="px-8 py-3.5 bg-[#8C6B58] hover:bg-[#785947] text-[#FAF8F5] text-[11px] sm:text-[12px] tracking-[0.24em] uppercase font-medium shadow-sm transition-all duration-200"
              >
                SHOP THE EDIT
              </button>
            </div>

            {/* Subtle Divider */}
            <div className="w-full h-[1px] bg-[#E8E1D9]" />

            {/* 2. Bespoke Services Block */}
            <div className="flex flex-col items-start">
              <div className="flex items-center space-x-2 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#9E7D69]" />
                <span className="text-[11px] tracking-[0.3em] uppercase text-[#9E7D69] font-medium">
                  BESPOKE SERVICES
                </span>
              </div>
              <h2
                id="bespoke-services-heading"
                className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-[0.08em] font-light text-[#2C2420] uppercase leading-tight mb-4"
              >
                MADE A LITTLE MORE <br />
                YOU
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#5A4D45] font-light leading-[1.75] max-w-lg mb-6">
                Work closely with our design team to customize silhouettes, select fabrics, and tailor details that reflect your personal aesthetic.
              </p>
              <button
                id="request-custom-look-btn"
                type="button"
                onClick={onRequestCustomLook}
                className="group inline-flex items-center space-x-2 text-[12px] sm:text-[13px] tracking-[0.22em] uppercase font-medium text-[#2C2420] hover:text-[#9E7D69] transition-colors py-1 border-b border-[#2C2420] hover:border-[#9E7D69]"
              >
                <span>REQUEST A CUSTOM LOOK</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-200" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
