import React from 'react';
import { Check, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { packagesData } from '../data/packagesData';

interface PackagesPageProps {
  onOpenEnquiry: (packageName?: string) => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({ onOpenEnquiry }) => {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#c5a880]">
          CURATED PRODUCTIONS
        </span>
        <h1 className="font-serif-luxury text-4xl sm:text-6xl text-white font-light leading-tight">
          PHOTOGRAPHY PACKAGES
        </h1>
        <p className="text-sm text-[#c0c0ca] leading-relaxed">
          Transparent coverage options tailored to intimate sessions, multi-day celebrations, and bespoke brand assignments.
        </p>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {packagesData.map((pkg) => (
          <div
            key={pkg.id}
            className={`glass-card rounded-3xl p-6 md:p-8 space-y-6 flex flex-col justify-between relative border ${
              pkg.isPopular
                ? 'border-[#c5a880] shadow-2xl shadow-[#c5a880]/10 bg-[#161620]'
                : 'border-white/10'
            }`}
          >
            {pkg.isPopular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#c5a880] text-white font-semibold text-[9px] font-mono uppercase tracking-widest shadow-md">
                MOST REQUESTED
              </span>
            )}

            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#c5a880]">
                  {pkg.priceNote}
                </span>
                <h3 className="font-serif-luxury text-3xl text-white font-light mt-1">
                  {pkg.name}
                </h3>
                <p className="text-xs text-[#a0a0ab] italic mt-1">
                  {pkg.tagline}
                </p>
              </div>

              <p className="text-xs text-[#c0c0ca] leading-relaxed pt-2 border-t border-white/10">
                {pkg.description}
              </p>

              <div className="p-3 rounded-xl bg-black/5 border border-white/5 text-[11px] font-mono text-[#c5a880]">
                {pkg.coverage}
              </div>

              {/* Deliverables checklist */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#80808a]">
                  INCLUDED DELIVERABLES
                </span>
                <ul className="space-y-2 text-xs text-[#a0a0ab]">
                  {pkg.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#c5a880] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <button
                onClick={() => onOpenEnquiry(`${pkg.name} Package`)}
                className={`w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-1.5 ${
                  pkg.isPopular
                    ? 'bg-[#c5a880] text-white hover:bg-[#d4af37]'
                    : 'bg-black/10 text-white hover:bg-[#c5a880] hover:text-white'
                }`}
              >
                REQUEST CUSTOM QUOTE <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
