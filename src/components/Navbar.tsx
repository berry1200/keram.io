import React, { useState } from 'react';
import { ChevronDown, Volume2, VolumeX, Sparkles, Terminal, ArrowRight, Menu, X, Radio } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/content';
import { soundFx } from '../utils/audio';

interface NavbarProps {
  onOpenContact: (productInterest?: string) => void;
  onSelectProduct: (productId: string) => void;
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean | ((prev: boolean) => boolean)) => void;
  scanlineEnabled: boolean;
  setScanlineEnabled: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenContact,
  onSelectProduct,
  soundEnabled,
  setSoundEnabled,
  scanlineEnabled,
  setScanlineEnabled
}) => {
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundFx.toggleAmbience(next);
      if (next) soundFx.playBlip(640);
      return next;
    });
  };

  const toggleScanlines = () => {
    if (soundEnabled) soundFx.playBlip(480);
    setScanlineEnabled((prev) => !prev);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0A0A0A]/95 backdrop-blur-md border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a 
          href="#" 
          id="brand-logo-link"
          className="flex items-center gap-3 group focus:outline-none"
          onClick={() => {
            if (soundEnabled) soundFx.playBlip(720);
          }}
        >
          {/* Pixel Cube/Flower Brand Icon */}
          <div className="relative w-8 h-8 flex items-center justify-center bg-zinc-900 border border-zinc-700 rounded group-hover:border-[#CBFB45] transition-colors shadow-[0_0_15px_rgba(203,251,69,0.2)]">
            <div className="grid grid-cols-3 gap-0.5 w-5 h-5">
              <div className="bg-[#CBFB45] rounded-[0.5px]"></div>
              <div className="bg-[#a3e635] rounded-[0.5px]"></div>
              <div className="bg-[#CBFB45] rounded-[0.5px]"></div>
              <div className="bg-[#a3e635] rounded-[0.5px]"></div>
              <div className="bg-white rounded-[0.5px] animate-pulse"></div>
              <div className="bg-[#a3e635] rounded-[0.5px]"></div>
              <div className="bg-[#65a30d] rounded-[0.5px]"></div>
              <div className="bg-[#84cc16] rounded-[0.5px]"></div>
              <div className="bg-[#65a30d] rounded-[0.5px]"></div>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-display text-2xl font-black tracking-tighter text-white group-hover:text-[#CBFB45] transition-colors flex items-center">
              KERAM<span className="text-[#CBFB45]">.IO</span>
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.3em] font-bold text-zinc-400">
          
          {/* Products Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              id="nav-products-dropdown-btn"
              onClick={() => {
                setProductsOpen(!productsOpen);
                if (soundEnabled) soundFx.playBlip(540);
              }}
              className="flex items-center gap-1.5 hover:text-white transition-colors py-2 focus:outline-none tracking-[0.3em]"
            >
              <span>Products</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${productsOpen ? 'rotate-180 text-[#CBFB45]' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {productsOpen && (
              <div className="absolute top-full left-0 w-80 bg-[#111111] border border-zinc-800 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="text-[9px] font-mono-tech text-[#CBFB45] px-3 py-1.5 uppercase tracking-[0.3em] font-bold border-b border-zinc-800/80 mb-1">
                  [SYSTEMS_CATALOG]
                </div>
                {PRODUCTS_DATA.map((product) => (
                  <button
                    key={product.id}
                    id={`nav-product-item-${product.id}`}
                    onClick={() => {
                      setProductsOpen(false);
                      onSelectProduct(product.id);
                      if (soundEnabled) soundFx.playBlip(620);
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-zinc-900 flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <div className="font-display font-bold text-white group-hover:text-[#CBFB45] text-sm flex items-center gap-2 tracking-tight">
                        <span>{product.name}</span>
                        {product.badge && (
                          <span className="text-[8px] bg-zinc-900 text-[#CBFB45] border border-zinc-700 px-1.5 py-0.5 rounded font-mono-tech uppercase tracking-wider font-bold">
                            {product.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-400 font-body truncate max-w-[200px] mt-0.5 font-normal tracking-normal">{product.tagline}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-[#CBFB45] group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <a 
            href="#about" 
            id="nav-about-link"
            onClick={() => soundEnabled && soundFx.playBlip(540)}
            className="hover:text-white transition-colors"
          >
            About
          </a>

          <a 
            href="#our-story" 
            id="nav-story-link"
            onClick={() => soundEnabled && soundFx.playBlip(540)}
            className="hover:text-white transition-colors"
          >
            Story
          </a>

          <a 
            href="#values" 
            id="nav-careers-link"
            onClick={() => soundEnabled && soundFx.playBlip(540)}
            className="hover:text-white transition-colors flex items-center gap-2"
          >
            <span>Values</span>
            <span className="text-[8px] font-mono-tech uppercase tracking-widest text-[#CBFB45] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded-full font-bold">
              HIRING
            </span>
          </a>

          <a 
            href="#contact" 
            id="nav-contact-link"
            onClick={(e) => {
              e.preventDefault();
              onOpenContact();
              if (soundEnabled) soundFx.playBlip(580);
            }}
            className="hover:text-[#CBFB45] transition-colors underline decoration-[#CBFB45] underline-offset-8"
          >
            Contact
          </a>
        </nav>

        {/* Right Controls & Interactive Switches */}
        <div className="flex items-center gap-3">
          
          {/* Controls pill group matching design theme */}
          <div className="flex items-center gap-1.5 bg-zinc-900/90 p-1 rounded-full border border-zinc-800 shadow-xl">
            {/* Functional Ambient Sound Switch */}
            <button
              id="switch-ambient-sound"
              onClick={toggleSound}
              title={soundEnabled ? "Disable Kerala Ambient Soundscape" : "Enable Kerala Backwater Ambience Synth"}
              className={`px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider ${
                soundEnabled 
                  ? 'bg-[#CBFB45] text-black shadow-[0_0_20px_rgba(203,251,69,0.4)]' 
                  : 'text-zinc-400 opacity-60 hover:opacity-100'
              }`}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 animate-pulse text-black" />
                  <span className="hidden lg:inline font-mono-tech">Audio ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span className="hidden lg:inline font-mono-tech">Audio</span>
                </>
              )}
            </button>

            {/* Functional Scanline Mode Switch */}
            <button
              id="switch-retro-scanlines"
              onClick={toggleScanlines}
              title={scanlineEnabled ? "Disable CRT Scanlines" : "Enable CRT 8-Bit Scanlines Mode"}
              className={`px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider ${
                scanlineEnabled 
                  ? 'bg-[#CBFB45] text-black shadow-[0_0_20px_rgba(203,251,69,0.4)]' 
                  : 'text-zinc-400 opacity-60 hover:opacity-100'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span className="hidden lg:inline font-mono-tech">CRT {scanlineEnabled ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          {/* Primary CTA: "Let's Build" */}
          <button
            id="cta-lets-build-together-nav"
            onClick={() => {
              if (soundEnabled) soundFx.playBlip(780);
              onOpenContact();
            }}
            className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-[#CBFB45] hover:bg-[#d9ff66] text-black text-[10px] uppercase font-black tracking-widest rounded-full shadow-[0_0_30px_rgba(203,251,69,0.35)] hover:shadow-[0_0_40px_rgba(203,251,69,0.6)] transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Let's Build</span>
            <ArrowRight className="w-3.5 h-3.5 text-black stroke-[3]" />
          </button>

          {/* Mobile menu button */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-300 hover:bg-zinc-900 rounded-lg border border-zinc-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-b border-zinc-800 px-4 py-4 space-y-3">
          <div className="space-y-1">
            <div className="text-[9px] font-mono-tech text-[#CBFB45] uppercase tracking-[0.3em] font-bold px-2 py-1">
              [SYSTEMS_CATALOG]
            </div>
            {PRODUCTS_DATA.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectProduct(p.id);
                }}
                className="w-full text-left px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-900 rounded-lg flex items-center justify-between font-display font-bold"
              >
                <span>{p.name}</span>
                <span className="text-[9px] text-[#CBFB45] font-mono-tech uppercase">{p.category}</span>
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-zinc-800 flex flex-col gap-2">
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-xs uppercase tracking-widest text-zinc-300 hover:bg-zinc-900 rounded-lg font-bold"
            >
              About
            </a>
            <a 
              href="#our-story" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-xs uppercase tracking-widest text-zinc-300 hover:bg-zinc-900 rounded-lg font-bold"
            >
              Our Story
            </a>
            <a 
              href="#values" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-xs uppercase tracking-widest text-zinc-300 hover:bg-zinc-900 rounded-lg font-bold"
            >
              Our Values & Careers
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full py-3 mt-2 bg-[#CBFB45] text-black rounded-full font-black text-xs uppercase tracking-widest text-center shadow-[0_0_20px_rgba(203,251,69,0.3)]"
            >
              Let's Build Together
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
