import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, ArrowRight, ArrowLeft, Calendar, Video, MapPin, MessageSquare, Scissors } from 'lucide-react';
import { BespokeInquiry } from '../types';

interface BespokeCustomizationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BespokeCustomizationModal: React.FC<BespokeCustomizationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');

  const [formData, setFormData] = useState<BespokeInquiry>({
    fullName: '',
    email: '',
    phone: '',
    outfitType: 'Heritage Bridal Lehenga',
    eventDate: '',
    budgetRange: '₹ 45,000 - ₹ 80,000',
    preferredPalette: 'Ivory & Champagne Gold',
    silhouettePreference: 'Floor-length flared kalis with structured corset',
    consultationType: 'virtual',
    notes: '',
  });

  if (!isOpen) return null;

  const silhouettes = [
    { name: 'Heritage Bridal Lehenga', desc: 'Voluminous kalis, intricate zardosi & dual dupattas' },
    { name: 'Kalidar Anarkali Gown', desc: 'Floor-sweeping flare in handloom chanderi or silk' },
    { name: 'Architectural Pre-draped Saree', desc: 'Pre-stitched pleats in pure silk organza' },
    { name: 'Indo-Western Cape Suit', desc: 'Modern tailored pants with hand-embroidered sheer cape' },
    { name: 'Sculptural Draped Evening Gown', desc: 'Italian crepe column dress with fluid cowl neckline' },
  ];

  const palettes = [
    'Ivory & Champagne Gold',
    'Rose Gold & Blush Mist',
    'Espresso Brown & Antique Zari',
    'Midnight Onyx & Gunmetal Sequin',
    'Pale Sage & Silver Mukaish',
    'Custom Palette / Match Fabric Swatch',
  ];

  const budgetRanges = [
    '₹ 30,000 - ₹ 50,000',
    '₹ 50,000 - ₹ 90,000',
    '₹ 90,000 - ₹ 1,50,000',
    '₹ 1,50,000+ (Master Bridal Heirloom)',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `HS-BESPOKE-${Math.floor(1000 + Math.random() * 9000)}`;
    setReferenceCode(code);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative bg-[#FAF8F5] w-full max-w-2xl border border-[#D9CEBF] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 sm:p-8 bg-[#2C2420] text-[#FAF8F5] relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center space-x-2 text-[#D4AF9A] text-xs tracking-[0.3em] uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HASREN ATELIER &bull; BESPOKE COUTURE STUDIO</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-light uppercase tracking-[0.08em]">
            Made a Little More You
          </h2>
          <p className="text-xs sm:text-sm text-[#D4C4B7] font-light mt-1 font-serif italic">
            Co-create your personalized couture with our master karigars and lead designers.
          </p>

          {/* Progress Indicator */}
          {!submitted && (
            <div className="flex items-center space-x-2 mt-6">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex-1 flex items-center">
                  <div
                    className={`h-1 w-full rounded-full transition-all ${
                      step >= s ? 'bg-[#D4AF9A]' : 'bg-white/20'
                    }`}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {submitted ? (
            <div className="text-center py-6 flex flex-col items-center animate-fadeIn">
              <div className="w-14 h-14 rounded-full bg-[#9E7D69]/20 text-[#9E7D69] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#2C2420] font-normal">
                Bespoke Request Confirmed
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#9E7D69] mt-1 font-mono font-semibold">
                APPOINTMENT CODE: {referenceCode}
              </p>
              
              <div className="mt-6 p-5 bg-[#F4EFEA] border border-[#E0D5C7] text-left text-xs text-[#5A4D45] space-y-2 max-w-md w-full rounded-xs">
                <p><strong>Client:</strong> {formData.fullName} ({formData.email})</p>
                <p><strong>Silhouette:</strong> {formData.outfitType}</p>
                <p><strong>Color Palette:</strong> {formData.preferredPalette}</p>
                <p><strong>Consultation Mode:</strong> {formData.consultationType.toUpperCase()}</p>
                <p className="text-[#8C6B58] italic pt-1 border-t border-[#D9CEBF]">
                  Our Atelier Concierge will reach out within 12 hours with fabric swatches, sketch drafts, and calendar appointment details.
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-8 px-8 py-3.5 bg-[#8C6B58] text-[#FAF8F5] text-xs tracking-[0.2em] uppercase font-medium"
              >
                RETURN TO BOUTIQUE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* STEP 1: Silhouette & Palette */}
              {step === 1 && (
                <div className="space-y-5 animate-fadeIn">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-[#4A3E38] font-medium block mb-2">
                      1. Select Silhouette Archetype
                    </label>
                    <div className="space-y-2">
                      {silhouettes.map((item) => (
                        <label
                          key={item.name}
                          onClick={() => setFormData({ ...formData, outfitType: item.name })}
                          className={`flex items-start p-3 border rounded-xs cursor-pointer transition-all ${
                            formData.outfitType === item.name
                              ? 'border-[#9E7D69] bg-[#F8F4EE]'
                              : 'border-[#D9CEBF] hover:border-[#9E7D69]'
                          }`}
                        >
                          <div className="flex-1">
                            <p className="text-xs font-serif font-medium text-[#2C2420]">{item.name}</p>
                            <p className="text-[11px] text-[#705F55] font-light">{item.desc}</p>
                          </div>
                          {formData.outfitType === item.name && (
                            <Scissors className="w-4 h-4 text-[#9E7D69] mt-0.5" />
                          )}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-[#4A3E38] font-medium block mb-2">
                      2. Preferred Color Story
                    </label>
                    <select
                      value={formData.preferredPalette}
                      onChange={(e) => setFormData({ ...formData, preferredPalette: e.target.value })}
                      className="w-full p-2.5 bg-white border border-[#D9CEBF] text-xs text-[#2C2420] focus:outline-none focus:border-[#9E7D69]"
                    >
                      {palettes.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* STEP 2: Timeline & Budget */}
              {step === 2 && (
                <div className="space-y-5 animate-fadeIn">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-[#4A3E38] font-medium block mb-2">
                      Event Date / Needed By
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={formData.eventDate}
                        onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                        className="w-full p-2.5 bg-white border border-[#D9CEBF] text-xs text-[#2C2420] focus:outline-none focus:border-[#9E7D69]"
                      />
                      <Calendar className="w-4 h-4 absolute right-3 top-3 text-[#9E8C7F] pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-[#4A3E38] font-medium block mb-2">
                      Estimated Investment Range
                    </label>
                    <select
                      value={formData.budgetRange}
                      onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                      className="w-full p-2.5 bg-white border border-[#D9CEBF] text-xs text-[#2C2420] focus:outline-none focus:border-[#9E7D69]"
                    >
                      {budgetRanges.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-[#4A3E38] font-medium block mb-2">
                      Customization Notes & Style Inquiries
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Would love deep back neck with antique pearl tassels, slightly shorter kurti length, specific blouse sleeve preference..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full p-2.5 bg-white border border-[#D9CEBF] text-xs text-[#2C2420] focus:outline-none focus:border-[#9E7D69]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: Client Details & Consultation Mode */}
              {step === 3 && (
                <div className="space-y-4 animate-fadeIn">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-[#4A3E38] font-medium block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full p-2.5 bg-white border border-[#D9CEBF] text-xs text-[#2C2420] focus:outline-none focus:border-[#9E7D69]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs uppercase tracking-wider text-[#4A3E38] font-medium block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-2.5 bg-white border border-[#D9CEBF] text-xs text-[#2C2420] focus:outline-none focus:border-[#9E7D69]"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-wider text-[#4A3E38] font-medium block mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98110..."
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full p-2.5 bg-white border border-[#D9CEBF] text-xs text-[#2C2420] focus:outline-none focus:border-[#9E7D69]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-[#4A3E38] font-medium block mb-2">
                      Preferred Mode of Consultation
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, consultationType: 'virtual' })}
                        className={`p-3 border text-center flex flex-col items-center justify-center space-y-1 ${
                          formData.consultationType === 'virtual'
                            ? 'border-[#9E7D69] bg-[#F8F4EE] text-[#9E7D69]'
                            : 'border-[#D9CEBF] text-[#705F55]'
                        }`}
                      >
                        <Video className="w-4 h-4" />
                        <span className="text-[10px] uppercase tracking-wider font-medium">Virtual Video</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, consultationType: 'atelier' })}
                        className={`p-3 border text-center flex flex-col items-center justify-center space-y-1 ${
                          formData.consultationType === 'atelier'
                            ? 'border-[#9E7D69] bg-[#F8F4EE] text-[#9E7D69]'
                            : 'border-[#D9CEBF] text-[#705F55]'
                        }`}
                      >
                        <MapPin className="w-4 h-4" />
                        <span className="text-[10px] uppercase tracking-wider font-medium">Atelier Visit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, consultationType: 'whatsapp' })}
                        className={`p-3 border text-center flex flex-col items-center justify-center space-y-1 ${
                          formData.consultationType === 'whatsapp'
                            ? 'border-[#9E7D69] bg-[#F8F4EE] text-[#9E7D69]'
                            : 'border-[#D9CEBF] text-[#705F55]'
                        }`}
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span className="text-[10px] uppercase tracking-wider font-medium">WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E8E1D9]">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-wider text-[#705F55] hover:text-[#2C2420]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                ) : <div />}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    className="px-6 py-2.5 bg-[#8C6B58] text-[#FAF8F5] text-xs tracking-[0.2em] uppercase font-medium flex items-center space-x-1.5"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    id="submit-bespoke-request-btn"
                    type="submit"
                    className="px-8 py-3 bg-[#8C6B58] hover:bg-[#785947] text-[#FAF8F5] text-xs tracking-[0.2em] uppercase font-medium shadow-md flex items-center space-x-2"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>SUBMIT BESPOKE INQUIRY</span>
                  </button>
                )}
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
