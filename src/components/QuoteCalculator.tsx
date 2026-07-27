import React, { useState } from 'react';
import { Sparkles, Check, Car, Shield, Eye, Layers, ArrowRight, RefreshCw, PhoneCall } from 'lucide-react';
import { VisualizerConfig } from '../types';
import { BUSINESS_INFO } from '../data/wrapartData';

interface QuoteCalculatorProps {
  onApplyConfigToQuote: (config: VisualizerConfig, estimatedTotal: number) => void;
}

const FINISHES = [
  { id: 'satin', name: 'Satin Stealth', basePrice: 1499, description: 'Silky smooth non-reflective luxury finish' },
  { id: 'matte', name: 'Ultra Matte', basePrice: 1399, description: 'Deep flat stealth aesthetic' },
  { id: 'gloss', name: 'High Gloss Liquid', basePrice: 1399, description: 'Mirror-like depth mimicking factory clear coat' },
  { id: 'colorshift', name: 'Chameleon Color-Shift', basePrice: 1799, description: 'Shifts hues dynamically under lighting' },
  { id: 'chrome', name: 'Satin Chrome / Velvet', basePrice: 1999, description: 'Ultra-exclusive high shine metallic finish' },
];

const COLORS = [
  { name: 'Stealth Black', hex: '#121212', finish: 'satin' },
  { name: 'Nardo Grey', hex: '#686e73', finish: 'gloss' },
  { name: 'Midnight Satin Blue', hex: '#1a365d', finish: 'satin' },
  { name: 'Liquid Metallic Red', hex: '#991b1b', finish: 'gloss' },
  { name: 'Electric Purple Shift', hex: '#581c87', finish: 'colorshift' },
  { name: 'Emerald British Racing Green', hex: '#064e3b', finish: 'satin' },
  { name: 'Frozen Gold Bronze', hex: '#78350f', finish: 'satin' },
  { name: 'Chameleon Violet Flame', hex: '#701a75', finish: 'colorshift' },
];

const VEHICLES = [
  { id: 'coupe', name: 'Coupe / Sports Car', multiplier: 1.0, example: 'Porsche 911, BMW M4, Audi TT' },
  { id: 'sedan', name: 'Saloon / Hatchback', multiplier: 1.1, example: 'BMW 3-Series, VW Golf, Mercedes C-Class' },
  { id: 'suv', name: 'SUV / 4x4 Luxury', multiplier: 1.3, example: 'Range Rover Sport, Porsche Macan, X5' },
  { id: 'van', name: 'Commercial Van / Fleet', multiplier: 1.25, example: 'Ford Transit, VW Transporter, Vivaro' },
];

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({ onApplyConfigToQuote }) => {
  const [vehicle, setVehicle] = useState<'coupe' | 'sedan' | 'suv' | 'van'>('coupe');
  const [selectedFinish, setSelectedFinish] = useState(FINISHES[0]);
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [includeWindowTint, setIncludeWindowTint] = useState(true);
  const [includeDechrome, setIncludeDechrome] = useState(true);
  const [includePPFFront, setIncludePPFFront] = useState(false);
  const [includeCeramicCoating, setIncludeCeramicCoating] = useState(true);

  // Calculate price dynamically
  const currentVehicleObj = VEHICLES.find((v) => v.id === vehicle) || VEHICLES[0];
  let calculatedBase = Math.round(selectedFinish.basePrice * currentVehicleObj.multiplier);
  
  let addOnsTotal = 0;
  if (includeWindowTint) addOnsTotal += 149;
  if (includeDechrome) addOnsTotal += 199;
  if (includePPFFront) addOnsTotal += 499;
  if (includeCeramicCoating) addOnsTotal += 249;

  const estimatedTotal = calculatedBase + addOnsTotal;

  const handleApply = () => {
    const config: VisualizerConfig = {
      vehicleType: vehicle,
      finishType: selectedFinish.id as any,
      colorHex: selectedColor.hex,
      colorName: selectedColor.name,
      includeWindowTint,
      includeDechrome,
      includePPFFront,
      includeCeramicCoating,
    };
    onApplyConfigToQuote(config, estimatedTotal);
  };

  return (
    <section id="visualizer" className="py-20 bg-neutral-900 border-t border-neutral-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-500/30 text-red-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Custom Estimator
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Design Your Wrap & Instant Price Estimate
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Select your vehicle type, wrap finish, custom color shade, and styling options below to preview instant live studio pricing.
          </p>
        </div>

        {/* Configurator Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Options Controls */}
          <div className="lg:col-span-7 bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-8 shadow-xl">
            
            {/* Step 1: Vehicle Body Style */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold block mb-3">
                Step 1: Choose Vehicle Body Style
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {VEHICLES.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVehicle(v.id as any)}
                    className={`p-3 rounded-xl border text-left transition flex flex-col justify-between cursor-pointer ${
                      vehicle === v.id
                        ? 'bg-red-600/10 border-red-500 text-white shadow-lg shadow-red-600/10'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                    }`}
                  >
                    <Car className={`w-5 h-5 mb-2 ${vehicle === v.id ? 'text-red-400' : 'text-neutral-500'}`} />
                    <div>
                      <p className="text-xs font-bold leading-tight">{v.name}</p>
                      <p className="text-[10px] text-neutral-500 mt-0.5 line-clamp-1">{v.example}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Wrap Finish */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold block mb-3">
                Step 2: Select Vinyl Finish Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FINISHES.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFinish(f)}
                    className={`p-3.5 rounded-xl border text-left transition flex items-start justify-between cursor-pointer ${
                      selectedFinish.id === f.id
                        ? 'bg-red-600/10 border-red-500 text-white'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-white">{f.name}</p>
                      <p className="text-[11px] text-neutral-400 mt-0.5">{f.description}</p>
                    </div>
                    {selectedFinish.id === f.id && (
                      <Check className="w-4 h-4 text-red-400 flex-shrink-0 ml-2 mt-0.5" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Color Palette Selection */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold block mb-3">
                Step 3: Select Color Shade (<span className="text-white">{selectedColor.name}</span>)
              </label>
              <div className="flex flex-wrap gap-3">
                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c)}
                    className={`w-10 h-10 rounded-full border-2 transition-transform cursor-pointer relative flex items-center justify-center ${
                      selectedColor.name === c.name
                        ? 'scale-110 border-red-500 shadow-lg shadow-red-500/50'
                        : 'border-neutral-700 hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {selectedColor.name === c.name && (
                      <Check className="w-4 h-4 text-white drop-shadow-md" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Add-On Treatments & Upgrades */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold block mb-3">
                Step 4: Optional Styling & Protection Upgrades
              </label>
              <div className="space-y-2.5">
                <label className="flex items-center justify-between p-3.5 bg-neutral-900 border border-neutral-800 rounded-xl cursor-pointer hover:border-neutral-700">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={includeWindowTint}
                      onChange={(e) => setIncludeWindowTint(e.target.checked)}
                      className="w-4 h-4 rounded text-red-600 focus:ring-red-500 bg-neutral-950 border-neutral-700"
                    />
                    <div>
                      <p className="text-xs font-semibold text-white">Ceramic Rear Window Privacy Tinting</p>
                      <p className="text-[11px] text-neutral-400">99% UV rejection & 50% cabin heat reduction</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-red-400">+£149</span>
                </label>

                <label className="flex items-center justify-between p-3.5 bg-neutral-900 border border-neutral-800 rounded-xl cursor-pointer hover:border-neutral-700">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={includeDechrome}
                      onChange={(e) => setIncludeDechrome(e.target.checked)}
                      className="w-4 h-4 rounded text-red-600 focus:ring-red-500 bg-neutral-950 border-neutral-700"
                    />
                    <div>
                      <p className="text-xs font-semibold text-white">Piano Gloss Black De-Chrome Trim Wrap</p>
                      <p className="text-[11px] text-neutral-400">Window surrounds, grille, and badging</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-red-400">+£199</span>
                </label>

                <label className="flex items-center justify-between p-3.5 bg-neutral-900 border border-neutral-800 rounded-xl cursor-pointer hover:border-neutral-700">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={includePPFFront}
                      onChange={(e) => setIncludePPFFront(e.target.checked)}
                      className="w-4 h-4 rounded text-red-600 focus:ring-red-500 bg-neutral-950 border-neutral-700"
                    />
                    <div>
                      <p className="text-xs font-semibold text-white">Self-Healing Front Impact PPF Protection</p>
                      <p className="text-[11px] text-neutral-400">Bumper, bonnet & wing armor against rock chips</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-red-400">+£499</span>
                </label>

                <label className="flex items-center justify-between p-3.5 bg-neutral-900 border border-neutral-800 rounded-xl cursor-pointer hover:border-neutral-700">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={includeCeramicCoating}
                      onChange={(e) => setIncludeCeramicCoating(e.target.checked)}
                      className="w-4 h-4 rounded text-red-600 focus:ring-red-500 bg-neutral-950 border-neutral-700"
                    />
                    <div>
                      <p className="text-xs font-semibold text-white">9H Hydrophobic Ceramic Paint/Vinyl Coating</p>
                      <p className="text-[11px] text-neutral-400">Easy maintenance wash, dirt repellent surface shield</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-red-400">+£249</span>
                </label>
              </div>
            </div>

          </div>

          {/* Right Live Preview & Price Breakdown Box */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 hardware-accelerated">
            
            {/* Visual Vehicle Outline Canvas */}
            <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">Live Custom Spec</span>
                <span className="text-xs bg-red-600/20 text-red-400 px-2 py-0.5 rounded font-bold">
                  {selectedFinish.name}
                </span>
              </div>

              {/* Dynamic Vehicle Graphic Representation */}
              <div className="my-6 py-8 px-4 bg-neutral-900/60 rounded-xl border border-neutral-800/80 flex flex-col items-center justify-center relative min-h-[220px]">
                {/* Visual Vehicle Silhouette SVG */}
                <div 
                  className="w-full max-w-[320px] transition-all duration-300 relative hardware-accelerated"
                  style={{
                    transform: 'translateZ(0)',
                  }}
                >
                  <svg viewBox="0 0 400 160" className="w-full h-auto">
                    {/* Car Body Base */}
                    <path
                      d="M 20,110 C 20,110 40,75 80,70 C 120,65 150,40 210,38 C 270,36 320,55 350,75 C 370,85 385,100 385,110 L 385,125 C 385,128 380,130 375,130 L 335,130 C 330,115 310,115 300,130 L 120,130 C 110,115 90,115 80,130 L 30,130 C 25,130 20,125 20,120 Z"
                      fill={selectedColor.hex}
                      stroke="#333"
                      strokeWidth="2"
                    />
                    {/* Glass Windows */}
                    <path
                      d="M 125,65 C 150,45 200,42 245,42 C 285,42 310,65 310,65 L 125,65 Z"
                      fill={includeWindowTint ? '#000000' : '#334155'}
                      fillOpacity={includeWindowTint ? 0.95 : 0.6}
                      stroke="#222"
                      strokeWidth="1.5"
                    />
                    {/* Wheels */}
                    <circle cx="95" cy="130" r="22" fill="#111" stroke="#444" strokeWidth="4" />
                    <circle cx="95" cy="130" r="12" fill="#222" stroke="#666" strokeWidth="2" />
                    <circle cx="315" cy="130" r="22" fill="#111" stroke="#444" strokeWidth="4" />
                    <circle cx="315" cy="130" r="12" fill="#222" stroke="#666" strokeWidth="2" />
                    {/* Headlight & Taillight */}
                    <polygon points="360,90 380,95 375,102" fill="#fef08a" />
                    <polygon points="22,95 35,90 32,100" fill="#ef4444" />
                  </svg>
                </div>

                <div className="text-center mt-4 space-y-1">
                  <p className="text-sm font-bold text-white">{selectedColor.name}</p>
                  <p className="text-xs text-neutral-400">
                    {currentVehicleObj.name} ({selectedFinish.name})
                  </p>
                </div>
              </div>

              {/* Price Calculation Summary Box */}
              <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800 space-y-3">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span>Base Wrap ({selectedFinish.name})</span>
                  <span className="font-semibold text-white">£{calculatedBase}</span>
                </div>
                {addOnsTotal > 0 && (
                  <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span>Selected Add-On Packages</span>
                    <span className="font-semibold text-red-400">+£{addOnsTotal}</span>
                  </div>
                )}
                <div className="border-t border-neutral-800 pt-3 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-neutral-400 block">Estimated Studio Cost</span>
                    <span className="text-2xl font-black text-white">£{estimatedTotal}</span>
                    <span className="text-[10px] text-neutral-500 block">Inc. VAT & 5-Year Guarantee</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-emerald-400 font-bold block">Est. 3-4 Days</span>
                    <span className="text-[10px] text-neutral-400">St Andrews Studio</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleApply}
                className="w-full mt-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold py-2.5 px-6 rounded-lg shadow-md shadow-red-600/20 transition flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm"
                id="visualizer-apply-estimate-btn"
              >
                <span>Lock In Estimate & Book Studio Visit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="mt-3 text-center">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="text-xs text-neutral-400 hover:text-red-400 transition inline-flex items-center gap-1.5"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-red-500" />
                  <span>Or speak with Sal directly: {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
