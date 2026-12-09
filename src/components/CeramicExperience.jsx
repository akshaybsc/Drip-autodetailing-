import React, { useState, useEffect, useRef } from 'react';
import { Droplets, Shield, Sun, Sparkles, Zap, Check, ArrowRight, ShieldCheck, Flame } from 'lucide-react';

export default function CeramicExperience({ onBookCeramic }) {
  const canvasRef = useRef(null);
  const [activeTab, setActiveTab] = useState('physics'); // 'physics', 'layers', 'specs'
  const [isWaterActive, setIsWaterActive] = useState(true);

  // Hydrophobic Water Beading Interactive Physics Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (canvas.parentElement) {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    // Droplets with hydrophobic surface tension (beaded spherical shape, roll off)
    const droplets = [];
    const maxDroplets = 45;

    for (let i = 0; i < maxDroplets; i++) {
      droplets.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 5 + 3,
        vx: (Math.random() - 0.5) * 0.8,
        vy: Math.random() * 2.5 + 1.2,
        wobble: Math.random() * Math.PI,
        opacity: Math.random() * 0.4 + 0.6,
      });
    }

    // Spawn water droplets on user interaction
    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (droplets.length < 90) {
        droplets.push({
          x: x + (Math.random() - 0.5) * 30,
          y: y + (Math.random() - 0.5) * 30,
          radius: Math.random() * 6 + 4,
          vx: (Math.random() - 0.5) * 4,
          vy: Math.random() * 3 + 2,
          wobble: Math.random() * Math.PI,
          opacity: 0.9,
        });
      }
    };

    canvas.addEventListener('mousemove', handlePointerMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      droplets.forEach((d, idx) => {
        d.wobble += 0.08;
        d.x += d.vx;
        d.y += d.vy;

        // Bead physics: High contact angle spherical droplet with specular highlight
        ctx.save();
        ctx.beginPath();
        // Slightly elliptical droplet showing water tension
        ctx.ellipse(d.x, d.y, d.radius, d.radius * 0.88, 0, 0, Math.PI * 2);

        // Water droplet gradient with internal reflection
        const dropGrad = ctx.createRadialGradient(
          d.x - d.radius * 0.3,
          d.y - d.radius * 0.3,
          d.radius * 0.1,
          d.x,
          d.y,
          d.radius
        );
        dropGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        dropGrad.addColorStop(0.3, 'rgba(186, 230, 253, 0.7)');
        dropGrad.addColorStop(0.8, 'rgba(56, 189, 248, 0.4)');
        dropGrad.addColorStop(1, 'rgba(14, 165, 233, 0.8)');

        ctx.fillStyle = dropGrad;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 6;
        ctx.shadowOffsetY = 3;
        ctx.fill();

        // White specular glint highlight (makes it look like real water bead on glossy car paint)
        ctx.beginPath();
        ctx.arc(d.x - d.radius * 0.35, d.y - d.radius * 0.35, d.radius * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.shadowBlur = 0;
        ctx.fill();

        ctx.restore();

        // Wrap around when falling past bottom
        if (d.y > height + 20) {
          d.y = -10;
          d.x = Math.random() * width;
          d.vy = Math.random() * 2.5 + 1.2;
        }
        if (d.x < -10) d.x = width + 10;
        if (d.x > width + 10) d.x = -10;
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="ceramic" className="py-24 bg-[#08080a] relative overflow-hidden border-t border-b border-white/5">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ff1e27]/10 border border-[#ff1e27]/20 text-[#ff1e27] text-xs font-mono-tech tracking-widest uppercase mb-4">
            <Droplets className="w-3.5 h-3.5" />
            <span>Nanotechnology Protection Matrix</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight mb-4">
            ULTIMATE SHINE. <span className="text-[#ff1e27]">ADVANCED PROTECTION</span>.
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-light">
            Our aerospace-grade ceramic coatings create a permanent covalent crystal barrier over your vehicle’s factory clear coat. Resisting swirls, UV sun fading, and harsh chemicals while amplifying deep mirror gloss.
          </p>
        </div>

        {/* Feature Row: Interactive Hydrophobic Lab & Macro Reflection Visualizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Left Column: Interactive Hydrophobic Canvas Simulation */}
          <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#0e0e13] to-black border border-white/15 overflow-hidden shadow-2xl relative">
            {/* Top Canvas Bar */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/40 backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-white/80">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                <span>HYDROPHOBIC SIMULATOR &bull; MOVE CURSOR TO INTERACT</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono-tech text-cyan-400 font-bold bg-cyan-950/60 border border-cyan-800 px-2.5 py-0.5 rounded-full">
                  115° CONTACT ANGLE
                </span>
              </div>
            </div>

            {/* Interactive Hydrophobic Canvas */}
            <div className="relative h-[340px] sm:h-[420px] bg-[#030304] overflow-hidden cursor-crosshair">
              {/* Macro ceramic paint texture backdrop */}
              <img
                src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop"
                alt="Macro ceramic water beading"
                className="w-full h-full object-cover opacity-60 filter contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

              {/* Water Droplet Physics Layer */}
              <canvas ref={canvasRef} className="absolute inset-0" />

              {/* Overlay Callout Badge */}
              <div className="absolute bottom-4 left-4 z-20 bg-black/80 backdrop-blur-md border border-white/15 p-3 rounded-xl max-w-xs">
                <div className="text-[11px] font-mono-tech text-[#ff1e27] font-semibold mb-0.5">
                  LOTUS EFFECT OBSERVED
                </div>
                <div className="text-xs text-white/80 font-light">
                  Water molecules form perfect spheres that roll off at 15° vehicle inclines, carrying dust and dirt particles away effortlessly.
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Coating Layer Anatomy & Specs */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-panel p-6 rounded-2xl border border-white/10">
              <h3 className="font-display font-bold text-xl text-white mb-2 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#ff1e27]" />
                Molecular Layer Architecture
              </h3>
              <p className="text-xs sm:text-sm text-white/70 font-light mb-6">
                Unlike organic carnauba waxes that melt off under high engine bay heat in 3 weeks, DRIP Ceramic crystallizes into an inorganic quartz matrix:
              </p>

              {/* Layer Stack Visualization */}
              <div className="space-y-3 font-mono-tech text-xs">
                {/* Layer 4: Hydrophobic Fluorocarbon Topcoat */}
                <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-950/40 to-blue-900/20 border border-cyan-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[11px]">
                      04
                    </span>
                    <div>
                      <div className="text-white font-semibold">Hydrophobic Fluorocarbon Cap</div>
                      <div className="text-[10px] text-white/50">Self-cleaning water repulsion (115° Angle)</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-cyan-400 font-bold">TOP SHIELD</span>
                </div>

                {/* Layer 3: 10H High-Hardness Quartz Matrix */}
                <div className="p-3 rounded-xl bg-gradient-to-r from-red-950/40 to-rose-900/20 border border-[#ff1e27]/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#ff1e27]/20 text-[#ff1e27] flex items-center justify-center font-bold text-[11px]">
                      03
                    </span>
                    <div>
                      <div className="text-white font-semibold">10H SiO2 / SiC Crystal Armor</div>
                      <div className="text-[10px] text-white/50">Permanent scratch & chemical barrier</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-[#ff1e27] font-bold">10H CERT</span>
                </div>

                {/* Layer 2: Primer Covalent Anchor */}
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-white/10 text-white/80 flex items-center justify-center font-bold text-[11px]">
                      02
                    </span>
                    <div>
                      <div className="text-white font-semibold">Nanotechnology Covalent Primer</div>
                      <div className="text-[10px] text-white/50">Fuses micro-pores of clear coat</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-white/40">BONDING</span>
                </div>

                {/* Layer 1: Factory Clear Coat */}
                <div className="p-3 rounded-xl bg-stone-900/40 border border-white/5 flex items-center justify-between opacity-70">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-white/5 text-white/60 flex items-center justify-center font-bold text-[11px]">
                      01
                    </span>
                    <div>
                      <div className="text-white/80 font-semibold">Automotive OEM Clear Coat</div>
                      <div className="text-[10px] text-white/40">Leveled via stage 2 paint correction</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-white/30">SUBSTRATE</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={onBookCeramic}
                className="w-full mt-6 py-3 rounded-xl bg-[#ff1e27] hover:bg-[#e0161f] text-white text-xs font-mono-tech uppercase tracking-wider font-bold transition-all shadow-[0_0_20px_rgba(255,30,39,0.5)] flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>BOOK CERAMIC COATING PACKAGE</span>
              </button>
            </div>
          </div>
        </div>

        {/* 6 Core Ceramic Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Droplets,
              title: "Extreme Hydrophobic Contact",
              desc: "115° surface tension creates tight circular water beads that slide off under gentle air currents or acceleration.",
              stat: "115° Lotus Effect"
            },
            {
              icon: Shield,
              title: "10H Pencil Hardness Rating",
              desc: "Highest verified mineral hardness scale. Significantly mitigates micro-marring and wash-induced swirl damage.",
              stat: "10H Diamond Cert"
            },
            {
              icon: Sun,
              title: "UV Oxidation & Heat Shield",
              desc: "Withstands ambient temperatures up to 1,200°F. Protects paint pigments from tropical UV fading and chalking.",
              stat: "1200°F Thermal Cap"
            },
            {
              icon: Zap,
              title: "Chemical & Acid Immunity",
              desc: "Guards against acidic bird droppings, tree sap, industrial fallout, and road de-icers across pH 2 through pH 13.",
              stat: "pH 2 - pH 13 Safe"
            },
            {
              icon: Sparkles,
              title: "Mirror Wet Candy Gloss",
              desc: "Enriches depth and metallic flake pop, achieving an optical gloss reading of 98+ GU on the digital gloss meter.",
              stat: "+45% Depth Gain"
            },
            {
              icon: Flame,
              title: "Self-Cleaning Antistatic Matrix",
              desc: "Brake dust, mud, and road film struggle to adhere to the ultra-slick quartz surface, cutting wash times by 70%.",
              stat: "70% Faster Washes"
            }
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#0e0e13] border border-white/10 hover:border-[#ff1e27]/40 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-[#ff1e27]/10 border border-[#ff1e27]/30 flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-[#ff1e27]" />
              </div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-display font-bold text-base text-white">{item.title}</h4>
                <span className="text-[10px] font-mono-tech text-[#ff1e27] font-bold bg-[#ff1e27]/10 px-2 py-0.5 rounded">
                  {item.stat}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
