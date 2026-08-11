import React from 'react';
import { ArrowUpRight, CheckCircle2, Film } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { ServiceItem } from '../types';

interface ServicesPageProps {
  onNavigate: (route: string) => void;
  onOpenEnquiry: (serviceTitle: string) => void;
  onOpenAnimatic?: (service: ServiceItem) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onOpenEnquiry,
  onOpenAnimatic,
}) => {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-[18px] font-mono uppercase tracking-[0.4em] text-[#c5a880] font-bold">
          OFFERINGS ARCHIVE
        </span>
        <h1 className="font-serif-luxury text-4xl sm:text-6xl text-gray-900 font-bold leading-tight">
          PHOTOGRAPHY SERVICES
        </h1>
        <p className="text-[16px] text-gray-800 leading-relaxed font-medium">
          From once-in-a-lifetime celebrations to powerful brand stories, we create imagery that feels timeless.
        </p>
      </div>

      {/* Grid of all 11 Services */}
      <div className="space-y-16">
        {servicesData.map((srv, index) => (
          <div
            key={srv.id}
            className="glass-panel rounded-3xl p-6 md:p-10 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-[#c5a880]/30 transition-all"
          >
            {/* Image */}
            <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 group cursor-pointer" onClick={() => onNavigate(`/services/${srv.slug}`)}>
                <img
                  src={srv.cardImage}
                  alt={srv.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-50" />
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#c5a880]">
                CATEGORY 0{index + 1}
              </span>
              <h2 className="font-serif-luxury text-3xl md:text-4xl text-white">
                {srv.title}
              </h2>
              <p className="text-xs md:text-sm text-[#c0c0ca] leading-relaxed">
                {srv.shortDescription}
              </p>

              {/* Key Features Bullet List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {srv.keyFeatures.slice(0, 4).map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#a0a0ab]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a880] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-4">


                <button
                  onClick={() => onNavigate(`/services/${srv.slug}`)}
                  className="px-5 py-2.5 rounded-full bg-black/5 border border-white/10 text-xs uppercase tracking-widest text-white hover:border-[#c5a880] hover:text-[#c5a880] transition-colors flex items-center gap-2"
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c5a880] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#c5a880]"></span>
                  </span>
                  VIEW DETAILS
                </button>


              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
