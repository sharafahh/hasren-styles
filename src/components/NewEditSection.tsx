import React from 'react';
import { ArrowRight, Heart, Eye, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface NewEditSectionProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  onViewAll: () => void;
  formatPrice: (amount: number) => string;
  onAddToCart: (product: Product, size: string, color: string) => void;
}

export const NewEditSection: React.FC<NewEditSectionProps> = ({
  products,
  onProductClick,
  onQuickView,
  onToggleWishlist,
  isWishlisted,
  onViewAll,
  formatPrice,
  onAddToCart,
}) => {
  return (
    <section className="w-full py-16 sm:py-24 bg-[#FAF8F5] border-t border-[#EFE9E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 pb-4 border-b border-[#E8E1D9]">
          <div>
            <h2
              id="the-new-edit-heading"
              className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-[0.1em] font-light text-[#2C2420] uppercase"
            >
              THE NEW EDIT
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#705F55] font-serif italic mt-1.5">
              Fresh silhouettes for the modern wardrobe.
            </p>
          </div>

          <button
            id="view-all-new-edit-btn"
            type="button"
            onClick={onViewAll}
            className="group inline-flex items-center space-x-2 text-[11px] sm:text-[12px] tracking-[0.24em] uppercase font-medium text-[#2C2420] hover:text-[#9E7D69] transition-colors mt-4 sm:mt-0"
          >
            <span>VIEW ALL</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4-Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {products.slice(0, 4).map((product) => {
            const wish = isWishlisted(product.id);

            return (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                className="group flex flex-col cursor-pointer"
              >
                {/* Image Container with hover actions */}
                <div
                  className="relative aspect-3/4 overflow-hidden bg-[#ECE5DC] mb-4"
                  onClick={() => onProductClick(product)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1 z-10 pointer-events-none">
                    {product.isNew && (
                      <span className="bg-[#FAF8F5]/90 backdrop-blur-xs text-[#2C2420] text-[9px] tracking-[0.2em] uppercase font-medium px-2 py-0.5 shadow-xs">
                        NEW
                      </span>
                    )}
                    {product.isBestseller && (
                      <span className="bg-[#9E7D69] text-white text-[9px] tracking-[0.2em] uppercase font-medium px-2 py-0.5 shadow-xs">
                        ATELIER ICON
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product);
                    }}
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-200 z-20 ${
                      wish
                        ? 'bg-[#9E7D69] text-white'
                        : 'bg-[#FAF8F5]/80 text-[#2C2420] hover:bg-white hover:text-[#9E7D69]'
                    }`}
                    title={wish ? 'Remove from wishlist' : 'Save to wishlist'}
                  >
                    <Heart className={`w-4 h-4 ${wish ? 'fill-current' : ''}`} />
                  </button>

                  {/* Quick Action Overlay on Hover */}
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 via-black/20 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(product);
                      }}
                      className="flex-1 py-2 px-3 bg-[#FAF8F5] text-[#2C2420] hover:bg-[#9E7D69] hover:text-white text-[10px] tracking-[0.2em] uppercase font-medium transition-colors flex items-center justify-center space-x-1.5 shadow-xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>QUICK VIEW</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product, product.sizes[0] || 'M', product.colors[0]?.name || 'Standard');
                      }}
                      className="w-8 h-8 bg-[#2C2420] hover:bg-[#9E7D69] text-white flex items-center justify-center transition-colors"
                      title="Add standard size to bag"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Product Meta details matching reference typography */}
                <div className="flex flex-col" onClick={() => onProductClick(product)}>
                  <h3 className="font-serif text-[18px] sm:text-[19px] tracking-[0.04em] font-normal text-[#2C2420] group-hover:text-[#9E7D69] transition-colors leading-tight">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center space-x-2 mt-1.5">
                    <span className="text-[14px] sm:text-[15px] font-sans font-medium text-[#4A3E38] tracking-wide">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-[13px] text-[#A69990] line-through font-sans">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  {/* Subtle color dots */}
                  {product.colors && product.colors.length > 0 && (
                    <div className="flex items-center space-x-1.5 mt-2">
                      {product.colors.map((c) => (
                        <span
                          key={c.name}
                          className="w-2.5 h-2.5 rounded-full border border-[#D9CEBF]"
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
