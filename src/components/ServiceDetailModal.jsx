import React from 'react';
import { X, CheckCircle2, Clock, ShieldCheck, Sparkles, ArrowRight, Calendar, Check } from 'lucide-react';

export default function ServiceDetailModal({ service, onClose, onBookService }) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl bg-[#0c0c10] border border-white/15 rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-black/80 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Banner with Vehicle Photography */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover object-center filter contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-[#0c0c10]/40 to-black/30" />

          {/* Top Badge */}
          <div className="absolute top-6 left-6 z-10 flex items-center gap-2">
            <span className="px-3.5 py-1 rounded-full bg-[#D10A24] text-white text-xs font-mono-tech tracking-wider uppercase font-bold shadow-[0_0_15px_rgba(209,10,36,0.7)]">
              {service.badge}
            </span>
          </div>

          {/* Title on Hero */}
          <div className="absolute bottom-6 left-6 right-6 z-10">
            <div className="text-xs font-mono-tech uppercase tracking-widest text-[#A5A5A5] mb-1">
              DRIP Signature Cleanroom Protocol
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
              {service.title}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-light mt-1">
              {service.subtitle}
            </p>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-3 bg-[#14141a] p-4 rounded-xl border border-white/10">
            <div>
              <div className="text-[11px] font-mono-tech text-[#A5A5A5] uppercase">Investment</div>
              <div className="text-lg sm:text-xl font-bold text-[#D10A24] font-display">{service.price}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono-tech text-[#A5A5A5] uppercase flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Duration
              </div>
              <div className="text-sm sm:text-base font-semibold text-white font-mono-tech">{service.duration}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono-tech text-[#A5A5A5] uppercase flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                Warranty
              </div>
              <div className="text-sm sm:text-base font-semibold text-emerald-400 font-mono-tech">{service.warranty}</div>
            </div>
          </div>

          {/* Deep Narrative Description */}
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D10A24]" />
              Artisan Detailing Approach
            </h3>
            <p className="font-sans text-sm text-neutral-300 leading-relaxed">
              {service.fullDesc}
            </p>
          </div>

          {/* Step-by-Step Technical Protocol */}
          {service.process && (
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-4">
                Four-Stage Technical Workflow
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.process.map((p, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
                    <div className="font-mono-tech text-xs text-[#D10A24] font-bold">
                      STAGE {p.step}
                    </div>
                    <div className="font-display font-semibold text-sm text-white">
                      {p.name}
                    </div>
                    <div className="font-sans text-xs text-[#A5A5A5] leading-relaxed">
                      {p.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-mono-tech text-[#A5A5A5]">
              ISO-5 Cleanroom Allocation &bull; Zero Swirl Guarantee
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-3 rounded-full border border-white/15 text-white/80 hover:text-white font-mono-tech text-xs uppercase"
              >
                Close
              </button>
              <button
                onClick={() => onBookService(service)}
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs uppercase font-bold shadow-[0_0_20px_rgba(209,10,36,0.6)] flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Bay for This Tier</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
