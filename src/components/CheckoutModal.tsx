import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Lock, CreditCard, Sparkles, Truck } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderSuccess: () => void;
  formatPrice: (amount: number) => string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onOrderSuccess,
  formatPrice,
}) => {
  const [step, setStep] = useState<'details' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking' | 'cod'>('card');
  const [orderNumber, setOrderNumber] = useState('');

  const [shipping, setShipping] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Delhi',
    pincode: '',
    country: 'India',
  });

  if (!isOpen) return null;

  const total = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `HS-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(orderId);
    setStep('success');
    onOrderSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative bg-[#FAF8F5] w-full max-w-3xl border border-[#D9CEBF] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#2C2420] text-[#FAF8F5] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Lock className="w-4 h-4 text-[#D4AF9A]" />
            <h2 className="font-serif text-xl sm:text-2xl font-light uppercase tracking-[0.08em]">
              {step === 'details' ? 'Secure Atelier Checkout' : 'Order Confirmed'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {step === 'success' ? (
            <div className="text-center py-6 flex flex-col items-center animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-[#4A7C59]/15 text-[#4A7C59] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#9E7D69] font-medium">
                TRANSACTION COMPLETE &bull; INSURED DISPATCH
              </span>
              <h3 className="font-serif text-3xl text-[#2C2420] font-normal mt-1">
                Thank You for Your Patronage
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#705F55] mt-1 font-mono font-semibold">
                ORDER ID: {orderNumber}
              </p>

              <p className="text-xs text-[#5A4D45] mt-3 max-w-md">
                A formal invoice and tracking dossier have been dispatched to <strong>{shipping.email || 'your email'}</strong>. Your bespoke garments will undergo rigorous atelier quality inspection before delivery.
              </p>

              <div className="mt-6 p-4 bg-[#F4EFEA] border border-[#E0D5C7] text-left text-xs text-[#5A4D45] space-y-1.5 w-full max-w-md rounded-xs">
                <p><strong>Deliver To:</strong> {shipping.firstName} {shipping.lastName}</p>
                <p><strong>Address:</strong> {shipping.address}, {shipping.city}, {shipping.pincode}</p>
                <p><strong>Total Paid:</strong> {formatPrice(total)} (Express Delivery)</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-8 px-8 py-3.5 bg-[#8C6B58] text-white text-xs tracking-[0.2em] uppercase font-medium"
              >
                CONTINUE BROWSING
              </button>
            </div>
          ) : (
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              
              {/* Shipping Address */}
              <div>
                <h3 className="font-serif text-lg text-[#2C2420] mb-3 flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-[#9E7D69]" />
                  <span>1. Delivery Destination</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-[10px] uppercase text-[#705F55]">First Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="First name"
                      value={shipping.firstName}
                      onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })}
                      className="w-full p-2 bg-white border border-[#D9CEBF] focus:outline-none focus:border-[#9E7D69]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-[#705F55]">Last Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Last name"
                      value={shipping.lastName}
                      onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })}
                      className="w-full p-2 bg-white border border-[#D9CEBF] focus:outline-none focus:border-[#9E7D69]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-[#705F55]">Email for Invoice *</label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={shipping.email}
                      onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                      className="w-full p-2 bg-white border border-[#D9CEBF] focus:outline-none focus:border-[#9E7D69]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-[#705F55]">Mobile / Contact *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98110..."
                      value={shipping.phone}
                      onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                      className="w-full p-2 bg-white border border-[#D9CEBF] focus:outline-none focus:border-[#9E7D69]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[10px] uppercase text-[#705F55]">Street Address *</label>
                    <input
                      type="text"
                      required
                      placeholder="Apartment, suite, villa, street name"
                      value={shipping.address}
                      onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                      className="w-full p-2 bg-white border border-[#D9CEBF] focus:outline-none focus:border-[#9E7D69]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-[#705F55]">City *</label>
                    <input
                      type="text"
                      required
                      placeholder="City"
                      value={shipping.city}
                      onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                      className="w-full p-2 bg-white border border-[#D9CEBF] focus:outline-none focus:border-[#9E7D69]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-[#705F55]">Postal Code / PIN *</label>
                    <input
                      type="text"
                      required
                      placeholder="110024"
                      value={shipping.pincode}
                      onChange={(e) => setShipping({ ...shipping, pincode: e.target.value })}
                      className="w-full p-2 bg-white border border-[#D9CEBF] focus:outline-none focus:border-[#9E7D69]"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="pt-4 border-t border-[#E8E1D9]">
                <h3 className="font-serif text-lg text-[#2C2420] mb-3 flex items-center space-x-2">
                  <CreditCard className="w-4 h-4 text-[#9E7D69]" />
                  <span>2. Payment Method</span>
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 border text-center rounded-xs transition-all ${
                      paymentMethod === 'card'
                        ? 'border-[#9E7D69] bg-[#F8F4EE] font-semibold text-[#9E7D69]'
                        : 'border-[#D9CEBF] text-[#705F55]'
                    }`}
                  >
                    Credit / Debit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 border text-center rounded-xs transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-[#9E7D69] bg-[#F8F4EE] font-semibold text-[#9E7D69]'
                        : 'border-[#D9CEBF] text-[#705F55]'
                    }`}
                  >
                    UPI / GPay / PhonePe
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-3 border text-center rounded-xs transition-all ${
                      paymentMethod === 'netbanking'
                        ? 'border-[#9E7D69] bg-[#F8F4EE] font-semibold text-[#9E7D69]'
                        : 'border-[#D9CEBF] text-[#705F55]'
                    }`}
                  >
                    Net Banking
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3 border text-center rounded-xs transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-[#9E7D69] bg-[#F8F4EE] font-semibold text-[#9E7D69]'
                        : 'border-[#D9CEBF] text-[#705F55]'
                    }`}
                  >
                    Atelier COD
                  </button>
                </div>
              </div>

              {/* Order Summary Line */}
              <div className="p-4 bg-[#F4EFEA] border border-[#E0D5C7] flex items-center justify-between text-xs rounded-xs">
                <div>
                  <p className="font-serif font-medium text-sm text-[#2C2420]">
                    Total Payable Amount
                  </p>
                  <p className="text-[10px] text-[#705F55]">Includes all luxury duties & insurance</p>
                </div>
                <span className="font-sans font-bold text-base text-[#2C2420]">
                  {formatPrice(total)}
                </span>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-4 bg-[#8C6B58] hover:bg-[#785947] text-white text-[12px] tracking-[0.24em] uppercase font-medium transition-colors shadow-md flex items-center justify-center space-x-2"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>AUTHORIZE & PLACE COUTURE ORDER</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
