import React from 'react';
import { TESTIMONIALS } from '../data/mockData';

export const ExperienceTestimonials: React.FC = () => {
  return (
    <section className="w-full py-16 sm:py-24 bg-[#FAF8F5] border-t border-[#EFE9E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-12 sm:mb-16">
          <h2
            id="experience-testimonials-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-[0.14em] font-light text-[#2C2420] uppercase"
          >
            THE HASREN EXPERIENCE
          </h2>
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center px-4 sm:px-6 group"
            >
              {/* Refined Serif Quotation Symbol */}
              <span className="font-serif text-4xl sm:text-5xl text-[#9E7D69]/70 leading-none mb-3 select-none">
                ”
              </span>

              {/* Quote text */}
              <p className="font-serif italic text-[15px] sm:text-[16px] text-[#4A3E38] leading-[1.75] font-light mb-6 flex-1">
                “{item.quote}”
              </p>

              {/* Author Attribution */}
              <div className="flex flex-col items-center">
                <span className="text-[11px] sm:text-[12px] tracking-[0.24em] uppercase font-medium text-[#2C2420]">
                  — {item.author}
                </span>
                {item.occasion && (
                  <span className="text-[10px] tracking-widest text-[#9E7D69] uppercase font-light mt-1">
                    {item.occasion}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
