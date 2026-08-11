import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Volume2, VolumeX } from 'lucide-react';

interface ApertureShutterPopupProps {
  triggerKey: number | string | null;
  onAnimationEnd?: () => void;
}

export const ApertureShutterPopup: React.FC<ApertureShutterPopupProps> = ({
  triggerKey,
  onAnimationEnd,
}) => {
  const [isActive, setIsActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Play synthetic camera shutter sound using Web Audio API
  const playShutterSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // Mechanical click oscillator
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(120, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.08);

      // Noise burst for shutter mechanism
      const bufferSize = ctx.sampleRate * 0.05;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1000;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.2, ctx.currentTime + 0.02);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);

      whiteNoise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      whiteNoise.start(ctx.currentTime + 0.02);
      whiteNoise.stop(ctx.currentTime + 0.08);
    } catch {
      // Audio context fallbacks
    }
  };

  useEffect(() => {
    if (triggerKey !== null && triggerKey !== undefined && triggerKey !== '') {
      setIsActive(true);
      playShutterSound();
      const timer = setTimeout(() => {
        setIsActive(false);
        if (onAnimationEnd) onAnimationEnd();
      }, 750);
      return () => clearTimeout(timer);
    }
  }, [triggerKey]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Flash Effect */}
          <motion.div
            initial={{ opacity: 0.9 }}
            animate={{ opacity: [0.9, 0, 0.4, 0] }}
            transition={{ duration: 0.5, times: [0, 0.2, 0.4, 1] }}
            className="absolute inset-0 bg-white mix-blend-difference"
          />

          {/* 8-Blade Aperture Overlay SVGs */}
          <div className="relative w-full h-full flex items-center justify-center">
            <motion.div
              initial={{ scale: 3, rotate: 0 }}
              animate={{ scale: [3, 0.2, 3], rotate: [0, 180, 360] }}
              transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
              className="w-[120vw] h-[120vw] max-w-[1400px] max-h-[1400px] text-white"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
                {/* 8 Aperture Blades Polygon Path */}
                <path d="M 50 0 L 100 20 L 80 70 L 50 100 L 0 80 L 20 30 Z" opacity="0.95" />
                <path d="M 20 0 L 90 10 L 100 80 L 30 100 L 0 50 Z" opacity="0.92" transform="rotate(45 50 50)" />
                <path d="M 50 0 L 100 20 L 80 70 L 50 100 L 0 80 L 20 30 Z" opacity="0.95" transform="rotate(90 50 50)" />
                <path d="M 20 0 L 90 10 L 100 80 L 30 100 L 0 50 Z" opacity="0.92" transform="rotate(135 50 50)" />
              </svg>
            </motion.div>

            {/* Central Viewfinder HUD Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0], scale: [0.8, 1.1, 1.3] }}
              transition={{ duration: 0.6 }}
              className="absolute p-4 rounded-full border-2 border-[#c5a880] bg-black/80 text-[#c5a880] flex items-center justify-center shadow-2xl"
            >
              <Camera className="w-8 h-8 animate-pulse" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
