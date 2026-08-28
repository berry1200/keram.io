import React, { useState } from 'react';
import { ArrowRight, Compass, Sparkles, Terminal, MapPin, Play, Layers } from 'lucide-react';
import { KeralaPixelMapArt, KeralaHouseboatPixelArt } from './PixelArtwork';
import { soundFx } from '../utils/audio';

interface HeroSectionProps {
  onExploreProducts: () => void;
  onOurStory: () => void;
  onOpenContact: () => void;
  soundEnabled: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProducts,
  onOurStory,
  onOpenContact,
  soundEnabled
}) => {
  const [activeDistrict, setActiveDistrict] = useState<string>('Kochi Innovation Hub');
  const [interactivePixelMode, setInteractivePixelMode] = useState<boolean>(true);

  const handleExploreClick = () => {
    if (soundEnabled) soundFx.playBlip(700);
    onExploreProducts();
  };

  const handleStoryClick = () => {
    if (soundEnabled) soundFx.playBlip(550);
    onOurStory();
  };

  return (
    <section id="hero" className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center overflow-hidden border-b border-zinc-800/80 bg-[#0A0A0A]">
      
      {/* Background Star & Micro-Grid Atmosphere */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-12 left-1/4 w-1.5 h-1.5 bg-[#CBFB45] animate-pulse"></div>
        <div className="absolute top-28 left-1/3 w-1 h-1 bg-white opacity-75"></div>
        <div className="absolute top-16 right-1/4 w-2 h-2 bg-[#CBFB45] animate-ping" style={{ animationDuration: '4s' }}></div>
        <div className="absolute top-36 right-1/3 w-1.5 h-1.5 bg-[#CBFB45] opacity-80"></div>
        <div className="absolute top-48 left-16 w-1 h-1 bg-white opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bold Typography, Tagline, Action Buttons */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Status indicator tag */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 shadow-xl">
              <span className="w-2 h-2 rounded-full bg-[#CBFB45] animate-pulse shadow-[0_0_8px_#CBFB45]"></span>
              <span className="text-[10px] font-mono-tech font-bold uppercase tracking-[0.25em] text-[#CBFB45]">
                [ORIGIN: KERALA // DEPLOYED: GLOBAL]
              </span>
            </div>

            {/* Main Headline (Bold Typography display matching theme) */}
            <div className="relative">
              <div className="text-[11px] font-mono-tech tracking-[0.3em] uppercase text-[#CBFB45]/80 mb-2 font-bold">
                [PROJECT_CORE_V4]
              </div>
              <h1 className="text-5xl sm:text-7xl xl:text-8xl font-display font-black tracking-[-0.05em] leading-[0.88] text-[#CBFB45] drop-shadow-[0_0_35px_rgba(203,251,69,0.35)]">
                ROOTED IN KERALA.
              </h1>
              <h2 className="text-5xl sm:text-7xl xl:text-8xl font-display font-black tracking-[-0.05em] leading-[0.88] text-white mt-1">
                BUILT FOR THE WORLD.
              </h2>
            </div>

            {/* Subtitle Description */}
            <p className="text-xl sm:text-2xl text-zinc-300 max-w-2xl font-light leading-snug tracking-tight font-body">
              Redefining sovereign digital architecture through expressive regional culture, high-performance systems, and structural resilience.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              
              {/* Explore Products Button (Bold Electric Accent) */}
              <button
                id="hero-explore-products-btn"
                onClick={handleExploreClick}
                className="px-8 py-3.5 bg-[#CBFB45] hover:bg-[#d9ff66] text-black font-display font-black text-xs uppercase tracking-widest rounded-full shadow-[0_0_30px_rgba(203,251,69,0.4)] hover:shadow-[0_0_45px_rgba(203,251,69,0.65)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center gap-2"
              >
                <span>Explore Products</span>
                <span className="w-5 h-5 rounded-full bg-black text-[#CBFB45] flex items-center justify-center text-xs font-bold">
                  ›
                </span>
              </button>

              {/* Our Story Button (Dark Bordered) */}
              <button
                id="hero-our-story-btn"
                onClick={handleStoryClick}
                className="px-7 py-3.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 text-white font-display font-bold text-xs uppercase tracking-widest rounded-full transition-all flex items-center gap-2.5 cursor-pointer"
              >
                <span>Our Story</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#CBFB45]" />
              </button>

              {/* Interactive Telemetry switch badge */}
              <div className="hidden xl:flex items-center gap-2 bg-zinc-900 p-1 rounded-full border border-zinc-800 shadow-2xl">
                <button
                  id="hero-toggle-pixel-radar"
                  onClick={() => {
                    setInteractivePixelMode(!interactivePixelMode);
                    if (soundEnabled) soundFx.playBlip(600);
                  }}
                  className={`px-4 py-2 text-[10px] uppercase font-mono-tech tracking-wider rounded-full transition-all flex items-center gap-1.5 ${
                    interactivePixelMode 
                      ? 'bg-[#CBFB45] text-black font-bold shadow-[0_0_20px_rgba(203,251,69,0.3)]' 
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                  title="Toggle Regional Radar Grid"
                >
                  <Compass className="w-3 h-3" />
                  <span>Radar: {interactivePixelMode ? '9.93°N, 76.26°E' : 'Static'}</span>
                </button>
              </div>
            </div>

            {/* Quick Micro-stats footer bar */}
            <div className="pt-4 flex flex-wrap items-center gap-8 text-[11px] text-zinc-400 font-mono-tech tracking-wide border-t border-zinc-900">
              <div className="flex items-center gap-2">
                <span className="text-[#CBFB45] font-bold">✓</span> 100% Sovereign Core
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#CBFB45] font-bold">✓</span> LoRa Maritime Mesh
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#CBFB45] font-bold">✓</span> Zero Vendor Lock-in
              </div>
            </div>

          </div>

          {/* Right Column: Kerala Pixel Artwork, Full Moon, Houseboat Container */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            
            {/* The Glowing Golden Full Moon */}
            <div className="absolute top-4 right-12 sm:right-20 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#fef08a] opacity-90 blur-[1px] shadow-[0_0_60px_rgba(254,240,138,0.5)] flex items-center justify-center z-0">
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#facc15] via-[#fef08a] to-[#ffffff] opacity-90"></div>
            </div>

            {/* Canvas Container in Dark Zinc Styling */}
            <div className="relative w-full max-w-md lg:max-w-none bg-[#111111] border border-zinc-800 rounded-2xl p-6 shadow-2xl backdrop-blur-sm z-10">
              
              {/* Top Frame Bar with retro coordinates indicator */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800/80 text-[10px] font-mono-tech text-zinc-400">
                <div className="flex items-center gap-1.5 text-[#CBFB45] font-bold">
                  <span className="w-1.5 h-1.5 bg-[#CBFB45] rounded-full animate-ping"></span>
                  <span>MALABAR COAST SATELLITE FEED</span>
                </div>
                <span className="text-[#CBFB45] font-mono-tech tracking-wider">[NODE_KL_01]</span>
              </div>

              {/* Kerala Glowing Pixel Map Overlay & Houseboat Art */}
              <div className="relative min-h-[300px] flex items-center justify-center py-4">
                
                {/* Kerala Pixel Map */}
                <KeralaPixelMapArt className="w-56 h-auto mx-auto opacity-95" />

                {/* Floating Houseboat Artwork positioned on the Backwater region */}
                <div className="absolute bottom-2 right-2 sm:right-6 w-52 sm:w-64 drop-shadow-[0_10px_20px_rgba(0,0,0,0.95)]">
                  <KeralaHouseboatPixelArt />
                </div>

                {/* Interactive City Node Markers */}
                <div 
                  className="absolute top-12 left-8 px-2.5 py-1 bg-zinc-900 border border-zinc-700 rounded-md text-[9px] font-mono-tech text-zinc-300 shadow-xl cursor-pointer hover:border-[#CBFB45] hover:text-[#CBFB45] transition-colors uppercase tracking-wider"
                  onMouseEnter={() => {
                    setActiveDistrict('Kozhikode & Malabar Heritage');
                    if (soundEnabled) soundFx.playBlip(620);
                  }}
                >
                  📍 Kozhikode
                </div>

                <div 
                  className="absolute top-36 left-12 px-2.5 py-1 bg-zinc-900 border border-[#CBFB45] rounded-md text-[9px] font-mono-tech text-[#CBFB45] shadow-xl cursor-pointer hover:scale-105 transition-all uppercase tracking-wider font-bold"
                  onMouseEnter={() => {
                    setActiveDistrict('Kochi AI & Marine Tech Lab');
                    if (soundEnabled) soundFx.playBlip(740);
                  }}
                >
                  ⚡ Kochi Tech HQ
                </div>

                <div 
                  className="absolute bottom-16 left-24 px-2.5 py-1 bg-zinc-900 border border-zinc-700 rounded-md text-[9px] font-mono-tech text-zinc-300 shadow-xl cursor-pointer hover:border-[#CBFB45] hover:text-[#CBFB45] transition-colors uppercase tracking-wider"
                  onMouseEnter={() => {
                    setActiveDistrict('Trivandrum Space & EdTech Node');
                    if (soundEnabled) soundFx.playBlip(580);
                  }}
                >
                  🏛️ Trivandrum
                </div>
              </div>

              {/* Bottom Telemetry Display Bar */}
              <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono-tech text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="text-[#CBFB45] font-bold">ACTIVE ZONE:</span>
                  <span className="text-white font-medium">{activeDistrict}</span>
                </div>
                <span className="text-[#CBFB45]/80 font-bold">VEMBANAD RADAR</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
