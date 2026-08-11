import React from 'react';
import { Camera, Sparkles, Award, Users, Heart, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { testimonialsData } from '../data/testimonialsData';

interface AboutPageProps {
  onNavigate: (route: string) => void;
  onOpenEnquiry: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenEnquiry }) => {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-24">
      {/* Header Banner */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#c5a880]">
          STUDIO HERITAGE
        </span>
        <h1 className="font-serif-luxury text-4xl sm:text-6xl text-white font-light leading-tight">
          CRAFTING TIMELSS <br />
          <span className="italic font-normal text-[#c5a880]">VISUAL LEGACIES.</span>
        </h1>
        <p className="text-sm text-[#c0c0ca] leading-relaxed">
          {siteConfig.aboutBrief}
        </p>
      </div>

      {/* Main Brand Story & Values */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 relative">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="/ai-camera.png"
              alt="Foto Bee Photographer at Work"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-serif-luxury text-3xl md:text-4xl text-white">
            OUR PHILOSOPHY & VISION
          </h2>
          <p className="text-xs md:text-sm text-[#a0a0ab] leading-relaxed">
            Founded by a collective of passionate artists, Foto Bee Photography rejects static poses and generic filters. We view each shoot as an intimate cinematic collaboration. Whether framing a quiet morning vow in an ancient courtyard or a high-velocity fashion runway in Milan, our focus remains steadfast on emotion, authenticity, and light.
          </p>
          <p className="text-xs md:text-sm text-[#a0a0ab] leading-relaxed">
            Our signature color science merges warm film tones with crisp medium-format clarity, ensuring your imagery feels as fresh decades from now as it did on the day it was captured.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div className="space-y-1">
              <Award className="w-5 h-5 text-[#c5a880]" />
              <h4 className="font-serif-luxury text-lg text-white">High-End Gear</h4>
              <p className="text-[11px] text-[#80808a]">Hasselblad, Sony G-Master & Leica Glass</p>
            </div>
            <div className="space-y-1">
              <Users className="w-5 h-5 text-[#c5a880]" />
              <h4 className="font-serif-luxury text-lg text-white">Dual Team Lead</h4>
              <p className="text-[11px] text-[#80808a]">Lead + Candid Masters on set</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Counter Section */}
      <div className="glass-panel rounded-3xl p-8 md:p-12 border border-white/10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {siteConfig.stats.map((st) => (
            <div key={st.label} className="space-y-2">
              <span className="block font-serif-luxury text-4xl sm:text-5xl text-[#c5a880] font-light">
                {st.value}
              </span>
              <span className="block text-xs uppercase tracking-wider text-[#a0a0ab] font-mono">
                {st.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials section anchor */}
      <div id="testimonials" className="space-y-8">
        <div className="space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#c5a880]">
            CLIENT TESTIMONIALS
          </span>
          <h2 className="font-serif-luxury text-3xl md:text-5xl text-white font-light">
            WHAT OUR CLIENTS SAY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonialsData.map((t) => (
            <div key={t.id} className="glass-card rounded-2xl p-6 space-y-4">
              <p className="font-serif-luxury text-lg text-white italic">
                "{t.review}"
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <img src={t.image} alt={t.clientName} className="w-10 h-10 rounded-full object-cover border border-[#c5a880]/40" />
                <div>
                  <h4 className="font-serif-luxury text-base text-white">{t.clientName}</h4>
                  <p className="text-[11px] text-[#80808a]">{t.eventType} • {t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-8">
        <button
          onClick={onOpenEnquiry}
          className="px-8 py-4 rounded-full bg-[#c5a880] text-white font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[#d4af37] transition-all"
        >
          WORK WITH OUR STUDIO
        </button>
      </div>
    </div>
  );
};
