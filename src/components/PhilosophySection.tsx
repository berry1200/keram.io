import React, { useState } from 'react';
import { LeafCircuitPixelArt } from './PixelArtwork';
import { PHILOSOPHY_PILLARS } from '../data/content';
import { soundFx } from '../utils/audio';

interface PhilosophySectionProps {
  soundEnabled: boolean;
  onOpenStoryModal?: () => void;
}

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({ soundEnabled }) => {
  const [selectedPillarIndex, setSelectedPillarIndex] = useState<number>(0);
  const [circuitPowerActive, setCircuitPowerActive] = useState<boolean>(true);

  const renderPillarIcon = (icon: 'mandala' | 'innovation' | 'sprout') => {
    switch (icon) {
      case 'mandala':
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#facc15]" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
            <path d="M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
          </svg>
        );
      case 'innovation':
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#4ade80]" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="5" y="5" width="14" height="14" rx="2" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          </svg>
        );
      case 'sprout':
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#84cc16]" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 20h10" />
            <path d="M12 20v-8" />
            <path d="M12 12c-4 0-6-3-6-6 4 0 6 3 6 6z" fill="currentColor" fillOpacity="0.2" />
            <path d="M12 12c4 0 6-3 6-6-4 0-6 3-6 6z" fill="currentColor" fillOpacity="0.2" />
          </svg>
        );
    }
  };

  return (
    <section id="our-story" className="py-24 bg-[#0A0A0A] border-b border-zinc-800/80 relative overflow-hidden">
      
      {/* Subtle background glow */}
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#CBFB45]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Card Container */}
        <div className="bg-[#111111] border border-zinc-800 rounded-3xl p-6 sm:p-10 lg:p-14 shadow-2xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Bold Typography, Story statement, 3 Pillars */}
            <div className="lg:col-span-6 space-y-8 text-left">
              
              {/* Heading */}
              <div>
                <div className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-[#CBFB45] font-bold mb-2">
                  [PHILOSOPHY_MANIFESTO]
                </div>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-[-0.04em] leading-[0.92]">
                  <span className="text-white block">FROM OUR LAND,</span>
                  <span className="text-[#CBFB45] block drop-shadow-[0_0_25px_rgba(203,251,69,0.35)]">
                    TO THE WORLD.
                  </span>
                </h2>
                
                <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed font-body">
                  <strong className="text-white font-bold">KERAM.IO</strong> synthesizes Kerala's timeless communal knowledge with sovereign, decentralized infrastructure designed for global resilience.
                </p>
              </div>

              {/* 3 Core Philosophy Pillars with Pixel Icons */}
              <div className="space-y-4 pt-2">
                {PHILOSOPHY_PILLARS.map((pillar, index) => (
                  <div
                    key={index}
                    id={`philosophy-pillar-${index}`}
                    onClick={() => {
                      setSelectedPillarIndex(index);
                      if (soundEnabled) soundFx.playBlip(540 + index * 50);
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                      selectedPillarIndex === index
                        ? 'bg-zinc-900 border-[#CBFB45]/70 shadow-[0_0_25px_rgba(203,251,69,0.15)]'
                        : 'bg-zinc-950/80 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900'
                    }`}
                  >
                    {/* Icon Container with Pixel Frame */}
                    <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 shadow-inner">
                      {renderPillarIcon(pillar.icon)}
                    </div>

                    {/* Text */}
                    <div className="space-y-1">
                      <h3 className="text-base font-display font-bold text-white leading-snug tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 font-body leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Column: Signature Kerala Leaf & Circuit Roots Pixel Artwork */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              
              <div className="w-full relative bg-[#0D0D0D] border border-zinc-800 rounded-2xl p-5 sm:p-7 shadow-2xl overflow-hidden">
                
                {/* Header tag of the visual window */}
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3 mb-3 text-[10px] font-mono-tech text-zinc-400">
                  <div className="flex items-center gap-2 text-[#CBFB45] font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#CBFB45] animate-ping"></span>
                    <span>BIOCYBERNETIC ROOTS // KERALA ARCHITECTURE</span>
                  </div>
                  <button
                    id="toggle-circuit-power"
                    onClick={() => {
                      setCircuitPowerActive(!circuitPowerActive);
                      if (soundEnabled) soundFx.playBlip(620);
                    }}
                    className="text-[9px] font-mono-tech uppercase tracking-wider font-bold px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-[#CBFB45] hover:border-[#CBFB45]"
                  >
                    CIRCUIT: {circuitPowerActive ? 'SYNCED' : 'STATIC'}
                  </button>
                </div>

                {/* Leaf Circuit SVG & Pixel Art */}
                <div className="py-3 flex items-center justify-center relative">
                  <LeafCircuitPixelArt className={`w-full max-w-lg ${circuitPowerActive ? 'animate-pulse-glow' : ''}`} />
                </div>

                {/* Micro annotation */}
                <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[10px] font-mono-tech text-zinc-500">
                  <span>TRADITION: HERITAGE WISDOM</span>
                  <span className="text-[#CBFB45] font-bold">TRANSMISSION: GLOBAL IMPACT</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
