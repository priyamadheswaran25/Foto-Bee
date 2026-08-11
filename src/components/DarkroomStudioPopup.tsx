import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sliders, Wand2, Eye, RotateCcw, Check, Download, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface DarkroomStudioPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLUT?: (lutName: string) => void;
}

export const DarkroomStudioPopup: React.FC<DarkroomStudioPopupProps> = ({
  isOpen,
  onClose,
  onSelectLUT,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>(portfolioData[0].image);
  const [lutPreset, setLutPreset] = useState<string>('Kodak Portra 400');
  const [grainLevel, setGrainLevel] = useState<number>(35);
  const [warmthLevel, setWarmthLevel] = useState<number>(20);
  const [contrastLevel, setContrastLevel] = useState<number>(115);
  const [vignetteLevel, setVignetteLevel] = useState<number>(40);
  const [sliderPos, setSliderPos] = useState<number>(50);

  const presets = [
    { name: 'Kodak Portra 400', warmth: 25, contrast: 110, grain: 30, filterCss: 'sepia(0.25) contrast(1.1) saturate(1.15) hue-rotate(-5deg)' },
    { name: 'Leica Noir Monolith', warmth: 0, contrast: 140, grain: 50, filterCss: 'grayscale(1) contrast(1.4) brightness(0.95)' },
    { name: 'Anamorphic Teal-Gold', warmth: -10, contrast: 125, grain: 20, filterCss: 'contrast(1.2) saturate(1.25) hue-rotate(10deg)' },
    { name: 'Fuji Velvia Vivid', warmth: 10, contrast: 130, grain: 15, filterCss: 'saturate(1.4) contrast(1.25) brightness(1.02)' },
  ];

  const handleApplyPreset = (p: typeof presets[0]) => {
    setLutPreset(p.name);
    setWarmthLevel(p.warmth);
    setContrastLevel(p.contrast);
    setGrainLevel(p.grain);
  };

  const handleReset = () => {
    setWarmthLevel(0);
    setContrastLevel(100);
    setGrainLevel(0);
    setVignetteLevel(0);
    setLutPreset('Original Natural');
  };

  const currentPresetObj = presets.find((p) => p.name === lutPreset) || presets[0];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[990] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full max-w-5xl glass-panel rounded-3xl border border-[#c5a880]/40 overflow-hidden shadow-2xl p-6 sm:p-10 space-y-6 max-h-[92vh] overflow-y-auto my-auto"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c5a880]/15 border border-[#c5a880]/30 text-[#c5a880] text-[10px] font-mono uppercase tracking-widest">
                <Wand2 className="w-3.5 h-3.5" />
                <span>Foto Bee Studio Darkroom & Color Grading Simulator</span>
              </div>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl text-white font-light">
                FINE ART COLOR LUT PLAYGROUND
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleReset}
                className="p-2.5 rounded-full bg-black/5 border border-white/10 hover:border-[#c5a880] text-xs text-[#a0a0ab] hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
              <button
                onClick={onClose}
                className="p-2.5 rounded-full bg-black/5 border border-white/10 hover:bg-[#c5a880] hover:text-white text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Darkroom Canvas Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Interactive Image Preview with Split Slider */}
            <div className="lg:col-span-8 space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#f4f2ed] select-none group">
                {/* Processed Graded Image (Underneath) */}
                <div className="absolute inset-0">
                  <img
                    src={selectedImage}
                    alt="Graded Preview"
                    className="w-full h-full object-cover transition-all"
                    style={{
                      filter: `${currentPresetObj.filterCss} contrast(${contrastLevel}%) sepia(${Math.max(0, warmthLevel / 100)})`,
                    }}
                  />

                  {/* Grain Overlay */}
                  {grainLevel > 0 && (
                    <div
                      className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay"
                      style={{
                        backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
                        backgroundSize: `${Math.max(2, 6 - grainLevel / 20)}px ${Math.max(2, 6 - grainLevel / 20)}px`,
                      }}
                    />
                  )}

                  {/* Vignette Overlay */}
                  {vignetteLevel > 0 && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle, transparent ${100 - vignetteLevel}%, rgba(0,0,0,0.85) 100%)`,
                      }}
                    />
                  )}
                </div>

                {/* Original Unprocessed Image (Clipped by Split Slider) */}
                <div
                  className="absolute inset-0 overflow-hidden border-r-2 border-[#c5a880]"
                  style={{ width: `${sliderPos}%` }}
                >
                  <img
                    src={selectedImage}
                    alt="Original Preview"
                    className="w-full h-full object-cover max-w-none"
                    style={{ width: '100%', height: '100%' }}
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-widest border border-white/10">
                    RAW ORIGINAL
                  </span>
                </div>

                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#c5a880] text-white font-semibold text-[10px] font-mono uppercase tracking-widest shadow-lg">
                  {lutPreset}
                </span>

                {/* Interactive Split Slider Drag Bar */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />

                {/* Drag Visual Indicator Line */}
                <div
                  className="absolute top-0 bottom-0 pointer-events-none z-10 flex items-center justify-center"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="w-7 h-7 rounded-full bg-[#c5a880] text-white flex items-center justify-center font-bold text-xs shadow-2xl -ml-3.5">
                    ↔
                  </div>
                </div>
              </div>

              {/* Sample Photo Thumbnails */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#a0a0ab]">
                  CHOOSE SAMPLE SHOOT FRAME
                </span>
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {portfolioData.slice(0, 6).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedImage(item.image)}
                      className={`shrink-0 aspect-square w-16 rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImage === item.image
                          ? 'border-[#c5a880] scale-105'
                          : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right LUT Presets & Custom Sliders */}
            <div className="lg:col-span-4 space-y-6">
              {/* Presets List */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#c5a880] block">
                  ANALOG FILM PRESETS
                </span>
                <div className="space-y-2">
                  {presets.map((p) => (
                    <button
                      key={p.name}
                      onClick={() => handleApplyPreset(p)}
                      className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between text-xs font-mono uppercase tracking-wider ${
                        lutPreset === p.name
                          ? 'bg-[#c5a880] text-white font-semibold border-[#c5a880]'
                          : 'bg-black/5 text-[#c0c0ca] border-white/10 hover:border-white/30'
                      }`}
                    >
                      <span>{p.name}</span>
                      {lutPreset === p.name && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fine Controls */}
              <div className="space-y-4 pt-2 border-t border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#a0a0ab] block">
                  FINE ART ADJUSTMENTS
                </span>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-[#a0a0ab]">
                    <span>35mm Film Grain</span>
                    <span>{grainLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={grainLevel}
                    onChange={(e) => setGrainLevel(Number(e.target.value))}
                    className="w-full accent-[#c5a880] cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-[#a0a0ab]">
                    <span>Warmth / Tone</span>
                    <span>{warmthLevel}°</span>
                  </div>
                  <input
                    type="range"
                    min="-30"
                    max="50"
                    value={warmthLevel}
                    onChange={(e) => setWarmthLevel(Number(e.target.value))}
                    className="w-full accent-[#c5a880] cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-[#a0a0ab]">
                    <span>Contrast Curve</span>
                    <span>{contrastLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min="80"
                    max="160"
                    value={contrastLevel}
                    onChange={(e) => setContrastLevel(Number(e.target.value))}
                    className="w-full accent-[#c5a880] cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-[#a0a0ab]">
                    <span>Lens Vignette</span>
                    <span>{vignetteLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="80"
                    value={vignetteLevel}
                    onChange={(e) => setVignetteLevel(Number(e.target.value))}
                    className="w-full accent-[#c5a880] cursor-pointer"
                  />
                </div>
              </div>

              <button
                onClick={() => {
                  if (onSelectLUT) onSelectLUT(lutPreset);
                  onClose();
                }}
                className="w-full py-3.5 rounded-full bg-[#c5a880] text-white font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[#d4af37] transition-all flex items-center justify-center gap-2"
              >
                REQUEST THIS COLOR TONE FOR YOUR SHOOT
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
