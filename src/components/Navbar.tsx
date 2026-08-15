import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { Category } from '../types';
import { BRAND_LOGO } from '../data/mockData';

interface NavbarProps {
  onSelectCategory: (cat: Category) => void;
  selectedCategory: Category;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenCustomization: () => void;
  onOpenStory: () => void;
  onOpenConsultation: () => void;
  onOpenTrousseauStudio?: () => void;
  onOpenSizeGuide?: () => void;
  activeCurrency: string;
  onChangeCurrency: (curr: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSelectCategory,
  selectedCategory,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenCustomization,
  onOpenStory,
  onOpenConsultation,
  onOpenTrousseauStudio,
  onOpenSizeGuide,
  activeCurrency,
  onChangeCurrency,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; cat?: Category; isAction?: boolean; action?: () => void }[] = [
    { label: 'COLLECTIONS', cat: 'All' },
    { label: 'NEW ARRIVALS', cat: 'New Arrivals' },
    { label: 'DRESSES', cat: 'Dresses' },
    { label: 'ANARKALIS', cat: 'Anarkalis' },
    { label: 'LEHENGAS', cat: 'Lehengas' },
    { label: 'TROUSSEAU STUDIO', isAction: true, action: onOpenTrousseauStudio || onOpenCustomization },
    { label: 'CUSTOMIZATION', isAction: true, action: onOpenCustomization },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Notification Announcement Bar */}
      <div className="bg-[#9E7D69] text-[#FAF8F5] py-2 px-4 text-center text-[10.5px] md:text-[11.5px] tracking-[0.2em] font-medium uppercase transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="hidden md:inline-block text-[10px] text-[#FAF8F5]/80 font-normal tracking-widest">
            WORLDWIDE EXPRESS COUTURE
          </span>
          <p className="flex-1 text-center font-normal tracking-[0.22em]">
            COMPLIMENTARY STYLING ASSISTANCE &nbsp;|&nbsp; PERSONALIZED FITS &nbsp;|&nbsp; PAN-INDIA DELIVERY
          </p>
          <div className="hidden md:flex items-center space-x-2 text-[10px] tracking-wider">
            <span className="text-[#FAF8F5]/80">CURRENCY:</span>
            <select
              value={activeCurrency}
              onChange={(e) => onChangeCurrency(e.target.value)}
              className="bg-transparent text-[#FAF8F5] font-semibold border-none cursor-pointer focus:outline-none pr-1"
            >
              <option value="INR" className="bg-[#2C2420] text-[#FAF8F5]">INR (₹)</option>
              <option value="USD" className="bg-[#2C2420] text-[#FAF8F5]">USD ($)</option>
              <option value="GBP" className="bg-[#2C2420] text-[#FAF8F5]">GBP (£)</option>
              <option value="EUR" className="bg-[#2C2420] text-[#FAF8F5]">EUR (€)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-sm border-b border-[#E8E1D9] py-3'
            : 'bg-[#FAF8F5] border-b border-[#EFE9E2] py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                id="mobile-menu-toggle-btn"
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#2C2420] hover:text-[#9E7D69] transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <button
                type="button"
                onClick={onOpenSearch}
                className="p-2 ml-1 text-[#2C2420] hover:text-[#9E7D69] transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Left Nav Menu (Desktop) */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  id={`nav-item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  type="button"
                  onClick={() => {
                    if (item.isAction && item.action) {
                      item.action();
                    } else if (item.cat) {
                      onSelectCategory(item.cat);
                    }
                  }}
                  className={`text-[12px] xl:text-[13px] tracking-[0.18em] font-normal transition-all duration-200 relative py-1 ${
                    item.cat && selectedCategory === item.cat
                      ? 'text-[#9E7D69] font-medium'
                      : 'text-[#4A3E38] hover:text-[#9E7D69]'
                  }`}
                >
                  {item.label}
                  {item.cat && selectedCategory === item.cat && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#9E7D69]" />
                  )}
                </button>
              ))}
            </nav>

            {/* Center Brand Monogram Logo */}
            <div className="flex flex-col items-center justify-center cursor-pointer group" onClick={() => onSelectCategory('All')}>
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#9E7D69]/60 p-0.5 bg-[#FAF8F5] shadow-xs group-hover:border-[#9E7D69] transition-all overflow-hidden flex-shrink-0">
                  <img
                    src={BRAND_LOGO}
                    alt="Hasren Styles Logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-serif text-[17px] sm:text-[21px] tracking-[0.24em] font-light text-[#2C2420] uppercase leading-none">
                    HASREN STYLES
                  </span>
                </div>
              </div>
            </div>

            {/* Right Icons: Search, Wishlist, Account, Bag */}
            <div className="flex items-center space-x-3 sm:space-x-4 lg:space-x-5">
              <button
                id="header-search-btn"
                type="button"
                onClick={onOpenSearch}
                className="hidden lg:flex items-center text-[#2C2420] hover:text-[#9E7D69] p-1.5 transition-colors"
                title="Search collection"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
              </button>

              <button
                id="header-wishlist-btn"
                type="button"
                onClick={onOpenWishlist}
                className="relative text-[#2C2420] hover:text-[#9E7D69] p-1.5 transition-colors"
                title="Wishlist"
              >
                <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#9E7D69] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                id="header-account-btn"
                type="button"
                onClick={onOpenConsultation}
                className="text-[#2C2420] hover:text-[#9E7D69] p-1.5 transition-colors hidden sm:block"
                title="Styling Consultation & Account"
              >
                <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
              </button>

              <button
                id="header-bag-btn"
                type="button"
                onClick={onOpenCart}
                className="relative text-[#2C2420] hover:text-[#9E7D69] p-1.5 transition-colors flex items-center"
                title="Shopping Bag"
              >
                <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#2C2420] text-[#FAF8F5] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[88px] z-50 bg-[#FAF8F5] border-t border-[#E8E1D9] flex flex-col p-6 overflow-y-auto animate-fadeIn">
          <div className="flex flex-col space-y-4 pt-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.isAction && item.action) {
                    item.action();
                  } else if (item.cat) {
                    onSelectCategory(item.cat);
                  }
                  setMobileMenuOpen(false);
                }}
                className="text-left text-[16px] tracking-[0.16em] font-serif py-2 border-b border-[#EFE9E2] text-[#2C2420] hover:text-[#9E7D69] flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-[#9E7D69]" />
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                onOpenStory();
                setMobileMenuOpen(false);
              }}
              className="text-left text-[16px] tracking-[0.16em] font-serif py-2 border-b border-[#EFE9E2] text-[#2C2420] hover:text-[#9E7D69] flex items-center justify-between"
            >
              <span>THE ATELIER STORY</span>
              <ArrowRight className="w-4 h-4 text-[#9E7D69]" />
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenConsultation();
                setMobileMenuOpen(false);
              }}
              className="mt-4 w-full py-3 bg-[#9E7D69] text-white text-[12px] tracking-[0.2em] uppercase font-medium flex items-center justify-center space-x-2 rounded-xs"
            >
              <Sparkles className="w-4 h-4" />
              <span>BOOK STYLING APPOINTMENT</span>
            </button>
          </div>

          <div className="mt-auto pt-8 border-t border-[#E8E1D9] text-center text-xs text-[#8A7970]">
            <p>HASREN STYLES LUXURY CONCIERGE</p>
            <p className="mt-1">+91 (0) 98110 54321 &bull; care@hasrenstyles.com</p>
          </div>
        </div>
      )}
    </header>
  );
};
