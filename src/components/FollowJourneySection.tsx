import React, { useState } from 'react';
import { Instagram, Heart, ShoppingBag, X, ArrowRight } from 'lucide-react';
import { LOOKBOOK_POSTS } from '../data/mockData';
import { LookbookPost } from '../types';

interface FollowJourneySectionProps {
  onShopTaggedItem?: (productName: string) => void;
}

export const FollowJourneySection: React.FC<FollowJourneySectionProps> = ({ onShopTaggedItem }) => {
  const [activePost, setActivePost] = useState<LookbookPost | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLikedPosts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="w-full py-16 sm:py-24 bg-[#FAF8F5] border-t border-[#EFE9E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-14">
          <h2
            id="follow-journey-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-[0.12em] font-light text-[#2C2420] uppercase"
          >
            FOLLOW THE HASREN JOURNEY
          </h2>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 text-[11px] sm:text-[12px] tracking-[0.26em] text-[#9E7D69] hover:text-[#2C2420] uppercase font-medium mt-2.5 transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>@HASRENSTYLES</span>
          </a>
        </div>

        {/* 6 Images Grid matching the reference screenshot */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {LOOKBOOK_POSTS.map((post) => {
            const isLiked = likedPosts[post.id];

            return (
              <div
                key={post.id}
                onClick={() => setActivePost(post)}
                className="relative aspect-square overflow-hidden bg-[#EAE3D9] group cursor-pointer"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                />

                {/* Hover overlay with Instagram icon and likes */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-2 text-center">
                  <Instagram className="w-5 h-5 mb-1.5" />
                  <span className="text-[10px] tracking-widest font-mono uppercase">
                    {(post.likes + (isLiked ? 1 : 0)).toLocaleString()} LIKES
                  </span>
                  {post.productTag && (
                    <span className="text-[9px] bg-white/20 px-2 py-0.5 mt-2 rounded-xs backdrop-blur-xs font-light">
                      Tap to view look
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Instagram Lookbook Post Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
          <div className="relative bg-[#FAF8F5] max-w-2xl w-full overflow-hidden shadow-2xl border border-[#D9CEBF] grid grid-cols-1 sm:grid-cols-2">
            <button
              onClick={() => setActivePost(null)}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/40 text-white hover:bg-black/60 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-square sm:aspect-auto sm:h-full bg-black">
              <img
                src={activePost.image}
                alt="Instagram Look"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 pb-3 border-b border-[#E8E1D9]">
                  <div className="w-7 h-7 rounded-full bg-[#9E7D69] text-white flex items-center justify-center text-[10px] font-serif font-bold">
                    HS
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold tracking-wider text-[#2C2420]">HASREN STYLES</span>
                    <span className="text-[9px] text-[#8C7A70] tracking-widest">ATELIER &bull; RAJASTHAN</span>
                  </div>
                </div>

                <p className="mt-4 text-[13px] text-[#4A3E38] leading-relaxed font-light font-serif italic">
                  “{activePost.caption}”
                </p>

                {activePost.productTag && (
                  <div className="mt-6 p-3 bg-[#F4EFEA] border border-[#E0D5C7] rounded-xs">
                    <span className="text-[9px] tracking-widest text-[#9E7D69] uppercase font-bold block mb-1">
                      FEATURED PIECE
                    </span>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-serif text-sm text-[#2C2420] font-medium">{activePost.productTag}</p>
                        <p className="text-xs text-[#705F55]">{activePost.productPrice}</p>
                      </div>
                      {onShopTaggedItem && (
                        <button
                          type="button"
                          onClick={() => {
                            onShopTaggedItem(activePost.productTag!);
                            setActivePost(null);
                          }}
                          className="p-2 bg-[#2C2420] text-white hover:bg-[#9E7D69] transition-colors rounded-xs"
                          title="Explore product"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 mt-6 border-t border-[#E8E1D9] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleLike(activePost.id)}
                  className="flex items-center space-x-1.5 text-xs text-[#2C2420] hover:text-[#9E7D69]"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      likedPosts[activePost.id] ? 'fill-red-500 text-red-500' : ''
                    }`}
                  />
                  <span>
                    {(activePost.likes + (likedPosts[activePost.id] ? 1 : 0)).toLocaleString()} likes
                  </span>
                </button>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] tracking-widest uppercase text-[#9E7D69] hover:underline flex items-center space-x-1"
                >
                  <span>View on Instagram</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
