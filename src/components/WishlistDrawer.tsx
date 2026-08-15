import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Product[];
  onRemoveWishlist: (product: Product) => void;
  onMoveToCart: (product: Product) => void;
  formatPrice: (amount: number) => string;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveWishlist,
  onMoveToCart,
  formatPrice,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dark Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF8F5] shadow-2xl flex flex-col border-l border-[#D9CEBF]">
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-[#E8E1D9] flex items-center justify-between bg-[#FAF8F5]">
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-[#9E7D69] fill-current" />
              <h2 className="font-serif text-xl tracking-[0.1em] text-[#2C2420] uppercase font-light">
                SAVED PIECES ({wishlistItems.length})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#2C2420] hover:text-[#9E7D69] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {wishlistItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-[#705F55]">
                <Heart className="w-12 h-12 stroke-[1] text-[#B8A699] mb-3" />
                <p className="font-serif text-lg text-[#2C2420]">Your wishlist is empty</p>
                <p className="text-xs text-[#8C7A70] mt-1 max-w-xs">
                  Save your favourite anarkalis, lehengas, and silhouettes to review or order later.
                </p>
              </div>
            ) : (
              wishlistItems.map((product) => (
                <div
                  key={product.id}
                  className="flex space-x-4 pb-6 border-b border-[#EFE9E2] last:border-b-0"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-26 object-cover bg-[#ECE5DC] flex-shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif text-[16px] text-[#2C2420] font-normal leading-snug">
                          {product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveWishlist(product)}
                          className="text-[#9E8C7F] hover:text-red-700 p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-xs text-[#705F55] mt-1">
                        Category: <span className="font-medium text-[#2C2420]">{product.category}</span>
                      </p>
                      <p className="font-sans font-medium text-sm text-[#2C2420] mt-1">
                        {formatPrice(product.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onMoveToCart(product)}
                      className="mt-3 py-2 px-3 bg-[#8C6B58] hover:bg-[#785947] text-white text-[11px] tracking-[0.16em] uppercase font-medium flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>MOVE TO BAG</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
