import React from 'react';
import { Instagram, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';
import { Category } from '../types';
import { BRAND_LOGO } from '../data/mockData';

interface FooterProps {
  onSelectCategory: (cat: Category) => void;
  onOpenCustomization: () => void;
  onOpenStory: () => void;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenCustomization,
  onOpenStory,
  onOpenConsultation,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#241C18] text-[#FAF8F5] pt-16 pb-12 border-t border-[#3D312A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-14 border-b border-[#3D312A]">
          
          {/* Col 1 & 2: Brand Identity */}
          <div className="lg:col-span-2 flex flex-col items-start pr-0 lg:pr-8">
            <div className="flex items-center space-x-3 mb-4 cursor-pointer" onClick={scrollToTop}>
              <div className="w-11 h-11 rounded-full border border-[#9E7D69] p-0.5 bg-[#2C2420] overflow-hidden flex-shrink-0">
                <img
                  src={BRAND_LOGO}
                  alt="Hasren Styles Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl tracking-[0.24em] uppercase font-light text-[#FAF8F5]">
                  HASREN STYLES
                </span>
              </div>
            </div>

            <p className="text-[13px] sm:text-[14px] text-[#B8A699] font-light leading-relaxed mb-6 max-w-md">
              Timeless silhouettes and bespoke Indian & Indo-Western couture. Handcrafted by master artisans with heirloom zardosi, mukaish, and pure handloom silks.
            </p>

            <div className="flex flex-col space-y-2 text-xs text-[#9E8C7F]">
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#9E7D69]" />
                <span>Flagship Atelier: Defence Colony &bull; New Delhi | Bandra West &bull; Mumbai</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#9E7D69]" />
                <span>Private Appointments: +91 (0) 98110 54321</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#9E7D69]" />
                <span>Concierge: care@hasrenstyles.com</span>
              </div>
            </div>
          </div>

          {/* Col 3: Collections */}
          <div className="flex flex-col">
            <span className="text-[11px] tracking-[0.24em] uppercase text-[#D4AF9A] font-medium mb-4">
              COLLECTIONS
            </span>
            <ul className="space-y-2.5 text-[13px] text-[#B8A699] font-light">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Anarkalis')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Anarkalis & Kalidars
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Lehengas')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Heritage Lehengas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Sarees')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Organza & Silk Sarees
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Dresses')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Editorial Draped Gowns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Indo Western')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Indo Western Co-ords
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Occasion Wear')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Festive Occasion Wear
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Services */}
          <div className="flex flex-col">
            <span className="text-[11px] tracking-[0.24em] uppercase text-[#D4AF9A] font-medium mb-4">
              SERVICES
            </span>
            <ul className="space-y-2.5 text-[13px] text-[#B8A699] font-light">
              <li>
                <button
                  type="button"
                  onClick={onOpenCustomization}
                  className="hover:text-[#FAF8F5] transition-colors text-left"
                >
                  Bespoke Customization
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="hover:text-[#FAF8F5] transition-colors text-left"
                >
                  Virtual Video Styling
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="hover:text-[#FAF8F5] transition-colors text-left"
                >
                  Bridal Trousseau Curation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenStory}
                  className="hover:text-[#FAF8F5] transition-colors text-left"
                >
                  Artisans & Craft Heritage
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Client Care */}
          <div className="flex flex-col">
            <span className="text-[11px] tracking-[0.24em] uppercase text-[#D4AF9A] font-medium mb-4">
              CLIENT CARE
            </span>
            <ul className="space-y-2.5 text-[13px] text-[#B8A699] font-light">
              <li>
                <span className="hover:text-[#FAF8F5] transition-colors cursor-pointer">
                  Worldwide Express Delivery
                </span>
              </li>
              <li>
                <span className="hover:text-[#FAF8F5] transition-colors cursor-pointer">
                  Complimentary Alterations
                </span>
              </li>
              <li>
                <span className="hover:text-[#FAF8F5] transition-colors cursor-pointer">
                  Custom Sizing Guide
                </span>
              </li>
              <li>
                <span className="hover:text-[#FAF8F5] transition-colors cursor-pointer">
                  Authenticity Guarantee
                </span>
              </li>
            </ul>

            <div className="mt-6 flex items-center space-x-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#3D312A] hover:border-[#9E7D69] flex items-center justify-center text-[#B8A699] hover:text-[#FAF8F5] transition-colors"
                title="Instagram"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8C7A70]">
          <p className="tracking-wider uppercase font-light">
            &copy; {new Date().getFullYear()} HASREN STYLES. ALL RIGHTS RESERVED.
          </p>

          <button
            onClick={scrollToTop}
            className="mt-4 sm:mt-0 flex items-center space-x-1.5 text-[11px] tracking-[0.2em] uppercase text-[#B8A699] hover:text-[#FAF8F5] transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
