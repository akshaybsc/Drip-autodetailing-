import React, { useState, useEffect, useRef } from 'react';
import { Droplets, Shield, Sparkles, Zap, ShieldCheck, ArrowRight, Play, RefreshCw } from 'lucide-react';

export default function WaterEffect({ onBookCeramic }) {
  const canvasRef = useRef(null);
  const [dropletMode, setDropletMode] = useState('mist'); // 'mist', 'stream', 'deluge'
  const [dropletCountDisplay, setDropletCountDisplay] = useState(65);

  // Hydrophobic interactive water physics simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (canvas.parentElement) {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    // Physical water droplets with high contact angle (110°+)
    const droplets = [];
    const baseCount = dropletMode === 'deluge' ? 120 : dropletMode === 'stream' ? 80 : 50;

    for (let i = 0; i < baseCount; i++) {
      droplets.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 5 + 3,
        vx: (Math.random() - 0.5) * 0.5,
        vy: Math.random() * 2.8 + 1.2,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.05 + 0.02,
        opacity: Math.random() * 0.3 + 0.7
      });
    }

    // Interactive pointer droplet spawner
    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (droplets.length < 160) {
        for (let i = 0; i < 3; i++) {
          droplets.push({
            x: x + (Math.random() - 0.5) * 35,
            y: y + (Math.random() - 0.5) * 35,
            radius: Math.random() * 6 + 4,
            vx: (Math.random() - 0.5) * 3,
            vy: Math.random() * 3 + 2,
            wobble: Math.random() * Math.PI,
            wobbleSpeed: 0.08,
            opacity: 0.95
          });
        }
        setDropletCountDisplay(droplets.length);
      }
    };

    canvas.addEventListener('mousemove', handlePointerMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render each bead with realistic high-contact-angle spherical specular highlight
      droplets.forEach((d) => {
        d.wobble += d.wobbleSpeed;
        d.x += d.vx + Math.sin(d.wobble) * 0.4;
        d.y += d.vy;

        // Reset when rolling off the bottom edge
        if (d.y > height + 20) {
          d.y = -15;
          d.x = Math.random() * width;
          d.vy = Math.random() * 2.5 + 1.2;
        }

        ctx.save();
        ctx.globalAlpha = d.opacity;

        // Bead outer drop shadow
        ctx.beginPath();
        ctx.arc(d.x + 2, d.y + 3, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.filter = 'blur(2px)';
        ctx.fill();
        ctx.filter = 'none';

        // Hydrophobic bead body (refractive liquid gradient)
        const radGrad = ctx.createRadialGradient(
          d.x - d.radius * 0.35,
          d.y - d.radius * 0.35,
          d.radius * 0.1,
          d.x,
          d.y,
          d.radius
        );
        radGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        radGrad.addColorStop(0.35, 'rgba(230, 245, 255, 0.6)');
        radGrad.addColorStop(0.7, 'rgba(100, 180, 255, 0.25)');
        radGrad.addColorStop(1, 'rgba(20, 30, 45, 0.5)');

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = radGrad;
        ctx.fill();

        // High-tension edge rim
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Pinpoint specular sparkle (studio light reflection)
        ctx.beginPath();
        ctx.arc(d.x - d.radius * 0.4, d.y - d.radius * 0.4, d.radius * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [dropletMode]);

  return (
    <section id="hydrophobic" className="relative py-28 bg-[#040404] overflow-hidden select-none">
      {/* Studio Ceiling Light Beam */}
      <div className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D10A24]/15 border border-[#D10A24]/50 text-[#D10A24] font-mono-tech text-xs uppercase tracking-wider mb-4 shadow-[0_0_20px_rgba(209,10,36,0.35)]">
            <Droplets className="w-3.5 h-3.5" />
            <span>MOLECULAR CERAMIC HYDROPHOBICS</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            WATER CAN'T
            <br />
            <span className="text-red-metallic">STAY HERE.</span>
          </h2>
          
          <p className="font-sans text-base sm:text-lg text-neutral-300 max-w-2xl mt-4 leading-relaxed">
            Witness true 110°+ spherical water contact angles. When water hits our ceramic shield, it beads into perfect spheres and rolls off instantaneously, lifting away dirt and preventing unsightly water spots.
          </p>
        </div>

        {/* Visual Macro Simulation Stage & Explanatory Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: High-Definition Interactive Macro Surface */}
          <div className="lg:col-span-7 relative h-[450px] sm:h-[520px] rounded-3xl overflow-hidden border border-white/20 bg-[#070709] shadow-deep-studio group">
            {/* Macro Close-Up Photograph of Glossy Red Car Paint with Reflected Studio Softbox */}
            <img
              src="/images/hydrophobic-red-hood.jpg"
              alt="Macro Glossy Red Car Paint Surface with Water Beads"
              className="w-full h-full object-cover object-center filter contrast-125 brightness-105 saturate-120 group-hover:scale-105 transition-transform duration-1000"
            />

            {/* Glossy liquid clearcoat sheen overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-white/10 pointer-events-none" />

            {/* Interactive Physics Canvas for Water Beading and Roll-off */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full cursor-crosshair z-10"
              title="Move cursor over paint to spawn and bead water droplets"
            />

            {/* Interactive HUD Overlay */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-xs font-mono-tech">
              <span className="w-2 h-2 rounded-full bg-[#D10A24] animate-ping" />
              <span className="text-white">SURFACE TENSION: 114° CONTACT ANGLE</span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between bg-black/80 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/15 text-xs font-mono-tech">
              <span className="text-[#A5A5A5]">
                INTERACTIVE CANVAS &bull; MOVE CURSOR TO TEST BEADING
              </span>
              <div className="flex items-center gap-2">
                {['mist', 'stream', 'deluge'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setDropletMode(mode)}
                    className={`px-2.5 py-1 rounded text-[11px] uppercase transition-all ${
                      dropletMode === mode
                        ? 'bg-[#D10A24] text-white font-bold'
                        : 'bg-white/10 text-white/70 hover:text-white'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Premium Explanatory Text Panel (4 Core Pillars) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* 1. Hydrophobic Effect */}
            <div className="p-5 rounded-xl bg-[#121214] border border-white/10 hover:border-[#D10A24]/50 transition-all duration-300">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-[#D10A24]/15 border border-[#D10A24]/30 flex items-center justify-center text-[#D10A24]">
                  <Droplets className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">
                  Hydrophobic Effect
                </h3>
              </div>
              <p className="font-sans text-sm text-[#A5A5A5] leading-relaxed">
                Repels water violently with a 110°+ contact angle. Liquid gathers into high-surface-tension spheres that immediately roll off the paint.
              </p>
            </div>

            {/* 2. Enhanced Gloss */}
            <div className="p-5 rounded-xl bg-[#121214] border border-white/10 hover:border-[#D10A24]/50 transition-all duration-300">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-[#D10A24]/15 border border-[#D10A24]/30 flex items-center justify-center text-[#D10A24]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">
                  Enhanced Gloss
                </h3>
              </div>
              <p className="font-sans text-sm text-[#A5A5A5] leading-relaxed">
                Nanoscopic silicon dioxide particles fill micro-pores in the clear coat, producing a candy-wet mirror reflection with unmatched optical clarity.
              </p>
            </div>

            {/* 3. Easier Cleaning */}
            <div className="p-5 rounded-xl bg-[#121214] border border-white/10 hover:border-[#D10A24]/50 transition-all duration-300">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-[#D10A24]/15 border border-[#D10A24]/30 flex items-center justify-center text-[#D10A24]">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">
                  Easier Cleaning
                </h3>
              </div>
              <p className="font-sans text-sm text-[#A5A5A5] leading-relaxed">
                Self-cleaning lotus leaf dynamics mean dirt, brake dust, and bug splatters cannot bond chemically, washing away with a simple touchless rinse.
              </p>
            </div>

            {/* 4. Additional Surface Protection */}
            <div className="p-5 rounded-xl bg-[#121214] border border-white/10 hover:border-[#D10A24]/50 transition-all duration-300">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-[#D10A24]/15 border border-[#D10A24]/30 flex items-center justify-center text-[#D10A24]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">
                  Additional Surface Protection
                </h3>
              </div>
              <p className="font-sans text-sm text-[#A5A5A5] leading-relaxed">
                10H hardness covalent armor defends against acidic bird droppings, harsh UV radiation, tree sap etching, and harsh winter road de-icers.
              </p>
            </div>

            {/* Action CTA */}
            <button
              onClick={onBookCeramic}
              className="mt-2 w-full py-3.5 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs tracking-wider uppercase font-bold transition-all shadow-[0_0_25px_rgba(209,10,36,0.6)] flex items-center justify-center gap-2 group"
            >
              <span>EXPERIENCE CERAMIC ARMOR</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
