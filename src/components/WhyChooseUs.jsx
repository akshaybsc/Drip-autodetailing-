import React from 'react';
import { Award, ShieldCheck, Microscope, Gem, Sparkles, HeartHandshake, CheckCircle2, ChevronRight } from 'lucide-react';

export default function WhyChooseUs({ onBookNow }) {
  const pillars = [
    {
      icon: Microscope,
      title: "Precision Paint Depth Mapping",
      tagline: "Micron-Level Safety",
      desc: "Before any machine polisher touches your vehicle, our technicians take 60+ electromagnetic thickness measurements across every body panel, ensuring ample clear coat safety margins."
    },
    {
      icon: Gem,
      title: "Cleanroom Detailing Bays",
      tagline: "Zero Dust Tolerance",
      desc: "Our climate-controlled, positive-pressure cleanroom bays are equipped with 5000K daylight-calibrated lighting arrays that expose micro-swirls invisible under ordinary sunlight."
    },
    {
      icon: Award,
      title: "Accredited Master Detailers",
      tagline: "Certified Craftsmen",
      desc: "Every technician on our floor holds certified installer accreditation from RUPES BigFoot Italy, XPEL, and Gtechniq UK with years of experience detailing 7-figure hypercars."
    },
    {
      icon: Sparkles,
      title: "Artisanal Finishing Chemistry",
      tagline: "Concours Formulation",
      desc: "We refuse cheap fillers or temporary silicone oils. We use pure micro-abrasive aluminum oxide pastes and covalent SiO2/SiC coatings that produce permanent, authentic mirror reflections."
    },
    {
      icon: ShieldCheck,
      title: "100% Swirl-Free Guarantee",
      tagline: "Surgical Standards",
      desc: "We stand behind our craftsmanship. Every vehicle is inspected under dual-wavelength LED torches with digital gloss readings provided upon completion."
    },
    {
      icon: HeartHandshake,
      title: "VIP White-Glove Care",
      tagline: "Discreet & Dedicated",
      desc: "From private enclosed trailer vehicle transport to daily photographic build updates via WhatsApp, we manage your automotive asset with utmost privacy and discretion."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-[#070709] relative overflow-hidden border-t border-b border-white/5">
      {/* Background Decorative Studio Glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#ff1e27] text-xs font-mono-tech tracking-widest uppercase mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>The DRIP Standard of Excellence</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight mb-4 leading-tight">
            DETAILING IS NOT JUST A SERVICE. <br className="hidden sm:inline" />
            <span className="text-[#ff1e27]">IT'S AN ART</span>.
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-light">
            We operate at the intersection of aerospace chemistry and artisanal obsession. Where millimeter panel gaps, stitching recesses, and clear coat optical depth receive uncompromising dedication.
          </p>
        </div>

        {/* 6 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-[#0c0c11] border border-white/10 hover:border-[#ff1e27]/50 transition-all duration-300 hover:-translate-y-1.5 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#ff1e27]/10 border border-[#ff1e27]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6 text-[#ff1e27]" />
                  </div>
                  <span className="text-[10px] font-mono-tech text-white/40 uppercase tracking-widest">
                    Pillar 0{idx + 1}
                  </span>
                </div>

                <div className="text-[11px] font-mono-tech text-[#ff1e27] uppercase tracking-wider font-semibold mb-1">
                  {item.tagline}
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center text-xs font-mono-tech text-white/40 group-hover:text-white transition-colors">
                <span>VERIFIED DRIP CRITERIA</span>
                <ChevronRight className="w-3.5 h-3.5 ml-1 text-[#ff1e27]" />
              </div>
            </div>
          ))}
        </div>

        {/* Studio Numbers / Proof of Work Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#111116] via-[#1a1216] to-[#111116] border border-white/15 p-8 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="pt-4 lg:pt-0">
              <div className="font-display font-extrabold text-3xl sm:text-5xl text-white mb-1">
                2,400<span className="text-[#ff1e27]">+</span>
              </div>
              <div className="text-xs font-mono-tech text-white/60 uppercase tracking-wider">
                Exotic & Supercars Perfected
              </div>
            </div>

            <div className="pt-4 lg:pt-0">
              <div className="font-display font-extrabold text-3xl sm:text-5xl text-white mb-1">
                99.8<span className="text-[#ff1e27]">%</span>
              </div>
              <div className="text-xs font-mono-tech text-white/60 uppercase tracking-wider">
                Five-Star Verified Reviews
              </div>
            </div>

            <div className="pt-4 lg:pt-0">
              <div className="font-display font-extrabold text-3xl sm:text-5xl text-white mb-1">
                10H
              </div>
              <div className="text-xs font-mono-tech text-white/60 uppercase tracking-wider">
                Certified Nanocoat Armor
              </div>
            </div>

            <div className="pt-4 lg:pt-0">
              <div className="font-display font-extrabold text-3xl sm:text-5xl text-white mb-1">
                100<span className="text-[#ff1e27]">%</span>
              </div>
              <div className="text-xs font-mono-tech text-white/60 uppercase tracking-wider">
                Swirl-Free Hand Wash Guarantee
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
