import React, { useRef, useEffect, useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShowreelModal: React.FC<ShowreelModalProps> = ({ isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#070709]/98 backdrop-blur-2xl flex flex-col justify-between p-4 md:p-8 select-none">
        {/* Top bar */}
        <div className="flex items-center justify-between z-20">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#c5a880]" />
            <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#c5a880]">
              FOTO BEE CINEMATIC SHOWREEL
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-black/10 hover:bg-[#c5a880] hover:text-white flex items-center justify-center text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Center Frame Container */}
        <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden rounded-2xl border border-white/10 bg-black">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <video
              ref={videoRef}
              src="/video.mp4"
              autoPlay
              loop
              playsInline
              className="w-full h-full object-contain"
            />
          </motion.div>
        </div>

        {/* Bottom controls */}
        <div className="flex items-center justify-between z-20 max-w-4xl mx-auto w-full pt-2">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center text-white"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="w-10 h-10 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center text-white"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
};
