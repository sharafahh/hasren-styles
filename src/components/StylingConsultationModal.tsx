import React, { useState } from 'react';
import { X, Calendar, Video, Clock, CheckCircle2, User, Phone, Mail, Sparkles } from 'lucide-react';

interface StylingConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StylingConsultationModal: React.FC<StylingConsultationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [stylist, setStylist] = useState('Radhika M. (Senior Bridal Couturiere)');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:00 AM IST');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('Wedding / Reception Wardrobe');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative bg-[#FAF8F5] w-full max-w-xl border border-[#D9CEBF] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#2C2420] text-[#FAF8F5] relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center space-x-2 text-[#D4AF9A] text-xs tracking-[0.3em] uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PRIVATE CONCIERGE</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-light uppercase tracking-[0.08em]">
            Book a Styling Consultation
          </h2>
          <p className="text-xs text-[#D4C4B7] font-light mt-1 font-serif italic">
            Enjoy complimentary 1-on-1 virtual or atelier styling with our lead couturiers.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {submitted ? (
            <div className="text-center py-6 flex flex-col items-center animate-fadeIn">
              <CheckCircle2 className="w-12 h-12 text-[#9E7D69] mb-3" />
              <h3 className="font-serif text-2xl text-[#2C2420]">
                Styling Session Reserved
              </h3>
              <p className="text-xs text-[#705F55] mt-1 max-w-sm">
                We have scheduled your private session with {stylist} for {date || 'upcoming session'} at {time}. A calendar invite has been sent to {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="mt-6 px-6 py-2.5 bg-[#8C6B58] text-white text-xs tracking-widest uppercase"
              >
                DONE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#4A3E38] font-medium block mb-1">
                  Lead Stylist
                </label>
                <select
                  value={stylist}
                  onChange={(e) => setStylist(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#D9CEBF] text-[#2C2420] focus:outline-none focus:border-[#9E7D69]"
                >
                  <option value="Radhika M. (Senior Bridal Couturiere)">Radhika M. (Senior Bridal Couturiere)</option>
                  <option value="Ananya K. (Contemporary Indo-Western Specialist)">Ananya K. (Contemporary Indo-Western Specialist)</option>
                  <option value="Karan V. (Creative Director & Master Draper)">Karan V. (Creative Director & Master Draper)</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#4A3E38] font-medium block mb-1">
                  Occasion Type
                </label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#D9CEBF] text-[#2C2420] focus:outline-none focus:border-[#9E7D69]"
                >
                  <option value="Wedding / Reception Wardrobe">Wedding / Reception Wardrobe</option>
                  <option value="Sangeet / Cocktail Glamour">Sangeet / Cocktail Glamour</option>
                  <option value="Festive Diwali / Eid Edit">Festive Diwali / Eid Edit</option>
                  <option value="Destination Resort Wear">Destination Resort Wear</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4A3E38] font-medium block mb-1">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#D9CEBF] text-[#2C2420] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4A3E38] font-medium block mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#D9CEBF] text-[#2C2420] focus:outline-none"
                  >
                    <option value="11:00 AM IST">11:00 AM IST</option>
                    <option value="02:30 PM IST">02:30 PM IST</option>
                    <option value="05:00 PM IST">05:00 PM IST</option>
                    <option value="07:30 PM IST (US/UK friendly)">07:30 PM IST (US/UK friendly)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#4A3E38] font-medium block mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#D9CEBF] text-[#2C2420] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4A3E38] font-medium block mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#D9CEBF] text-[#2C2420] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#4A3E38] font-medium block mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 ..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#D9CEBF] text-[#2C2420] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 mt-4 bg-[#8C6B58] hover:bg-[#785947] text-white text-[12px] tracking-[0.2em] uppercase font-medium shadow-md transition-colors"
              >
                CONFIRM STYLING APPOINTMENT
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
