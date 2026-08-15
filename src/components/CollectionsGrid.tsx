import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Category } from '../types';

interface CollectionsGridProps {
  onSelectCategory: (cat: Category) => void;
}

export const CollectionsGrid: React.FC<CollectionsGridProps> = ({ onSelectCategory }) => {
  return (
    <section className="w-full py-16 sm:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 flex flex-col items-center">
          <h2
            id="explore-collections-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-[0.14em] font-light text-[#2C2420] uppercase"
          >
            EXPLORE COLLECTIONS
          </h2>
          <div className="w-16 h-[1px] bg-[#9E7D69] mt-4" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          
          {/* 1. Large Anarkalis Tile (Left side: 7 cols on desktop, full height) */}
          <div
            onClick={() => onSelectCategory('Anarkalis')}
            className="md:col-span-7 relative h-[420px] md:h-[580px] overflow-hidden group cursor-pointer bg-[#2C2420]"
          >
            <img
              src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop"
              alt="Anarkalis Collection"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out opacity-95"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            
            {/* Content Bottom Left */}
            <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 text-[#FAF8F5] z-10">
              <h3 className="font-serif text-3xl sm:text-4xl tracking-[0.06em] font-light text-white mb-2">
                Anarkalis
              </h3>
              <div className="inline-flex items-center space-x-2 text-[11px] sm:text-[12px] tracking-[0.24em] uppercase text-[#FAF8F5]/90 font-medium group-hover:text-[#E8DEC8] transition-colors border-b border-[#FAF8F5]/60 group-hover:border-[#E8DEC8] pb-0.5">
                <span>SHOP THE EDIT</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Right Side: Stacked Lehengas & Sarees (5 cols) */}
          <div className="md:col-span-5 flex flex-col gap-4 sm:gap-6">
            
            {/* 2. Lehengas Tile */}
            <div
              onClick={() => onSelectCategory('Lehengas')}
              className="relative h-[200px] md:h-[278px] overflow-hidden group cursor-pointer bg-[#2C2420]"
            >
              <img
                src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=900&auto=format&fit=crop"
                alt="Lehengas Collection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              
              <div className="absolute bottom-5 left-5 text-[#FAF8F5] z-10">
                <h3 className="font-serif text-2xl sm:text-3xl tracking-[0.06em] font-light text-white">
                  Lehengas
                </h3>
              </div>
            </div>

            {/* 3. Sarees Tile */}
            <div
              onClick={() => onSelectCategory('Sarees')}
              className="relative h-[200px] md:h-[278px] overflow-hidden group cursor-pointer bg-[#2C2420]"
            >
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=900&auto=format&fit=crop"
                alt="Sarees Collection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              
              <div className="absolute bottom-5 left-5 text-[#FAF8F5] z-10">
                <h3 className="font-serif text-2xl sm:text-3xl tracking-[0.06em] font-light text-white">
                  Sarees
                </h3>
              </div>
            </div>

          </div>

          {/* Bottom Row: 3 Equal Columns (Dresses, Indo Western, Occasion Wear) */}
          <div className="md:col-span-12 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-0 sm:mt-2">
            
            {/* 4. Dresses */}
            <div
              onClick={() => onSelectCategory('Dresses')}
              className="relative h-[240px] sm:h-[300px] overflow-hidden group cursor-pointer bg-[#2C2420]"
            >
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop"
                alt="Dresses Collection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              
              <div className="absolute bottom-5 left-5 text-[#FAF8F5] z-10">
                <h3 className="font-serif text-2xl tracking-[0.06em] font-light text-white">
                  Dresses
                </h3>
              </div>
            </div>

            {/* 5. Indo Western */}
            <div
              onClick={() => onSelectCategory('Indo Western')}
              className="relative h-[240px] sm:h-[300px] overflow-hidden group cursor-pointer bg-[#2C2420]"
            >
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop"
                alt="Indo Western Collection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              
              <div className="absolute bottom-5 left-5 text-[#FAF8F5] z-10">
                <h3 className="font-serif text-2xl tracking-[0.06em] font-light text-white">
                  Indo Western
                </h3>
              </div>
            </div>

            {/* 6. Occasion Wear */}
            <div
              onClick={() => onSelectCategory('Occasion Wear')}
              className="relative h-[240px] sm:h-[300px] overflow-hidden group cursor-pointer bg-[#2C2420]"
            >
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop"
                alt="Occasion Wear Collection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              
              <div className="absolute bottom-5 left-5 text-[#FAF8F5] z-10">
                <h3 className="font-serif text-2xl tracking-[0.06em] font-light text-white">
                  Occasion Wear
                </h3>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
