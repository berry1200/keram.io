import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2, Sparkles, Radio, BookOpen, Flame, Cpu, Box, Layers, ExternalLink } from 'lucide-react';
import { ProductItem } from '../types';
import { PixelLeafIcon, PixelBookIcon, PixelAIIcon, PixelRadioIcon, PixelCubeIcon } from './PixelArtwork';
import { soundFx } from '../utils/audio';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onOpenContactWithProduct: (productName: string) => void;
  soundEnabled: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenContactWithProduct,
  soundEnabled
}) => {
  if (!product) return null;

  // Interactive sandbox states
  // Habit App Demo State
  const [habitList, setHabitList] = useState([
    { id: 1, name: 'Morning Pranayama & Surya Namaskar', done: true },
    { id: 2, name: '60 Min Deep Focus Block', done: false },
    { id: 3, name: 'Evening Walk by Malabar Backwaters', done: false }
  ]);
  const [streakCount, setStreakCount] = useState<number>(14);

  // LMS Demo State
  const [activeLanguage, setActiveLanguage] = useState<'ml' | 'en'>('ml');

  // AI Frame Demo State
  const [aiPrompt, setAiPrompt] = useState<string>('Synthesize quarterly research notes');
  const [aiResult, setAiResult] = useState<string>('Summary: 3 core architectures delivered with 99.8% stability index.');

  // White Label Demo State
  const [themeMode, setThemeMode] = useState<'emerald' | 'gold' | 'cyber'>('emerald');

  const toggleHabit = (id: number) => {
    setHabitList((prev) =>
      prev.map((h) => {
        if (h.id === id) {
          const nextDone = !h.done;
          if (nextDone && soundEnabled) soundFx.playBlip(800);
          return { ...h, done: nextDone };
        }
        return h;
      })
    );
    setStreakCount((s) => s + 1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0E0E0E] border border-zinc-800 rounded-3xl shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-product-modal-btn"
          onClick={() => {
            if (soundEnabled) soundFx.playBlip(440);
            onClose();
          }}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-[#CBFB45] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Header */}
        <div className="flex items-start gap-5 border-b border-zinc-800/80 pb-6 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 shadow-inner">
            {product.iconType === 'leaf' && <PixelLeafIcon className="w-10 h-10" />}
            {product.iconType === 'book' && <PixelBookIcon className="w-10 h-10" />}
            {product.iconType === 'ai' && <PixelAIIcon className="w-10 h-10" />}
            {product.iconType === 'radio' && <PixelRadioIcon className="w-10 h-10" />}
            {product.iconType === 'box' && <PixelCubeIcon className="w-10 h-10" />}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono-tech text-[#CBFB45] uppercase tracking-widest font-bold">
                [{product.category.toUpperCase()}]
              </span>
              <span className="text-[9px] font-mono-tech px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-800 font-bold uppercase tracking-wider">
                {product.status}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
              {product.name}
            </h2>
            <p className="text-sm text-zinc-400 font-body">
              {product.tagline}
            </p>
          </div>
        </div>

        {/* Product Overview & Description */}
        <div className="space-y-6">
          <div>
            <h3 className="text-[10px] font-mono-tech text-[#CBFB45] uppercase tracking-[0.25em] font-bold mb-2">
              [ARCHITECTURE_OVERVIEW]
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-body leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Key Feature Matrix */}
          <div>
            <h3 className="text-[10px] font-mono-tech text-[#CBFB45] uppercase tracking-[0.25em] font-bold mb-3">
              [CORE_CAPABILITIES]
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.highlights.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-[#CBFB45] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Live Mini-Sandbox Simulator */}
          <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono-tech text-[#CBFB45] font-bold">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> INTERACTIVE SANDBOX DEMO
              </span>
              <span className="text-zinc-500 font-mono-tech">LIVE SIMULATION</span>
            </div>

            {/* Habit App Interactive Sandbox */}
            {product.demoType === 'habit' && (
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between text-xs text-zinc-300 font-mono-tech">
                  <span>DAILY STREAK: <strong className="text-[#CBFB45] font-bold">{streakCount} DAYS</strong> 🔥</span>
                  <span className="text-[10px] text-zinc-500">TAP TO TOGGLE HABIT</span>
                </div>
                <div className="space-y-2">
                  {habitList.map((h) => (
                    <div
                      key={h.id}
                      onClick={() => toggleHabit(h.id)}
                      className={`p-3 rounded-xl border cursor-pointer text-xs flex items-center justify-between transition-all ${
                        h.done
                          ? 'bg-zinc-900 border-[#CBFB45]/60 text-white'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <span className={h.done ? 'line-through opacity-60' : ''}>{h.name}</span>
                      <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold ${
                        h.done ? 'bg-[#CBFB45] border-[#CBFB45] text-black font-black' : 'border-zinc-700'
                      }`}>
                        {h.done ? '✓' : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* LMS Platform Sandbox */}
            {product.demoType === 'lms' && (
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-400 font-mono-tech">PEDAGOGY LANGUAGE:</span>
                  <button
                    onClick={() => {
                      setActiveLanguage('ml');
                      if (soundEnabled) soundFx.playBlip(640);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-mono-tech font-bold transition-all ${
                      activeLanguage === 'ml' ? 'bg-[#CBFB45] text-black font-black' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                    }`}
                  >
                    മലയാളം (Malayalam)
                  </button>
                  <button
                    onClick={() => {
                      setActiveLanguage('en');
                      if (soundEnabled) soundFx.playBlip(640);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-mono-tech font-bold transition-all ${
                      activeLanguage === 'en' ? 'bg-[#CBFB45] text-black font-black' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                    }`}
                  >
                    English
                  </button>
                </div>
                <div className="p-3.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-200">
                  {activeLanguage === 'ml' ? (
                    <div>
                      <div className="font-bold text-[#CBFB45] font-display">പാഠം 1: സമുദ്ര ജൈവവൈവിധ്യം (Marine Biodiversity)</div>
                      <p className="mt-1 text-zinc-400">കേരളത്തിന്റെ തീരപ്രദേശത്തെ പരിസ്ഥിതി സംരക്ഷണവും പരമ്പരാഗത മീൻപിടുത്ത വിജ്ഞാനവും.</p>
                    </div>
                  ) : (
                    <div>
                      <div className="font-bold text-[#CBFB45] font-display">Lesson 1: Marine Ecosystem Resilience</div>
                      <p className="mt-1 text-zinc-400">Empowering coastal schools with offline-first interactive environmental curriculums.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* AI Frame Sandbox */}
            {product.demoType === 'ai-frame' && (
              <div className="space-y-2 pt-1 text-xs">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-white font-mono-tech focus:outline-none focus:border-[#CBFB45]"
                    placeholder="Enter prompt..."
                  />
                  <button
                    onClick={() => {
                      setAiResult(`Synthesized [${aiPrompt}]: Processed across 4 sovereign nodes in 12ms.`);
                      if (soundEnabled) soundFx.playBlip(720);
                    }}
                    className="px-4 py-2 bg-[#CBFB45] hover:bg-[#d9ff66] text-black font-mono-tech uppercase font-bold text-xs rounded-xl"
                  >
                    Run
                  </button>
                </div>
                <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl font-mono-tech text-[#CBFB45] text-xs">
                  {aiResult}
                </div>
              </div>
            )}

            {/* Fishers Radio Sandbox */}
            {product.demoType === 'radio' && (
              <div className="space-y-2 pt-1 text-xs">
                <div className="flex items-center justify-between text-zinc-400 font-mono-tech">
                  <span>MESH NODE: <strong className="text-white">Boat #KL-07-ALPY-42</strong></span>
                  <span className="text-[#CBFB45] font-bold">SIGNAL: 98% LORA LINK</span>
                </div>
                <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl font-mono-tech text-[#CBFB45] text-xs">
                  &gt; RECV: INCOIS SATELLITE BROADCAST // HIGH TIDE 1.8M AT 20:45 IST // SAFE RETURN PASSAGE OPEN
                </div>
              </div>
            )}

            {/* White Label Sandbox */}
            {product.demoType === 'white-label' && (
              <div className="space-y-2 pt-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-zinc-400 font-mono-tech">THEME PRESET:</span>
                  <button
                    onClick={() => setThemeMode('emerald')}
                    className={`px-3 py-1 rounded-full text-[10px] font-mono-tech uppercase font-bold ${
                      themeMode === 'emerald' ? 'bg-[#CBFB45] text-black font-black' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                    }`}
                  >
                    Cyber Lime
                  </button>
                  <button
                    onClick={() => setThemeMode('gold')}
                    className={`px-3 py-1 rounded-full text-[10px] font-mono-tech uppercase font-bold ${
                      themeMode === 'gold' ? 'bg-[#ca8a04] text-white' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                    }`}
                  >
                    Malabar Gold
                  </button>
                  <button
                    onClick={() => setThemeMode('cyber')}
                    className={`px-3 py-1 rounded-full text-[10px] font-mono-tech uppercase font-bold ${
                      themeMode === 'cyber' ? 'bg-zinc-100 text-black' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                    }`}
                  >
                    Monochrome
                  </button>
                </div>
                <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-300">
                  Multi-tenant deployment ready: Single codebase powering 50+ enterprise custom domains.
                </div>
              </div>
            )}
          </div>

          {/* Action Button Footer */}
          <div className="pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-zinc-500 font-mono-tech">
              SOVEREIGN • SCALABLE • CLOUD & ON-PREM
            </div>

            <button
              id="modal-inquire-product-btn"
              onClick={() => {
                onClose();
                onOpenContactWithProduct(product.name);
              }}
              className="w-full sm:w-auto px-7 py-3.5 bg-[#CBFB45] hover:bg-[#d9ff66] text-black font-display font-black text-xs uppercase tracking-widest rounded-full flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(203,251,69,0.35)] transition-all cursor-pointer"
            >
              <span>Deploy or Partner with {product.name}</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
