import React, { useState, useEffect } from 'react';
import { REVIEWS } from '../data/reviewsData';
import { Star, MessageSquareQuote, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  // Subtle auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const review = REVIEWS[activeIndex];

  return (
    <section id="testimonials" className="relative py-28 bg-[#040404] text-white overflow-hidden select-none">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D10A24]/15 border border-[#D10A24]/50 text-[#D10A24] font-mono-tech text-xs uppercase tracking-wider mb-4 shadow-[0_0_20px_rgba(209,10,36,0.35)]">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>COLLECTOR VERIFICATIONS</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-white leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            PRAISE FOR <span className="text-red-metallic">THE CRAFT.</span>
          </h2>

          <p className="font-sans text-xs font-mono-tech text-neutral-400 mt-2">
            [ Placeholder collector reviews for demonstration purposes ]
          </p>
        </div>

        {/* Carousel Card with High Contrast Shadows */}
        <div className="relative rounded-3xl bg-[#09090c] border border-white/15 p-8 sm:p-14 shadow-deep-studio overflow-hidden">
          {/* Subtle water-droplet / studio ambient flare */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D10A24]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
            <div className="flex items-center gap-4">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-[#D10A24]/60"
              />
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  {review.name}
                </h3>
                <span className="font-mono-tech text-xs text-[#A5A5A5]">
                  {review.role}
                </span>
              </div>
            </div>

            {/* Stars & Verified */}
            <div className="flex flex-col sm:items-end gap-1">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-emerald-400">
                <ShieldCheck className="w-3 h-3" />
                Verified Cleanroom Client
              </span>
            </div>
          </div>

          {/* Quote Body */}
          <blockquote className="font-sans text-base sm:text-xl text-neutral-200 leading-relaxed italic mb-8">
            &ldquo;{review.quote}&rdquo;
          </blockquote>

          {/* Vehicle & Service Meta + Carousel Nav */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
            <div className="font-mono-tech text-xs text-[#A5A5A5] text-center sm:text-left">
              <div>Vehicle: <strong className="text-white">{review.vehicle}</strong></div>
              <div>Service: <strong className="text-[#D10A24]">{review.service}</strong></div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={prevReview}
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <span className="font-mono-tech text-xs text-[#A5A5A5] px-2">
                0{activeIndex + 1} / 0{REVIEWS.length}
              </span>

              <button
                onClick={nextReview}
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all"
                aria-label="Next review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
