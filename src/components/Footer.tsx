import React from 'react';
import { Camera, Instagram, Facebook, Youtube, MessageSquare, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface FooterProps {
  onNavigate: (route: string) => void;
  onOpenEnquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenEnquiry }) => {
  return (
    <footer className="bg-[#070709] border-t border-white/10 text-[#f4f2ed] pt-20 pb-12 relative overflow-hidden">
      {/* Background Subtle Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#c5a880]/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full overflow-hidden border border-[#c5a880]/30 flex items-center justify-center shadow-md">
                <img src="/logo.jpeg" alt="Foto Bee Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="block font-serif-luxury font-semibold tracking-[0.25em] text-3xl text-[#f4f2ed]">
                  FOTO BEE
                </span>
                <span className="block text-sm uppercase tracking-[0.35em] text-[#a0a0ab] font-mono">
                  PHOTOGRAPHY
                </span>
              </div>
            </div>

            <p className="text-xs text-[#a0a0ab] leading-relaxed max-w-sm pt-2">
              {siteConfig.aboutBrief}
            </p>

          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#c5a880] font-mono">
              NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs text-[#a0a0ab]">
              {[
                { label: 'Home', route: '/' },
                { label: 'Services', route: '/services' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => onNavigate(link.route)}
                    className="hover:text-[#c5a880] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Services */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#c5a880] font-mono">
              EXPERTISE
            </h4>
            <ul className="space-y-2 text-xs text-[#a0a0ab]">
              {[
                { label: 'Weddings', route: '/services/wedding-photography' },
                { label: 'Pre-Wedding', route: '/services/pre-wedding-photography' },
                { label: 'Fashion Editorial', route: '/services/fashion-photography' },
                { label: 'Luxury Product', route: '/services/product-photography' },
                { label: 'Cinematic Stills', route: '/services/cinematic-photography' },
              ].map((srv) => (
                <li key={srv.label}>
                  <button
                    onClick={() => onNavigate(srv.route)}
                    className="hover:text-[#c5a880] transition-colors"
                  >
                    {srv.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#c5a880] font-mono">
              STUDIO CONNECT
            </h4>
            <div className="space-y-2 text-xs text-[#a0a0ab]">
              <p>{siteConfig.contact.phone}</p>
              <p>{siteConfig.contact.email}</p>
              <p className="leading-normal pt-1">{siteConfig.contact.studioAddress}</p>
            </div>

            <div className="flex items-center gap-3 pt-3">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-[#c5a880] hover:border-[#c5a880] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.contact.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-[#c5a880] hover:border-[#c5a880] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.contact.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-[#c5a880] hover:border-[#c5a880] transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-[#c5a880] hover:border-[#c5a880] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#60606e]">
          <p>© 2026 Foto Bee Photography. All Rights Reserved.</p>
          <p className="italic font-serif-luxury text-sm text-[#a0a0ab]">"Designed with creativity."</p>
        </div>
      </div>
    </footer>
  );
};
