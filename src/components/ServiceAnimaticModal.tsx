import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Volume2,
  VolumeX,
  Sliders,
  CheckCircle2,
  Calendar,
  Layers,
  Film,
  Camera,
  Maximize2
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceAnimaticModalProps {
  service: ServiceItem | null;
  isOpen: boolean;
  onClose: () => void;
  onBook: (serviceTitle: string) => void;
}

export type TransitionEffect = 'ken-burns' | '3d-flip' | 'cinema-roll' | 'aperture-wipe' | 'glitch-bloom';

export const ServiceAnimaticModal: React.FC<ServiceAnimaticModalProps> = ({
  service,
  isOpen,
  onClose,
  onBook,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [effect, setEffect] = useState<TransitionEffect>('ken-burns');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [slideSpeed, setSlideSpeed] = useState<number>(3500); // 3.5 seconds
  const [progress, setProgress] = useState(0);

  // Combine heroImage, cardImage, galleryImages into unique slides array
  const slideImages = service
    ? Array.from(
        new Set([
          service.heroImage,
          service.cardImage,
          ...(service.galleryImages || []),
        ])
      )
    : [];

  // Reset index when service changes
  useEffect(() => {
    setCurrentIndex(0);
    setProgress(0);
  }, [service]);

  // Audio synthesis for mechanical film projector / slide click
  const playSlideClickSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // Audio fallback
    }
  };

  // Auto-play timer with progress bar
  useEffect(() => {
    if (!isOpen || !isPlaying || slideImages.length === 0) return;

    const intervalStep = 50;
    const increment = (intervalStep / slideSpeed) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((idx) => (idx + 1) % slideImages.length);
          playSlideClickSound();
          return 0;
        }
        return prev + increment;
      });
    }, intervalStep);

    return () => clearInterval(timer);
  }, [isOpen, isPlaying, slideSpeed, slideImages.length, soundEnabled]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slideImages.length);
    setProgress(0);
    playSlideClickSound();
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slideImages.length) % slideImages.length);
    setProgress(0);
    playSlideClickSound();
  };

  const handleSelectIndex = (idx: number) => {
    setCurrentIndex(idx);
    setProgress(0);
    playSlideClickSound();
  };

  if (!isOpen || !service) return null;

  // Variants for custom transition effects
  const getSlideVariants = () => {
    switch (effect) {
      case '3d-flip':
        return {
          initial: { rotateY: 90, opacity: 0, scale: 0.8 },
          animate: { rotateY: 0, opacity: 1, scale: 1 },
          exit: { rotateY: -90, opacity: 0, scale: 0.8 },
        };
      case 'cinema-roll':
        return {
          initial: { x: '100%', opacity: 0, filter: 'blur(8px)' },
          animate: { x: '0%', opacity: 1, filter: 'blur(0px)' },
          exit: { x: '-100%', opacity: 0, filter: 'blur(8px)' },
        };
      case 'aperture-wipe':
        return {
          initial: { scale: 0.2, opacity: 0, borderRadius: '100%' },
          animate: { scale: 1, opacity: 1, borderRadius: '0%' },
          exit: { scale: 1.5, opacity: 0, borderRadius: '100%' },
        };
      case 'glitch-bloom':
        return {
          initial: { opacity: 0, filter: 'brightness(2.5) contrast(1.5) blur(12px)' },
          animate: { opacity: 1, filter: 'brightness(1) contrast(1) blur(0px)' },
          exit: { opacity: 0, filter: 'brightness(0.3) blur(12px)' },
        };
      case 'ken-burns':
      default:
        return {
          initial: { opacity: 0, scale: 1.15 },
          animate: { opacity: 1, scale: 1.02 },
          exit: { opacity: 0, scale: 0.95 },
        };
    }
  };

  const slideVariants = getSlideVariants();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[990] flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/90 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="relative w-full max-w-6xl glass-panel rounded-3xl border border-[#c5a880]/40 overflow-hidden shadow-2xl flex flex-col my-auto max-h-[92vh] bg-[#0c0c10]"
        >
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between border-b border-white/10 p-4 sm:p-6 bg-[#121218]/80 backdrop-blur-md gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#c5a880]/15 border border-[#c5a880]/30 text-[#c5a880] text-[10px] font-mono uppercase tracking-widest">
                <Film className="w-3.5 h-3.5 animate-pulse" />
                <span>SERVICE ANIMATIC SLIDESHOW SHOWCASE</span>
              </div>
              <h2 className="font-serif-luxury text-xl sm:text-3xl text-white font-light">
                {service.title}
              </h2>
            </div>

            {/* Controls Bar */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Sound Toggle */}
              <button
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2.5 rounded-full border transition-all ${
                  soundEnabled
                    ? 'bg-[#c5a880]/20 border-[#c5a880] text-[#c5a880]'
                    : 'bg-black/5 border-white/10 text-[#a0a0ab]'
                }`}
                title={soundEnabled ? 'Mute Slide Sound' : 'Enable Slide Sound'}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                className="p-2.5 rounded-full bg-black/5 border border-white/10 hover:bg-[#c5a880] hover:text-white text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Animatic Viewport */}
          <div className="relative aspect-[16/9] w-full bg-[#050508] overflow-hidden flex items-center justify-center select-none group">
            {/* Anamorphic Letterbox Bars Top/Bottom */}
            <div className="absolute top-0 left-0 right-0 h-6 sm:h-10 bg-black/80 z-20 pointer-events-none border-b border-white/5 flex items-center justify-between px-6 text-[9px] font-mono text-[#a0a0ab] uppercase tracking-widest">
              <span>ANAMORPHIC CINEMA 2.39:1</span>
              <span>SLIDE {currentIndex + 1} OF {slideImages.length}</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-6 sm:h-10 bg-black/80 z-20 pointer-events-none border-t border-white/5 flex items-center justify-between px-6 text-[9px] font-mono text-[#a0a0ab] uppercase tracking-widest">
              <span>MODE: {effect.toUpperCase()}</span>
              <span>FOTO BEE PRODUCTIONS</span>
            </div>

            {/* Active Slide Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex + '-' + effect}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1] }}
                className="w-full h-full relative"
                style={{ perspective: '1000px' }}
              >
                <img
                  src={slideImages[currentIndex]}
                  alt={`${service.title} Slide ${currentIndex + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Subtle vignette gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />
              </motion.div>
            </AnimatePresence>

            {/* Slide Feature Overlay Badge (Floating) */}
            <div className="absolute bottom-12 left-6 right-6 z-30 flex flex-wrap items-end justify-between gap-4 pointer-events-none">
              <div className="space-y-1.5 max-w-lg bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10 pointer-events-auto">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#c5a880] block">
                  SERVICE HIGHLIGHT
                </span>
                <p className="text-xs sm:text-sm text-white font-light leading-snug">
                  {service.keyFeatures[currentIndex % service.keyFeatures.length] || service.shortDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onBook(service.title);
                  onClose();
                }}
                className="pointer-events-auto px-6 py-3 rounded-full bg-[#c5a880] text-white font-semibold text-xs uppercase tracking-widest hover:bg-[#d4af37] transition-all flex items-center gap-2 shadow-xl shadow-[#c5a880]/20"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK {service.title.toUpperCase()}</span>
              </button>
            </div>

            {/* Previous & Next Slide Controls */}
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#c5a880] hover:text-white hover:border-[#c5a880] transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#c5a880] hover:text-white hover:border-[#c5a880] transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Top Auto-play Progress Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-black/10 z-30">
              <div
                className="h-full bg-[#c5a880] transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom Customization & Filmstrip Bar */}
          <div className="p-4 sm:p-6 bg-[#0e0e14] border-t border-white/10 space-y-4">
            {/* Slide Effect Selector & Auto-play Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Effects Selector */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-[#a0a0ab] uppercase tracking-wider block">
                  TRANSITION EFFECT
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'ken-burns', label: 'Ken Burns Zoom' },
                    { id: '3d-flip', label: '3D Flip' },
                    { id: 'cinema-roll', label: 'Cinema Roll' },
                    { id: 'aperture-wipe', label: 'Aperture Wipe' },
                    { id: 'glitch-bloom', label: 'Glitch Bloom' },
                  ].map((eff) => (
                    <button
                      key={eff.id}
                      type="button"
                      onClick={() => setEffect(eff.id as TransitionEffect)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-mono uppercase tracking-wider transition-all border ${
                        effect === eff.id
                          ? 'bg-[#c5a880] text-white font-semibold border-[#c5a880]'
                          : 'bg-black/5 text-[#a0a0ab] hover:text-white border-white/10'
                      }`}
                    >
                      {eff.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Playback Speed & Auto-play controls */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-4 py-2 rounded-full bg-black/5 border border-white/10 hover:border-[#c5a880] text-xs font-mono uppercase tracking-wider text-white flex items-center gap-2 transition-all"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#c5a880]" />
                      <span>PAUSE ANIMATIC</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#c5a880]" />
                      <span>AUTO-PLAY</span>
                    </>
                  )}
                </button>

                <select
                  value={slideSpeed}
                  onChange={(e) => setSlideSpeed(Number(e.target.value))}
                  className="bg-black/5 border border-white/10 text-xs font-mono text-[#a0a0ab] rounded-xl px-3 py-2 focus:outline-none focus:border-[#c5a880]"
                >
                  <option value={2000} className="bg-[#f4f2ed]">Fast (2s)</option>
                  <option value={3500} className="bg-[#f4f2ed]">Normal (3.5s)</option>
                  <option value={5000} className="bg-[#f4f2ed]">Slow (5s)</option>
                </select>
              </div>
            </div>

            {/* Filmstrip Perforated Thumbnails Bar */}
            <div className="space-y-1.5 pt-2 border-t border-white/5">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#a0a0ab] uppercase tracking-widest">
                <span>FILM REEL FRAMES</span>
                <span>CLICK FRAME TO JUMP</span>
              </div>

              <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none py-2">
                {slideImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectIndex(idx)}
                    className={`relative shrink-0 aspect-[16/9] w-24 rounded-lg overflow-hidden border-2 transition-all ${
                      currentIndex === idx
                        ? 'border-[#c5a880] scale-105 shadow-lg shadow-[#c5a880]/30'
                        : 'border-white/10 opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                    <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/80 text-[8px] font-mono text-white">
                      #{idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
