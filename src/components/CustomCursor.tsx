import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouchDevice(true);
      return;
    }

    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check hover targets
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      const isButton = target.closest('button, a, input, select, textarea');
      const isImg = target.closest('img, [data-cursor-img]');

      if (cursorTarget) {
        const text = cursorTarget.getAttribute('data-cursor') || '';
        setCursorText(text);
        setIsHovered(true);
      } else if (isImg) {
        setCursorText('VIEW');
        setIsHovered(true);
      } else if (isButton) {
        const text = target.getAttribute('data-cursor-text') || '';
        setCursorText(text || 'EXPLORE');
        setIsHovered(true);
      } else {
        setCursorText('');
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', updatePosition);
    return () => window.removeEventListener('mousemove', updatePosition);
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Outer Circle Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 rounded-full flex items-center justify-center font-medium uppercase tracking-widest text-[10px] text-white custom-cursor-element"
        animate={{
          x: position.x - (isHovered ? 36 : 10),
          y: position.y - (isHovered ? 36 : 10),
          width: isHovered ? 72 : 20,
          height: isHovered ? 72 : 20,
          backgroundColor: isHovered ? '#c5a880' : 'rgba(255, 255, 255, 0.2)',
          borderColor: isHovered ? '#d4af37' : 'rgba(255, 255, 255, 0.6)',
          borderWidth: isHovered ? '0px' : '1px',
          boxShadow: isHovered ? '0 0 25px rgba(197, 168, 128, 0.5)' : 'none',
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 350,
          mass: 0.5,
        }}
      >
        {isHovered && cursorText && (
          <motion.span
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-semibold text-[10px] text-white px-1 text-center select-none"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      {/* Tiny Core Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-[#d4af37] rounded-full pointer-events-none z-50 custom-cursor-element"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          opacity: isHovered ? 0 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 35,
          stiffness: 450,
        }}
      />
    </>
  );
};
