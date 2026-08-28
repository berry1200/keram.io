import React from 'react';
import { VallamKaliPixelArt } from './PixelArtwork';
import { soundFx } from '../utils/audio';

interface FooterProps {
  onOpenContact: () => void;
  onSelectProduct: (productId: string) => void;
  soundEnabled: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenContact,
  onSelectProduct,
  soundEnabled
}) => {
  return (
    <footer className="bg-[#050505] border-t border-zinc-800/80 relative text-[#e2f0e6] overflow-hidden">
      
      {/* Vallam Kali Snake Boat Pixel Art Row across top of footer */}
      <div className="w-full pt-10 pb-6 px-4 border-b border-zinc-900 bg-[#080808] flex flex-col items-center">
        <div className="max-w-4xl w-full">
          <VallamKaliPixelArt className="opacity-90" />
        </div>
        <div className="text-[10px] font-mono-tech text-[#CBFB45] tracking-[0.3em] uppercase font-bold mt-4">
          [CHUNDAN_VALLAM // SYNCHRONIZED_HUMAN_ENDEAVOR]
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between">
          
          {/* Left: Brand & Tagline */}
          <div className="md:col-span-4 space-y-3">
            <a href="#" className="flex items-center gap-3 group focus:outline-none">
              <div className="w-8 h-8 flex items-center justify-center bg-zinc-900 border border-zinc-700 rounded-lg">
                <div className="grid grid-cols-3 gap-0.5 w-4 h-4">
                  <div className="bg-[#CBFB45]"></div>
                  <div className="bg-white"></div>
                  <div className="bg-[#CBFB45]"></div>
                  <div className="bg-white"></div>
                  <div className="bg-[#CBFB45]"></div>
                  <div className="bg-white"></div>
                  <div className="bg-[#CBFB45]"></div>
                  <div className="bg-white"></div>
                  <div className="bg-[#CBFB45]"></div>
                </div>
              </div>
              <span className="font-display text-2xl font-black tracking-[-0.04em] text-white">
                KERAM<span className="text-[#CBFB45]">.IO</span>
              </span>
            </a>

            <p className="text-xs text-zinc-400 font-mono-tech leading-relaxed max-w-sm">
              Rooted in Kerala. Built for the World. <br />
              Sovereign, Decentralized, High-Yield Systems.
            </p>
          </div>

          {/* Center: Nav links */}
          <div className="md:col-span-5 flex flex-wrap items-center justify-start md:justify-center gap-8 text-xs font-mono-tech uppercase font-bold tracking-widest text-zinc-400">
            <a 
              href="#products" 
              onClick={() => soundEnabled && soundFx.playBlip(520)}
              className="hover:text-[#CBFB45] transition-colors"
            >
              Products
            </a>
            <a 
              href="#about" 
              onClick={() => soundEnabled && soundFx.playBlip(520)}
              className="hover:text-[#CBFB45] transition-colors"
            >
              About
            </a>
            <a 
              href="#our-story" 
              onClick={() => soundEnabled && soundFx.playBlip(520)}
              className="hover:text-[#CBFB45] transition-colors"
            >
              Story
            </a>
            <a 
              href="#values" 
              onClick={() => soundEnabled && soundFx.playBlip(520)}
              className="hover:text-[#CBFB45] transition-colors"
            >
              Values
            </a>
            <button
              onClick={() => {
                if (soundEnabled) soundFx.playBlip(560);
                onOpenContact();
              }}
              className="hover:text-[#CBFB45] transition-colors cursor-pointer text-xs uppercase font-bold tracking-widest"
            >
              Contact
            </button>
          </div>

          {/* Right: Social icons in circular dark buttons */}
          <div className="md:col-span-3 flex items-center justify-start md:justify-end gap-3">
            {/* Twitter / X */}
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer"
              title="Twitter / X"
              className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 hover:border-[#CBFB45] flex items-center justify-center text-zinc-400 hover:text-[#CBFB45] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>

            {/* LinkedIn */}
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer"
              title="LinkedIn"
              className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 hover:border-[#CBFB45] flex items-center justify-center text-zinc-400 hover:text-[#CBFB45] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.24a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z"/>
              </svg>
            </a>

            {/* GitHub */}
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer"
              title="GitHub"
              className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 hover:border-[#CBFB45] flex items-center justify-center text-zinc-400 hover:text-[#CBFB45] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026 1.02-.48 2.504.337 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Terms */}
        <div className="mt-12 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-tech text-zinc-500">
          <div>
            © 2024 KERAM.IO. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Terms of Service</a>
            <span className="text-[#CBFB45] font-bold">COCHIN // SAN FRANCISCO // SINGAPORE</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
