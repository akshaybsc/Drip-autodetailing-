import React, { useState, useEffect, useRef } from 'react';
import { Sliders, Sparkles, Play, Pause, RotateCcw, ArrowRight, ShieldCheck, Gauge, Layers, Eye, Car } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PaintCorrection({ onBookCorrection }) {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const [sliderPos, setSliderPos] = useState(50); // 0 to 100%
  const [isDragging, setIsDragging] = useState(false);
  const [swirlCounter, setSwirlCounter] = useState(3386);
  const [isCleanMotionActive, setIsCleanMotionActive] = useState(true);
  const [selectedM3Panel, setSelectedM3Panel] = useState('hood'); // 'hood', 'carbon-roof', 'fenders', 'laserlights'

  const motionAnimRef = useRef(null);
  const motionDirectionRef = useRef(1); // 1 = forward, -1 = backward

  // BMW M3 Sport Detail Panels
  const m3Panels = {
    hood: {
      name: "M Power Sculpted Bonnet",
      desc: "Twin aggressive cooling channels and BMW M emblem surround corrected to zero wash marring.",
      paintDepth: "125 µm ➔ 122 µm",
      gloss: "99.4 GU (Wet Candy)",
      imageAfter: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1600&auto=format&fit=crop",
      swirlStart: 3386
    },
    'carbon-roof': {
      name: "M Carbon Fiber Dual-Strake Roof",
      desc: "Delicate exposed carbon fiber resin leveled without heat build-up using micro-abrasive foam pads.",
      paintDepth: "Resin Layer Leveling",
      gloss: "98.9 GU (Glass Fiber)",
      imageAfter: "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1600&auto=format&fit=crop",
      swirlStart: 2840
    },
    fenders: {
      name: "Aggressive Flared Wheel Arches",
      desc: "Removal of high-velocity track gravel rash and dealership rotary buffer trails on flared quarters.",
      paintDepth: "128 µm ➔ 125 µm",
      gloss: "99.2 GU (Reflective)",
      imageAfter: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1600&auto=format&fit=crop",
      swirlStart: 3120
    },
    laserlights: {
      name: "BMW Laserlight Polycarbonate Lenses",
      desc: "Multi-stage optical polish eliminating stone-pitting and UV yellowing on icon daytime running lights.",
      paintDepth: "Polycarbonate Clarified",
      gloss: "100% Transparency",
      imageAfter: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?q=80&w=1600&auto=format&fit=crop",
      swirlStart: 1850
    }
  };

  const currentPanel = m3Panels[selectedM3Panel];

  // Update defect counter dynamically based on slider position (100% clean = 0 defects, 0% clean = swirlStart)
  useEffect(() => {
    const remaining = Math.round(currentPanel.swirlStart * (1 - sliderPos / 100));
    setSwirlCounter(remaining);
  }, [sliderPos, currentPanel]);

  // Clean Motion Engine: Smooth automated back-and-forth scanning motion
  useEffect(() => {
    if (!isCleanMotionActive) {
      if (motionAnimRef.current) cancelAnimationFrame(motionAnimRef.current);
      return;
    }

    let lastTime = performance.now();
    const speed = 0.035; // Smooth sweeping rate

    const loop = (time) => {
      const delta = time - lastTime;
      lastTime = time;

      setSliderPos((prev) => {
        let next = prev + motionDirectionRef.current * speed * delta;
        if (next >= 98) {
          next = 98;
          motionDirectionRef.current = -1; // Sweep back
        } else if (next <= 2) {
          next = 2;
          motionDirectionRef.current = 1; // Sweep forward
        }
        return next;
      });

      motionAnimRef.current = requestAnimationFrame(loop);
    };

    motionAnimRef.current = requestAnimationFrame(loop);

    return () => {
      if (motionAnimRef.current) cancelAnimationFrame(motionAnimRef.current);
    };
  }, [isCleanMotionActive]);

  // Pause clean motion when user manually interacts
  const handlePointerDown = () => {
    setIsDragging(true);
    setIsCleanMotionActive(false);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handlePointerMove = (e) => {
    if (!isDragging && e.type !== 'touchmove') return;
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  return (
    <section
      ref={sectionRef}
      id="paint-correction"
      className="relative py-28 bg-[#080808] text-white overflow-hidden select-none"
    >
      {/* Studio Inspection Beam Graphic */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D10A24]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D10A24]/10 border border-[#D10A24]/30 text-[#D10A24] font-mono-tech text-xs uppercase tracking-wider mb-4">
              <Car className="w-3.5 h-3.5" />
              <span>BMW M3 SPORT COMPETITION &bull; FULL CONCOURS DETAIL</span>
            </div>

            <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95]">
              BEFORE & AFTER
              <br />
              <span className="text-red-metallic">CLEAN MOTION.</span>
            </h2>

            <p className="font-sans text-base sm:text-lg text-[#A5A5A5] max-w-2xl mt-4 leading-relaxed">
              Experience the automated laser Clean Motion scan across this <strong className="text-white">BMW M3 Sport Competition</strong>. Watch surgical two-stage rotary compounding erase wash marring and buffer holograms down to zero defects in real-time.
            </p>
          </div>

          {/* Large Live Defect Counter Display & Clean Motion Control */}
          <div className="lg:col-span-4 bg-[#121214] border border-white/15 rounded-2xl p-6 flex flex-col items-start lg:items-end justify-between shadow-xl">
            <div className="flex items-center justify-between w-full lg:justify-end gap-3 mb-2">
              <span className="font-mono-tech text-xs text-[#A5A5A5] uppercase tracking-widest">
                CLEAN MOTION DEFECT CLEARANCE
              </span>
              <button
                onClick={() => setIsCleanMotionActive(!isCleanMotionActive)}
                className={`px-3 py-1 rounded-full text-xs font-mono-tech flex items-center gap-1.5 transition-all ${
                  isCleanMotionActive
                    ? 'bg-[#D10A24] text-white shadow-[0_0_15px_rgba(209,10,36,0.6)] font-bold'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                title="Toggle continuous Clean Motion scan"
              >
                {isCleanMotionActive ? (
                  <>
                    <Pause className="w-3 h-3 fill-white" />
                    <span>MOTION SCAN ON</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-white" />
                    <span>START MOTION</span>
                  </>
                )}
              </button>
            </div>

            <div className="font-display font-black text-5xl sm:text-6xl text-white tracking-tight my-1 flex items-baseline gap-2">
              <span className="text-[#D10A24] font-mono-tech">
                {swirlCounter.toLocaleString()}
              </span>
              <span className="text-lg font-mono-tech text-neutral-400 font-normal">
                SWIRLS
              </span>
            </div>

            <p className="font-mono-tech text-[10px] text-[#A5A5A5] text-left lg:text-right mt-1">
              *Real-time defect eradication scan on BMW M3 Sport clear coat.
            </p>
          </div>
        </div>

        {/* BMW M3 Sport Panel Inspection Selectors */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs font-mono-tech text-[#A5A5A5] uppercase tracking-wider mr-2">
            BMW M3 DETAIL ZONES:
          </span>
          {Object.entries(m3Panels).map(([key, panel]) => (
            <button
              key={key}
              onClick={() => {
                setSelectedM3Panel(key);
                setSliderPos(50);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono-tech transition-all flex items-center gap-1.5 ${
                selectedM3Panel === key
                  ? 'bg-white/20 text-white font-bold border border-[#D10A24] shadow-[0_0_15px_rgba(209,10,36,0.4)]'
                  : 'bg-white/5 text-[#A5A5A5] hover:text-white border border-white/10'
              }`}
            >
              <Sparkles className={`w-3 h-3 ${selectedM3Panel === key ? 'text-[#D10A24]' : 'text-neutral-500'}`} />
              <span>{panel.name}</span>
            </button>
          ))}
        </div>

        {/* Draggable Split-Screen Slider Comparison Stage (BMW M3 Sport) */}
        <div
          ref={containerRef}
          onMouseDown={handlePointerDown}
          onMouseUp={handlePointerUp}
          onMouseMove={handlePointerMove}
          onTouchStart={handlePointerDown}
          onTouchEnd={handlePointerUp}
          onTouchMove={handlePointerMove}
          className="relative h-[480px] sm:h-[600px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl cursor-ew-resize bg-neutral-900 group"
        >
          {/* Layer 1: AFTER (BMW M3 Sport Flawless Polished Surface) - Right Side / Background */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src={currentPanel.imageAfter}
              alt="BMW M3 Sport Competition Flawless Detail"
              className="w-full h-full object-cover object-center filter contrast-115 brightness-105"
            />
            {/* Mirror wet gloss clearcoat finish */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
            
            {/* After Tag */}
            <div className="absolute bottom-6 right-6 z-20 px-4 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/20 text-xs font-mono-tech font-bold text-white flex items-center gap-2 shadow-2xl">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>AFTER: BMW M3 JEWELED MIRROR (0 SWIRLS)</span>
            </div>
          </div>

          {/* Layer 2: BEFORE (BMW M3 Sport Swirl-Scratched Surface) - Left Side / Clipped */}
          <div
            className="absolute inset-0 h-full overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <div className="relative w-[100vw] max-w-[1280px] h-full">
              <img
                src={currentPanel.imageAfter}
                alt="BMW M3 Sport Swirl-Marred Surface"
                className="w-full h-full object-cover object-center filter contrast-90 brightness-75 hue-rotate-15"
              />

              {/* High-Resolution Inspection Light Swirl Scratches Overlay */}
              <div
                className="absolute inset-0 mix-blend-screen opacity-80 pointer-events-none"
                style={{
                  backgroundImage: `
                    radial-gradient(circle at 40% 40%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.4) 15%, transparent 35%),
                    radial-gradient(circle at 65% 60%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.3) 20%, transparent 40%)
                  `
                }}
              />
              
              {/* Circular spiderweb hologram scratch simulation pattern */}
              <svg className="absolute inset-0 w-full h-full opacity-55 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40%" cy="40%" r="60" stroke="white" strokeWidth="1.2" fill="none" strokeDasharray="5 2" />
                <circle cx="40%" cy="40%" r="110" stroke="white" strokeWidth="0.9" fill="none" strokeDasharray="3 3" />
                <circle cx="40%" cy="40%" r="170" stroke="white" strokeWidth="0.7" fill="none" strokeDasharray="2 4" />
                <circle cx="65%" cy="60%" r="85" stroke="white" strokeWidth="0.9" fill="none" strokeDasharray="4 3" />
                <circle cx="65%" cy="60%" r="140" stroke="white" strokeWidth="0.6" fill="none" strokeDasharray="3 5" />
              </svg>

              {/* Before Tag */}
              <div className="absolute bottom-6 left-6 z-20 px-4 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/20 text-xs font-mono-tech font-bold text-neutral-300 flex items-center gap-2 shadow-2xl">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D10A24] animate-ping" />
                <span>BEFORE: FACTORY BUFFER TRAILS & MARRING ({currentPanel.swirlStart.toLocaleString()} DEFECTS)</span>
              </div>
            </div>
          </div>

          {/* Draggable Divider Handle with Red Laser Line */}
          <div
            className="absolute top-0 bottom-0 z-30 flex items-center justify-center pointer-events-none"
            style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
          >
            {/* Red Laser Scanning Line */}
            <div className="w-[3px] h-full bg-[#D10A24] shadow-[0_0_15px_#D10A24,0_0_35px_#D10A24]" />

            {/* Circular Handle Pill */}
            <div className="absolute w-12 h-12 rounded-full bg-[#121214] border-2 border-[#D10A24] flex items-center justify-center shadow-[0_0_25px_rgba(209,10,36,0.9)] cursor-ew-resize pointer-events-auto hover:scale-110 active:scale-95 transition-transform">
              <Sliders className="w-5 h-5 text-white" />
            </div>
          </div>

          {/* Clean Motion Active Status Badge in Top Left */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs font-mono-tech">
            <span className={`w-2 h-2 rounded-full ${isCleanMotionActive ? 'bg-emerald-400 animate-ping' : 'bg-neutral-500'}`} />
            <span>CLEAN MOTION SCAN: {isCleanMotionActive ? 'ACTIVE' : 'MANUAL DRAG'}</span>
          </div>

          {/* Panel Identifier in Top Right */}
          <div className="absolute top-4 right-4 z-20 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs font-mono-tech text-white">
            BMW M3: <strong className="text-[#D10A24]">{currentPanel.name}</strong>
          </div>
        </div>

        {/* Bottom Full Detail Specifications & Booking Action */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6 p-6 rounded-2xl bg-[#121214] border border-white/10 shadow-xl items-center">
          <div>
            <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block">
              BMW M3 SPECIFICATION
            </span>
            <h4 className="font-display font-bold text-base text-white mt-0.5">
              BMW M3 Competition (G80)
            </h4>
            <span className="text-xs font-mono-tech text-[#D10A24]">
              Isle of Man Green Metallic &bull; Carbon Pack
            </span>
          </div>

          <div className="border-l-0 md:border-l border-white/10 md:pl-4">
            <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block">
              PAINT THICKNESS METROLOGY
            </span>
            <div className="font-mono-tech text-sm font-semibold text-white mt-0.5">
              {currentPanel.paintDepth}
            </div>
            <span className="text-[11px] font-mono-tech text-emerald-400">
              Safe 3 µm Precision Cut Preservation
            </span>
          </div>

          <div className="border-l-0 md:border-l border-white/10 md:pl-4">
            <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block">
              OPTICAL GLOSS INDEX
            </span>
            <div className="font-mono-tech text-sm font-semibold text-[#D10A24] mt-0.5">
              {currentPanel.gloss}
            </div>
            <span className="text-[11px] font-mono-tech text-[#A5A5A5]">
              99.2% Defect Elimination Rate
            </span>
          </div>

          <div className="flex items-center justify-end">
            <button
              onClick={() => onBookCorrection && onBookCorrection({
                id: 'paint-correction',
                title: 'BMW M3 Sport Concours Paint Correction',
                vehicleType: 'BMW M3 Sport Competition',
                estimatedPrice: 790
              })}
              className="w-full md:w-auto px-6 py-3 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs tracking-wider uppercase font-bold transition-all shadow-[0_0_20px_rgba(209,10,36,0.6)] flex items-center justify-center gap-2 group whitespace-nowrap"
            >
              <span>BOOK BMW M3 DETAIL</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
