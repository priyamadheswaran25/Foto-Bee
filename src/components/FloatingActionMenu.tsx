import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Wand2, Play, MessageSquare, Plus, X, Sliders, Calendar } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface FloatingActionMenuProps {
  onOpenEstimator: () => void;
  onOpenDarkroom: () => void;
  onOpenShowreel: () => void;
  onOpenEnquiry: () => void;
}

export const FloatingActionMenu: React.FC<FloatingActionMenuProps> = ({
  onOpenEstimator,
  onOpenDarkroom,
  onOpenShowreel,
  onOpenEnquiry,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[800] flex flex-col items-end gap-3 pointer-events-auto">
      {/* Sub-menu items */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex flex-col items-end gap-2.5"
          >
            {/* 3D Estimator Popup Trigger */}
            <button
              onClick={() => {
                onOpenEstimator();
                setIsOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#161620] border border-[#c5a880]/50 text-[#c5a880] text-xs font-mono uppercase tracking-wider shadow-2xl hover:bg-[#c5a880] hover:text-white transition-all group"
            >
              <span className="text-[10px]">3D Production Estimator</span>
              <div className="w-8 h-8 rounded-full bg-[#c5a880]/20 group-hover:bg-[#f4f2ed] flex items-center justify-center text-[#c5a880]">
                <Sliders className="w-4 h-4" />
              </div>
            </button>

            {/* Darkroom LUT Studio Trigger */}
            <button
              onClick={() => {
                onOpenDarkroom();
                setIsOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#161620] border border-[#c5a880]/50 text-[#c5a880] text-xs font-mono uppercase tracking-wider shadow-2xl hover:bg-[#c5a880] hover:text-white transition-all group"
            >
              <span className="text-[10px]">Color LUT Darkroom</span>
              <div className="w-8 h-8 rounded-full bg-[#c5a880]/20 group-hover:bg-[#f4f2ed] flex items-center justify-center text-[#c5a880]">
                <Wand2 className="w-4 h-4" />
              </div>
            </button>

            {/* Showreel Trigger */}
            <button
              onClick={() => {
                onOpenShowreel();
                setIsOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#161620] border border-[#c5a880]/50 text-white text-xs font-mono uppercase tracking-wider shadow-2xl hover:bg-[#c5a880] hover:text-white transition-all group"
            >
              <span className="text-[10px]">Play Showreel</span>
              <div className="w-8 h-8 rounded-full bg-[#c5a880]/20 group-hover:bg-[#f4f2ed] flex items-center justify-center text-[#c5a880]">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
            </button>

            {/* Direct WhatsApp Chat */}
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-mono uppercase tracking-wider shadow-2xl hover:bg-[#20bd5a] transition-all group"
            >
              <span className="text-[10px]">WhatsApp Studio</span>
              <div className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center text-white">
                <MessageSquare className="w-4 h-4" />
              </div>
            </a>

            {/* Direct Enquiry Modal */}
            <button
              onClick={() => {
                onOpenEnquiry();
                setIsOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#c5a880] text-white font-semibold text-xs font-mono uppercase tracking-wider shadow-2xl hover:bg-[#d4af37] transition-all group"
            >
              <span className="text-[10px]">Book Consultation</span>
              <div className="w-8 h-8 rounded-full bg-[#f4f2ed] text-[#c5a880] flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group p-4 rounded-full bg-gradient-to-tr from-[#161620] via-[#222230] to-[#161620] border-2 border-[#c5a880] text-[#c5a880] shadow-2xl hover:scale-110 transition-all flex items-center justify-center"
        title="Interactive Studio Menu"
      >
        <div className="absolute inset-0 rounded-full bg-[#c5a880]/20 animate-ping pointer-events-none" />
        {isOpen ? (
          <X className="w-6 h-6 text-[#c5a880]" />
        ) : (
          <Sparkles className="w-6 h-6 text-[#c5a880] group-hover:rotate-12 transition-transform" />
        )}
      </button>
    </div>
  );
};
