import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/wrapartData';
import { GalleryItem } from '../types';
import { Camera, CheckCircle, ArrowRight, Eye, Shield } from 'lucide-react';

interface BeforeAfterGalleryProps {
  onOpenQuoteModal: () => void;
}

export const BeforeAfterGallery: React.FC<BeforeAfterGalleryProps> = ({ onOpenQuoteModal }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Supercars', 'SUVs & Luxury', 'Performance', 'Commercial'];

  const filteredItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-neutral-900 border-t border-neutral-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-500/30 text-red-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5" />
            314+ Studio Photos & Transformations
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Our Recent Birmingham Studio Creations
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            From supercars and luxury SUVs to corporate commercial van fleets, see how Sal and the WRAPART team elevate automotive aesthetics.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-red-600 text-white shadow-lg'
                    : 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden hover:border-neutral-700 transition-all duration-300 group shadow-2xl card-composite"
            >
              <div className="relative h-72 overflow-hidden bg-neutral-900">
                <img
                  src={item.afterImg}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                
                <div className="absolute top-4 left-4">
                  <span className="bg-neutral-950/80 backdrop-blur-md text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-[11px] font-bold">
                    {item.finish}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-neutral-400 tracking-wider">
                      {item.vehicle}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-red-400 transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="p-2.5 bg-neutral-900/80 hover:bg-red-600 text-white rounded-lg border border-neutral-700 transition cursor-pointer"
                    title="Inspect Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-5 border-t border-neutral-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-300">
                  <span className="font-semibold text-neutral-400">Treatment:</span>
                  <span className="text-white font-medium">{item.service}</span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Bottom Call to Action Banner */}
        <div className="mt-12 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border border-neutral-800 rounded-2xl p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold text-white">
            Ready to Give Your Car the WRAPART Finish?
          </h3>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-xl mx-auto">
            Bring your vehicle to Unit 4, St Andrews Industrial Estate, Sydney Rd, Birmingham for a free in-person color book consultation.
          </p>
          <button
            onClick={onOpenQuoteModal}
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-red-600/30 transition cursor-pointer text-sm"
          >
            <span>Book In-Person Studio Visit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Item Inspection Lightbox */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-2xl w-full p-6 space-y-4 relative">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white bg-neutral-800 p-2 rounded-full"
            >
              ✕
            </button>
            <h3 className="text-xl font-bold text-white">{selectedItem.title}</h3>
            <div className="h-72 rounded-xl overflow-hidden">
              <img src={selectedItem.afterImg} alt={selectedItem.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <p className="text-xs text-neutral-300">{selectedItem.description}</p>
            <div className="pt-2">
              <button
                onClick={() => {
                  setSelectedItem(null);
                  onOpenQuoteModal();
                }}
                className="w-full bg-red-600 text-white font-bold py-3 rounded-xl text-xs"
              >
                Get Quote Like This Project
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
