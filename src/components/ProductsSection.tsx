import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Filter, Grid, List, CheckCircle2, ChevronRight } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/content';
import { ProductItem } from '../types';
import { PixelLeafIcon, PixelBookIcon, PixelAIIcon, PixelRadioIcon, PixelCubeIcon } from './PixelArtwork';
import { soundFx } from '../utils/audio';

interface ProductsSectionProps {
  onSelectProduct: (productId: string) => void;
  onOpenContactWithProduct: (productName: string) => void;
  soundEnabled: boolean;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onSelectProduct,
  onOpenContactWithProduct,
  soundEnabled
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'detailed'>('grid');

  const categories = ['All', 'Productivity', 'EdTech', 'AI & Workspace', 'Public & Maritime', 'Enterprise'];

  const filteredProducts = filterCategory === 'All'
    ? PRODUCTS_DATA
    : PRODUCTS_DATA.filter((p) => p.category === filterCategory);

  const renderProductIcon = (iconType: ProductItem['iconType']) => {
    switch (iconType) {
      case 'leaf':
        return <PixelLeafIcon className="w-12 h-12" />;
      case 'book':
        return <PixelBookIcon className="w-12 h-12" />;
      case 'ai':
        return <PixelAIIcon className="w-12 h-12" />;
      case 'radio':
        return <PixelRadioIcon className="w-12 h-12" />;
      case 'box':
        return <PixelCubeIcon className="w-12 h-12" />;
    }
  };

  return (
    <section id="products" className="py-24 bg-[#0A0A0A] border-b border-zinc-800/80 relative">
      
      {/* Background Accent Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:32px_32px] opacity-25 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Bold Typography hierarchy */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-[#CBFB45] font-bold mb-2">
              [SYSTEM_PORTFOLIO // V4]
            </div>
            <h2 className="text-4xl sm:text-6xl font-display font-black tracking-[-0.04em] text-white">
              CORE PRODUCTS.
            </h2>
            <p className="text-base sm:text-lg text-zinc-400 max-w-xl font-body mt-2 font-normal">
              Engineered with regional empathy, uncompromising sovereignty, and global resilience.
            </p>
          </div>

          {/* Functional Category & View Mode Switchers */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Filter Category Pill Bar */}
            <div className="flex items-center gap-1 bg-zinc-900 p-1.5 rounded-full border border-zinc-800 shadow-2xl">
              {['All', 'Productivity', 'Maritime', 'Enterprise'].map((cat) => {
                const isActive = (cat === 'All' && filterCategory === 'All') ||
                  (cat === 'Productivity' && (filterCategory === 'Productivity' || filterCategory === 'EdTech')) ||
                  (cat === 'Maritime' && filterCategory === 'Public & Maritime') ||
                  (cat === 'Enterprise' && filterCategory === 'Enterprise');

                return (
                  <button
                    key={cat}
                    id={`filter-tab-${cat.toLowerCase()}`}
                    onClick={() => {
                      if (cat === 'All') setFilterCategory('All');
                      else if (cat === 'Productivity') setFilterCategory('Productivity');
                      else if (cat === 'Maritime') setFilterCategory('Public & Maritime');
                      else if (cat === 'Enterprise') setFilterCategory('Enterprise');
                      if (soundEnabled) soundFx.playBlip(560);
                    }}
                    className={`px-4 py-1.5 text-[10px] uppercase font-bold tracking-widest rounded-full transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#CBFB45] text-black font-black shadow-[0_0_20px_rgba(203,251,69,0.35)]'
                        : 'text-zinc-400 opacity-60 hover:opacity-100 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* View Mode Toggle Switch */}
            <div className="flex items-center gap-1 bg-zinc-900 p-1.5 rounded-full border border-zinc-800 shadow-2xl">
              <button
                id="view-mode-grid"
                onClick={() => {
                  setViewMode('grid');
                  if (soundEnabled) soundFx.playBlip(600);
                }}
                title="Grid View"
                className={`p-1.5 rounded-full text-xs transition-all ${
                  viewMode === 'grid' ? 'bg-[#CBFB45] text-black shadow-[0_0_15px_rgba(203,251,69,0.3)]' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button
                id="view-mode-detailed"
                onClick={() => {
                  setViewMode('detailed');
                  if (soundEnabled) soundFx.playBlip(600);
                }}
                title="Detailed Matrix View"
                className={`p-1.5 rounded-full text-xs transition-all ${
                  viewMode === 'detailed' ? 'bg-[#CBFB45] text-black shadow-[0_0_15px_rgba(203,251,69,0.3)]' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>

        {/* Products Grid (5 Cards in 1 Row on xl screens) */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                onClick={() => {
                  if (soundEnabled) soundFx.playBlip(660);
                  onSelectProduct(product.id);
                }}
                className="group bg-[#111111] border border-zinc-800 hover:border-[#CBFB45]/60 rounded-2xl p-6 flex flex-col justify-between cursor-pointer transition-all duration-200 hover:-translate-y-1 relative overflow-hidden shadow-2xl hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.9)]"
              >
                {/* Top Corner Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5">
                  <span className="text-[9px] font-mono-tech uppercase tracking-widest text-[#CBFB45] bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-full font-bold">
                    {product.status}
                  </span>
                </div>

                {/* Card Icon & Title */}
                <div>
                  {/* Icon Container */}
                  <div className="w-14 h-14 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-[#CBFB45]/50 flex items-center justify-center mb-6 transition-colors shadow-inner">
                    {renderProductIcon(product.iconType)}
                  </div>

                  {/* Product Title */}
                  <h3 className="font-display text-xl font-black text-white group-hover:text-[#CBFB45] transition-colors mb-2 tracking-tight">
                    {product.name}
                  </h3>

                  {/* Product Subtitle / Short Description */}
                  <p className="text-xs text-zinc-400 leading-relaxed font-body line-clamp-3">
                    {product.tagline}
                  </p>
                </div>

                {/* Card Footer: Impact Metric & Interactive Arrow Button */}
                <div className="pt-6 mt-6 border-t border-zinc-800/80 flex items-center justify-between">
                  {product.metrics ? (
                    <span className="text-[10px] font-mono-tech font-bold text-[#CBFB45]">
                      {product.metrics.value} {product.metrics.label}
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono-tech text-zinc-500">
                      MODULAR SYSTEM
                    </span>
                  )}

                  {/* Arrow Action Button */}
                  <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 group-hover:border-[#CBFB45] group-hover:bg-[#CBFB45] text-zinc-400 group-hover:text-black flex items-center justify-center transition-all shadow-sm">
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Detailed Matrix / List View */
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                id={`product-list-item-${product.id}`}
                onClick={() => {
                  if (soundEnabled) soundFx.playBlip(660);
                  onSelectProduct(product.id);
                }}
                className="bg-[#111111] border border-zinc-800 hover:border-[#CBFB45]/60 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer group shadow-2xl transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-[#CBFB45]/50 flex items-center justify-center shrink-0">
                    {renderProductIcon(product.iconType)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-display text-xl font-black text-white group-hover:text-[#CBFB45] tracking-tight">
                        {product.name}
                      </h4>
                      <span className="text-[9px] font-mono-tech uppercase tracking-widest px-2 py-0.5 bg-zinc-900 text-[#CBFB45] border border-zinc-800 rounded-full font-bold">
                        {product.category}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1 max-w-2xl font-body">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 self-end md:self-center">
                  {product.metrics && (
                    <div className="text-right hidden sm:block">
                      <div className="text-xs font-mono-tech font-bold text-[#CBFB45]">{product.metrics.value}</div>
                      <div className="text-[10px] text-zinc-500 font-mono-tech uppercase">{product.metrics.label}</div>
                    </div>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenContactWithProduct(product.name);
                    }}
                    className="px-4 py-2 text-[10px] font-mono-tech uppercase tracking-wider font-bold text-[#CBFB45] hover:text-black bg-zinc-900 hover:bg-[#CBFB45] border border-zinc-800 hover:border-[#CBFB45] rounded-full transition-all"
                  >
                    Deploy
                  </button>

                  <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 group-hover:border-[#CBFB45] group-hover:bg-[#CBFB45] text-zinc-400 group-hover:text-black flex items-center justify-center transition-all">
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
