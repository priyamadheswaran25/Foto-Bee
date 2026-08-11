import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { PortfolioItem } from '../types';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface PortfolioPageProps {
  onOpenLightbox: (items: PortfolioItem[], index: number) => void;
  onOpenEnquiry: (serviceTitle?: string) => void;
  onTriggerShutter?: () => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onOpenLightbox,
  onOpenEnquiry,
  onTriggerShutter,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const filteredItems = activeCategory === 'ALL'
    ? portfolioData
    : portfolioData.filter((item) => item.category === activeCategory);

  const handleCardClick = (items: PortfolioItem[], index: number) => {
    if (onTriggerShutter) onTriggerShutter();
    onOpenLightbox(items, index);
  };

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#c5a880]">
          CURATED GALLERY
        </span>
        <h1 className="font-serif-luxury text-4xl sm:text-6xl text-white font-light leading-tight">
          PORTFOLIO ARCHIVE
        </h1>
        <p className="text-sm text-[#c0c0ca] leading-relaxed">
          An editorial compilation of weddings, high fashion, fine art portraits, and cinematic stills.
        </p>
      </div>

      {/* Category Pills Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {['ALL', 'WEDDINGS', 'PRE-WEDDING', 'EVENTS', 'FASHION', 'PRODUCT', 'CORPORATE', 'PORTRAITS', 'BABY & MATERNITY', 'CANDID', 'CINEMATIC', 'CUSTOM', 'TRADITIONAL', 'DRONE', 'STREET', 'FESTIVAL', 'TRAVEL'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-widest transition-all ${
              activeCategory === cat
                ? 'bg-[#c5a880] text-white font-semibold'
                : 'bg-[#161620] text-[#a0a0ab] hover:text-white border border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item, index) => (
          <Tilt3DCard
            key={item.id}
            onClick={() => handleCardClick(filteredItems, index)}
            dataCursor="VIEW"
            className="rounded-2xl overflow-hidden glass-card border border-white/10 hover:border-[#c5a880]/50 transition-all duration-500"
          >
            <div className="aspect-[3/4] overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#f4f2ed] via-black/20 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                <span className="self-start px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#c5a880] text-[9px] font-mono uppercase tracking-widest border border-white/10">
                  {item.category}
                </span>

                <div className="space-y-1">
                  <h3 className="font-serif-luxury text-2xl text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#a0a0ab]">
                    {item.location} • {item.year}
                  </p>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        ))}
      </div>


    </div>
  );
};
