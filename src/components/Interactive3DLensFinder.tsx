import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Sliders, CheckCircle2, ArrowRight, Camera, Video, ShieldCheck } from 'lucide-react';

interface Interactive3DLensFinderProps {
  isOpen: boolean;
  onClose: () => void;
  onBook: (packageDetails: string) => void;
}

export const Interactive3DLensFinder: React.FC<Interactive3DLensFinderProps> = ({
  isOpen,
  onClose,
  onBook,
}) => {
  const [hours, setHours] = useState<number>(8);
  const [photographers, setPhotographers] = useState<number>(2);
  const [droneEnabled, setDroneEnabled] = useState<boolean>(true);
  const [albums, setAlbums] = useState<number>(1);
  const [eventType, setEventType] = useState<string>('Grand Wedding');

  // Dynamic estimate calculation
  const baseRate = eventType === 'Fashion Shoot' ? 25000 : eventType === 'Pre-Wedding' ? 35000 : 50000;
  const hourlyRate = 6000;
  const photoCrewRate = (photographers - 1) * 12000;
  const droneRate = droneEnabled ? 18000 : 0;
  const albumRate = albums * 15000;

  const totalEstimate = baseRate + (hours * hourlyRate) + photoCrewRate + droneRate + albumRate;

  // Aperture blades scale based on hours & crew
  const apertureSize = Math.min(90, Math.max(20, (hours / 16) * 100));

  const handleApply = () => {
    const summary = `${eventType} (${hours} Hours, ${photographers} Photographers, Drone: ${droneEnabled ? 'Yes' : 'No'}, Albums: ${albums}) - Approx ₹${totalEstimate.toLocaleString('en-IN')}`;
    onBook(summary);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[990] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl glass-panel rounded-3xl border border-[#c5a880]/40 overflow-hidden shadow-2xl p-6 sm:p-10 space-y-8 max-h-[90vh] overflow-y-auto my-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-white/10 pb-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c5a880]/15 border border-[#c5a880]/30 text-[#c5a880] text-[10px] font-mono uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>3D Interactive Production Estimator</span>
              </div>
              <h2 className="font-serif-luxury text-2xl sm:text-4xl text-white font-light">
                BUILD YOUR CUSTOM SHOOT
              </h2>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-black/5 border border-white/10 hover:bg-[#c5a880] hover:text-white text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Interactive Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Controls & Sliders */}
            <div className="lg:col-span-7 space-y-6">
              {/* Event Type Select */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#a0a0ab] font-mono block">
                  Select Production Style
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Grand Wedding', 'Pre-Wedding', 'Fashion Shoot'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEventType(type)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all border ${
                        eventType === type
                          ? 'bg-[#c5a880] text-white font-semibold border-[#c5a880]'
                          : 'bg-black/5 text-[#a0a0ab] hover:text-white border-white/10'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 1: Coverage Hours */}
              <div className="space-y-2 bg-black/5 p-4 rounded-2xl border border-white/5">
                <div className="flex justify-between text-xs text-white">
                  <span className="font-mono text-[#a0a0ab] uppercase">Coverage Hours</span>
                  <span className="font-serif-luxury text-[#c5a880] text-base">{hours} Hours</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="16"
                  step="1"
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full accent-[#c5a880] cursor-pointer"
                />
              </div>

              {/* Slider 2: Photographers Crew */}
              <div className="space-y-2 bg-black/5 p-4 rounded-2xl border border-white/5">
                <div className="flex justify-between text-xs text-white">
                  <span className="font-mono text-[#a0a0ab] uppercase">Lead Photographers & Cinematographers</span>
                  <span className="font-serif-luxury text-[#c5a880] text-base">{photographers} Masters</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  step="1"
                  value={photographers}
                  onChange={(e) => setPhotographers(Number(e.target.value))}
                  className="w-full accent-[#c5a880] cursor-pointer"
                />
              </div>

              {/* Toggles: Drone & Fine Art Albums */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setDroneEnabled(!droneEnabled)}
                  className={`p-4 rounded-2xl border text-left transition-all space-y-1 ${
                    droneEnabled
                      ? 'bg-[#c5a880]/15 border-[#c5a880] text-white'
                      : 'bg-black/5 border-white/10 text-[#a0a0ab]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase font-mono tracking-wider">4K Drone Aerial</span>
                    <Video className={`w-4 h-4 ${droneEnabled ? 'text-[#c5a880]' : ''}`} />
                  </div>
                  <span className="block text-[11px] opacity-80">
                    {droneEnabled ? 'Included (+ Aerial Stills)' : 'Click to add aerial drone'}
                  </span>
                </button>

                <div className="p-4 rounded-2xl bg-black/5 border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono uppercase text-[#a0a0ab]">
                    <span>Fine Art Albums</span>
                    <span className="text-[#c5a880] font-serif-luxury text-base">{albums} Vol.</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="1"
                    value={albums}
                    onChange={(e) => setAlbums(Number(e.target.value))}
                    className="w-full accent-[#c5a880] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Aperture Visualization & Estimate Summary */}
            <div className="lg:col-span-5 bg-[#0f0f14] rounded-2xl p-6 border border-white/10 flex flex-col justify-between space-y-6">
              {/* Dynamic 3D SVG Aperture Blade Graphic */}
              <div className="relative aspect-square max-w-[200px] mx-auto flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="46" fill="none" stroke="#c5a880" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#2a2a35" strokeWidth="2" />

                  {/* Dynamic Aperture Ring */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r={apertureSize / 2.5}
                    fill="none"
                    stroke="#c5a880"
                    strokeWidth="3"
                    animate={{ r: apertureSize / 2.5 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  />

                  {/* 6 Blades */}
                  {[0, 60, 120, 180, 240, 300].map((angle) => (
                    <motion.line
                      key={angle}
                      x1="50"
                      y1="50"
                      x2={50 + Math.cos((angle * Math.PI) / 180) * 38}
                      y2={50 + Math.sin((angle * Math.PI) / 180) * 38}
                      stroke="#80808a"
                      strokeWidth="1.5"
                      animate={{
                        x2: 50 + Math.cos(((angle + apertureSize * 0.2) * Math.PI) / 180) * (apertureSize / 2.5),
                        y2: 50 + Math.sin(((angle + apertureSize * 0.2) * Math.PI) / 180) * (apertureSize / 2.5),
                      }}
                    />
                  ))}
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <Camera className="w-6 h-6 text-[#c5a880] mb-1" />
                  <span className="text-[10px] font-mono text-[#a0a0ab]">APERTURE F/1.4</span>
                </div>
              </div>

              {/* Estimate Summary */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#a0a0ab] block">
                  ESTIMATED INVESTMENT RANGE
                </span>

                <div className="text-3xl sm:text-4xl font-serif-luxury text-white font-light">
                  ₹{totalEstimate.toLocaleString('en-IN')}
                  <span className="text-xs text-[#a0a0ab] font-mono ml-2 font-normal">+ GST</span>
                </div>

                <div className="space-y-1.5 text-[11px] text-[#a0a0ab]">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a880]" />
                    <span>Color Graded Raw Deliverables Included</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#c5a880]" />
                    <span>Full Commercial Rights & Online Cloud Gallery</span>
                  </div>
                </div>
              </div>

              {/* Confirm & Book Button */}
              <button
                type="button"
                onClick={handleApply}
                className="w-full py-4 rounded-full bg-[#c5a880] text-white font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[#d4af37] transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#c5a880]/20"
              >
                <span>PROCEED WITH THIS SPECIFICATION</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
