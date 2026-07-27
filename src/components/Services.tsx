import React, { useState } from 'react';
import { SERVICES } from '../data/wrapartData';
import { ServiceItem } from '../types';
import { ShieldCheck, Clock, Award, ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';

interface ServicesProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForQuote }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const filteredServices = selectedCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="py-20 bg-neutral-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-500/30 text-red-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            Precision Vehicle Styling Services
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Craftsmanship Meets Automotive Perfection
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Every vehicle at WRAPART is treated like a masterpiece. Backed by industry-leading warranties and certified 3M / Avery Dennison technicians.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'wrap', label: 'Colour Change Wraps' },
              { id: 'ppf', label: 'Paint Protection (PPF)' },
              { id: 'tint', label: 'Window Tinting' },
              { id: 'commercial', label: 'Commercial Fleets' },
              { id: 'styling', label: 'De-Chrome & Accents' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards Grid - 8 Cards Symmetrical Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-neutral-900 border border-neutral-800 hover:border-neutral-700 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col group hover:-translate-y-1 shadow-xl card-composite"
            >
              {/* Card Header Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent" />
                
                {service.popular && (
                  <span className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    Most Popular
                  </span>
                )}

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="bg-neutral-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-neutral-700/80 font-bold text-red-400">
                    From {service.priceFrom}
                  </span>
                  <span className="bg-neutral-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-neutral-700/80 text-neutral-300 font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3 text-red-400" />
                    {service.duration}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
                    {service.subtitle}
                  </p>
                </div>

                {/* Features Checklist */}
                <ul className="space-y-2 text-xs text-neutral-300 pt-2 border-t border-neutral-800">
                  {service.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Card Action Buttons */}
                <div className="pt-2 flex items-center gap-3">
                  <button
                    onClick={() => setActiveModalService(service)}
                    className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white text-xs font-semibold py-2.5 rounded-lg transition border border-neutral-700 cursor-pointer text-center"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => onSelectServiceForQuote(service.title)}
                    className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-md hover:shadow-red-600/30 transition flex items-center gap-1 cursor-pointer"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveModalService(null)}
              className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white bg-neutral-800 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-red-400 font-bold">
                WRAPART Service Specs
              </span>
              <h3 className="text-2xl font-extrabold text-white">{activeModalService.title}</h3>
              <p className="text-sm text-neutral-300">{activeModalService.subtitle}</p>
            </div>

            <div className="rounded-xl overflow-hidden h-64 relative">
              <img
                src={activeModalService.image}
                alt={activeModalService.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 text-center bg-neutral-950 p-3 rounded-xl border border-neutral-800 text-xs">
              <div>
                <span className="text-neutral-500 block">Pricing From</span>
                <span className="text-white font-bold">{activeModalService.priceFrom}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">Turnaround</span>
                <span className="text-white font-bold">{activeModalService.duration}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">Warranty</span>
                <span className="text-emerald-400 font-bold">{activeModalService.warranty}</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-2">What's Included in This Treatment:</h4>
              <ul className="space-y-2 text-xs text-neutral-300">
                {activeModalService.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              {activeModalService.description}
            </p>

            <div className="flex gap-4 pt-2">
              <button
                onClick={() => {
                  const title = activeModalService.title;
                  setActiveModalService(null);
                  onSelectServiceForQuote(title);
                }}
                className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Custom Quote for {activeModalService.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
