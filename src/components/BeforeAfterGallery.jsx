import React, { useState, useRef, useEffect } from 'react';
import { BEFORE_AFTER_ITEMS } from '../data/beforeAfterData';
import { Sliders, Maximize2, X, Sparkles, ChevronLeft, ChevronRight, Clock, Award } from 'lucide-react';

export default function BeforeAfterGallery() {
  const [selectedCarIndex, setSelectedCarIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const containerRef = useRef(null);

  const car = BEFORE_AFTER_ITEMS[selectedCarIndex];

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const width = rect.width;
    const percentage = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPos(percentage);
  };

  const onMouseDown = () => setIsDragging(true);
  const onMouseUp = () => setIsDragging(false);

  const onMouseMove = (e) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const onTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <section id="gallery" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#ff1e27] text-xs font-mono-tech tracking-widest uppercase mb-4">
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive Comparison Slider</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight mb-4">
            THE DRIP <span className="text-[#ff1e27]">TRANSFORMATION</span>.
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-light">
            Slide horizontally to reveal the dramatic contrast between battle-scarred paintwork and DRIP’s concours-grade mirror perfection.
          </p>
        </div>

        {/* Vehicle Selector Tabs */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 gap-2 sm:gap-3 mb-8 no-scrollbar">
          {BEFORE_AFTER_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedCarIndex(idx);
                setSliderPos(50);
              }}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 border flex items-center gap-2 ${
                selectedCarIndex === idx
                  ? 'bg-[#ff1e27] text-white border-[#ff1e27] shadow-[0_0_20px_rgba(255,30,39,0.5)] font-bold scale-105'
                  : 'bg-[#111116] text-white/70 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              <span>{item.carName}</span>
            </button>
          ))}
        </div>

        {/* Interactive Split-Image Viewer Container */}
        <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden border border-white/20 bg-black shadow-[0_25px_60px_rgba(0,0,0,0.9)] select-none">
          {/* Main Comparison Canvas Box */}
          <div
            ref={containerRef}
            onMouseMove={onMouseMove}
            onTouchMove={onTouchMove}
            onMouseDown={onMouseDown}
            onClick={(e) => handleMove(e.clientX)}
            className="relative h-[380px] sm:h-[520px] lg:h-[600px] w-full cursor-ew-resize overflow-hidden"
          >
            {/* "AFTER" (Ceramic / Polished Perfect Car) Base Layer */}
            <div className="absolute inset-0">
              <img
                src={car.afterImage}
                alt={`${car.carName} After Detailing`}
                className="w-full h-full object-cover object-center filter contrast-110"
              />
              {/* After Label Badge */}
              <div className="absolute bottom-6 right-6 z-10 bg-black/80 backdrop-blur-md border border-emerald-500/40 text-emerald-400 px-3.5 py-1.5 rounded-lg text-xs font-mono-tech tracking-wider uppercase font-bold flex items-center gap-1.5 shadow-xl pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                AFTER: 10H CERAMIC GLOSS
              </div>
            </div>

            {/* "BEFORE" (Swirled / Dirty Car) Clipped Layer */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <div className="absolute inset-0 w-full h-full" style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}>
                <img
                  src={car.beforeImage}
                  alt={`${car.carName} Before Detailing`}
                  className="w-full h-full object-cover object-center filter grayscale-[30%] brightness-95"
                />
                {/* Before Label Badge */}
                <div className="absolute bottom-6 left-6 z-10 bg-black/80 backdrop-blur-md border border-red-500/40 text-red-400 px-3.5 py-1.5 rounded-lg text-xs font-mono-tech tracking-wider uppercase font-bold flex items-center gap-1.5 shadow-xl pointer-events-none">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  BEFORE: OXIDATION & SWIRLS
                </div>
              </div>
            </div>

            {/* Draggable Divider Line & Central Handle */}
            <div
              className="absolute top-0 bottom-0 z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              {/* Vertical Glowing Line */}
              <div className="w-1 h-full bg-gradient-to-b from-white via-[#ff1e27] to-white -ml-0.5 shadow-[0_0_15px_#ff1e27]" />

              {/* Center Grab Handle Button */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-black/90 border-2 border-white flex items-center justify-center shadow-[0_0_25px_rgba(255,30,39,0.8)] pointer-events-auto cursor-ew-resize group">
                <div className="flex items-center gap-1 text-white group-hover:scale-110 transition-transform">
                  <ChevronLeft className="w-4 h-4 text-white" />
                  <ChevronRight className="w-4 h-4 text-[#ff1e27]" />
                </div>
              </div>
            </div>

            {/* Top Info Bar inside Viewport */}
            <div className="absolute top-4 inset-x-4 z-10 flex items-center justify-between pointer-events-none">
              <div className="bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/15 text-xs font-mono-tech text-white">
                <span className="text-[#ff1e27] font-bold">{car.carName}</span> &bull; {car.color}
              </div>

              {/* Fullscreen Inspect Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLightboxOpen(true);
                }}
                className="pointer-events-auto p-2 rounded-lg bg-black/75 hover:bg-white/10 text-white/80 hover:text-white border border-white/15 transition-colors"
                title="View Fullscreen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Under-Slider Technical Case File Summary */}
          <div className="bg-[#0c0c11] p-5 sm:p-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <div>
              <div className="text-[11px] font-mono-tech text-white/50 uppercase">Service Category</div>
              <div className="text-sm font-bold text-white mt-0.5">{car.serviceCategory}</div>
              <div className="text-xs text-white/60 flex items-center gap-1 mt-1 font-mono-tech">
                <Clock className="w-3 h-3 text-[#ff1e27]" />
                {car.hoursDedicated} dedicated
              </div>
            </div>

            <div>
              <div className="text-[11px] font-mono-tech text-white/50 uppercase">Defect Correction</div>
              <div className="text-base sm:text-lg font-bold text-[#ff1e27] font-display mt-0.5">
                {car.stats.swirlReduction}
              </div>
              <div className="text-xs text-white/60">Swirls & scratches eradicated</div>
            </div>

            <div>
              <div className="text-[11px] font-mono-tech text-white/50 uppercase">Gloss Enhancement</div>
              <div className="text-base sm:text-lg font-bold text-emerald-400 font-display mt-0.5">
                {car.stats.glossIncrease}
              </div>
              <div className="text-xs text-white/60">Digital gloss meter reading</div>
            </div>

            <div>
              <div className="text-[11px] font-mono-tech text-white/50 uppercase">Coating Formulation</div>
              <div className="text-xs font-semibold text-white/90 mt-0.5">{car.stats.coatingType}</div>
              <div className="text-[11px] text-white/50">Covalently bonded barrier</div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Inspection Lightbox */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 animate-fade-in">
          <div className="flex items-center justify-between z-10">
            <div>
              <h3 className="font-display font-bold text-xl text-white">{car.carName} &bull; Full-Screen Studio Inspect</h3>
              <p className="text-xs font-mono-tech text-white/60">{car.serviceCategory} &bull; {car.hoursDedicated}</p>
            </div>
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden rounded-2xl border border-white/10">
            <img
              src={car.afterImage}
              alt={car.carName}
              className="max-h-full max-w-full object-contain filter contrast-110"
            />
          </div>

          <div className="flex justify-between items-center text-xs font-mono-tech text-white/60">
            <span>DRIP AUTO DETAILING &bull; CONCOURS ARCHIVE</span>
            <span className="text-[#ff1e27] font-semibold">{car.stats.coatingType}</span>
          </div>
        </div>
      )}
    </section>
  );
}
