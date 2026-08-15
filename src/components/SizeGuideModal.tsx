import React, { useState } from 'react';
import { X, Ruler, Check, Info, Sparkles } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');

  if (!isOpen) return null;

  const sizeChart = [
    { size: 'XS (34)', bustIn: '32-33', waistIn: '25-26', hipIn: '35-36', bustCm: '81-84', waistCm: '63-66', hipCm: '89-91' },
    { size: 'S (36)', bustIn: '34-35', waistIn: '27-28', hipIn: '37-38', bustCm: '86-89', waistCm: '68-71', hipCm: '94-96' },
    { size: 'M (38)', bustIn: '36-37', waistIn: '29-30', hipIn: '39-40', bustCm: '91-94', waistCm: '73-76', hipCm: '99-102' },
    { size: 'L (40)', bustIn: '38-39', waistIn: '31-32', hipIn: '41-42', bustCm: '96-99', waistCm: '78-81', hipCm: '104-107' },
    { size: 'XL (42)', bustIn: '40-42', waistIn: '33-35', hipIn: '43-45', bustCm: '101-106', waistCm: '84-89', hipCm: '109-114' },
    { size: 'XXL (44)', bustIn: '43-45', waistIn: '36-38', hipIn: '46-48', bustCm: '109-114', waistCm: '91-96', hipCm: '117-122' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative bg-[#FAF8F5] w-full max-w-2xl border border-[#D9CEBF] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#2C2420] text-[#FAF8F5] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Ruler className="w-5 h-5 text-[#D4AF9A]" />
            <div>
              <span className="text-[10px] tracking-[0.25em] text-[#D4AF9A] uppercase block">
                ATELIER TAILORING DOSSIER
              </span>
              <h2 className="font-serif text-2xl font-light uppercase tracking-wider">
                Couture Size & Fit Guide
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[#4A3E38]">
          {/* Unit Toggle */}
          <div className="flex items-center justify-between pb-4 border-b border-[#E8E1D9]">
            <p className="text-xs font-serif italic text-[#705F55]">
              All Hasren silhouettes include built-in 2-inch side margins for easy alterations.
            </p>
            <div className="flex items-center bg-[#EAE2D8] p-0.5 rounded-xs text-xs font-mono">
              <button
                onClick={() => setUnit('inches')}
                className={`px-3 py-1 rounded-xs transition-all ${
                  unit === 'inches'
                    ? 'bg-[#2C2420] text-white font-medium shadow-xs'
                    : 'text-[#4A3E38] hover:text-black'
                }`}
              >
                INCHES
              </button>
              <button
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 rounded-xs transition-all ${
                  unit === 'cm'
                    ? 'bg-[#2C2420] text-white font-medium shadow-xs'
                    : 'text-[#4A3E38] hover:text-black'
                }`}
              >
                CENTIMETERS
              </button>
            </div>
          </div>

          {/* Size Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-[#E0D5C7]">
              <thead>
                <tr className="bg-[#F4EFEA] text-[#2C2420] font-serif border-b border-[#E0D5C7]">
                  <th className="p-3">SIZE (IND/UK)</th>
                  <th className="p-3">BUST ({unit === 'inches' ? 'IN' : 'CM'})</th>
                  <th className="p-3">WAIST ({unit === 'inches' ? 'IN' : 'CM'})</th>
                  <th className="p-3">HIP ({unit === 'inches' ? 'IN' : 'CM'})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE2D8] font-mono text-[11.5px]">
                {sizeChart.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-[#FAF8F5]' : 'bg-[#F9F6F0]'}>
                    <td className="p-3 font-serif font-medium text-[#2C2420]">{row.size}</td>
                    <td className="p-3 text-[#5A4D45]">{unit === 'inches' ? row.bustIn : row.bustCm}</td>
                    <td className="p-3 text-[#5A4D45]">{unit === 'inches' ? row.waistIn : row.waistCm}</td>
                    <td className="p-3 text-[#5A4D45]">{unit === 'inches' ? row.hipIn : row.hipCm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Measuring Instructions */}
          <div className="p-4 bg-[#F4EFEA] border border-[#E0D5C7] rounded-xs space-y-3">
            <div className="flex items-center space-x-2 text-[#9E7D69]">
              <Sparkles className="w-4 h-4" />
              <h4 className="font-serif font-medium text-sm text-[#2C2420]">
                How to Measure for Made-to-Measure
              </h4>
            </div>
            <ul className="text-xs text-[#5A4D45] space-y-2 list-disc list-inside">
              <li><strong>Bust:</strong> Measure around the fullest part of your chest, keeping the tape comfortably level.</li>
              <li><strong>Waist:</strong> Measure around your natural waistline, just above your navel.</li>
              <li><strong>Hips:</strong> Measure around the fullest part of your hips and seat (approximately 8 inches below waist).</li>
              <li><strong>Lehenga/Anarkali Length:</strong> Measure from your waist down to where you want the hem to fall with your celebratory heels on.</li>
            </ul>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={onClose}
              className="px-8 py-2.5 bg-[#8C6B58] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#785947] transition-colors"
            >
              GOT IT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
