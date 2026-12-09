import React from 'react';
import { Award, Shield, Sparkles, Zap, CheckCircle2, HeartHandshake, Eye, ArrowRight } from 'lucide-react';

export default function WhyUs({ onBookNow }) {
  const pillars = [
    {
      num: "01",
      title: "Attention to Detail",
      desc: "Every emblem crevice, wheel barrel caliper, and leather perforation receives micro-brush and dry-steam attention.",
      metric: "100% Zero-Tolerance",
      icon: Eye
    },
    {
      num: "02",
      title: "Professional Workmanship",
      desc: "IDA-certified master detailers who treat exotic carbon fiber and delicate factory clear coats with surgical precision.",
      metric: "IDA Certified Masters",
      icon: Award
    },
    {
      num: "03",
      title: "Premium Products",
      desc: "Exclusively formulated SiO2/SiC nanotech ceramics, RUPES compounding abrasives, and Swissvax carnaubas.",
      metric: "Top 1% Global Formulations",
      icon: Sparkles
    },
    {
      num: "04",
      title: "Advanced Techniques",
      desc: "Ultrasonic clear-coat depth mapping, 0-PPM reverse osmosis water filtration, and infrared thermal curing lamps.",
      metric: "Micron-Level Mapping",
      icon: Zap
    },
    {
      num: "05",
      title: "Quality Finishing",
      desc: "Jeweled optical reflections that hold their deep wet luster through blistering summer UV and harsh winter road de-icers.",
      metric: "99.8 GU Gloss Index",
      icon: Shield
    },
    {
      num: "06",
      title: "Customer Satisfaction",
      desc: "Private cleanroom bay viewings, photographic stage reports, and personalized maintenance concierge schedules.",
      metric: "Concours Standard",
      icon: HeartHandshake
    }
  ];

  return (
    <section id="why-us" className="relative py-28 bg-[#040404] text-white overflow-hidden select-none">
      {/* Studio Radial Ambient Glow with High Contrast Shadows */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#D10A24]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D10A24]/15 border border-[#D10A24]/50 text-[#D10A24] font-mono-tech text-xs uppercase tracking-wider mb-4 shadow-[0_0_20px_rgba(209,10,36,0.35)]">
            <Award className="w-3.5 h-3.5" />
            <span>THE DRIP PHILOSOPHY</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95] max-w-4xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            DETAILING IS NOT JUST A SERVICE.
            <br />
            <span className="text-red-metallic">IT'S AN ART.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-neutral-300 max-w-2xl mt-4 leading-relaxed">
            We operate at the intersection of chemistry, optics, and pure craftsmanship. Here are the six pillars that guide our detailing sanctuary.
          </p>
        </div>

        {/* 6 Pillars Grid with High Contrast & Deep Shadows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="group p-8 rounded-3xl bg-[#09090c] border border-white/15 hover:border-[#D10A24]/70 transition-all duration-400 hover:-translate-y-1.5 shadow-deep-studio flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono-tech text-xs text-[#D10A24] font-bold tracking-widest">
                      PILLAR // {pillar.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/5 group-hover:bg-[#D10A24]/20 border border-white/10 group-hover:border-[#D10A24]/40 flex items-center justify-center text-white group-hover:text-[#D10A24] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-white tracking-tight mb-2">
                    {pillar.title}
                  </h3>

                  <p className="font-sans text-sm text-[#A5A5A5] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono-tech">
                  <span className="text-[#A5A5A5]">Standard:</span>
                  <span className="text-white font-bold">{pillar.metric}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Editorial Quote Banner */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#121214] via-[#16161a] to-[#121214] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-8">
          <div>
            <span className="font-mono-tech text-xs text-[#D10A24] uppercase tracking-widest block mb-2 font-bold">
              CONCOURS MANIFESTO
            </span>
            <blockquote className="font-display font-bold text-2xl sm:text-3xl text-white leading-snug">
              "We do not wash cars. We sculpt light upon clear coat."
            </blockquote>
            <p className="font-sans text-xs text-[#A5A5A5] mt-2">
              — Master Lead Detailer, DRIP AUTO DETAILING Cleanroom Laboratory
            </p>
          </div>

          <button
            onClick={onBookNow}
            className="shrink-0 px-8 py-4 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs tracking-wider uppercase font-bold transition-all shadow-[0_0_25px_rgba(209,10,36,0.6)] flex items-center gap-2 group whitespace-nowrap"
          >
            <span>EXPERIENCE THE ART</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
