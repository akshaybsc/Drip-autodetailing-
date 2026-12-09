import React, { useState } from 'react';
import { SERVICES } from '../data/servicesData';
import ServiceDetailModal from './ServiceDetailModal';
import { Sparkles, ArrowRight, Clock, ShieldCheck, Check, Layers, ChevronRight, Eye } from 'lucide-react';

export default function Services({ onBookService }) {
  const [activeModalService, setActiveModalService] = useState(null);

  // Layout arrangements for editorial asymmetry
  return (
    <section id="services" className="relative py-28 bg-[#040404] text-white overflow-hidden">
      {/* Studio Lighting ambient with High Contrast Shadows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#D10A24]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D10A24]/15 border border-[#D10A24]/50 text-[#D10A24] font-mono-tech text-xs uppercase tracking-wider mb-4 shadow-[0_0_20px_rgba(209,10,36,0.35)]">
            <Layers className="w-3.5 h-3.5" />
            <span>CONCOURS PORTFOLIO</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95] drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            EIGHT TIERS OF
            <br />
            <span className="text-red-metallic">AUTOMOTIVE OBSESSION.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-neutral-300 max-w-2xl mt-4 leading-relaxed">
            From single-stage jeweling to permanent 10H nanotech ceramic defense, every service is executed inside our climate-controlled cleanroom bay under 5000K sunlight inspection arrays.
          </p>
        </div>

        {/* 8 Bespoke Asymmetrical Service Showcases */}
        <div className="space-y-16">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 0;
            const isFeatured = service.id === 'ceramic-coating' || service.id === 'paint-protection-film';

            return (
              <div
                key={service.id}
                className={`rounded-3xl border border-white/15 bg-[#09090c] overflow-hidden shadow-deep-studio transition-all duration-500 hover:border-[#D10A24]/60 ${
                  isFeatured ? 'ring-1 ring-[#D10A24]/70 shadow-red-dramatic' : ''
                }`}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 items-stretch ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                  
                  {/* Image Column */}
                  <div className={`lg:col-span-6 relative min-h-[340px] lg:min-h-[460px] overflow-hidden group ${!isEven ? 'lg:order-2' : ''}`}>
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover object-center filter contrast-125 brightness-105 saturate-115 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                    {/* Badge Floating */}
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                      <span className="px-3.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 font-mono-tech text-[11px] font-bold text-white uppercase tracking-wider">
                        {service.badge}
                      </span>
                      {isFeatured && (
                        <span className="px-3 py-1 rounded-full bg-[#D10A24] font-mono-tech text-[10px] text-white font-bold uppercase tracking-wider">
                          SIGNATURE TIER
                        </span>
                      )}
                    </div>

                    {/* Bottom Specs Strip */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-xs font-mono-tech text-white bg-black/70 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#D10A24]" />
                        <span>{service.duration}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{service.warranty}</span>
                      </span>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between ${!isEven ? 'lg:order-1' : ''}`}>
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <span className="font-mono-tech text-xs tracking-widest text-[#D10A24] uppercase font-bold">
                          0{index + 1} &bull; MASTER SPECIFICATION
                        </span>
                        <span className="font-mono-tech font-bold text-xl text-white">
                          {service.price}
                        </span>
                      </div>

                      <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight mt-1">
                        {service.title}
                      </h3>

                      <p className="font-mono-tech text-xs text-[#A5A5A5] mt-1 mb-4">
                        {service.subtitle}
                      </p>

                      <p className="font-sans text-sm text-neutral-300 leading-relaxed mb-6">
                        {service.fullDesc}
                      </p>

                      {/* Highlights */}
                      <div className="space-y-2 mb-8">
                        <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block">
                          SERVICE HIGHLIGHTS:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {service.highlights.slice(0, 4).map((hl, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                              <Check className="w-3.5 h-3.5 text-[#D10A24] shrink-0 mt-0.5" />
                              <span className="leading-snug">{hl}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions: Learn More & Book Service */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-white/10">
                      <button
                        onClick={() => setActiveModalService(service)}
                        className="w-full sm:w-auto px-5 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-mono-tech text-xs tracking-wider uppercase font-semibold transition-all flex items-center justify-center gap-2 group"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#D10A24]" />
                        <span>LEARN MORE & PROTOCOL</span>
                      </button>

                      <button
                        onClick={() => onBookService && onBookService(service)}
                        className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs tracking-wider uppercase font-bold transition-all shadow-[0_0_20px_rgba(209,10,36,0.5)] flex items-center justify-center gap-2 group"
                      >
                        <span>BOOK THIS SERVICE</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal Drawer */}
      {activeModalService && (
        <ServiceDetailModal
          service={activeModalService}
          onClose={() => setActiveModalService(null)}
          onBookService={(s) => {
            setActiveModalService(null);
            if (onBookService) onBookService(s);
          }}
        />
      )}
    </section>
  );
}
