import React from 'react';
import { BUSINESS_INFO } from '../data/wrapartData';
import { MapPin, Phone, Clock, Navigation, Heart, ShieldCheck, ExternalLink, Car } from 'lucide-react';

export const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-20 bg-neutral-900 border-t border-neutral-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-500/30 text-red-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            Birmingham Studio Location
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Visit Our St Andrews Industrial Estate Studio
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Conveniently located near Birmingham city center with full indoor climate-controlled bays, customer lounge, and secure vehicle storage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Studio Information Card */}
          <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-6 flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              
              <div className="border-b border-neutral-800 pb-4">
                <div className="flex items-center gap-2 text-red-500 font-bold text-xs uppercase tracking-wider mb-1">
                  <ShieldCheck className="w-4 h-4" /> Official Studio Address
                </div>
                <h3 className="text-xl font-extrabold text-white">{BUSINESS_INFO.name} Birmingham</h3>
                <p className="text-xs text-neutral-300 mt-2 leading-relaxed">
                  Unit 4, St Andrews Industrial Estate, St Andrews Industrial, 3 Sydney Rd, Birmingham B9 4QB, United Kingdom
                </p>
              </div>

              {/* Opening Hours Grid */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase text-neutral-400 font-bold flex items-center gap-2">
                  <Clock className="w-4 h-4 text-red-500" /> Studio Opening Hours
                </h4>
                <div className="bg-neutral-900 rounded-xl p-4 border border-neutral-800 text-xs space-y-2">
                  <div className="flex justify-between items-center text-neutral-300">
                    <span>Monday – Friday:</span>
                    <span className="font-bold text-white">{BUSINESS_INFO.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between items-center text-neutral-300 border-t border-neutral-800/80 pt-2">
                    <span>Saturday:</span>
                    <span className="font-bold text-white">{BUSINESS_INFO.hours.saturday}</span>
                  </div>
                  <div className="flex justify-between items-center text-neutral-300 border-t border-neutral-800/80 pt-2">
                    <span>Sunday:</span>
                    <span className="font-bold text-amber-400">{BUSINESS_INFO.hours.sunday}</span>
                  </div>
                </div>
              </div>

              {/* Inclusive / Studio Features Badges */}
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="bg-pink-500/20 text-pink-300 border border-pink-500/30 px-3 py-1 rounded-lg flex items-center gap-1.5 font-semibold">
                  <Heart className="w-3.5 h-3.5 text-pink-400" />
                  LGBTQ+ Friendly Studio
                </span>
                <span className="bg-neutral-900 text-neutral-300 border border-neutral-800 px-3 py-1 rounded-lg flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-emerald-400" />
                  Free Studio Parking
                </span>
                <span className="bg-neutral-900 text-neutral-300 border border-neutral-800 px-3 py-1 rounded-lg flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-red-400" />
                  24/7 CCTV Studio Security
                </span>
              </div>

            </div>

            {/* Direct Directions Action */}
            <div className="pt-6 border-t border-neutral-800 space-y-3">
              <a
                href="https://maps.google.com/?q=Unit+4,+St+Andrews+Industrial+Estate,+3+Sydney+Rd,+Birmingham+B9+4QB"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-xs cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Google Maps Directions</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <p className="text-[11px] text-neutral-400 text-center">
                Plus Code: <strong className="text-white">{BUSINESS_INFO.plusCode}</strong>
              </p>
            </div>
          </div>

          {/* Right Interactive Google Maps Embed Frame */}
          <div className="lg:col-span-7 bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden min-h-[420px] relative shadow-2xl flex flex-col group">
            <div className="w-full flex-1 min-h-[380px] relative bg-neutral-900">
              {/* Prominent Floating Overlay Badge */}
              <a
                href="https://maps.google.com/?q=Unit+4,+St+Andrews+Industrial+Estate,+3+Sydney+Rd,+Birmingham+B9+4QB"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 right-4 z-10 bg-neutral-950/90 hover:bg-red-600 text-white border border-neutral-700 hover:border-red-500 font-bold px-3.5 py-2 rounded-xl text-xs shadow-xl backdrop-blur-md transition-all flex items-center gap-2 group/btn cursor-pointer"
                title="Open exact Studio location in Google Maps"
              >
                <MapPin className="w-4 h-4 text-red-500 group-hover/btn:text-white transition-colors" />
                <span>📍 Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <iframe
                title="WRAPART Studio Birmingham Google Map Location"
                src="https://maps.google.com/maps?q=Unit+4,+St+Andrews+Industrial+Estate,+3+Sydney+Rd,+Birmingham+B9+4QB&t=m&z=16&ie=UTF8&iwloc=B&output=embed"
                className="w-full h-full min-h-[400px] border-0 rounded-t-2xl transition-all duration-300"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="bg-neutral-950 p-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500" />
                <span className="text-white font-bold">Unit 4, 3 Sydney Rd, Birmingham B9 4QB</span>
              </div>
              <a
                href="https://maps.google.com/?q=Unit+4,+St+Andrews+Industrial+Estate,+3+Sydney+Rd,+Birmingham+B9+4QB"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600/20 border border-red-500/40 text-red-400 hover:bg-red-600 hover:text-white px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
