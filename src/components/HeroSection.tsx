import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowDown, ChevronLeft, ChevronRight, Eye, Sparkle } from 'lucide-react';
import { HERO_SLIDES, HERO_IMAGE, HERO_IMAGE_2 } from '../data/mockData';

interface HeroSectionProps {
  onShopClick: () => void;
  onCustomizationClick: () => void;
  onQuickViewProduct?: (productId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopClick,
  onCustomizationClick,
  onQuickViewProduct,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const activeSlide = HERO_SLIDES[currentSlideIndex] || HERO_SLIDES[0];

  const handleNextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const handlePrevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // Automatic slideshow progression every 6.5 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      handleNextSlide();
    }, 6500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, handleNextSlide]);

  return (
    <section 
      className="relative w-full h-[88vh] sm:h-[92vh] max-h-[960px] min-h-[640px] overflow-hidden flex items-center justify-center bg-[#1E1715]"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
      aria-label="Hasren Styles Hero Dashboard"
    >
      {/* Background Image Carousel with Smooth Crossfade */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={activeSlide.image}
              alt={`Hasren Styles Couture - ${activeSlide.title}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top sm:object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Sophisticated Luxury Gradient Overlays for High Legibility & Warm Tone */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#140D0A]/85 via-[#1E1715]/40 to-[#140D0A]/50 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />
        <div className="absolute inset-0 bg-[#351C2C]/10 mix-blend-color pointer-events-none" />
      </div>

      {/* Top Floating Badge */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-10 pointer-events-none">
        <div className="flex items-center space-x-2 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-[#FAF8F5]/20 text-[#FAF8F5] text-[10px] sm:text-[11px] tracking-[0.3em] uppercase font-light">
          <Sparkle className="w-3 h-3 text-[#D4AF37]" />
          <span>HASREN ATELIER &bull; AUTUMN / WINTER 2026</span>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-[#FAF8F5] flex flex-col items-center mt-6">
        
        {/* Animated Slide Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${activeSlide.id}`}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <span className="text-[11px] sm:text-[13px] tracking-[0.35em] text-[#FAF8F5]/90 uppercase font-light mb-3 sm:mb-4 bg-black/20 px-3.5 py-1 rounded backdrop-blur-xs border border-[#FAF8F5]/10">
              {activeSlide.tagline}
            </span>

            <h1
              id="hero-main-title"
              className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.12em] font-normal leading-[1.08] uppercase text-[#FFFFFF] drop-shadow-md max-w-3xl whitespace-pre-line"
            >
              {activeSlide.title}
            </h1>

            <p className="mt-4 sm:mt-6 text-[14px] sm:text-[17px] md:text-[19px] tracking-[0.05em] text-[#FAF8F5]/95 font-serif italic max-w-xl text-center leading-relaxed">
              {activeSlide.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full sm:w-auto"
        >
          <button
            id="hero-shop-collection-btn"
            type="button"
            onClick={onShopClick}
            className="w-full sm:w-auto min-w-[210px] px-8 py-3.5 sm:py-4 bg-[#8C6B58] hover:bg-[#785947] text-[#FAF8F5] text-[11.5px] sm:text-[12.5px] tracking-[0.24em] uppercase font-medium shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 border border-[#8C6B58] flex items-center justify-center space-x-2"
          >
            <span>SHOP COLLECTION</span>
          </button>

          <button
            id="hero-explore-customization-btn"
            type="button"
            onClick={onCustomizationClick}
            className="w-full sm:w-auto min-w-[210px] px-8 py-3.5 sm:py-4 bg-black/35 hover:bg-black/50 text-[#FAF8F5] text-[11.5px] sm:text-[12.5px] tracking-[0.24em] uppercase font-medium backdrop-blur-md border border-[#FAF8F5]/50 hover:border-[#FAF8F5] transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E8DEC8]" />
            <span>BESPOKE STUDIO</span>
          </button>
        </motion.div>

        {/* Quick View Flagship Couture Outfit trigger */}
        {onQuickViewProduct && (
          <button
            type="button"
            onClick={() => onQuickViewProduct('royal-aubergine-zari-ensemble')}
            className="mt-4 text-[11px] tracking-[0.2em] uppercase text-[#FAF8F5]/80 hover:text-white flex items-center space-x-1.5 transition-colors group"
          >
            <Eye className="w-3.5 h-3.5 text-[#D4AF37] group-hover:scale-110 transition-transform" />
            <span className="underline underline-offset-4 decoration-[#D4AF37]">View Featured Model Look Details</span>
          </button>
        )}
      </div>

      {/* Desktop & Mobile Interactive Model Look Selector (Bottom-Right / Centered on Mobile) */}
      <div className="absolute bottom-6 right-4 sm:right-8 z-20 flex items-center space-x-3 bg-black/45 backdrop-blur-md p-2 rounded-lg border border-[#FAF8F5]/20 shadow-xl">
        <span className="hidden sm:inline-block text-[10px] tracking-[0.2em] uppercase text-[#FAF8F5]/70 pl-2 font-mono">
          MODEL LOOKS:
        </span>
        <div className="flex items-center space-x-2">
          {HERO_SLIDES.map((slide, idx) => {
            const isSelected = currentSlideIndex === idx;
            return (
              <button
                key={slide.id}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`group relative flex items-center space-x-2.5 p-1.5 pr-3 rounded transition-all duration-300 ${
                  isSelected
                    ? 'bg-[#FAF8F5]/20 border border-[#FAF8F5]/60 shadow-inner'
                    : 'bg-black/30 border border-transparent hover:border-[#FAF8F5]/30'
                }`}
                title={`Switch to Look 0${idx + 1}`}
              >
                {/* Thumbnail Preview */}
                <div className="w-8 h-10 rounded overflow-hidden relative shrink-0 border border-[#FAF8F5]/40">
                  <img
                    src={slide.image}
                    alt={`Preview Look 0${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {isSelected && (
                    <div className="absolute inset-0 bg-[#8C6B58]/30 mix-blend-overlay" />
                  )}
                </div>
                <div className="text-left">
                  <p className={`text-[10px] tracking-wider uppercase font-semibold ${isSelected ? 'text-[#FAF8F5]' : 'text-[#FAF8F5]/70'}`}>
                    Look 0{idx + 1}
                  </p>
                  <p className="text-[9px] tracking-wider text-[#FAF8F5]/60 hidden md:block truncate max-w-[100px]">
                    {idx === 0 ? 'Draped Veil' : 'Cutwork Gown'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Carousel Arrow Navigation Controls */}
      <div className="absolute inset-y-0 left-3 sm:left-6 flex items-center z-10">
        <button
          onClick={handlePrevSlide}
          aria-label="Previous Look"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/30 hover:bg-black/60 backdrop-blur-md border border-[#FAF8F5]/30 flex items-center justify-center text-[#FAF8F5] transition-all transform hover:scale-105 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-3 sm:right-6 flex items-center z-10 pointer-events-none">
        <button
          onClick={handleNextSlide}
          aria-label="Next Look"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/30 hover:bg-black/60 backdrop-blur-md border border-[#FAF8F5]/30 flex items-center justify-center text-[#FAF8F5] transition-all transform hover:scale-105 active:scale-95 pointer-events-auto"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Down Scroll Hint */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-[#FAF8F5]/60 hover:text-[#FAF8F5] transition-colors cursor-pointer flex flex-col items-center z-10">
        <button
          onClick={onShopClick}
          className="flex flex-col items-center group text-[10px] tracking-[0.2em] uppercase font-light"
        >
          <span className="mb-1 opacity-80 group-hover:opacity-100">SCROLL TO DISCOVER</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>

      {/* Slide Progress Indicator Bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-black/20 z-30">
        <motion.div
          key={`bar-${currentSlideIndex}`}
          initial={{ width: '0%' }}
          animate={{ width: isAutoPlaying ? '100%' : '100%' }}
          transition={{ duration: isAutoPlaying ? 6.5 : 0, ease: 'linear' }}
          className="h-full bg-gradient-to-r from-[#8C6B58] to-[#D4AF37]"
        />
      </div>
    </section>
  );
};

