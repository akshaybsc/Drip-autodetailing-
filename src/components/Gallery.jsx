import React, { useState } from 'react';
import { BEFORE_AFTER_ITEMS } from '../data/beforeAfterData';
import { Camera, Maximize2, X, ChevronLeft, ChevronRight, Sliders, CheckCircle2, Sparkles } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [comparisonStates, setComparisonStates] = useState({});

  const filterTabs = [
    { id: 'all', label: 'All Portfolio Exotics' },
    { id: 'ceramic', label: 'Ceramic Coatings' },
    { id: 'correction', label: 'Paint Correction' },
    { id: 'ppf', label: 'PPF Wrap Armor' }
  ];

  const filteredItems = BEFORE_AFTER_ITEMS.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'ceramic') return item.serviceCategory.toLowerCase().includes('ceramic');
    if (filter === 'correction') return item.serviceCategory.toLowerCase().includes('correction');
    if (filter === 'ppf') return item.serviceCategory.toLowerCase().includes('ppf');
    return true;
  });

  const toggleComparison = (id) => {
    setComparisonStates((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="relative py-28 bg-[#040404] text-white overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D10A24]/15 border border-[#D10A24]/50 text-[#D10A24] font-mono-tech text-xs uppercase tracking-wider mb-4 shadow-[0_0_20px_rgba(209,10,36,0.35)]">
              <Camera className="w-3.5 h-3.5" />
              <span>CINEMATIC ARCHIVE</span>
            </div>

            <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-white leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
              PROVEN <span className="text-red-metallic">TRANSFORMATIONS.</span>
            </h2>

            <p className="font-sans text-base text-neutral-300 max-w-xl mt-2">
              Explore before-and-after case studies from our studio cleanroom. Toggle each vehicle to compare neglected paint with mirror perfection.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono-tech tracking-wider uppercase transition-all ${
                  filter === tab.id
                    ? 'bg-[#D10A24] text-white font-bold shadow-[0_0_20px_rgba(209,10,36,0.6)]'
                    : 'bg-white/5 text-[#A5A5A5] hover:text-white border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Gallery Grid Layout with High Contrast & Deep Shadows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => {
            const showAfter = comparisonStates[item.id] !== false; // Default to After
            const currentImg = showAfter ? item.afterImage : item.beforeImage;
            const isSpan2 = index === 0 || index === 4;

            return (
              <div
                key={item.id}
                className={`group relative rounded-3xl overflow-hidden border border-white/15 bg-[#09090c] flex flex-col justify-between shadow-deep-studio transition-all duration-500 hover:border-[#D10A24]/60 hover:-translate-y-1.5 ${
                  isSpan2 ? 'md:col-span-2' : ''
                }`}
              >
                {/* Image Stage with Hover Zoom & High Contrast */}
                <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-neutral-950">
                  <img
                    src={currentImg}
                    alt={item.carName}
                    className="w-full h-full object-cover object-center filter contrast-125 brightness-105 saturate-115 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

                  {/* Before / After Floating Pill */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <button
                      onClick={() => toggleComparison(item.id)}
                      className={`px-3 py-1 rounded-full text-xs font-mono-tech font-bold uppercase transition-all flex items-center gap-1.5 shadow-lg ${
                        showAfter
                          ? 'bg-[#D10A24] text-white'
                          : 'bg-neutral-800 text-neutral-300 border border-white/20'
                      }`}
                    >
                      <Sliders className="w-3 h-3" />
                      <span>{showAfter ? 'AFTER: POLISHED' : 'BEFORE: SWIRLS'}</span>
                    </button>
                  </div>

                  {/* Fullscreen Lightbox Button */}
                  <button
                    onClick={() => openLightbox(index)}
                    className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 hover:bg-black text-white/80 hover:text-white border border-white/20 transition-all opacity-0 group-hover:opacity-100"
                    title="View Fullscreen"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  {/* Dedicated Hours Badge */}
                  <div className="absolute bottom-4 left-4 z-10 font-mono-tech text-[11px] text-[#A5A5A5] bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
                    {item.hoursDedicated} OF ARTISANAL RESTORATION
                  </div>
                </div>

                {/* Card Content & Diagnostics */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono-tech text-xs text-[#D10A24] uppercase font-bold tracking-wider">
                      {item.serviceCategory}
                    </span>
                    <span className="font-mono-tech text-xs text-emerald-400 font-semibold">
                      {item.stats.swirlReduction} Correction
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-white">
                    {item.carName}
                  </h3>
                  <span className="font-mono-tech text-xs text-[#A5A5A5] block mb-3">
                    {item.color}
                  </span>

                  <p className="font-sans text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                    {showAfter ? item.afterDesc : item.beforeDesc}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono-tech text-[#A5A5A5]">
                    <span>Gloss Boost: <strong className="text-white">{item.stats.glossIncrease}</strong></span>
                    <button
                      onClick={() => toggleComparison(item.id)}
                      className="text-[#D10A24] hover:underline font-bold"
                    >
                      Toggle {showAfter ? 'Before' : 'After'} &rarr;
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-300 select-none">
          {/* Header */}
          <div className="flex items-center justify-between w-full max-w-7xl mx-auto z-10">
            <div>
              <span className="font-mono-tech text-xs text-[#D10A24] uppercase tracking-wider">
                DRIP ARCHIVE VIEWER &bull; {lightboxIndex + 1} OF {filteredItems.length}
              </span>
              <h4 className="font-display font-bold text-lg sm:text-2xl text-white">
                {filteredItems[lightboxIndex].carName}
              </h4>
            </div>

            <button
              onClick={closeLightbox}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Center Stage Image */}
          <div className="relative flex-1 flex items-center justify-center my-4 max-w-6xl mx-auto w-full">
            <button
              onClick={prevImage}
              className="absolute left-2 sm:left-6 z-20 p-3 rounded-full bg-black/70 hover:bg-[#D10A24] text-white border border-white/20 transition-all"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={filteredItems[lightboxIndex].afterImage}
              alt={filteredItems[lightboxIndex].carName}
              className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl border border-white/15 shadow-2xl"
            />

            <button
              onClick={nextImage}
              className="absolute right-2 sm:right-6 z-20 p-3 rounded-full bg-black/70 hover:bg-[#D10A24] text-white border border-white/20 transition-all"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Bar Info */}
          <div className="w-full max-w-4xl mx-auto text-center font-mono-tech text-xs text-[#A5A5A5]">
            <p className="text-neutral-200 text-sm font-sans mb-1">
              {filteredItems[lightboxIndex].afterDesc}
            </p>
            <span>Service: {filteredItems[lightboxIndex].serviceCategory} &bull; Coating: {filteredItems[lightboxIndex].stats.coatingType}</span>
          </div>
        </div>
      )}
    </section>
  );
}
