import React from 'react';
import { PRICING_TIERS } from '../data/wrapartData';
import { Check, ShieldCheck, Clock, ArrowRight, Zap } from 'lucide-react';

interface PricingProps {
  onSelectTierForQuote: (tierName: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectTierForQuote }) => {
  return (
    <section id="pricing" className="py-20 bg-neutral-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-500/30 text-red-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            Transparent Studio Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Fair Pricing. Uncompromised Quality.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            No hidden fees. Every price includes comprehensive surface prep, premium materials, and full workmanship warranty at our Birmingham studio.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`bg-neutral-900 border rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative shadow-xl ${
                tier.popular
                  ? 'border-red-500 ring-2 ring-red-500/30 shadow-red-600/10 scale-102 bg-gradient-to-b from-neutral-900 via-neutral-900 to-neutral-950'
                  : 'border-neutral-800 hover:border-neutral-700'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  Most Popular Package
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                  <p className="text-xs text-neutral-400 mt-1 min-h-[32px]">{tier.tagline}</p>
                </div>

                <div className="border-y border-neutral-800/80 py-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-white">{tier.price}</span>
                    <span className="text-xs text-neutral-400">starting from</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold mt-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Est. Turnaround: {tier.turnaround}</span>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-mono uppercase text-neutral-500 mb-2">Suitable For:</p>
                  <p className="text-xs text-neutral-300 font-medium bg-neutral-950 p-2 rounded-lg border border-neutral-800">
                    {tier.suitableFor}
                  </p>
                </div>

                {/* Features List */}
                <ul className="space-y-2.5 text-xs text-neutral-300 pt-2">
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => onSelectTierForQuote(tier.name)}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer ${
                    tier.popular
                      ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30'
                      : 'bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700'
                  }`}
                >
                  <span>Select {tier.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
