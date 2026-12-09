import React, { useState } from 'react';
import { REVIEWS } from '../data/reviewsData';
import { Star, ShieldCheck, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Studio Light Spot */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 border-b border-white/10 pb-8 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#ff1e27] text-xs font-mono-tech tracking-widest uppercase mb-3">
              <Star className="w-3.5 h-3.5 fill-[#ff1e27] text-[#ff1e27]" />
              <span>Verified Collector Testimonials</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white uppercase tracking-tight">
              VOICES OF <span className="text-[#ff1e27]">PERFECTION</span>.
            </h2>
            <p className="text-sm sm:text-base text-white/70 font-light mt-2">
              Hear from supercar collectors, historic racers, and discerning drivers who trust DRIP AUTO DETAILING with their most prized automotive acquisitions.
            </p>
          </div>

          {/* Aggregate Rating Pill */}
          <div className="bg-[#121218] border border-white/10 px-5 py-3 rounded-2xl flex items-center gap-4">
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="text-xs font-mono-tech text-white/60 mt-0.5">5.0 Star Rating &bull; 180+ Reviews</div>
            </div>
            <div className="text-2xl font-display font-extrabold text-white">5.0</div>
          </div>
        </div>

        {/* Testimonials Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.slice(0, 3).map((review) => (
            <div
              key={review.id}
              className="p-7 rounded-2xl bg-[#0c0c11] border border-white/10 hover:border-[#ff1e27]/40 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 shadow-xl group"
            >
              <div>
                {/* Top Row: Stars & Quote Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#ff1e27] text-[#ff1e27]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-white/10 group-hover:text-[#ff1e27]/30 transition-colors" />
                </div>

                {/* Testimonial Quote */}
                <p className="text-sm text-white/80 font-light leading-relaxed mb-6 italic">
                  "{review.quote}"
                </p>
              </div>

              {/* Author & Vehicle Tag */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover border border-white/20"
                  />
                  <div>
                    <div className="text-sm font-bold text-white flex items-center gap-1.5">
                      <span>{review.name}</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <div className="text-xs text-white/50">{review.role}</div>
                  </div>
                </div>

                {/* Car Badge */}
                <div className="flex items-center justify-between mt-3 px-3 py-1.5 rounded-lg bg-black/60 border border-white/5 text-[11px] font-mono-tech">
                  <span className="text-white/80 font-medium truncate">{review.vehicle}</span>
                  <span className="text-[#ff1e27] font-semibold">{review.service}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Testimonials Carousel Feature for More Reviews */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-[#121217] via-[#161214] to-[#121217] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={REVIEWS[currentIndex].avatar}
              alt={REVIEWS[currentIndex].name}
              className="w-14 h-14 rounded-full object-cover border-2 border-[#ff1e27]"
            />
            <div>
              <div className="text-xs font-mono-tech text-[#ff1e27] uppercase tracking-wider font-semibold">
                Spotlight Review &bull; {REVIEWS[currentIndex].vehicle}
              </div>
              <p className="text-sm sm:text-base text-white/90 font-light italic max-w-2xl mt-1">
                "{REVIEWS[currentIndex].quote}"
              </p>
              <div className="text-xs text-white/50 mt-1 font-mono-tech">
                &mdash; {REVIEWS[currentIndex].name}, {REVIEWS[currentIndex].role}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={prevReview}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextReview}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
