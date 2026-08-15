import React from 'react';
import { X, Sparkles, Feather, Compass, HeartHandshake } from 'lucide-react';
import { EMBROIDERY_MACRO_IMAGE, HERO_IMAGE } from '../data/mockData';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative bg-[#FAF8F5] w-full max-w-3xl border border-[#D9CEBF] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/80 text-[#2C2420] hover:bg-[#2C2420] hover:text-white flex items-center justify-center transition-colors shadow-xs"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Hero Banner in Modal */}
        <div className="relative h-48 sm:h-64 bg-[#2C2420] overflow-hidden">
          <img
            src={HERO_IMAGE}
            alt="Hasren Atelier Heritage"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF9A] block mb-1">
              THE HASREN MANIFESTO
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-[0.08em] font-light uppercase">
              The Soul of the Atelier
            </h2>
          </div>
        </div>

        {/* Scrollable Story Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[#4A3E38] text-[14.5px] leading-relaxed font-light">
          <div>
            <p className="font-serif italic text-lg text-[#2C2420] mb-3">
              “True luxury is quiet, deliberate, and deeply personal. It lives in the weight of handloom silk against the skin, and in every glistening thread sewn by generations of master karigars.”
            </p>
            <p>
              Founded with the conviction that Indian festive and bridal wear deserves both reverence for antiquity and the lightness of contemporary architectural tailoring, <strong>HASREN STYLES</strong> stands at the intersection of heritage artistry and modern silhouette design.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E8E1D9]">
            <div className="p-4 bg-[#F5EFEB] border border-[#E0D5C7] rounded-xs">
              <Feather className="w-5 h-5 text-[#9E7D69] mb-2" />
              <h4 className="font-serif font-medium text-[#2C2420] text-sm">Featherweight Drapes</h4>
              <p className="text-xs text-[#705F55] mt-1">
                Engineered with breathable organzas and modal silks so you move gracefully without restraint.
              </p>
            </div>

            <div className="p-4 bg-[#F5EFEB] border border-[#E0D5C7] rounded-xs">
              <Sparkles className="w-5 h-5 text-[#9E7D69] mb-2" />
              <h4 className="font-serif font-medium text-[#2C2420] text-sm">Heirloom Zardosi</h4>
              <p className="text-xs text-[#705F55] mt-1">
                Authentic dabka, nakshi, and marodi threadwork executed by master artisans in Old Delhi & Jaipur.
              </p>
            </div>

            <div className="p-4 bg-[#F5EFEB] border border-[#E0D5C7] rounded-xs">
              <HeartHandshake className="w-5 h-5 text-[#9E7D69] mb-2" />
              <h4 className="font-serif font-medium text-[#2C2420] text-sm">Bespoke Precision</h4>
              <p className="text-xs text-[#705F55] mt-1">
                Every customized garment is made to your specific proportions with lifetime fitting support.
              </p>
            </div>
          </div>

          {/* Micro-craft image */}
          <div className="flex items-center space-x-4 p-4 bg-[#FAF8F5] border border-[#D9CEBF]">
            <img
              src={EMBROIDERY_MACRO_IMAGE}
              alt="Artisan Craft"
              referrerPolicy="no-referrer"
              className="w-20 h-20 object-cover flex-shrink-0"
            />
            <div className="text-xs text-[#5A4D45]">
              <p className="font-serif font-medium text-sm text-[#2C2420]">Handcrafted in our Flagship Atelier</p>
              <p className="mt-0.5">
                We guarantee fair artisan wages, ethical raw fabric sourcing, and zero mass-production waste.
              </p>
            </div>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={onClose}
              className="px-8 py-3 bg-[#8C6B58] text-[#FAF8F5] text-xs tracking-[0.2em] uppercase font-medium"
            >
              EXPLORE THE COLLECTIONS
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
