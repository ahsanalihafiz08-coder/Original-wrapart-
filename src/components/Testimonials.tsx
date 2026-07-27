import React, { useState } from 'react';
import { REVIEWS, BUSINESS_INFO } from '../data/wrapartData';
import { Star, MessageSquare, CheckCircle, ThumbsUp, Filter, UserCheck } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [filterType, setFilterType] = useState('all');

  const filteredReviews = filterType === 'all'
    ? REVIEWS
    : REVIEWS.filter((r) => r.serviceType.toLowerCase().includes(filterType.toLowerCase()));

  return (
    <section id="reviews" className="py-20 bg-neutral-900 border-t border-neutral-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-yellow-400" />
            Verified Google Reviews ({BUSINESS_INFO.totalReviews})
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What Our Clients Say About WRAPART
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Rated 4.7/5.0 stars on Google Maps. Read authentic experiences from commercial fleet owners, supercar drivers, and daily commuters.
          </p>
        </div>

        {/* Google Rating Summary Banner */}
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-2xl flex flex-col items-center justify-center font-black text-2xl text-white shadow-lg">
              {BUSINESS_INFO.rating}
            </div>
            <div>
              <div className="flex items-center gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm font-bold text-white mt-1">
                Outstanding Excellence based on {BUSINESS_INFO.totalReviews} Google Reviews
              </p>
              <p className="text-xs text-neutral-400">
                Unit 4, St Andrews Industrial Estate, Birmingham
              </p>
            </div>
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Reviews' },
              { id: 'Commercial', label: 'Commercial Fleets' },
              { id: 'Porsche', label: 'Porsche / Supercars' },
              { id: 'Window Tinting', label: 'Window Tints' },
              { id: 'Full Vehicle Wrap', label: 'Full Wraps' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterType(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  filterType === f.id
                    ? 'bg-red-600 text-white'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-xl hover:border-neutral-700 transition"
            >
              <div className="space-y-3">
                {/* Review Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neutral-800 border border-neutral-700 rounded-full flex items-center justify-center font-bold text-red-400">
                      {review.author[0]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white">{review.author}</h4>
                        {review.verified && (
                          <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1 font-semibold">
                            <UserCheck className="w-3 h-3" /> Verified
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-neutral-400">
                        {review.role || 'Google Reviewer'} • {review.reviewsCount || 'Client'}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs text-neutral-500 font-mono">{review.date}</span>
                </div>

                {/* Stars & Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-yellow-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-[11px] bg-neutral-900 text-neutral-300 px-2 py-0.5 rounded border border-neutral-800 font-mono">
                    {review.serviceType}
                  </span>
                </div>

                {/* Highlight Quote */}
                {review.highlightText && (
                  <div className="bg-neutral-900/80 p-2.5 rounded-lg border-l-2 border-red-500 text-xs font-semibold text-white italic">
                    "{review.highlightText}"
                  </div>
                )}

                {/* Comment Text */}
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {review.comment}
                </p>
              </div>

              {/* Owner Response Highlight */}
              {review.ownerResponse && (
                <div className="pt-3 border-t border-neutral-800/80 mt-2 bg-neutral-900/50 p-3 rounded-xl border border-neutral-800 space-y-1">
                  <p className="text-[11px] font-bold text-red-400 flex items-center gap-1">
                    <MessageSquare className="w-3 h-3" /> Response from Sal (WRAPART Owner):
                  </p>
                  <p className="text-[11px] text-neutral-400 leading-relaxed italic">
                    "{review.ownerResponse}"
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
