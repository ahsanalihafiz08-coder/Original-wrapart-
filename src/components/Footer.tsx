import React from 'react';
import { BUSINESS_INFO } from '../data/wrapartData';
import { Phone, MapPin, Star, Heart, ChevronRight, Instagram, Facebook, Youtube } from 'lucide-react';

interface FooterProps {
  onOpenQuoteModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuoteModal }) => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-neutral-950 text-neutral-400 text-xs border-t border-neutral-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-red-600 rounded-lg flex items-center justify-center font-black text-lg text-white font-mono">
                W
              </div>
              <div>
                <span className="font-extrabold text-2xl tracking-wider text-white font-mono">
                  WRAP<span className="text-red-500">ART</span>
                </span>
                <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-semibold">
                  Vehicle Wrapping & Styling
                </p>
              </div>
            </div>

            <p className="text-neutral-300 text-xs leading-relaxed max-w-sm">
              Birmingham’s premier vehicle wrapping, self-healing PPF, ceramic window tinting, and commercial fleet graphics studio. High precision workmanship backed by 5-year vinyl and 10-year PPF warranties.
            </p>

            <div className="flex items-center gap-3 text-white font-bold">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="bg-neutral-900 border border-neutral-800 hover:border-red-500 px-3.5 py-2 rounded-lg flex items-center gap-2 text-xs text-red-400 transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <span className="text-neutral-500">•</span>
              <span className="text-yellow-400 flex items-center gap-1 text-xs">
                <Star className="w-3.5 h-3.5 fill-yellow-400" /> 4.7 (146 Google Reviews)
              </span>
            </div>

            {/* Social Media Links - Crisp, High-Contrast Brand SVGs */}
            <div className="flex items-center gap-3 pt-1">
              <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">Follow Us:</span>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-md hover:scale-110 transition-transform flex items-center justify-center cursor-pointer"
                title="Instagram @wrapart.uk"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#1877F2] text-white shadow-md hover:scale-110 transition-transform flex items-center justify-center cursor-pointer"
                title="Facebook WRAPART Studio"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#FF0000] text-white shadow-md hover:scale-110 transition-transform flex items-center justify-center cursor-pointer"
                title="YouTube WRAPART Birmingham"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold uppercase tracking-wider text-xs">Services</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-red-400 transition cursor-pointer">
                  Full Vehicle Colour Change Wraps
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-red-400 transition cursor-pointer">
                  Self-Healing Paint Protection (PPF)
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-red-400 transition cursor-pointer">
                  Ceramic Privacy Window Tinting
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-red-400 transition cursor-pointer">
                  Commercial Fleet Van Livery & 3D Wraps
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-red-400 transition cursor-pointer">
                  Gloss Black De-Chroming & Calipers
                </button>
              </li>
            </ul>
          </div>

          {/* Studio Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-white font-bold uppercase tracking-wider text-xs">Studio Location & Hours</h4>
            <div className="space-y-2 text-neutral-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <span>
                  Unit 4, St Andrews Industrial Estate, 3 Sydney Rd, Birmingham B9 4QB
                </span>
              </p>
              <p className="text-neutral-400 pl-6">
                Mon - Sat: 8:30 AM – 6:30 PM | Sun: By Appt
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenQuoteModal}
                className="w-full h-[42px] max-h-[42px] bg-red-600 hover:bg-red-500 text-white font-bold px-3.5 rounded-lg shadow-md transition flex items-center justify-center gap-2 cursor-pointer text-xs"
              >
                <span>Request Custom Quote & Estimate</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Inclusive Note */}
        <div className="border-t border-neutral-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <p>© {new Date().getFullYear()} WRAPART Birmingham. All rights reserved. Registered Vehicle Wrapping & Styling Studio.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-pink-400 font-medium">
              <Heart className="w-3 h-3 fill-pink-400/20" /> LGBTQ+ Friendly Studio
            </span>
            <span>wrapart.uk</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
