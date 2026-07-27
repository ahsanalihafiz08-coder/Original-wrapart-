import React, { useState } from 'react';
import { Phone, MapPin, Star, Menu, X, ShieldCheck, ChevronRight, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/wrapartData';

interface HeaderProps {
  onOpenQuoteModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuoteModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800/80 text-white transition-all hardware-accelerated">
      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
          id="wrapart-logo-btn"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-700 rounded-md flex items-center justify-center font-black text-base tracking-tighter text-white shadow-md shadow-red-600/20 group-hover:scale-105 transition-transform">
            W
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-wider text-white font-mono leading-none">
                WRAP<span className="text-red-500">ART</span>
              </span>
              <span className="text-[9px] bg-red-600/20 border border-red-500/30 text-red-400 px-1 py-0.5 rounded font-mono uppercase">
                BHK
              </span>
            </div>
            <p className="text-[9px] text-neutral-400 tracking-wider uppercase font-medium leading-none mt-0.5">
              Vehicle Wrapping & Styling
            </p>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-6 text-xs font-semibold text-neutral-300">
          <button 
            onClick={() => scrollToSection('services')} 
            className="hover:text-red-400 transition cursor-pointer"
          >
            Services
          </button>
          <button 
            onClick={() => scrollToSection('visualizer')} 
            className="hover:text-red-400 transition flex items-center gap-1 text-red-400 font-semibold cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            3D Configurator
          </button>
          <button 
            onClick={() => scrollToSection('gallery')} 
            className="hover:text-red-400 transition cursor-pointer"
          >
            Work Gallery
          </button>
          <button 
            onClick={() => scrollToSection('pricing')} 
            className="hover:text-red-400 transition cursor-pointer"
          >
            Pricing
          </button>
          <button 
            onClick={() => scrollToSection('reviews')} 
            className="hover:text-red-400 transition cursor-pointer"
          >
            Google Reviews
          </button>
          <button 
            onClick={() => scrollToSection('location')} 
            className="hover:text-red-400 transition cursor-pointer"
          >
            Location
          </button>
          <button 
            onClick={() => scrollToSection('faq')} 
            className="hover:text-red-400 transition cursor-pointer"
          >
            FAQ
          </button>
        </nav>

        {/* Right CTA Actions - Compact, Perfectly Aligned & Sleek */}
        <div className="flex items-center space-x-2">
          <a
            href="tel:08009540100"
            className="h-8 px-2.5 rounded-lg border border-neutral-800 bg-neutral-900/90 text-neutral-300 hover:text-white hover:border-red-500/50 hover:bg-neutral-800 transition flex items-center gap-1.5 text-[11px] font-semibold cursor-pointer shadow-sm"
            title="Call Studio: 0800 954 0100"
          >
            <Phone className="w-3.5 h-3.5 text-red-500" />
            <span className="hidden md:inline font-mono">0800 954 0100</span>
          </a>
          <button
            onClick={onOpenQuoteModal}
            className="h-8 bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] px-2.5 sm:px-3 rounded-lg shadow-md shadow-red-600/20 hover:shadow-red-500/30 transition-all flex items-center gap-1 cursor-pointer"
            id="header-get-quote-btn"
          >
            <span>Instant Quote</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-300 hover:text-white focus:outline-none lg:hidden cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-neutral-900 border-b border-neutral-800 px-4 py-6 space-y-4">
          <div className="flex items-center justify-between p-3 bg-neutral-950 rounded-lg border border-neutral-800">
            <div>
              <p className="text-xs text-neutral-400">Call Studio directly</p>
              <a href={`tel:${BUSINESS_INFO.phone}`} className="text-base font-bold text-red-400 flex items-center gap-1.5 mt-0.5">
                <Phone className="w-4 h-4" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <a 
              href={`tel:${BUSINESS_INFO.phone}`} 
              className="bg-red-600 text-white text-xs font-semibold px-3 py-2 rounded"
            >
              Call Now
            </a>
          </div>

          <div className="flex flex-col space-y-3 pt-2 text-neutral-200 text-base font-medium">
            <button 
              onClick={() => scrollToSection('services')}
              className="text-left py-2 hover:text-red-400 border-b border-neutral-800"
            >
              Services & Treatments
            </button>
            <button 
              onClick={() => scrollToSection('visualizer')}
              className="text-left py-2 text-red-400 font-semibold flex items-center gap-2 border-b border-neutral-800"
            >
              <Sparkles className="w-4 h-4" />
              Interactive 3D Configurator
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className="text-left py-2 hover:text-red-400 border-b border-neutral-800"
            >
              Transformation Gallery
            </button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="text-left py-2 hover:text-red-400 border-b border-neutral-800"
            >
              Transparent Pricing
            </button>
            <button 
              onClick={() => scrollToSection('reviews')}
              className="text-left py-2 hover:text-red-400 border-b border-neutral-800"
            >
              Customer Reviews ({BUSINESS_INFO.totalReviews})
            </button>
            <button 
              onClick={() => scrollToSection('location')}
              className="text-left py-2 hover:text-red-400 border-b border-neutral-800"
            >
              Studio Location & Contact
            </button>
            <button 
              onClick={() => scrollToSection('faq')}
              className="text-left py-2 hover:text-red-400"
            >
              Frequently Asked Questions
            </button>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuoteModal();
            }}
            className="w-full bg-red-600 text-white font-bold py-3.5 rounded-lg shadow-lg text-center flex items-center justify-center gap-2"
          >
            <span>Request Free Quote & Estimate</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </header>
  );
};
