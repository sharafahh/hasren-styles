import React, { useState } from 'react';
import { X, Heart, ShoppingBag, Sparkles, Check, Ruler, Truck, ShieldCheck } from 'lucide-react';
import { Product } from '../types';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    selectedSize: string,
    selectedColor: string,
    customMeasurements?: {
      bust?: string;
      waist?: string;
      hips?: string;
      length?: string;
      shoulder?: string;
      notes?: string;
    }
  ) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  formatPrice: (val: number) => string;
  onOpenSizeGuide?: () => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  formatPrice,
  onOpenSizeGuide,
}) => {
  if (!product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Standard');
  const [showCustomFitForm, setShowCustomFitForm] = useState(false);
  const [measurements, setMeasurements] = useState({
    bust: '',
    waist: '',
    hips: '',
    length: '',
    shoulder: '',
    notes: '',
  });
  const [addedAnimation, setAddedAnimation] = useState(false);

  const allImages = [product.image, ...(product.additionalImages || [])];

  const handleAdd = () => {
    onAddToCart(
      product,
      selectedSize,
      selectedColor,
      selectedSize === 'Custom Fit' ? measurements : undefined
    );
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative bg-[#FAF8F5] w-full max-w-4xl border border-[#D9CEBF] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-quickview-btn"
          onClick={onClose}
          className="absolute top-3 right-3 z-30 w-8 h-8 rounded-full bg-white/90 text-[#2C2420] hover:bg-[#2C2420] hover:text-white flex items-center justify-center transition-colors shadow-xs"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Image Carousel & Gallery */}
        <div className="md:w-1/2 bg-[#ECE5DC] flex flex-col">
          <div className="relative aspect-3/4 sm:aspect-4/5 w-full overflow-hidden bg-[#E2D8CC]">
            <img
              src={allImages[activeImageIndex] || product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-all duration-300"
            />
            {product.isNew && (
              <span className="absolute top-4 left-4 bg-[#FAF8F5]/90 backdrop-blur-xs text-[#2C2420] text-[9px] tracking-[0.2em] uppercase font-medium px-2 py-0.5 shadow-xs">
                NEW EDIT
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {allImages.length > 1 && (
            <div className="flex items-center space-x-2 p-3 bg-[#FAF8F5] border-t border-[#E8E1D9] overflow-x-auto">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-14 h-16 rounded-xs overflow-hidden border-2 transition-all flex-shrink-0 ${
                    activeImageIndex === idx ? 'border-[#9E7D69]' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={img} alt="thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Interactive Sizing */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto max-h-[85vh] flex flex-col justify-between">
          <div>
            <span className="text-[10px] tracking-[0.25em] text-[#9E7D69] uppercase font-medium">
              {product.category} &bull; ATELIER CRAFT
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2C2420] font-light mt-1 mb-2">
              {product.name}
            </h2>

            {/* Pricing */}
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-xl font-sans font-medium text-[#2C2420]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#9E8C7F] line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              <span className="text-[10px] tracking-wider uppercase text-[#9E7D69] bg-[#F4EFEA] px-2 py-0.5">
                Taxes Included
              </span>
            </div>

            <p className="text-[13.5px] text-[#5A4D45] font-light leading-relaxed mb-5">
              {product.description}
            </p>

            {/* Color Swatches */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] tracking-wider uppercase font-medium text-[#4A3E38]">
                    COLOR: <span className="text-[#9E7D69]">{selectedColor}</span>
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  {product.colors.map((col) => (
                    <button
                      key={col.name}
                      type="button"
                      onClick={() => setSelectedColor(col.name)}
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                        selectedColor === col.name ? 'border-[#2C2420] scale-110' : 'border-[#D9CEBF]'
                      }`}
                      style={{ backgroundColor: col.hex }}
                      title={col.name}
                    >
                      {selectedColor === col.name && (
                        <Check className="w-3 h-3 text-white drop-shadow-xs" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] tracking-wider uppercase font-medium text-[#4A3E38]">
                  SELECT SIZE
                </span>
                <div className="flex items-center space-x-3">
                  {onOpenSizeGuide && (
                    <button
                      type="button"
                      onClick={onOpenSizeGuide}
                      className="text-[11px] text-[#705F55] hover:text-[#2C2420] underline uppercase tracking-wider"
                    >
                      Size Chart
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowCustomFitForm(!showCustomFitForm)}
                    className="text-[11px] text-[#9E7D69] hover:underline flex items-center space-x-1 uppercase tracking-wider font-medium"
                  >
                    <Ruler className="w-3 h-3" />
                    <span>Custom Fit</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      if (size === 'Custom Fit') {
                        setShowCustomFitForm(true);
                      }
                    }}
                    className={`px-3.5 py-1.5 text-xs tracking-wider transition-all border ${
                      selectedSize === size
                        ? 'bg-[#2C2420] text-white border-[#2C2420]'
                        : 'bg-[#FAF8F5] text-[#2C2420] border-[#D9CEBF] hover:border-[#9E7D69]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Custom Measurement Input Fields */}
            {showCustomFitForm && (
              <div className="p-4 bg-[#F5EFEB] border border-[#E0D5C7] mb-5 text-xs space-y-3 rounded-xs animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="font-serif font-medium text-sm text-[#2C2420]">
                    Atelier Made-to-Measure (Inches)
                  </span>
                  <span className="text-[10px] text-[#9E7D69] uppercase">Complimentary</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] uppercase text-[#705F55]">Bust</label>
                    <input
                      type="text"
                      placeholder="e.g. 36"
                      value={measurements.bust}
                      onChange={(e) => setMeasurements({ ...measurements, bust: e.target.value })}
                      className="w-full p-1.5 bg-white border border-[#D9CEBF] text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-[#705F55]">Waist</label>
                    <input
                      type="text"
                      placeholder="e.g. 29"
                      value={measurements.waist}
                      onChange={(e) => setMeasurements({ ...measurements, waist: e.target.value })}
                      className="w-full p-1.5 bg-white border border-[#D9CEBF] text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-[#705F55]">Hips</label>
                    <input
                      type="text"
                      placeholder="e.g. 39"
                      value={measurements.hips}
                      onChange={(e) => setMeasurements({ ...measurements, hips: e.target.value })}
                      className="w-full p-1.5 bg-white border border-[#D9CEBF] text-xs focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Fabric & Delivery Info */}
            <div className="border-t border-[#E8E1D9] pt-4 space-y-2 text-xs text-[#705F55]">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-[#9E7D69]" />
                <span><strong>Fabric:</strong> {product.fabric}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Truck className="w-3.5 h-3.5 text-[#9E7D69]" />
                <span><strong>Delivery:</strong> {product.deliveryTime}</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#9E7D69]" />
                <span><strong>Alterations:</strong> Free lifetime fitting adjustment</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-6 pt-4 border-t border-[#E8E1D9] flex items-center space-x-3">
            <button
              id="modal-add-to-bag-btn"
              type="button"
              onClick={handleAdd}
              className={`flex-1 py-3.5 px-6 text-[12px] tracking-[0.24em] uppercase font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
                addedAnimation
                  ? 'bg-[#4A7C59] text-white'
                  : 'bg-[#8C6B58] hover:bg-[#785947] text-[#FAF8F5]'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>ADDED TO BAG</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO BAG</span>
                </>
              )}
            </button>

            <button
              id="modal-wishlist-btn"
              type="button"
              onClick={() => onToggleWishlist(product)}
              className={`p-3.5 border transition-colors ${
                isWishlisted
                  ? 'border-[#9E7D69] bg-[#9E7D69] text-white'
                  : 'border-[#D9CEBF] hover:border-[#2C2420] text-[#2C2420]'
              }`}
              title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
