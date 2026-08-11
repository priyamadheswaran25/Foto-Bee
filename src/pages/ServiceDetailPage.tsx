import React from 'react';
import { ArrowLeft, CheckCircle2, ArrowUpRight, Sparkles, ShieldCheck, Film } from 'lucide-react';
import { motion } from 'motion/react';
import { servicesData } from '../data/servicesData';
import { PortfolioItem, ServiceItem } from '../types';

interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (route: string) => void;
  onOpenEnquiry: (serviceTitle: string) => void;
  onOpenLightbox: (items: PortfolioItem[], index: number) => void;
  onOpenAnimatic?: (service: ServiceItem) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  slug,
  onNavigate,
  onOpenEnquiry,
  onOpenLightbox,
  onOpenAnimatic,
}) => {
  const service = servicesData.find((s) => s.slug === slug) || servicesData[0];

  const galleryItems: PortfolioItem[] = service.galleryImages.map((img, i) => ({
    id: `srv-gal-${i}`,
    title: `${service.title} Highlight ${i + 1}`,
    category: 'WEDDINGS',
    serviceSlug: service.slug,
    image: img,
    location: 'Studio Archive',
    year: '2025',
    description: `A master frame captured under our ${service.title} assignment methodology.`
  }));

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-16">
      {/* Back button */}
      <button
        onClick={() => onNavigate('/services')}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#a0a0ab] hover:text-[#c5a880] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> BACK TO SERVICES
      </button>

      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[21/9] min-h-[320px]">
        <img
          src={service.heroImage}
          alt={service.title}
          className="w-full h-full object-cover filter brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#f4f2ed] via-black/40 to-transparent" />

        <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end max-w-3xl space-y-3">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#c5a880]/20 border border-[#c5a880]/40 text-[#c5a880] text-[10px] font-mono uppercase tracking-widest self-start">
              EXPERT SERVICE
            </span>


          </div>

          <h1 className="font-serif-luxury text-3xl sm:text-5xl text-white font-light">
            {service.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#d0d0d8]">
            {service.subtitle}
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Detailed Description */}
        <div className="lg:col-span-8 space-y-12">
          <div className="space-y-4">
            <h2 className="font-serif-luxury text-2xl md:text-3xl text-white">
              ABOUT THIS SERVICE
            </h2>
            <p className="text-sm text-[#c0c0ca] leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          {/* Key Features */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="font-serif-luxury text-xl text-white">
              KEY SERVICE FEATURES
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.keyFeatures.map((kf, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-[#a0a0ab] p-3 rounded-xl bg-black/5 border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-[#c5a880] shrink-0" />
                  <span>{kf}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery Preview */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="font-serif-luxury text-xl text-white">
              FEATURED IMAGERY
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {service.galleryImages.map((img, idx) => (
                <motion.div
                  key={`${service.id}-${idx}`}
                  initial={{ opacity: 0, x: 200, scale: 0.6 }}
                  whileInView={{ opacity: 1, x: 0, scale: [0.6, 1.05, 1] }}
                  viewport={{ once: true, margin: "0px" }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.15, times: [0, 0.7, 1] }}
                  onClick={() => onOpenLightbox(galleryItems, idx)}
                  className="group cursor-pointer aspect-[20/16] rounded-xl overflow-hidden glass-card relative border border-white/10"
                >
                  <img
                    src={img}
                    alt="Gallery item"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Why Choose Reasons */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="font-serif-luxury text-xl text-white">
              THE FOTO BEE ADVANTAGE
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {service.whyChooseReasons.map((r, i) => (
                <div key={i} className="glass-card rounded-2xl p-5 space-y-2">
                  <span className="text-[10px] font-mono text-[#c5a880]">0{i + 1}</span>
                  <h4 className="font-serif-luxury text-lg text-white">{r.title}</h4>
                  <p className="text-xs text-[#a0a0ab]">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Deliverables & CTA Box */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel rounded-3xl p-6 md:p-8 border border-[#c5a880]/30 space-y-6 sticky top-28">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#c5a880]">
                DELIVERABLES
              </span>
              <h3 className="font-serif-luxury text-2xl text-white">
                WHAT YOU RECEIVE
              </h3>
            </div>

            <ul className="space-y-3 border-t border-b border-white/10 py-4 text-xs text-[#c0c0ca]">
              {service.deliverables.map((del, i) => (
                <li key={i} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#a0a0ab]">
                IDEAL FOR
              </span>
              <p className="text-xs text-white bg-black/5 p-3 rounded-xl border border-white/5">
                {service.idealFor}
              </p>
            </div>


          </div>
        </div>
      </div>
    </div>
  );
};
