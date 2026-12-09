import React, { useState } from 'react';
import { SERVICES } from '../data/servicesData';
import { Sparkles, ArrowRight, ShieldCheck, Clock, ChevronRight, Check } from 'lucide-react';
import ServiceDetailModal from './ServiceDetailModal';

export default function ServicesSection({ onBookService }) {
  const [selectedService, setSelectedService] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');

  const filteredServices = SERVICES.filter(service => {
    if (filterCategory === 'all') return true;
    if (filterCategory === 'protection') return ['ceramic-coating', 'paint-protection-film'].includes(service.id);
    if (filterCategory === 'correction') return ['paint-correction', 'car-polishing', 'exterior-detailing'].includes(service.id);
    if (filterCategory === 'interior') return ['interior-deep-cleaning', 'interior-restoration'].includes(service.id);
    return true;
  });

  return (
    <section id="services" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Studio Spot Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-white/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-8 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#ff1e27] text-xs font-mono-tech tracking-widest uppercase mb-3">
              <Sparkles className="w-3 h-3" />
              <span>Concours-Level Craftsmanship</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white uppercase tracking-tight">
              OUR PREMIUM <span className="text-metallic">SERVICES</span>.
            </h2>
            <p className="text-sm sm:text-base text-white/70 font-light mt-3">
              Every package is tailored to preserve and enhance fine automotive surfaces. Designed for exotic supercars, luxury sedans, and cherished classics.
            </p>
          </div>

          {/* Service Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Services (8)' },
              { id: 'protection', label: 'Ceramic & PPF' },
              { id: 'correction', label: 'Paint Correction' },
              { id: 'interior', label: 'Interior Spa' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono-tech uppercase tracking-wider transition-all duration-200 ${
                  filterCategory === tab.id
                    ? 'bg-[#ff1e27] text-white font-bold shadow-[0_0_15px_rgba(255,30,39,0.5)]'
                    : 'bg-[#121217] text-white/60 hover:text-white border border-white/5 hover:border-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group relative rounded-2xl bg-[#0d0d12] border border-white/10 hover:border-[#ff1e27]/60 transition-all duration-500 overflow-hidden flex flex-col justify-between hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.8),0_0_30px_rgba(255,30,39,0.2)]"
            >
              {/* Image Container */}
              <div className="relative h-52 w-full overflow-hidden bg-black">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center filter brightness-90 contrast-110 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-transparent to-black/40" />

                {/* Badge */}
                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/20 text-[#ff1e27] text-[10px] font-mono-tech uppercase tracking-wider font-bold">
                    {service.badge}
                  </span>
                </div>

                {/* Price Tag Overlay */}
                <div className="absolute bottom-3.5 right-3.5 z-10">
                  <span className="px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-[#ff1e27]/40 text-white text-xs font-mono-tech font-bold">
                    {service.price}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-[#ff1e27] transition-colors leading-snug mb-1">
                    {service.title}
                  </h3>
                  <p className="text-xs text-white/50 font-mono-tech mb-3">
                    {service.subtitle}
                  </p>
                  <p className="text-xs text-white/70 line-clamp-3 leading-relaxed font-light mb-4">
                    {service.shortDesc}
                  </p>

                  {/* Feature preview bullets */}
                  <div className="space-y-1.5 mb-5 pt-3 border-t border-white/5">
                    {service.highlights.slice(0, 2).map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-white/60">
                        <Check className="w-3 h-3 text-[#ff1e27] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Duration & Actions */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-white/50">
                    <Clock className="w-3 h-3 text-[#ff1e27]" />
                    <span>{service.duration}</span>
                  </div>

                  <button
                    onClick={() => setSelectedService(service)}
                    className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-[#ff1e27] text-white text-xs font-mono-tech uppercase tracking-wider transition-all duration-300 border border-white/15 hover:border-[#ff1e27] flex items-center gap-1 group/btn"
                  >
                    <span>LEARN MORE</span>
                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Concierge Assistance Pill */}
        <div className="mt-14 p-6 rounded-2xl bg-gradient-to-r from-[#121217] via-[#1a1215] to-[#121217] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#ff1e27]/20 border border-[#ff1e27]/40 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#ff1e27]" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Not sure which service fits your vehicle's paint profile?</div>
              <div className="text-xs text-white/60">Our master detailers offer complimentary digital paint depth analysis & consultation in our cleanroom bay.</div>
            </div>
          </div>
          <button
            onClick={() => onBookService(SERVICES[2])}
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-mono-tech tracking-wider uppercase transition-colors shrink-0 border border-white/20"
          >
            REQUEST FREE CONSULTATION
          </button>
        </div>
      </div>

      {/* Learn More Modal Dialog */}
      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBookNow={(svc) => {
            setSelectedService(null);
            onBookService(svc);
          }}
        />
      )}
    </section>
  );
}
