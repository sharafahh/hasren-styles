import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowDown } from 'lucide-react';
import { HERO_IMAGE } from '../data/mockData';

interface HeroSectionProps {
  onShopClick: () => void;
  onCustomizationClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopClick,
  onCustomizationClick,
}) => {
  return (
    <section className="relative w-full h-[85vh] sm:h-[90vh] max-h-[920px] min-h-[600px] overflow-hidden flex items-center justify-center bg-[#2C2420]">
      {/* Editorial Background Image with Palace Architecture */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Hasren Styles Royal Couture Collection"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Subtle tonal gradient overlays for optimal luxury contrast & legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/35" />
        <div className="absolute inset-0 bg-[#382618]/15 mix-blend-multiply" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-[#FAF8F5] flex flex-col items-center">
        {/* Animated Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <span className="text-[11px] sm:text-[13px] tracking-[0.35em] text-[#FAF8F5]/90 uppercase font-light mb-3">
            THE ROYAL HERITAGE EDIT
          </span>
          <h1
            id="hero-main-title"
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.14em] font-normal leading-[1.08] uppercase text-[#FFFFFF] drop-shadow-sm max-w-3xl"
          >
            DRESSED TO BE <br />
            REMEMBERED
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 sm:mt-6 text-[14px] sm:text-[17px] md:text-[19px] tracking-[0.06em] text-[#FAF8F5]/95 font-serif italic max-w-xl text-center leading-relaxed"
        >
          Timeless silhouettes, thoughtfully crafted for the moments that matter.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full sm:w-auto"
        >
          <button
            id="hero-shop-collection-btn"
            type="button"
            onClick={onShopClick}
            className="w-full sm:w-auto min-w-[200px] px-8 py-3.5 sm:py-4 bg-[#8C6B58] hover:bg-[#785947] text-[#FAF8F5] text-[11.5px] sm:text-[12.5px] tracking-[0.24em] uppercase font-medium shadow-md transition-all duration-300 transform hover:-translate-y-0.5 border border-[#8C6B58]"
          >
            SHOP COLLECTION
          </button>

          <button
            id="hero-explore-customization-btn"
            type="button"
            onClick={onCustomizationClick}
            className="w-full sm:w-auto min-w-[200px] px-8 py-3.5 sm:py-4 bg-black/20 hover:bg-black/40 text-[#FAF8F5] text-[11.5px] sm:text-[12.5px] tracking-[0.24em] uppercase font-medium backdrop-blur-md border border-[#FAF8F5]/50 hover:border-[#FAF8F5] transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E8DEC8]" />
            <span>EXPLORE CUSTOMIZATION</span>
          </button>
        </motion.div>
      </div>

      {/* Down scroll hint */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-[#FAF8F5]/60 hover:text-[#FAF8F5] transition-colors cursor-pointer flex flex-col items-center">
        <button
          onClick={onShopClick}
          className="flex flex-col items-center group text-[10px] tracking-[0.2em] uppercase font-light"
        >
          <span className="mb-1 opacity-80 group-hover:opacity-100">SCROLL</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
};
