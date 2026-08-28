/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { PhilosophySection } from './components/PhilosophySection';
import { FishersRadioShowcase } from './components/FishersRadioShowcase';
import { ValuesSection } from './components/ValuesSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { LetsBuildModal } from './components/LetsBuildModal';
import { PRODUCTS_DATA } from './data/content';
import { ProductItem } from './types';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);
  const [contactProductInterest, setContactProductInterest] = useState<string>('');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [scanlineEnabled, setScanlineEnabled] = useState<boolean>(false);

  const handleSelectProduct = (productId: string) => {
    const found = PRODUCTS_DATA.find((p) => p.id === productId);
    if (found) {
      setSelectedProduct(found);
    }
  };

  const handleOpenContact = (productInterest: string = '') => {
    setContactProductInterest(productInterest);
    setIsContactModalOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`relative min-h-screen bg-[#0A0A0A] text-[#F0F0F0] font-sans selection:bg-[#CBFB45]/30 selection:text-[#CBFB45] ${scanlineEnabled ? 'scanlines' : ''}`}>
      
      {/* Top Navigation */}
      <Navbar
        onOpenContact={() => handleOpenContact()}
        onSelectProduct={handleSelectProduct}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        scanlineEnabled={scanlineEnabled}
        setScanlineEnabled={setScanlineEnabled}
      />

      {/* Main Website Flow */}
      <main>
        {/* Hero Section */}
        <HeroSection
          onExploreProducts={() => scrollToSection('products')}
          onOurStory={() => scrollToSection('our-story')}
          onOpenContact={() => handleOpenContact()}
          soundEnabled={soundEnabled}
        />

        {/* Products Section */}
        <ProductsSection
          onSelectProduct={handleSelectProduct}
          onOpenContactWithProduct={(pName) => handleOpenContact(pName)}
          soundEnabled={soundEnabled}
        />

        {/* Story & Philosophy Section */}
        <PhilosophySection
          soundEnabled={soundEnabled}
          onOpenStoryModal={() => scrollToSection('values')}
        />

        {/* Deep Dive: Fishers Radio Showcase & Impact Numbers */}
        <FishersRadioShowcase
          onLearnMoreFishersRadio={() => handleSelectProduct('fishers-radio')}
          soundEnabled={soundEnabled}
        />

        {/* Values & Cultural Heritage Section */}
        <ValuesSection
          soundEnabled={soundEnabled}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenContact={() => handleOpenContact()}
        onSelectProduct={handleSelectProduct}
        soundEnabled={soundEnabled}
      />

      {/* Product Deep-Dive & Interactive Sandbox Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOpenContactWithProduct={(pName) => handleOpenContact(pName)}
        soundEnabled={soundEnabled}
      />

      {/* Let's Build Together Collaboration Modal */}
      <LetsBuildModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        initialProductInterest={contactProductInterest}
        soundEnabled={soundEnabled}
      />

    </div>
  );
}
