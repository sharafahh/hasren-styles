import React, { useState, useMemo } from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import { Product, Category } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (cat: Category) => void;
  formatPrice: (amount: number) => string;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  onSelectCategory,
  formatPrice,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const trendingTags = [
    'Ivory Organza',
    'Zardosi Anarkali',
    'Rose Gold Lehenga',
    'Champagne Co-ord',
    'Bespoke Bridal',
    'Draped Gown',
  ];

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.fabric.toLowerCase().includes(term) ||
        p.embroidery.toLowerCase().includes(term)
    );
  }, [searchTerm, products]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/75 backdrop-blur-xs">
      <div
        className="relative bg-[#FAF8F5] w-full max-w-2xl border border-[#D9CEBF] shadow-2xl overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Search Bar */}
        <div className="p-4 sm:p-6 border-b border-[#E8E1D9] flex items-center bg-[#FAF8F5]">
          <Search className="w-5 h-5 text-[#9E7D69] flex-shrink-0 mr-3" />
          <input
            type="text"
            autoFocus
            placeholder="Search anarkalis, lehengas, organza sarees, or fabrics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent text-[#2C2420] text-sm sm:text-base placeholder-[#9E9187] focus:outline-none font-serif"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-xs text-[#8C7A70] hover:text-[#2C2420] mr-2"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 text-[#2C2420] hover:text-[#9E7D69] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 max-h-[65vh] overflow-y-auto">
          {!searchTerm.trim() ? (
            <div>
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#9E7D69] font-medium block mb-3">
                TRENDING ATELIER SEARCHES
              </span>
              <div className="flex flex-wrap gap-2 mb-6">
                {trendingTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchTerm(tag)}
                    className="px-3 py-1.5 bg-[#F4EFEA] hover:bg-[#EAE2D8] text-xs text-[#2C2420] rounded-xs transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <span className="text-[10px] tracking-[0.25em] uppercase text-[#9E7D69] font-medium block mb-3">
                BROWSE BY SILHOUETTE
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {['Anarkalis', 'Lehengas', 'Sarees', 'Dresses', 'Indo Western', 'Occasion Wear'].map(
                  (cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        onSelectCategory(cat as Category);
                        onClose();
                      }}
                      className="p-3 bg-[#FAF8F5] border border-[#E0D5C7] text-left hover:border-[#9E7D69] flex items-center justify-between group"
                    >
                      <span className="font-serif text-[13px]">{cat}</span>
                      <ArrowRight className="w-3 h-3 text-[#9E7D69] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  )
                )}
              </div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-8 text-[#705F55]">
              <p className="font-serif text-lg text-[#2C2420]">No matching silhouettes found</p>
              <p className="text-xs text-[#8C7A70] mt-1">
                Try searching for “Organza”, “Zardosi”, “Lehenga”, or “Drape”.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#9E7D69] font-medium block">
                FOUND {filteredProducts.length} PIECES
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onSelectProduct(p);
                      onClose();
                    }}
                    className="flex items-center space-x-3 p-2 bg-[#F4EFEA] border border-[#E0D5C7] hover:border-[#9E7D69] cursor-pointer group rounded-xs"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-18 object-cover bg-stone-200 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-sm text-[#2C2420] truncate group-hover:text-[#9E7D69]">
                        {p.name}
                      </h4>
                      <p className="text-[11px] text-[#705F55]">{p.category}</p>
                      <p className="text-xs font-semibold text-[#2C2420] mt-1 font-sans">
                        {formatPrice(p.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
