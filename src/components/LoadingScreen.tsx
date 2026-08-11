import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(() => onComplete(), 700);
          }, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 14) + 6;
      });
    }, 90);

    return () => clearInterval(timer);
  }, [onComplete]);

  const brandLetters = 'FOTO BEE'.split('');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.15,
      },
    },
  };

  const letterVariants = {
    hidden: { y: '120%', opacity: 0, filter: 'blur(8px)', rotateX: -45 },
    visible: {
      y: '0%',
      opacity: 1,
      filter: 'blur(0px)',
      rotateX: 0,
      transition: {
        duration: 1.1,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  const lineVariants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: {
        duration: 1.2,
        delay: 0.75,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 12, filter: 'blur(6px)', letterSpacing: '0.2em' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      letterSpacing: '0.55em',
      transition: {
        duration: 1.2,
        delay: 0.85,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#f4f2ed] flex flex-col items-center justify-center p-6 select-none overflow-hidden"
        >
          {/* Subtle Ambient Radial Lighting Background */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(197,168,128,0.08)_0%,rgba(10,10,12,0)_70%)]" />

          {/* Camera Aperture Silhouette Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -30 }}
            animate={{ opacity: 0.15, scale: 1, rotate: 0 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-[#c5a880]/30 pointer-events-none flex items-center justify-center"
          >
            <div className="w-full h-full rounded-full border border-dashed border-[#c5a880]/20 animate-[spin_60s_linear_infinite]" />
          </motion.div>

          {/* Centered Brand Title with Staggered Reveal */}
          <div className="text-center space-y-4 relative z-10">
            {/* Split Character Reveal for FOTO BEE */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex justify-center items-center gap-1 sm:gap-2 overflow-hidden py-2"
            >
              {brandLetters.map((char, index) => (
                <div key={index} className="overflow-hidden">
                  <motion.span
                    variants={letterVariants}
                    className="inline-block font-serif-luxury text-4xl sm:text-7xl font-light text-white tracking-[0.1em] drop-shadow-[0_4px_20px_rgba(197,168,128,0.2)]"
                  >
                    {char}
                  </motion.span>
                </div>
              ))}
            </motion.div>

            {/* Elegant Divider Line */}
            <motion.div
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              className="w-24 sm:w-36 h-[1px] bg-gradient-to-r from-transparent via-[#c5a880] to-transparent mx-auto origin-center"
            />

            {/* Subtitle Tracking Reveal for PHOTOGRAPHY */}
            <motion.p
              variants={subtitleVariants}
              initial="hidden"
              animate="visible"
              className="text-[10px] sm:text-xs uppercase text-[#c5a880] font-mono font-medium pl-[0.55em]"
            >
              PHOTOGRAPHY
            </motion.p>

            {/* Minimal Animated Progress Bar */}
            <div className="w-48 sm:w-64 h-[2px] bg-black/10 rounded-full mx-auto mt-10 overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#c5a880] via-[#e2cdb0] to-[#c5a880] rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            <p className="text-[10px] uppercase tracking-widest text-[#60606a] font-mono mt-2">
              {Math.min(progress, 100)}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

