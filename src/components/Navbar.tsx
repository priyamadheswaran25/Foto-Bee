import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { siteConfig } from '../data/siteConfig';

interface NavbarProps {
  activeRoute: string;
  onNavigate: (route: string) => void;
  onOpenEnquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigate,
  onOpenEnquiry,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', route: '/' },
    { label: 'Services', route: '/services' },
  ];

  const handleLinkClick = (route: string) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0a0a0c]/85 backdrop-blur-md py-4 border-b border-white/5 shadow-2xl'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick('/')}
            className="group flex items-center gap-3 text-left focus:outline-none"
            data-cursor="HOME"
          >
            <div className="w-14 h-14 rounded-full overflow-hidden border border-[#c5a880]/30 flex items-center justify-center group-hover:scale-105 group-hover:border-[#c5a880] transition-all duration-300 shadow-md">
              <img src="/logo.jpeg" alt="Foto Bee Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="block font-serif-luxury font-bold tracking-[0.25em] text-2xl text-black group-hover:text-[#c5a880] transition-colors leading-none">
                FOTO BEE
              </span>
              <span className="block text-sm uppercase tracking-[0.35em] text-black/70 font-mono mt-1 font-semibold">
                PHOTOGRAPHY
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeRoute === link.route;
              return (
                <button
                  key={link.label}
                  onClick={() => handleLinkClick(link.route)}
                  className={`relative text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#c5a880] font-semibold'
                      : 'text-[#d0d0d8] hover:text-[#f4f2ed]'
                  }`}
                  data-cursor="DISCOVER"
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#c5a880]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right CTA Removed */}

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#f4f2ed] hover:text-[#c5a880] focus:outline-none"
            aria-label="Toggle Mobile Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-[#0a0a0c] flex flex-col justify-between px-8 py-20 lg:hidden overflow-y-auto"
          >
            <div className="space-y-6">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#c5a880]">
                Navigation Menu
              </span>
              <div className="flex flex-col space-y-4 pt-4">
                {navLinks.map((link, idx) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.05 }}
                    onClick={() => handleLinkClick(link.route)}
                    className="text-left font-serif-luxury text-3xl font-light tracking-wide text-[#f4f2ed] hover:text-[#c5a880] transition-colors"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 space-y-6">
          {/* Mobile Enquire Button Removed */}

              <div className="flex justify-between text-xs text-[#80808a] uppercase tracking-widest pt-2">
                <span>{siteConfig.contact.phone}</span>
                <span>{siteConfig.contact.instagramHandle}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
