import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandStorySection } from './components/BrandStorySection';
import { CollectionsGrid } from './components/CollectionsGrid';
import { NewEditSection } from './components/NewEditSection';
import { CampaignBespokeSection } from './components/CampaignBespokeSection';
import { ExperienceTestimonials } from './components/ExperienceTestimonials';
import { FollowJourneySection } from './components/FollowJourneySection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';

import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { BespokeCustomizationModal } from './components/BespokeCustomizationModal';
import { SearchModal } from './components/SearchModal';
import { StoryModal } from './components/StoryModal';
import { StylingConsultationModal } from './components/StylingConsultationModal';
import { CheckoutModal } from './components/CheckoutModal';
import { TrousseauStudioModal } from './components/TrousseauStudioModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { ToastNotification, ToastMessage } from './components/ToastNotification';

import { PRODUCTS } from './data/mockData';
import { Product, CartItem, Category } from './types';
import { ArrowLeft, Filter, SlidersHorizontal, Grid2X2, Grid3X3, Sparkles, Check, ChevronDown } from 'lucide-react';

export function App() {
  // Global State
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [activeCurrency, setActiveCurrency] = useState<string>('INR');
  
  // Category Page Filtering & Sorting
  const [selectedFabricFilter, setSelectedFabricFilter] = useState<string>('All');
  const [selectedSort, setSelectedSort] = useState<'featured' | 'price-low' | 'price-high' | 'newest'>('featured');
  const [viewColumns, setViewColumns] = useState<'editorial' | 'grid'>('grid');

  // Modals & Drawers
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCustomizationOpen, setIsCustomizationOpen] = useState<boolean>(false);
  const [isStoryOpen, setIsStoryOpen] = useState<boolean>(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isTrousseauOpen, setIsTrousseauOpen] = useState<boolean>(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState<boolean>(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: ToastMessage['type'], title: string, message: string) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart & Wishlist with localStorage persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('hasren_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistItems, setWishlistItems] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('hasren_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('hasren_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('hasren_wishlist', JSON.stringify(wishlistItems));
    } catch (e) {
      console.error(e);
    }
  }, [wishlistItems]);

  // Currency Conversion Rates (Base: INR)
  const currencyRates: Record<string, { symbol: string; rate: number }> = {
    INR: { symbol: '₹', rate: 1 },
    USD: { symbol: '$', rate: 0.012 },
    GBP: { symbol: '£', rate: 0.0094 },
    EUR: { symbol: '€', rate: 0.011 },
  };

  const formatPrice = (amountINR: number) => {
    const config = currencyRates[activeCurrency] || currencyRates.INR;
    const converted = Math.round(amountINR * config.rate);
    return `${config.symbol} ${converted.toLocaleString('en-IN')}`;
  };

  // Cart Operations
  const handleAddToCart = (
    product: Product,
    selectedSize: string = 'M',
    selectedColor: string = 'Standard',
    customMeasurements?: CartItem['customMeasurements']
  ) => {
    const existingIndex = cartItems.findIndex(
      (item) =>
        item.product.id === product.id &&
        item.selectedSize === selectedSize &&
        item.selectedColor === selectedColor
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      const newItem: CartItem = {
        id: `${product.id}-${selectedSize}-${selectedColor}-${Date.now()}`,
        product,
        selectedSize,
        selectedColor,
        quantity: 1,
        customMeasurements,
      };
      setCartItems((prev) => [...prev, newItem]);
    }

    addToast(
      'cart',
      'Added to Shopping Bag',
      `${product.name} (Size: ${selectedSize}) has been reserved in your atelier bag.`
    );
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Wishlist Operations
  const handleToggleWishlist = (product: Product) => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        addToast('info', 'Removed from Wishlist', `${product.name} removed from your saved pieces.`);
        return prev.filter((item) => item.id !== product.id);
      } else {
        addToast('wishlist', 'Saved to Wishlist', `${product.name} added to your private curation.`);
        return [...prev, product];
      }
    });
  };

  const isWishlisted = (productId: string) => {
    return wishlistItems.some((item) => item.id === productId);
  };

  const handleMoveWishlistToCart = (product: Product) => {
    handleAddToCart(product, product.sizes[0] || 'M', product.colors[0]?.name || 'Standard');
    handleToggleWishlist(product);
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  };

  // Filtered and Sorted Products for category browse view
  const categoryProducts = useMemo(() => {
    let list = PRODUCTS;

    if (selectedCategory === 'New Arrivals') {
      list = list.filter((p) => p.isNew);
    } else if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (selectedFabricFilter !== 'All') {
      list = list.filter((p) => p.fabric.toLowerCase().includes(selectedFabricFilter.toLowerCase()));
    }

    const sorted = [...list];
    if (selectedSort === 'price-low') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'price-high') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'newest') {
      sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return sorted;
  }, [selectedCategory, selectedFabricFilter, selectedSort]);

  const handleScrollToCollections = () => {
    const el = document.getElementById('explore-collections-heading');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleShopTaggedItem = (productName: string) => {
    const found = PRODUCTS.find((p) => p.name.toLowerCase() === productName.toLowerCase());
    if (found) {
      setQuickViewProduct(found);
    } else {
      setSelectedCategory('All');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2C2420]">
      {/* 1. Header Navigation Bar */}
      <Navbar
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setSelectedFabricFilter('All');
          if (cat !== 'All') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        selectedCategory={selectedCategory}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlistItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCustomization={() => setIsCustomizationOpen(true)}
        onOpenStory={() => setIsStoryOpen(true)}
        onOpenConsultation={() => setIsConsultationOpen(true)}
        onOpenTrousseauStudio={() => setIsTrousseauOpen(true)}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        activeCurrency={activeCurrency}
        onChangeCurrency={setActiveCurrency}
      />

      <main className="flex-1">
        {/* Category Active Filter Bar (shown when filtering by category) */}
        {selectedCategory !== 'All' ? (
          <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-fadeIn">
            {/* Header Breadcrumb & Title */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#E8E1D9] mb-6 gap-4">
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedFabricFilter('All');
                  }}
                  className="p-2 bg-[#F4EFEA] hover:bg-[#EAE2D8] text-[#2C2420] transition-colors rounded-xs flex items-center space-x-1.5 text-xs tracking-wider uppercase font-medium"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Main Atelier</span>
                </button>
                <h1 className="font-serif text-3xl sm:text-4xl text-[#2C2420] font-light uppercase tracking-wide">
                  {selectedCategory}
                </h1>
              </div>

              {/* Controls: View switch & Sort */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 bg-[#F4EFEA] p-1 border border-[#E0D5C7] rounded-xs">
                  <button
                    type="button"
                    onClick={() => setViewColumns('grid')}
                    className={`p-1.5 rounded-xs transition-colors ${
                      viewColumns === 'grid' ? 'bg-[#2C2420] text-white shadow-xs' : 'text-[#705F55]'
                    }`}
                    title="4-Column Grid"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewColumns('editorial')}
                    className={`p-1.5 rounded-xs transition-colors ${
                      viewColumns === 'editorial' ? 'bg-[#2C2420] text-white shadow-xs' : 'text-[#705F55]'
                    }`}
                    title="Editorial 2-Column"
                  >
                    <Grid2X2 className="w-4 h-4" />
                  </button>
                </div>

                <select
                  value={selectedSort}
                  onChange={(e) => setSelectedSort(e.target.value as any)}
                  className="bg-[#F4EFEA] border border-[#E0D5C7] text-xs font-serif text-[#2C2420] p-2 pr-3 focus:outline-none rounded-xs cursor-pointer"
                >
                  <option value="featured">Sort: Atelier Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Latest Curations</option>
                </select>
              </div>
            </div>

            {/* Fabric Filters Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-6 text-xs">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#9E7D69] font-medium flex-shrink-0 mr-2">
                FABRIC FILTER:
              </span>
              {['All', 'Organza', 'Silk', 'Crepe', 'Georgette', 'Brocade'].map((fabric) => (
                <button
                  key={fabric}
                  onClick={() => setSelectedFabricFilter(fabric)}
                  className={`px-3 py-1.5 rounded-xs tracking-wider transition-all flex-shrink-0 ${
                    selectedFabricFilter === fabric
                      ? 'bg-[#2C2420] text-white font-medium shadow-xs'
                      : 'bg-[#F4EFEA] border border-[#E0D5C7] text-[#5A4D45] hover:border-[#9E7D69]'
                  }`}
                >
                  {fabric}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            {categoryProducts.length === 0 ? (
              <div className="text-center py-16 bg-[#F4EFEA] border border-[#E0D5C7] rounded-xs">
                <p className="font-serif text-xl text-[#2C2420]">No silhouettes match the selected fabric filter.</p>
                <button
                  onClick={() => setSelectedFabricFilter('All')}
                  className="mt-3 text-xs text-[#9E7D69] underline uppercase tracking-wider"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div
                className={`grid gap-6 sm:gap-8 ${
                  viewColumns === 'editorial'
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                }`}
              >
                {categoryProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group flex flex-col cursor-pointer"
                    onClick={() => setQuickViewProduct(product)}
                  >
                    <div className="relative aspect-3/4 overflow-hidden bg-[#ECE5DC] mb-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleWishlist(product);
                        }}
                        className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                          isWishlisted(product.id)
                            ? 'bg-[#9E7D69] text-white'
                            : 'bg-[#FAF8F5]/80 text-[#2C2420] hover:bg-white'
                        }`}
                      >
                        <span className="sr-only">Wishlist</span>
                        <span className="text-sm">♥</span>
                      </button>
                      {product.isNew && (
                        <span className="absolute top-3 left-3 bg-[#FAF8F5]/90 backdrop-blur-xs text-[#2C2420] text-[9px] tracking-[0.2em] uppercase font-medium px-2 py-0.5 shadow-xs">
                          NEW EDIT
                        </span>
                      )}
                    </div>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-serif text-lg text-[#2C2420] group-hover:text-[#9E7D69] transition-colors leading-snug">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#705F55] mt-0.5">{product.fabric}</p>
                      </div>
                      <p className="text-sm font-sans font-semibold text-[#2C2420] mt-0.5 flex-shrink-0 ml-2">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* 2. Hero Section */}
            <HeroSection
              onShopClick={handleScrollToCollections}
              onCustomizationClick={() => setIsCustomizationOpen(true)}
              onQuickViewProduct={(productId) => {
                const p = PRODUCTS.find((prod) => prod.id === productId);
                if (p) setQuickViewProduct(p);
              }}
            />

            {/* 3. Brand Story Section & Macro Craftsmanship Loupe */}
            <BrandStorySection onDiscoverStory={() => setIsStoryOpen(true)} />

            {/* 4. Explore Collections Bento Grid */}
            <CollectionsGrid onSelectCategory={(cat) => setSelectedCategory(cat)} />

            {/* 5. The New Edit (Exact 4-Card Grid from Reference) */}
            <NewEditSection
              products={PRODUCTS}
              onProductClick={(p) => setQuickViewProduct(p)}
              onQuickView={(p) => setQuickViewProduct(p)}
              onToggleWishlist={handleToggleWishlist}
              isWishlisted={isWishlisted}
              onViewAll={() => setSelectedCategory('All')}
              formatPrice={formatPrice}
              onAddToCart={(p, s, c) => {
                handleAddToCart(p, s, c);
                setIsCartOpen(true);
              }}
            />

            {/* 6. Campaign & Bespoke Services Split Section */}
            <CampaignBespokeSection
              onShopCampaign={() => setSelectedCategory('Dresses')}
              onRequestCustomLook={() => setIsCustomizationOpen(true)}
            />

            {/* 7. The Hasren Experience Testimonials */}
            <ExperienceTestimonials />

            {/* 8. Follow the Hasren Journey Lookbook Grid */}
            <FollowJourneySection onShopTaggedItem={handleShopTaggedItem} />

            {/* 9. Newsletter Section */}
            <NewsletterSection />
          </>
        )}
      </main>

      {/* 10. Luxury Dark Footer */}
      <Footer
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onOpenCustomization={() => setIsCustomizationOpen(true)}
        onOpenStory={() => setIsStoryOpen(true)}
        onOpenConsultation={() => setIsConsultationOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, size, color, measurements) => {
          handleAddToCart(p, size, color, measurements);
          setQuickViewProduct(null);
          setIsCartOpen(true);
        }}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? isWishlisted(quickViewProduct.id) : false}
        formatPrice={formatPrice}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        formatPrice={formatPrice}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToCart={handleMoveWishlistToCart}
        formatPrice={formatPrice}
      />

      <BespokeCustomizationModal
        isOpen={isCustomizationOpen}
        onClose={() => setIsCustomizationOpen(false)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(p) => {
          setQuickViewProduct(p);
        }}
        onSelectCategory={(c) => {
          setSelectedCategory(c);
        }}
        formatPrice={formatPrice}
      />

      <StoryModal
        isOpen={isStoryOpen}
        onClose={() => setIsStoryOpen(false)}
      />

      <StylingConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />

      <TrousseauStudioModal
        isOpen={isTrousseauOpen}
        onClose={() => setIsTrousseauOpen(false)}
        onBookConsultation={() => {
          setIsTrousseauOpen(false);
          setIsConsultationOpen(true);
        }}
        formatPrice={formatPrice}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderSuccess={() => {
          setCartItems([]);
          addToast('success', 'Order Confirmed', 'Your bespoke couture order has been registered.');
        }}
        formatPrice={formatPrice}
      />

      {/* Floating Toast Notifications */}
      <ToastNotification toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
export default App;
