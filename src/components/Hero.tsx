import React from 'react';
import { Star, ShieldCheck, Sparkles, Phone, ChevronRight, CheckCircle2, MapPin, Award } from 'lucide-react';
import { BUSINESS_INFO } from '../data/wrapartData';
import heroPorsche from '../assets/images/hero_porsche_wrap_1784893429437.jpg';

interface HeroProps {
  onOpenQuoteModal: () => void;
  onScrollToVisualizer: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal, onScrollToVisualizer }) => {
  return (
    <section className="relative bg-neutral-950 text-white overflow-hidden pt-6 pb-16 lg:py-24">
      {/* Background Image - Crisp & Clear High Resolution */}
      <div className="absolute inset-0 z-0 opacity-70">
        <img
          src={heroPorsche}
          alt="WRAPART Porsche 911 GT3 Vehicle Wrap Studio"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-neutral-950/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Trust Badge Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 bg-neutral-900/90 border border-neutral-700/80 rounded-full px-4 py-1.5 backdrop-blur-md shadow-lg">
              <div className="flex items-center gap-1 text-yellow-400 font-bold text-xs">
                <Star className="w-4 h-4 fill-yellow-400" />
                <span>{BUSINESS_INFO.rating}</span>
              </div>
              <span className="text-neutral-500">•</span>
              <span className="text-xs text-neutral-300 font-medium">
                {BUSINESS_INFO.totalReviews} Verified Google Reviews
              </span>
              <span className="text-neutral-500">•</span>
              <span className="text-xs text-red-400 font-semibold flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                Birmingham, UK
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
              TRANSFORM & <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-amber-500 bg-clip-text text-transparent">
                PROTECT
              </span> YOUR VEHICLE.
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed font-normal">
              Birmingham’s premier studio for <strong className="text-white font-semibold">Full Vehicle Colour Wraps</strong>, <strong className="text-white font-semibold">Self-Healing PPF</strong>, <strong className="text-white font-semibold">Ceramic Window Tinting</strong> & <strong className="text-white font-semibold">Commercial Fleet Graphics</strong>. Factory-grade precision installed by certified technicians.
            </p>

            {/* Key Trust Checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-neutral-300 pt-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>3M & Avery Dennison Certified Installers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>5-Year Vinyl & 10-Year PPF Warranties</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Dust-Free Climate Controlled Studio</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>LGBTQ+ Friendly & Inclusive Business</span>
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-base px-7 py-4 rounded-xl shadow-xl shadow-red-600/30 hover:shadow-red-500/40 transition-all flex items-center justify-center gap-3 cursor-pointer group"
                id="hero-get-instant-quote"
              >
                <span>Get Free Instant Quote</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onScrollToVisualizer}
                className="bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-500 text-white font-semibold text-base px-6 py-4 rounded-xl backdrop-blur-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="hero-open-configurator"
              >
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Try 3D Configurator</span>
              </button>
            </div>

            {/* Quick Call Emergency Strip */}
            <div className="pt-2 flex items-center gap-3 text-xs text-neutral-400">
              <Phone className="w-4 h-4 text-red-500" />
              <span>Need immediate advice? Speak with Sal and the team:</span>
              <a href={`tel:${BUSINESS_INFO.phone}`} className="text-white font-bold hover:underline">
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Floating Quick Quote & Review Card */}
          <div className="lg:col-span-5">
            <div className="bg-neutral-900/90 border border-neutral-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl relative space-y-5">
              <div className="absolute -top-3 right-6 bg-red-600 text-white text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                Same-Day Estimates
              </div>

              <div className="border-b border-neutral-800 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-red-500" />
                  Why Choose WRAPART?
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  St Andrews Industrial Estate, Sydney Rd, Birmingham
                </p>
              </div>

              {/* Verified Customer Quote Highlight */}
              <div className="bg-neutral-950/80 rounded-xl p-4 border border-neutral-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-neutral-500 font-mono">Google Review</span>
                </div>
                <p className="text-xs text-neutral-200 italic leading-relaxed">
                  "Had my Porsche wrapped from these guys 5 star service from start to finish ❤️ Couldn’t be happier with the quality of 3D wrap!"
                </p>
                <p className="text-[11px] font-semibold text-neutral-400 text-right">
                  — Verified Porsche Owner
                </p>
              </div>

              {/* Studio Highlights Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-neutral-950/60 rounded-lg border border-neutral-800/50">
                  <p className="font-bold text-white text-sm">1,200+</p>
                  <p className="text-neutral-400 text-[11px]">Vehicles Styled</p>
                </div>
                <div className="p-3 bg-neutral-950/60 rounded-lg border border-neutral-800/50">
                  <p className="font-bold text-white text-sm">4.7 / 5.0</p>
                  <p className="text-neutral-400 text-[11px]">146+ Google Reviews</p>
                </div>
                <div className="p-3 bg-neutral-950/60 rounded-lg border border-neutral-800/50">
                  <p className="font-bold text-white text-sm">10 Years</p>
                  <p className="text-neutral-400 text-[11px]">PPF Film Warranty</p>
                </div>
                <div className="p-3 bg-neutral-950/60 rounded-lg border border-neutral-800/50">
                  <p className="font-bold text-white text-sm">0800 954 0100</p>
                  <p className="text-neutral-400 text-[11px]">Free Consultation</p>
                </div>
              </div>

              <button
                onClick={onOpenQuoteModal}
                className="w-full bg-neutral-800 hover:bg-neutral-700 text-white font-semibold text-xs py-3 rounded-lg border border-neutral-700 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Calculate My Custom Vehicle Estimate</span>
                <ChevronRight className="w-4 h-4 text-red-400" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Trust Metrics Bar */}
      <div className="relative z-10 mt-12 border-y border-neutral-800/80 bg-neutral-950/80 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-xs sm:text-sm text-neutral-300">
            <div className="flex flex-col items-center">
              <span className="font-bold text-white text-base sm:text-lg">3M & Avery</span>
              <span className="text-neutral-400 text-xs">Certified Wrap Materials</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-white text-base sm:text-lg">100% Dust Free</span>
              <span className="text-neutral-400 text-xs">Controlled Studio Bay</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-white text-base sm:text-lg">Self-Healing</span>
              <span className="text-neutral-400 text-xs">Scratch Resistant PPF</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-white text-base sm:text-lg">Commercial Fleet</span>
              <span className="text-neutral-400 text-xs">3D Graphic Specialists</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
