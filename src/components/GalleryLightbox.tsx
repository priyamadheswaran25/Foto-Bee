import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Camera, MapPin, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PortfolioItem } from '../types';

interface GalleryLightboxProps {
  items: PortfolioItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  onEnquire: (item: PortfolioItem) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
  onEnquire,
}) => {
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const activeItem = currentIndex !== null ? items[currentIndex] : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, items, onClose, onNavigate]);

  if (currentIndex === null || !activeItem) return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (diff > 50) {
      // Swipe left -> next
      onNavigate((currentIndex + 1) % items.length);
    } else if (diff < -50) {
      // Swipe right -> prev
      onNavigate((currentIndex - 1 + items.length) % items.length);
    }
    setTouchStart(null);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#f4f2ed]/95 backdrop-blur-xl flex flex-col justify-between p-4 md:p-8 select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#c5a880]/15 border border-[#c5a880]/30 text-[#c5a880] text-[10px] font-mono uppercase tracking-widest">
              {activeItem.category}
            </span>
            <span className="text-xs text-[#90909a] font-mono">
              {currentIndex + 1} / {items.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-black/10 hover:bg-[#c5a880] hover:text-white flex items-center justify-center text-white transition-all duration-300"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Center Main Image Container */}
        <div className="relative flex-1 flex items-center justify-center py-4 my-2 overflow-hidden">
          {/* Left Arrow */}
          <button
            onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
            className="absolute left-2 md:left-6 z-20 w-12 h-12 rounded-full bg-black/60 border border-white/10 hover:bg-[#c5a880] hover:text-white flex items-center justify-center text-white transition-all duration-300"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Active Image */}
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-full max-w-full flex flex-col items-center justify-center"
          >
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="max-h-[72vh] max-w-[90vw] object-contain rounded-md shadow-2xl border border-white/10"
            />
          </motion.div>

          {/* Right Arrow */}
          <button
            onClick={() => onNavigate((currentIndex + 1) % items.length)}
            className="absolute right-2 md:right-6 z-20 w-12 h-12 rounded-full bg-black/60 border border-white/10 hover:bg-[#c5a880] hover:text-white flex items-center justify-center text-white transition-all duration-300"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom Details Footer */}
        <div className="bg-[#121218]/80 backdrop-blur-md rounded-xl p-4 md:p-6 border border-white/10 max-w-4xl mx-auto w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-serif-luxury text-xl md:text-2xl text-white font-medium">
              {activeItem.title}
            </h3>
            <p className="text-xs text-[#a0a0ab] max-w-xl">
              {activeItem.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#c5a880] pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {activeItem.location}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {activeItem.year}
              </span>
              {activeItem.cameraDetails && (
                <span className="flex items-center gap-1 opacity-75 font-mono text-[10px]">
                  <Camera className="w-3 h-3" />
                  {activeItem.cameraDetails}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              onEnquire(activeItem);
            }}
            className="px-6 py-2.5 rounded-full bg-[#c5a880] text-white font-semibold text-xs uppercase tracking-widest hover:bg-[#d4af37] transition-all whitespace-nowrap self-stretch md:self-auto text-center"
          >
            Enquire About This Style
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
