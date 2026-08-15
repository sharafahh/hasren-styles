import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Sparkles, Tag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
  formatPrice: (amount: number) => string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  formatPrice,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  if (!isOpen) return null;

  const rawSubtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const discountAmount = (rawSubtotal * discountPercent) / 100;
  const finalTotal = Math.max(0, rawSubtotal - discountAmount);

  // Free express shipping threshold: ₹ 35,000
  const freeShippingThreshold = 35000;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - rawSubtotal);
  const shippingProgress = Math.min(100, (rawSubtotal / freeShippingThreshold) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'ROYAL10') {
      setDiscountPercent(10);
      setPromoMessage('10% Royal Atelier privilege applied!');
    } else if (promoCode.trim().toUpperCase() === 'HASREN') {
      setDiscountPercent(15);
      setPromoMessage('15% Festive Couture privilege applied!');
    } else {
      setPromoMessage('Invalid promo code. Try "ROYAL10"');
    }
  };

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
              <ShoppingBag className="w-5 h-5 text-[#9E7D69]" />
              <h2 className="font-serif text-xl tracking-[0.1em] text-[#2C2420] uppercase font-light">
                SHOPPING BAG ({cartItems.reduce((a, b) => a + b.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#2C2420] hover:text-[#9E7D69] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Complimentary Express Shipping Progress */}
          <div className="px-6 py-3 bg-[#F4EFEA] border-b border-[#E8E1D9] text-xs">
            {remainingForFreeShipping > 0 ? (
              <p className="text-[#5A4D45]">
                Add <span className="font-semibold text-[#2C2420]">{formatPrice(remainingForFreeShipping)}</span> more for <span className="text-[#9E7D69] font-medium">Complimentary Express Couture Delivery</span>.
              </p>
            ) : (
              <p className="text-[#4A7C59] font-medium flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>You have unlocked Complimentary Express Couture Delivery!</span>
              </p>
            )}
            <div className="w-full bg-[#E0D5C7] h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#9E7D69] h-full transition-all duration-500 rounded-full"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-[#705F55]">
                <ShoppingBag className="w-12 h-12 stroke-[1] text-[#B8A699] mb-3" />
                <p className="font-serif text-lg text-[#2C2420]">Your bag is empty</p>
                <p className="text-xs text-[#8C7A70] mt-1 max-w-xs">
                  Explore our curated royal edits and handcrafted bespoke couture.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 px-6 py-2.5 bg-[#8C6B58] text-[#FAF8F5] text-xs tracking-[0.2em] uppercase font-medium"
                >
                  START SHOPPING
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex space-x-4 pb-6 border-b border-[#EFE9E2] last:border-b-0"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-26 object-cover bg-[#ECE5DC] flex-shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif text-[16px] text-[#2C2420] font-normal leading-snug">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#9E8C7F] hover:text-red-700 p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-xs text-[#705F55] mt-1">
                        Size: <span className="font-medium text-[#2C2420]">{item.selectedSize}</span> &bull; Color: <span className="font-medium text-[#2C2420]">{item.selectedColor}</span>
                      </p>

                      {item.customMeasurements && (
                        <p className="text-[10px] text-[#9E7D69] italic mt-0.5">
                          Custom Made-to-Measure provided
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-[#D9CEBF] bg-[#FAF8F5]">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1.5 text-[#2C2420] hover:bg-[#EFE9E2]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-medium text-[#2C2420]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1.5 text-[#2C2420] hover:bg-[#EFE9E2]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-sans font-medium text-sm text-[#2C2420]">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer with Checkout and Promo */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-[#FAF8F5] border-t border-[#E8E1D9] space-y-4">
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Privilege Code (try ROYAL10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 bg-white border border-[#D9CEBF] text-xs uppercase placeholder:normal-case focus:outline-none focus:border-[#9E7D69]"
                  />
                  <Tag className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[#9E8C7F]" />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2C2420] text-white text-[11px] tracking-wider uppercase font-medium"
                >
                  APPLY
                </button>
              </form>

              {promoMessage && (
                <p className={`text-xs ${discountPercent > 0 ? 'text-[#4A7C59]' : 'text-red-600'}`}>
                  {promoMessage}
                </p>
              )}

              {/* Cost Breakdown */}
              <div className="space-y-1.5 text-xs text-[#5A4D45] pt-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(rawSubtotal)}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-[#4A7C59]">
                    <span>Atelier Privilege ({discountPercent}%)</span>
                    <span>- {formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Express Insured Shipping</span>
                  <span className="text-[#4A7C59]">Complimentary</span>
                </div>
                <div className="flex justify-between text-base font-serif text-[#2C2420] font-medium pt-2 border-t border-[#E8E1D9]">
                  <span>Total Amount</span>
                  <span className="font-sans font-semibold">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                id="cart-proceed-checkout-btn"
                type="button"
                onClick={onProceedToCheckout}
                className="w-full py-4 bg-[#8C6B58] hover:bg-[#785947] text-[#FAF8F5] text-[12px] tracking-[0.24em] uppercase font-medium flex items-center justify-center space-x-2 transition-colors shadow-md"
              >
                <span>PROCEED TO ATELIER CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
