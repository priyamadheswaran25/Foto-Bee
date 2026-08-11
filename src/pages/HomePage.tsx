import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight, Camera, Sparkles, Play, Star, ChevronLeft, ChevronRight, Instagram, Sliders, Wand2, Film } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ThreeDHero } from '../components/ThreeDHero';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { siteConfig } from '../data/siteConfig';
import { servicesData } from '../data/servicesData';
import { portfolioData } from '../data/portfolioData';
import { packagesData } from '../data/packagesData';
import { testimonialsData } from '../data/testimonialsData';
import { PortfolioItem, ServiceItem } from '../types';

interface HomePageProps {
  onNavigate: (route: string) => void;
  onOpenEnquiry: (serviceName?: string) => void;
  onOpenLightbox: (items: PortfolioItem[], index: number) => void;
  onOpenShowreel: () => void;
  onTriggerShutter?: () => void;
  onOpenEstimator?: () => void;
  onOpenDarkroom?: () => void;
  onOpenAnimatic?: (service: ServiceItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenEnquiry,
  onOpenLightbox,
  onOpenShowreel,
  onTriggerShutter,
  onOpenEstimator,
  onOpenDarkroom,
  onOpenAnimatic,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [testimonialIdx, setTestimonialIdx] = useState<number>(0);

  const { scrollY } = useScroll();
  const floatY1 = useTransform(scrollY, [0, 800], [0, -10]);
  const floatY2 = useTransform(scrollY, [0, 800], [0, -15]);
  const floatY3 = useTransform(scrollY, [0, 800], [0, -25]);
  const textFloatY = useTransform(scrollY, [0, 800], [0, 40]);

  const handleImageClick = (items: PortfolioItem[], index: number) => {
    if (onTriggerShutter) onTriggerShutter();
    onOpenLightbox(items, index);
  };

  const filteredPortfolio = activeCategory === 'ALL'
    ? portfolioData.slice(0, 8)
    : portfolioData.filter((p) => p.category === activeCategory).slice(0, 8);

  const instagramPosts = [
    { id: 'i1', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400', tag: '#WeddingPhotography' },
    { id: 'i2', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=400', tag: '#FashionEditorial' },
    { id: 'i3', img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=400', tag: '#PreWeddingLove' },
    { id: 'i4', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400', tag: '#ProductDetails' },
    { id: 'i5', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400', tag: '#NoirPortraits' },
    { id: 'i6', img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=400', tag: '#CinematicStills' },
  ];

  return (
    <div className="w-full space-y-24 md:space-y-36 pb-12">
      {/* ---------------------------------------------------- */}
      {/* 1. HERO SECTION WITH 3D EXPERIENCE                   */}
      {/* ---------------------------------------------------- */}
      <section className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#ffffff]">
        {/* Subtle Noise Texture */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-noise opacity-30" />
        </div>

        {/* Polaroid Image Cluster */}
        <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-end px-4 md:px-12 lg:px-32 mt-24 lg:mt-0">
          <div className="relative w-full max-w-[500px] h-[600px] flex items-center justify-center animate-image-zoom scale-90 lg:scale-100">
            {/* Background Aesthetic Rectangle */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[380px] h-[480px] bg-[#f4f2ed] -rotate-3 translate-x-4 shadow-sm border border-black/5"></div>
            
            {/* Polaroid 1 (Left/Back) */}
            <motion.div style={{ y: floatY1 }} className="absolute left-0 top-[15%] z-10">
              <motion.div
                initial={{ x: 200, y: 100, opacity: 0.2, rotate: 2, scale: 0.92 }}
                animate={{ x: 0, y: 0, opacity: 1, rotate: -8, scale: 1 }}
                transition={{
                  duration: 1.8,
                  delay: 0.2,
                  x: { ease: [0.16, 1, 0.3, 1] },
                  y: { ease: [0.25, 1.03, 0.5, 1] },
                  rotate: { ease: [0.16, 1, 0.3, 1] },
                  scale: { ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 1.2, ease: "linear" }
                }}
              >
                <motion.div 
                  animate={{ y: [0, -2, 0] }} 
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
                  className="p-3 pb-12 bg-white shadow-xl border border-black/5 rounded-sm"
                >
                  <img src="/wedding/wedding%20folder/wedding%201.jpg" alt="Story 1" className="w-44 h-64 md:w-52 md:h-72 object-cover" />
                </motion.div>
              </motion.div>
            </motion.div>
            
            {/* Polaroid 2 (Middle/Top) */}
            <motion.div style={{ y: floatY2 }} className="absolute left-1/2 -translate-x-1/2 top-[5%] z-20">
              <motion.div
                initial={{ x: 250, y: 120, opacity: 0.2, rotate: 12, scale: 0.92 }}
                animate={{ x: 0, y: 0, opacity: 1, rotate: 2, scale: 1 }}
                transition={{
                  duration: 2.0,
                  delay: 0.38,
                  x: { ease: [0.16, 1, 0.3, 1] },
                  y: { ease: [0.25, 1.03, 0.5, 1] },
                  rotate: { ease: [0.16, 1, 0.3, 1] },
                  scale: { ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 1.4, ease: "linear" }
                }}
              >
                <motion.div 
                  animate={{ y: [0, -2.5, 0] }} 
                  transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 2.6 }}
                  className="p-3 pb-12 bg-white shadow-2xl border border-black/5 rounded-sm"
                >
                  <img src="/wedding/wedding%20folder/wedding%202.jpg" alt="Story 2" className="w-48 h-64 md:w-56 md:h-80 object-cover" />
                </motion.div>
              </motion.div>
            </motion.div>
            
            {/* Polaroid 3 (Right/Front) */}
            <motion.div style={{ y: floatY3 }} className="absolute right-0 top-[25%] z-30">
              <motion.div
                initial={{ x: 300, y: 140, opacity: 0.2, rotate: 20, scale: 0.92 }}
                animate={{ x: 0, y: 0, opacity: 1, rotate: 10, scale: 1 }}
                transition={{
                  duration: 2.2,
                  delay: 0.56,
                  x: { ease: [0.16, 1, 0.3, 1] },
                  y: { ease: [0.25, 1.03, 0.5, 1] },
                  rotate: { ease: [0.16, 1, 0.3, 1] },
                  scale: { ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 1.6, ease: "linear" }
                }}
              >
                <motion.div 
                  animate={{ y: [0, -2, 0] }} 
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 3.0 }}
                  className="p-3 pb-12 bg-white shadow-2xl border border-black/5 rounded-sm"
                >
                  <img src="/wedding/wedding%20folder/wedding%203.jpg" alt="Story 3" className="w-44 h-64 md:w-52 md:h-72 object-cover" />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Foreground Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col justify-between min-h-[75vh] pointer-events-none">
          <motion.div style={{ y: textFloatY }} className="max-w-3xl space-y-6 pt-12 md:pt-20">
            {/* Small Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#c5a880] border border-[#c5a880] backdrop-blur-md pointer-events-auto"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-white font-mono font-bold">
                {siteConfig.brandName}
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-[#0a0a0c] tracking-tight leading-[1.05]"
            >
              WE CAPTURE <br />
              <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#0a0a0c] via-[#c5a880] to-[#e2cdb0]">
                MOMENTS THAT
              </span> <br />
              LAST FOREVER.
            </motion.h1>

            {/* Supporting Line */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xs sm:text-lg text-gray-800 max-w-xl font-medium leading-relaxed"
            >
              {siteConfig.subTagline}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4 pt-4 pointer-events-auto"
            >
              <button
                onClick={() => onNavigate('/portfolio')}
                className="px-8 py-4 rounded-full bg-[#c5a880] text-[#ffffff] font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[#d4af37] transition-all shadow-xl shadow-[#c5a880]/20 flex items-center gap-2 group"
                data-cursor="EXPLORE"
              >
                EXPLORE OUR WORK
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

            </motion.div>
          </motion.div>

          {/* Bottom Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#a0a0ab] font-mono pt-12 pointer-events-auto"
          >
            <span className="w-8 h-[1px] bg-[#c5a880]/60" />
            <span>SCROLL TO EXPLORE ↓</span>
          </motion.div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 2. INTRO / ABOUT SECTION                             */}
      {/* ---------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Brand Visual */}
          <div className="lg:col-span-5 relative group">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="/image3.jpeg"
                alt="Foto Bee Studio Camera"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-60" />
            </div>

            {/* Floating Gold Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#121218] border border-[#c5a880]/40 p-6 rounded-2xl shadow-2xl backdrop-blur-md hidden sm:block">
              <span className="block font-serif-luxury text-4xl text-[#c5a880] font-light">
                5+
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-[#a0a0ab] mt-1 font-mono">
                Years of Creative <br />
                Excellence
              </span>
            </div>
          </div>

          {/* Right Brand Story */}
          <div className="lg:col-span-7 space-y-6 lg:pl-6">
            <span className="text-sm font-mono uppercase tracking-[0.4em] text-[#c5a880] font-bold">
              ABOUT FOTO BEE STUDIO
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl text-gray-900 font-light leading-tight">
              YOUR STORY. <br />
              <span className="italic font-normal text-[#c5a880]">OUR LENS.</span>
            </h2>

            <p className="text-sm md:text-base text-gray-800 leading-relaxed font-medium">
              Foto Bee Photography is a creative photography studio dedicated to capturing authentic emotions, meaningful moments and unforgettable stories through a cinematic visual language.
            </p>

            <p className="text-xs md:text-sm text-gray-800 leading-relaxed font-medium">
              We believe that true luxury lies in subtlety and raw emotional honesty. Our team of seasoned visual artists and colorists approach each assignment with the precision of a fine artist — balancing light, emotion, and architectural framing to create heirlooms that endure.
            </p>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/10">
              {siteConfig.stats.map((st) => (
                <div key={st.label} className="space-y-1">
                  <span className="block font-serif-luxury text-3xl sm:text-4xl text-gray-900 font-bold">
                    {st.value}
                  </span>
                  <span className="block text-[10px] uppercase tracking-wider text-gray-600 font-mono font-semibold">
                    {st.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Removed "Read Our Full Story" button as requested */}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 3. FEATURED SERVICES (Editorial Horizontal Panels)    */}
      {/* ---------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-sm font-mono uppercase tracking-[0.4em] text-[#c5a880] font-bold">
              CURATED EXPERTISE
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl text-[#c5a880] font-bold">
              FEATURED SERVICES
            </h2>
          </div>

          <button
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#c5a880] hover:text-[#f4f2ed] transition-colors"
          >
            VIEW ALL 11 SERVICES <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Editorial Horizontal Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.slice(0, 3).map((srv, idx) => (
            <div
              key={srv.id}
              onClick={() => onNavigate(`/services/${srv.slug}`)}
              className="group cursor-pointer glass-card rounded-2xl overflow-hidden p-6 space-y-6 flex flex-col justify-between hover:-translate-y-2 transition-all duration-500 relative"
              data-cursor="DISCOVER"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-[#a0a0ab] font-mono">
                  <span>0{idx + 1}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 uppercase text-[9px] tracking-widest text-[#c5a880]">
                    STUDIO CATEGORY
                  </span>
                </div>

                <div className="relative aspect-[4/5] rounded-xl overflow-hidden group/img">
                  <img
                    src={srv.cardImage}
                    alt={srv.title}
                    className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-70 group-hover/img:opacity-40 transition-opacity" />


                </div>

                <div>
                  <h3 className="font-serif-luxury text-2xl text-[#f4f2ed] group-hover:text-[#c5a880] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-[#a0a0ab] mt-2 line-clamp-2">
                    {srv.shortDescription}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs uppercase tracking-widest text-[#c5a880] font-medium">
                <span>Explore Service</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 5. CINEMATIC SHOWCASE SECTION                        */}
      {/* ---------------------------------------------------- */}
      <section className="relative w-full py-28 bg-[#08080a] overflow-hidden border-y border-white/10">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1920"
            alt="Cinematic Still"
            className="w-full h-full object-cover filter brightness-[0.22] contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c] via-[#0a0a0c]/80 to-[#0a0a0c]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center space-y-8">
          <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#c5a880]">
            CINEMATIC VISUAL STORYTELLING
          </span>

          <h2 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl text-[#f4f2ed] max-w-4xl mx-auto font-light leading-tight">
            EVERY FRAME TELLS A STORY.
          </h2>

          <p className="text-xs sm:text-sm text-[#a0a0ab] max-w-xl mx-auto leading-relaxed">
            Experience our visual showreel crafted with anamorphic lenses, Hollywood-grade color grading, and intimate documentary framing.
          </p>

          <div className="pt-4">
            <button
              onClick={onOpenShowreel}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#c5a880] text-[#0a0a0c] font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[#d4af37] transition-all shadow-2xl shadow-[#c5a880]/20 group"
              data-cursor="PLAY"
            >
              <div className="w-7 h-7 rounded-full bg-[#0a0a0c] text-[#c5a880] flex items-center justify-center">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </div>
              <span>PLAY SHOWREEL ▶</span>
            </button>
          </div>
        </div>
      </section>





      {/* ---------------------------------------------------- */}
    </div>
  );
};
