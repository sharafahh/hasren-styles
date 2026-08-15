import React, { useState } from 'react';
import { ArrowRight, ZoomIn } from 'lucide-react';
import { EMBROIDERY_MACRO_IMAGE, BRAND_LOGO } from '../data/mockData';

interface BrandStorySectionProps {
  onDiscoverStory: () => void;
}

export const BrandStorySection: React.FC<BrandStorySectionProps> = ({ onDiscoverStory }) => {
  const [zoomActive, setZoomActive] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section className="w-full py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#EFE9E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Brand Manifesto & Story */}
          <div className="lg:col-span-6 flex flex-col items-start pr-0 lg:pr-8">
            <div className="flex items-center space-x-2.5 mb-3">
              <img
                src={BRAND_LOGO}
                alt="Hasren Styles Seal"
                referrerPolicy="no-referrer"
                className="w-6 h-6 rounded-full object-cover border border-[#9E7D69]/50"
              />
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#9E7D69] font-medium">
                PHILOSOPHY & ATELIER
              </span>
            </div>
            <h2
              id="brand-story-heading"
              className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-[0.08em] font-light text-[#2C2420] uppercase leading-[1.18] mb-6"
            >
              WHERE STYLE <br />
              BECOMES PERSONAL
            </h2>

            <div className="space-y-4 text-[#5A4D45] font-light text-[15px] sm:text-[16px] leading-[1.75]">
              <p>
                At HASREN STYLES, we believe clothing is more than just fabric—it is a canvas for your unique narrative. Rooted in traditional craftsmanship yet envisioned through a modern editorial lens, every piece we create is designed to elevate your personal style.
              </p>
              <p>
                From delicate hand-embroidery to sweeping, architectural silhouettes, our collections are a celebration of quiet luxury and enduring elegance.
              </p>
            </div>

            <button
              id="discover-story-btn"
              type="button"
              onClick={onDiscoverStory}
              className="mt-8 group inline-flex items-center space-x-2 text-[12px] sm:text-[13px] tracking-[0.22em] uppercase font-medium text-[#2C2420] hover:text-[#9E7D69] transition-colors py-1 border-b border-[#2C2420] hover:border-[#9E7D69]"
            >
              <span>DISCOVER OUR STORY</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-200" />
            </button>

            {/* Atelier Key Pillars */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-[#E8E1D9] w-full">
              <div>
                <p className="font-serif text-2xl text-[#9E7D69]">180+</p>
                <p className="text-[11px] tracking-wider text-[#705F55] uppercase mt-1">Hours Per Lehenga</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#9E7D69]">100%</p>
                <p className="text-[11px] tracking-wider text-[#705F55] uppercase mt-1">Handloom Silks</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#9E7D69]">Bespoke</p>
                <p className="text-[11px] tracking-wider text-[#705F55] uppercase mt-1">Custom Fits</p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Macro Photography Frame */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[480px] bg-[#FAF8F5] border border-[#D9CEBF] p-3 sm:p-4 shadow-sm">
              {/* Header inside the frame */}
              <div className="text-center pb-2 border-b border-[#E8E1D9] mb-3">
                <span className="text-[11px] tracking-[0.25em] uppercase text-[#6C5B52] font-serif">
                  Atelier Craftsmanship
                </span>
              </div>

              {/* Macro Image with interactive magnifier */}
              <div
                className="relative aspect-4/4 sm:aspect-5/5 overflow-hidden cursor-crosshair group bg-[#EAE2D8]"
                onMouseEnter={() => setZoomActive(true)}
                onMouseLeave={() => setZoomActive(false)}
                onMouseMove={handleMouseMove}
              >
                <img
                  src={EMBROIDERY_MACRO_IMAGE}
                  alt="Intricate Zardosi and Pearl Embroidery Detail"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    zoomActive ? 'scale-150' : 'scale-100'
                  }`}
                  style={
                    zoomActive
                      ? {
                          transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
                        }
                      : undefined
                  }
                />

                {/* Hint banner */}
                <div className="absolute top-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 tracking-wider uppercase backdrop-blur-xs flex items-center space-x-1 pointer-events-none opacity-80 group-hover:opacity-100">
                  <ZoomIn className="w-3 h-3" />
                  <span>Hover to Inspect Zari</span>
                </div>
              </div>

              {/* Metadata tag at the bottom */}
              <div className="text-center pt-3 border-t border-[#E8E1D9] mt-3">
                <p className="text-[10px] sm:text-[11px] tracking-[0.2em] text-[#705F55] font-mono uppercase">
                  | Hasren Styles &nbsp;&nbsp; ISO 400 &nbsp;&nbsp; f/5.6 &nbsp;&nbsp; 1/200 sec |
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
