import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuoteCalculator } from './components/QuoteCalculator';
import { Services } from './components/Services';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { LocationSection } from './components/LocationSection';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { FloatingActionBar } from './components/FloatingActionBar';
import { VisualizerConfig } from './types';
import { BUSINESS_INFO } from './data/wrapartData';
import { Phone, X, Sparkles, ArrowRight } from 'lucide-react';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Full Vehicle Colour Change Wrap');
  const [visualizerConfig, setVisualizerConfig] = useState<VisualizerConfig | null>(null);
  const [estimatedTotal, setEstimatedTotal] = useState<number | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenQuoteModal = () => {
    setIsQuoteModalOpen(true);
  };

  const handleApplyConfig = (config: VisualizerConfig, total: number) => {
    setVisualizerConfig(config);
    setEstimatedTotal(total);
    setSelectedService(`Full Wrap (${config.colorName})`);
    scrollToSection('contact');
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToSection('contact');
  };

  const handleSelectPricingTier = (tierName: string) => {
    setSelectedService(tierName);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-red-600 selection:text-white pb-16 sm:pb-0">
      
      {/* Header Navigation */}
      <Header onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenQuoteModal={handleOpenQuoteModal}
          onScrollToVisualizer={() => scrollToSection('visualizer')}
        />

        {/* Interactive 3D Visualizer / Instant Price Estimator */}
        <QuoteCalculator onApplyConfigToQuote={handleApplyConfig} />

        {/* Services Showcase */}
        <Services onSelectServiceForQuote={handleSelectService} />

        {/* Before / After Transformation Gallery */}
        <BeforeAfterGallery onOpenQuoteModal={handleOpenQuoteModal} />

        {/* Transparent Pricing Packages */}
        <Pricing onSelectTierForQuote={handleSelectPricingTier} />

        {/* Verified Google Reviews */}
        <Testimonials />

        {/* Conversion Lead Contact Form */}
        <ContactSection
          initialService={selectedService}
          initialConfig={visualizerConfig}
          initialEstimate={estimatedTotal}
        />

        {/* Studio Location & Map */}
        <LocationSection />

        {/* Accordion FAQ */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Floating Action Bar (WhatsApp, Call, AI Chat) */}
      <FloatingActionBar onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Floating Quote Modal */}
      {isQuoteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-xl w-full p-6 sm:p-8 space-y-6 relative my-8 shadow-2xl">
            <button
              onClick={() => setIsQuoteModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white bg-neutral-800 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-red-400 font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Quick Studio Quote
              </span>
              <h3 className="text-2xl font-black text-white">Get Instant Estimate for WRAPART</h3>
              <p className="text-xs text-neutral-400">
                St Andrews Industrial Estate, Birmingham • Free Phone Consultation: {BUSINESS_INFO.phoneDisplay}
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setIsQuoteModalOpen(false);
                  scrollToSection('contact');
                }}
                className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                <span>Proceed to Quote Request Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-4 pt-4 border-t border-neutral-800 text-center">
                <p className="text-xs text-neutral-400">Or speak directly with Sal now:</p>
                <a
                  href={`tel:${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}`}
                  className="text-base font-bold text-red-400 hover:underline flex items-center justify-center gap-2 mt-1"
                >
                  <Phone className="w-4 h-4" />
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
