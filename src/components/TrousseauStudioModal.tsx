import React, { useState } from 'react';
import { X, Sparkles, Check, Scissors, Layers, Palette, Calendar, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';
import { EMBROIDERY_MACRO_IMAGE } from '../data/mockData';

interface TrousseauStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookConsultation: () => void;
  formatPrice: (amount: number) => string;
}

export const TrousseauStudioModal: React.FC<TrousseauStudioModalProps> = ({
  isOpen,
  onClose,
  onBookConsultation,
  formatPrice,
}) => {
  if (!isOpen) return null;

  // Custom Studio State
  const [selectedSilhouette, setSelectedSilhouette] = useState('Layered Bridal Lehenga');
  const [selectedFabric, setSelectedFabric] = useState('Mulberry Raw Silk & Tissue Organza');
  const [selectedEmbroidery, setSelectedEmbroidery] = useState('Hand-beaten Zardosi & Nakshi');
  const [selectedPalette, setSelectedPalette] = useState('Rose Gold & Ivory');
  const [notes, setNotes] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const silhouettes = [
    { name: 'Layered Bridal Lehenga', basePrice: 125000, days: 30, desc: 'Full 16-kali flare with can-can and double dupatta drape.' },
    { name: 'Architectural Anarkali Gown', basePrice: 65000, days: 21, desc: 'Floor-sweeping structured flare with structured bodice.' },
    { name: 'Pre-Draped Concept Saree', basePrice: 48000, days: 14, desc: 'Sculptural pallu pleating paired with hand-embroidered corset blouse.' },
    { name: 'Bespoke Co-ord Cape Set', basePrice: 42000, days: 12, desc: 'Modern sharara/palazzo trousers with floor-length sheer organza cape.' },
  ];

  const fabrics = [
    { name: 'Mulberry Raw Silk & Tissue Organza', premium: 12000, texture: 'Subtle sheen, rich fall' },
    { name: 'Pure Handloom Chanderi & Banarasi Brocade', premium: 18000, texture: 'Heirloom gold metallic weave' },
    { name: 'Weightless French Chiffon & Georgette', premium: 6000, texture: 'Effortless drape & mobility' },
    { name: 'Italian Silk Crepe', premium: 8000, texture: 'Modern matte architectural silhouette' },
  ];

  const embroideryStyles = [
    { name: 'Hand-beaten Zardosi & Nakshi', premium: 25000, origin: 'Old Delhi & Jaipur' },
    { name: 'Mukaish & Badla Metallic Flecks', premium: 15000, origin: 'Lucknow Atelier' },
    { name: 'Fine Silk Resham & Cutdana Highlights', premium: 18000, origin: 'Kashmir & Varanasi' },
    { name: 'Tone-on-Tone Pearl & Crystal Pavé', premium: 22000, origin: 'Contemporary Atelier' },
  ];

  const colorPalettes = [
    { name: 'Rose Gold & Ivory', hex1: '#F4EDE7', hex2: '#B8977E' },
    { name: 'Espresso Bronze & Champagne', hex1: '#3D312A', hex2: '#D4C4B5' },
    { name: 'Royal Crimson & Antique Gold', hex1: '#7A1C24', hex2: '#C5A059' },
    { name: 'Powder Sage & Silver Mist', hex1: '#C8D3C5', hex2: '#E5EBEA' },
    { name: 'Midnight Indigo & Platinum', hex1: '#1E2538', hex2: '#CBD3D6' },
  ];

  const currentSil = silhouettes.find((s) => s.name === selectedSilhouette) || silhouettes[0];
  const currentFab = fabrics.find((f) => f.name === selectedFabric) || fabrics[0];
  const currentEmb = embroideryStyles.find((e) => e.name === selectedEmbroidery) || embroideryStyles[0];

  const estimatedTotal = currentSil.basePrice + currentFab.premium + currentEmb.premium;

  const handleSaveDreamLook = () => {
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
      onBookConsultation();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative bg-[#FAF8F5] w-full max-w-5xl border border-[#D9CEBF] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#2C2420] text-[#FAF8F5] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Sparkles className="w-5 h-5 text-[#D4AF9A]" />
            <div>
              <span className="text-[10px] tracking-[0.3em] text-[#D4AF9A] uppercase block">
                ATELIER BESPOKE STUDIO
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-light uppercase tracking-wider">
                Interactive Trousseau Designer
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Studio Workspace */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left 7 Columns: Selection Controls */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Silhouette */}
            <div>
              <label className="text-[11px] font-serif uppercase tracking-[0.2em] text-[#9E7D69] font-semibold block mb-2">
                1. Select Core Silhouette
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {silhouettes.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => setSelectedSilhouette(s.name)}
                    className={`p-3.5 text-left border rounded-xs transition-all ${
                      selectedSilhouette === s.name
                        ? 'border-[#9E7D69] bg-[#F4EFEA] text-[#2C2420] shadow-xs'
                        : 'border-[#E0D5C7] bg-[#FAF8F5] text-[#5A4D45] hover:border-[#9E7D69]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif font-medium text-sm text-[#2C2420]">{s.name}</span>
                      {selectedSilhouette === s.name && <Check className="w-4 h-4 text-[#9E7D69]" />}
                    </div>
                    <p className="text-[11px] text-[#705F55] leading-relaxed">{s.desc}</p>
                    <p className="text-[11px] font-mono font-medium text-[#2C2420] mt-1.5">
                      Base: {formatPrice(s.basePrice)} &bull; {s.days} Days Crafting
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Fabric & Texture */}
            <div>
              <label className="text-[11px] font-serif uppercase tracking-[0.2em] text-[#9E7D69] font-semibold block mb-2">
                2. Select Heirloom Fabric
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {fabrics.map((f) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setSelectedFabric(f.name)}
                    className={`p-3 text-left border rounded-xs transition-all ${
                      selectedFabric === f.name
                        ? 'border-[#9E7D69] bg-[#F4EFEA] text-[#2C2420]'
                        : 'border-[#E0D5C7] bg-[#FAF8F5] text-[#5A4D45] hover:border-[#9E7D69]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-medium text-xs text-[#2C2420]">{f.name}</span>
                      {selectedFabric === f.name && <Check className="w-3.5 h-3.5 text-[#9E7D69]" />}
                    </div>
                    <p className="text-[10.5px] text-[#705F55] mt-0.5">{f.texture}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Artisan Embroidery Heritage */}
            <div>
              <label className="text-[11px] font-serif uppercase tracking-[0.2em] text-[#9E7D69] font-semibold block mb-2">
                3. Karigari & Embroidery Technique
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {embroideryStyles.map((e) => (
                  <button
                    key={e.name}
                    type="button"
                    onClick={() => setSelectedEmbroidery(e.name)}
                    className={`p-3 text-left border rounded-xs transition-all ${
                      selectedEmbroidery === e.name
                        ? 'border-[#9E7D69] bg-[#F4EFEA] text-[#2C2420]'
                        : 'border-[#E0D5C7] bg-[#FAF8F5] text-[#5A4D45] hover:border-[#9E7D69]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-medium text-xs text-[#2C2420]">{e.name}</span>
                      {selectedEmbroidery === e.name && <Check className="w-3.5 h-3.5 text-[#9E7D69]" />}
                    </div>
                    <p className="text-[10.5px] text-[#705F55] mt-0.5">Atelier: {e.origin}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Bespoke Color Theme */}
            <div>
              <label className="text-[11px] font-serif uppercase tracking-[0.2em] text-[#9E7D69] font-semibold block mb-2">
                4. Select Atelier Color Palette
              </label>
              <div className="flex flex-wrap gap-2">
                {colorPalettes.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedPalette(c.name)}
                    className={`px-3 py-2 border rounded-xs flex items-center space-x-2 transition-all ${
                      selectedPalette === c.name
                        ? 'border-[#9E7D69] bg-[#F4EFEA] text-[#2C2420] font-medium'
                        : 'border-[#E0D5C7] text-[#5A4D45]'
                    }`}
                  >
                    <div className="flex -space-x-1">
                      <span className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: c.hex1 }} />
                      <span className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: c.hex2 }} />
                    </div>
                    <span className="text-xs">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right 5 Columns: Atelier Summary & Live Dossier */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#F4EFEA] p-6 border border-[#E0D5C7] rounded-xs">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E0D5C7]">
                <span className="text-[10px] tracking-[0.25em] text-[#9E7D69] uppercase font-medium">
                  BESPOKE SPECIFICATION
                </span>
                <span className="text-xs text-[#705F55] font-mono">CODE: TROUSSEAU-{Math.floor(1000 + Math.random() * 9000)}</span>
              </div>

              {/* Visual Preview Snapshot */}
              <div className="relative aspect-16/9 bg-[#2C2420] overflow-hidden rounded-xs">
                <img
                  src={EMBROIDERY_MACRO_IMAGE}
                  alt="Custom Atelier Texture"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                  <p className="text-[10px] uppercase tracking-widest text-[#D4AF9A]">Active Palette Preview</p>
                  <p className="font-serif text-lg font-light">{selectedPalette}</p>
                </div>
              </div>

              {/* Spec List */}
              <div className="space-y-2 text-xs text-[#4A3E38]">
                <div className="flex justify-between py-1 border-b border-[#EAE2D8]">
                  <span className="text-[#705F55]">Silhouette:</span>
                  <span className="font-serif font-medium text-right text-[#2C2420]">{selectedSilhouette}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#EAE2D8]">
                  <span className="text-[#705F55]">Fabric:</span>
                  <span className="font-serif font-medium text-right text-[#2C2420]">{selectedFabric}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#EAE2D8]">
                  <span className="text-[#705F55]">Embroidery:</span>
                  <span className="font-serif font-medium text-right text-[#2C2420]">{selectedEmbroidery}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#EAE2D8]">
                  <span className="text-[#705F55]">Crafting Window:</span>
                  <span className="font-mono font-medium text-[#2C2420]">{currentSil.days} Working Days</span>
                </div>
              </div>

              {/* Estimated Pricing */}
              <div className="p-4 bg-white border border-[#D9CEBF] rounded-xs mt-4">
                <p className="text-[10px] tracking-[0.2em] text-[#705F55] uppercase">
                  ESTIMATED ATELIER VALUE
                </p>
                <div className="flex items-baseline justify-between mt-1">
                  <h3 className="font-serif text-2xl text-[#2C2420] font-normal">
                    {formatPrice(estimatedTotal)}
                  </h3>
                  <span className="text-[11px] text-[#4A7C59] font-medium">
                    Includes 2 Fit Trials & Lifetime Support
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 space-y-2">
              <button
                type="button"
                onClick={handleSaveDreamLook}
                className="w-full py-3.5 bg-[#8C6B58] hover:bg-[#785947] text-white text-xs tracking-[0.2em] uppercase font-medium transition-colors shadow-md flex items-center justify-center space-x-2"
              >
                <span>{isSaved ? 'SAVING BESPOKE DOSSIER...' : 'SAVE & BOOK COUTURE CONSULTATION'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <p className="text-[10px] text-center text-[#705F55] italic">
                Our Head Couturiere will review this dossier during your private consultation.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
