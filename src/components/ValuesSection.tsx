import React, { useState } from 'react';
import { VALUES_DATA } from '../data/content';
import { KathakaliPixelArt, VallamKaliPixelArt } from './PixelArtwork';
import { soundFx } from '../utils/audio';

interface ValuesSectionProps {
  soundEnabled: boolean;
}

export const ValuesSection: React.FC<ValuesSectionProps> = ({ soundEnabled }) => {
  const [activeValueId, setActiveValueId] = useState<string>('rooted');

  const renderValueIcon = (iconType: 'palm' | 'matrix' | 'lotus') => {
    switch (iconType) {
      case 'palm':
        return (
          <svg viewBox="0 0 32 32" className="w-10 h-10 text-[#84cc16]" fill="none" stroke="currentColor" strokeWidth="2" shapeRendering="crispEdges">
            {/* Palm Trunk */}
            <rect x="15" y="16" width="2" height="12" fill="#ca8a04" />
            <rect x="14" y="28" width="4" height="2" fill="#854d0e" />
            {/* Palm Fronds */}
            <path d="M16 16c-6-4-10-2-12 2" stroke="#84cc16" />
            <path d="M16 16c6-4 10-2 12 2" stroke="#84cc16" />
            <path d="M16 16c-4-8-8-8-10-6" stroke="#4ade80" />
            <path d="M16 16c4-8 8-8 10-6" stroke="#4ade80" />
            <circle cx="14" cy="17" r="1.5" fill="#facc15" />
            <circle cx="18" cy="17" r="1.5" fill="#facc15" />
          </svg>
        );
      case 'matrix':
        return (
          <svg viewBox="0 0 32 32" className="w-10 h-10 text-[#4ade80]" fill="none" stroke="currentColor" strokeWidth="2" shapeRendering="crispEdges">
            <rect x="12" y="12" width="8" height="8" fill="#15803d" stroke="#84cc16" />
            <circle cx="16" cy="16" r="2" fill="#facc15" />
            {/* Radiating matrix nodes */}
            <line x1="16" y1="4" x2="16" y2="12" stroke="#4ade80" />
            <line x1="16" y1="20" x2="16" y2="28" stroke="#4ade80" />
            <line x1="4" y1="16" x2="12" y2="16" stroke="#4ade80" />
            <line x1="20" y1="16" x2="28" y2="16" stroke="#4ade80" />
            <rect x="14" y="2" width="4" height="2" fill="#facc15" />
            <rect x="14" y="28" width="4" height="2" fill="#facc15" />
            <rect x="2" y="14" width="2" height="4" fill="#facc15" />
            <rect x="28" y="14" width="2" height="4" fill="#facc15" />
          </svg>
        );
      case 'lotus':
        return (
          <svg viewBox="0 0 32 32" className="w-10 h-10 text-[#facc15]" fill="none" stroke="currentColor" strokeWidth="2" shapeRendering="crispEdges">
            <path d="M16 8c-3 6-3 12 0 16 3-4 3-10 0-16z" fill="#ca8a04" stroke="#facc15" />
            <path d="M16 14c-6 2-10 6-10 10 4 0 8-4 10-10z" fill="#854d0e" stroke="#84cc16" />
            <path d="M16 14c6 2 10 6 10 10-4 0-8-4-10-10z" fill="#854d0e" stroke="#84cc16" />
            <circle cx="16" cy="16" r="2" fill="#fef08a" />
          </svg>
        );
    }
  };

  return (
    <section id="values" className="py-24 bg-[#0A0A0A] border-b border-zinc-800/80 relative overflow-hidden">
      
      {/* Background Cultural Watermark Accents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-[#CBFB45] font-bold mb-2">
            [ETHICAL_FOUNDATIONS // CORE]
          </div>
          <h2 className="text-4xl sm:text-6xl font-display font-black tracking-[-0.04em] text-white">
            OUR CORE VALUES.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto font-body mt-3">
            Principles honed through generations of Kerala's egalitarian philosophy, community resilience, and modern ethical engineering.
          </p>
        </div>

        {/* 3 Large Decorative Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {VALUES_DATA.map((val) => {
            const isSelected = activeValueId === val.id;
            return (
              <div
                key={val.id}
                id={`value-card-${val.id}`}
                onClick={() => {
                  setActiveValueId(val.id);
                  if (soundEnabled) soundFx.playBlip(600);
                }}
                className={`bg-[#111111] border rounded-3xl p-7 sm:p-9 flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-2xl hover:-translate-y-1 ${
                  isSelected
                    ? 'border-[#CBFB45] shadow-[0_0_30px_rgba(203,251,69,0.2)]'
                    : 'border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div>
                  {/* Decorative Corner Pixel Cutouts */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-inner">
                      {renderValueIcon(val.iconType)}
                    </div>
                    <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#CBFB45] font-bold bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full">
                      {val.subtitle}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-display font-black text-white mb-3 tracking-tight">
                    <span>{val.title}</span>
                  </h3>
                  
                  <p className="text-sm text-zinc-400 leading-relaxed font-body">
                    {val.description}
                  </p>
                </div>

                {/* Cultural Quote Footer */}
                {val.malayalamContext && (
                  <div className="mt-8 pt-5 border-t border-zinc-800/80 text-xs font-mono-tech text-[#CBFB45] font-bold">
                    "{val.malayalamContext}"
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Cultural Art Section at the bottom of Values: Kathakali & Jasmine Motifs */}
        <div className="mt-20 pt-10 border-t border-zinc-800/80 flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left: Kathakali Pixel Art Mask Showcase */}
          <div className="flex items-center gap-5 p-5 rounded-2xl bg-[#111111] border border-zinc-800 w-full lg:w-auto shadow-xl">
            <KathakaliPixelArt className="w-20 h-20 shrink-0" />
            <div>
              <div className="text-[10px] font-mono-tech uppercase tracking-widest text-[#CBFB45] font-bold">KATHAKALI TRADITION</div>
              <div className="text-base font-display font-bold text-white mt-0.5">The Art of Storytelling & Discipline</div>
              <p className="text-xs text-zinc-400 max-w-sm mt-1 font-body">
                Balancing intricate classical precision with expressive human emotion.
              </p>
            </div>
          </div>

          {/* Right: Traditional Jasmine & Kerala Flora Emblem */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono-tech text-zinc-400">
            <span className="text-[#CBFB45] font-bold">❖ NAATTUVELA HERITAGE</span>
            <span className="text-zinc-300">❖ 44 RIVERS ECOSYSTEM</span>
            <span className="text-[#CBFB45] font-bold">❖ 100% LITERACY SPIRIT</span>
          </div>

        </div>

      </div>
    </section>
  );
};
