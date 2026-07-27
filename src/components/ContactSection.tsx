import React, { useState, useEffect } from 'react';
import { QuoteFormData, VisualizerConfig } from '../types';
import { BUSINESS_INFO } from '../data/wrapartData';
import { Send, Phone, CheckCircle2, Calendar, Car, Shield, Sparkles, Clock, AlertCircle } from 'lucide-react';

interface ContactSectionProps {
  initialService?: string;
  initialConfig?: VisualizerConfig | null;
  initialEstimate?: number | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService,
  initialConfig,
  initialEstimate,
}) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: '',
    phone: '',
    email: '',
    vehicleReg: '',
    vehicleModel: '',
    serviceRequested: initialService || 'Full Vehicle Colour Change Wrap',
    preferredFinish: 'Satin Stealth Black',
    estimatedBudget: initialEstimate ? `£${initialEstimate}` : '£1,000 - £2,000',
    comments: '',
    preferredDate: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [regSearched, setRegSearched] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, serviceRequested: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    if (initialConfig && initialEstimate) {
      setFormData((prev) => ({
        ...prev,
        preferredFinish: `${initialConfig.colorName} (${initialConfig.finishType})`,
        estimatedBudget: `£${initialEstimate}`,
        comments: `Configured via 3D Visualizer: ${initialConfig.vehicleType.toUpperCase()} body. Add-ons included: Window Tint (${initialConfig.includeWindowTint ? 'Yes' : 'No'}), De-chrome (${initialConfig.includeDechrome ? 'Yes' : 'No'}), PPF Front (${initialConfig.includePPFFront ? 'Yes' : 'No'}), Ceramic Coating (${initialConfig.includeCeramicCoating ? 'Yes' : 'No'}).`,
      }));
    }
  }, [initialConfig, initialEstimate]);

  const handleRegLookup = () => {
    if (!formData.vehicleReg) return;
    setRegSearched(true);
    // Simulate DVLA Vehicle Registration Lookup
    if (!formData.vehicleModel) {
      const regUpper = formData.vehicleReg.toUpperCase().trim();
      if (regUpper.includes('POR') || regUpper.includes('911')) {
        setFormData((prev) => ({ ...prev, vehicleModel: 'Porsche 911 GT3 (2022)' }));
      } else if (regUpper.includes('BMW') || regUpper.includes('M4')) {
        setFormData((prev) => ({ ...prev, vehicleModel: 'BMW M4 Competition (2023)' }));
      } else if (regUpper.includes('VAN') || regUpper.includes('FORD')) {
        setFormData((prev) => ({ ...prev, vehicleModel: 'Ford Transit Custom (2021)' }));
      } else {
        setFormData((prev) => ({ ...prev, vehicleModel: 'Vehicle Identified - Ready for Consultation' }));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-neutral-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-500/30 text-red-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Instant Quote & Studio Booking
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Get Your Custom Vehicle Wrap Quote
            </h2>

            <p className="text-neutral-300 text-sm leading-relaxed">
              Fill in your vehicle details below or call Sal directly at <a href={`tel:${BUSINESS_INFO.phone}`} className="text-red-400 font-bold underline">{BUSINESS_INFO.phoneDisplay}</a>. We respond to all estimate requests within 2 hours during studio working hours.
            </p>

            {/* Studio Guarantee Cards */}
            <div className="space-y-3 pt-2">
              <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl flex items-start gap-3">
                <Clock className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white">Rapid Same-Day Estimates</h4>
                  <p className="text-[11px] text-neutral-400 mt-0.5">
                    Clear itemized breakdown sent directly to your phone or email.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl flex items-start gap-3">
                <Shield className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white">5-Year Workmanship Warranty</h4>
                  <p className="text-[11px] text-neutral-400 mt-0.5">
                    Guaranteed against peeling, edge bubbles, or vinyl lifting.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl flex items-start gap-3">
                <Car className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white">Free Color Swatch Consultation</h4>
                  <p className="text-[11px] text-neutral-400 mt-0.5">
                    Inspect physical 3M & Avery vinyl samples in our studio.
                  </p>
                </div>
              </div>
            </div>

            {/* Emergency Phone Call Box */}
            <div className="p-5 bg-gradient-to-r from-red-950/80 to-neutral-900 border border-red-900/50 rounded-2xl space-y-2">
              <p className="text-xs text-neutral-300">Prefer to speak directly with an installer?</p>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center gap-2 text-xl font-black text-white hover:text-red-400 transition"
              >
                <Phone className="w-5 h-5 text-red-500 animate-pulse" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <p className="text-[10px] text-neutral-400">
                Mon - Sat: 8:30 AM – 6:30 PM | St Andrews Ind Est, Birmingham
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
              
              {submitted ? (
                /* Submission Success Screen */
                <div className="text-center py-10 space-y-6 animate-fade-in">
                  <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white">Quote Request Received!</h3>
                    <p className="text-sm text-neutral-300 mt-2 max-w-md mx-auto">
                      Thank you <strong className="text-white">{formData.fullName}</strong>. Sal and the WRAPART Birmingham studio team have received your request for <strong className="text-red-400">{formData.serviceRequested}</strong>.
                    </p>
                  </div>

                  <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 text-left text-xs space-y-2 max-w-md mx-auto">
                    <p className="text-neutral-400">
                      <span className="font-bold text-white">Vehicle:</span> {formData.vehicleModel || formData.vehicleReg || 'Your Vehicle'}
                    </p>
                    <p className="text-neutral-400">
                      <span className="font-bold text-white">Finish:</span> {formData.preferredFinish}
                    </p>
                    <p className="text-neutral-400">
                      <span className="font-bold text-white">Estimated Budget:</span> {formData.estimatedBudget}
                    </p>
                    <p className="text-neutral-400">
                      <span className="font-bold text-white">Studio Reference:</span> #WR-BHK-{Math.floor(1000 + Math.random() * 9000)}
                    </p>
                  </div>

                  <p className="text-xs text-neutral-400">
                    We will call or email you back within 2 hours. If urgent, feel free to ring us directly at <a href={`tel:${BUSINESS_INFO.phone}`} className="text-red-400 font-bold">{BUSINESS_INFO.phoneDisplay}</a>.
                  </p>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setRegSearched(false);
                    }}
                    className="bg-neutral-800 text-neutral-300 hover:text-white px-6 py-2.5 rounded-lg text-xs font-semibold border border-neutral-700"
                  >
                    Submit Another Quote
                  </button>
                </div>
              ) : (
                /* Quote Request Form */
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="border-b border-neutral-800 pb-4 flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white">Request Studio Quote & Booking</h3>
                      <p className="text-xs text-neutral-400">Free no-obligation estimate for your vehicle</p>
                    </div>
                    {initialEstimate && (
                      <span className="bg-red-600/20 text-red-400 border border-red-500/30 text-xs px-2.5 py-1 rounded font-mono font-bold">
                        Est: £{initialEstimate}
                      </span>
                    )}
                  </div>

                  {/* Vehicle Registration Lookup Simulation */}
                  <div>
                    <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                      1. Vehicle Registration Number (Optional UK Reg)
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={formData.vehicleReg}
                          onChange={(e) => setFormData({ ...formData, vehicleReg: e.target.value })}
                          placeholder="e.g. AB12 CDE"
                          className="w-full bg-yellow-400 text-black placeholder-neutral-700 font-mono font-bold uppercase tracking-wider px-4 py-3 rounded-xl border-2 border-yellow-500 focus:outline-none focus:ring-2 focus:ring-black"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleRegLookup}
                        className="bg-neutral-800 hover:bg-neutral-700 text-white font-semibold text-xs px-4 rounded-xl border border-neutral-700 transition cursor-pointer"
                      >
                        Find Vehicle
                      </button>
                    </div>
                    {regSearched && formData.vehicleModel && (
                      <p className="text-xs text-emerald-400 font-medium mt-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Found: {formData.vehicleModel}
                      </p>
                    )}
                  </div>

                  {/* Make & Model input fallback */}
                  {!regSearched && (
                    <div>
                      <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                        Vehicle Make, Model & Year
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.vehicleModel}
                        onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                        placeholder="e.g. Porsche 911 GT3 (2022) or BMW 3 Series"
                        className="w-full bg-neutral-950 text-white placeholder-neutral-600 px-4 py-3 rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 text-xs"
                      />
                    </div>
                  )}

                  {/* Service & Finish Selection */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                        2. Service Required
                      </label>
                      <select
                        value={formData.serviceRequested}
                        onChange={(e) => setFormData({ ...formData, serviceRequested: e.target.value })}
                        className="w-full bg-neutral-950 text-white px-4 py-3 rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 text-xs"
                      >
                        <option value="Full Vehicle Colour Change Wrap">Full Vehicle Colour Change Wrap</option>
                        <option value="Paint Protection Film (PPF)">Paint Protection Film (PPF)</option>
                        <option value="Ceramic Window Tinting">Ceramic Window Tinting</option>
                        <option value="Commercial Fleet Graphics">Commercial Fleet Graphics</option>
                        <option value="De-Chroming & Styling Accents">De-Chroming & Styling Accents</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                        Preferred Finish / Shade
                      </label>
                      <input
                        type="text"
                        value={formData.preferredFinish}
                        onChange={(e) => setFormData({ ...formData, preferredFinish: e.target.value })}
                        placeholder="e.g. Satin Black, Nardo Grey, Chameleon"
                        className="w-full bg-neutral-950 text-white placeholder-neutral-600 px-4 py-3 rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 text-xs"
                      />
                    </div>
                  </div>

                  {/* Contact Info Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                        3. Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Lewis O'Reilly"
                        className="w-full bg-neutral-950 text-white placeholder-neutral-600 px-4 py-3 rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 07123 456789"
                        className="w-full bg-neutral-950 text-white placeholder-neutral-600 px-4 py-3 rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. lewis@example.com"
                      className="w-full bg-neutral-950 text-white placeholder-neutral-600 px-4 py-3 rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 text-xs"
                    />
                  </div>

                  {/* Preferred Date & Notes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                        Preferred Studio Visit Date
                      </label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full bg-neutral-950 text-white px-4 py-3 rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 text-xs"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                        Estimated Budget
                      </label>
                      <input
                        type="text"
                        value={formData.estimatedBudget}
                        onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                        className="w-full bg-neutral-950 text-white px-4 py-3 rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                      Additional Notes or Questions
                    </label>
                    <textarea
                      rows={3}
                      value={formData.comments}
                      onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                      placeholder="Tell us any specific requirements or questions..."
                      className="w-full bg-neutral-950 text-white placeholder-neutral-600 px-4 py-3 rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 text-xs"
                    />
                  </div>

                  <div className="pt-2 text-center">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto px-8 py-2.5 mx-auto bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold rounded-lg shadow-lg shadow-red-600/20 transition flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm"
                      id="submit-quote-btn"
                    >
                      {loading ? (
                        <span>Processing Request...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Request Custom Quote & Estimate</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-neutral-500 text-center">
                    🔒 We respect your privacy. No spam guaranteed. Your data is used strictly for calculating your WRAPART estimate.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
