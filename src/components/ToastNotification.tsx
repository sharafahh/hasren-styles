import React from 'react';
import { CheckCircle2, Heart, ShoppingBag, Sparkles, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'cart' | 'wishlist' | 'info' | 'success';
  title: string;
  message: string;
}

interface ToastNotificationProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastNotification: React.FC<ToastNotificationProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3 pointer-events-none max-w-sm w-full px-4">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-[#2C2420] text-[#FAF8F5] p-4 border border-[#9E7D69]/50 shadow-2xl rounded-xs flex items-start space-x-3 animate-slideInRight"
        >
          <div className="mt-0.5 flex-shrink-0 text-[#D4AF9A]">
            {toast.type === 'cart' && <ShoppingBag className="w-5 h-5" />}
            {toast.type === 'wishlist' && <Heart className="w-5 h-5 fill-current" />}
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#88B04B]" />}
            {toast.type === 'info' && <Sparkles className="w-5 h-5" />}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-serif uppercase tracking-widest text-[#FAF8F5]">
              {toast.title}
            </h4>
            <p className="text-[11.5px] text-[#D4C4B7] font-light mt-0.5 leading-snug">
              {toast.message}
            </p>
          </div>
          <button
            onClick={() => onDismiss(toast.id)}
            className="text-[#FAF8F5]/60 hover:text-white transition-colors p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
