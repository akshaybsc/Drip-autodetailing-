import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Shield, Droplets, Flame, ArrowRight, CheckCircle2, RotateCcw, Play, Pause, Zap, Clock, Repeat } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function CarTransformation({ onBookService }) {
  const sectionRef = useRef(null);
  const pinContainerRef = useRef(null);
  const canvasRef = useRef(null);

  // Exact 6 sequential stages requested: dirty -> foam -> rinse -> clean -> polish -> reveal
  const frames = [
    {
      frameIndex: 0,
      stageKey: "dirty",
      title: "DIRTY VEHICLE",
      subtitle: "Stage 01 — Road Contamination & Fallout",
      description: "Severe road film, embedded iron brake dust, mud splatter, and environmental fallout masking the lines of the exotic machine.",
      stats: { swirls: "78% Defect Density", gloss: "38 GU (Dull)", water: "Flat Sheeting / 0° Angle" },
      colorClass: "text-amber-500",
      filterStyle: "brightness(0.7) contrast(0.85) sepia(0.35)",
      overlayText: "DIRTY: HEAVY CONTAMINATION & MUD"
    },
    {
      frameIndex: 1,
      stageKey: "foam",
      title: "FOAM WASH",
      subtitle: "Stage 02 — High-Density Snow Foam Encapsulation",
      description: "Thick blanket of active pH-neutral snow foam softening grit and lifting micro-contaminants before any mitt contacts the paint.",
      stats: { swirls: "Lubricated Barrier", gloss: "45 GU (Foam Blanket)", water: "Foam Suspension" },
      colorClass: "text-sky-300",
      filterStyle: "brightness(1.15) contrast(0.8) hue-rotate(180deg)",
      overlayText: "FOAM: ACTIVE pH-NEUTRAL FOAM BLANKET"
    },
    {
      frameIndex: 2,
      stageKey: "rinse",
      title: "WATER RINSE",
      subtitle: "Stage 03 — 0-PPM Deionized Water Cascade",
      description: "High-pressure filtered streams sweep away the foam and lifted particulates without leaving a single mineral watermark.",
      stats: { swirls: "Decontaminated", gloss: "62 GU (Clean Base)", water: "High-Pressure Rinse" },
      colorClass: "text-blue-400",
      filterStyle: "brightness(0.95) contrast(1.1) hue-rotate(200deg)",
      overlayText: "RINSE: ZERO-MINERAL DEIONIZED RINSE"
    },
    {
      frameIndex: 3,
      stageKey: "clean",
      title: "CLEAN VEHICLE",
      subtitle: "Stage 04 — Decontaminated & Chemically Bare",
      description: "Surface stripped of old waxes and traffic film. The naked clear coat is clinically prepped for precision machine correction.",
      stats: { swirls: "Defects Exposed", gloss: "72 GU (Clean)", water: "Slow Uniform Sheeting" },
      colorClass: "text-emerald-400",
      filterStyle: "brightness(1.0) contrast(1.05)",
      overlayText: "CLEAN: DECONTAMINATED CLEAR COAT"
    },
    {
      frameIndex: 4,
      stageKey: "polish",
      title: "PAINT POLISHING",
      subtitle: "Stage 05 — Two-Stage Rotary Micro-Correction",
      description: "Under 5000K daylight LED inspection arrays, master craftsmen level micro-scratches and spiderwebs to reveal mirror clarity.",
      stats: { swirls: "98% Swirls Eliminated", gloss: "89 GU (Mirror Finish)", water: "Optical Reflection" },
      colorClass: "text-red-400",
      filterStyle: "brightness(1.08) contrast(1.2) saturate(1.15)",
      overlayText: "POLISH: PRECISION JEWELING & SWIRL CLEARANCE"
    },
    {
      frameIndex: 5,
      stageKey: "reveal",
      title: "FINAL REVEAL",
      subtitle: "Stage 06 — 10H Ceramic Liquid Candy Armor",
      description: "The completed masterpiece: liquid-wet reflection, permanent hydrophobic defense, and flawless red metallic depth.",
      stats: { swirls: "0 Swirls (Flawless)", gloss: "99.8 GU (Showroom)", water: "115° Ultra-Beading" },
      colorClass: "text-[#D10A24]",
      filterStyle: "brightness(1.12) contrast(1.3) saturate(1.25)",
      overlayText: "REVEAL: EVERY DETAIL MATTERS."
    }
  ];

  const [activeFrame, setActiveFrame] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [is3sPlaying, setIs3sPlaying] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0); // 0 to 3.0 seconds
  const [isLooping, setIsLooping] = useState(false);
  const animIntervalRef = useRef(null);

  // Exact 3-second rapid automated transformation sequence:
  // 0.0s - 0.5s: Dirty
  // 0.5s - 1.0s: Foam
  // 1.0s - 1.5s: Rinse
  // 1.5s - 2.0s: Clean
  // 2.0s - 2.5s: Polish
  // 2.5s - 3.0s: Reveal
  const start3SecondAnimation = (loopMode = false) => {
    if (animIntervalRef.current) clearInterval(animIntervalRef.current);
    setIs3sPlaying(true);
    setActiveFrame(0);
    setElapsedTime(0);
    setScrollProgress(0);

    const startTime = Date.now();
    const totalDuration = 3000; // 3 seconds exact

    animIntervalRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / totalDuration);
      
      setElapsedTime(Math.min(3.0, elapsed / 1000));
      setScrollProgress(progress);

      // Exact 3-second distribution: 0.5s per stage
      const currentIdx = Math.min(5, Math.floor(progress * 6));
      setActiveFrame(currentIdx);

      if (elapsed >= totalDuration) {
        if (loopMode || isLooping) {
          // Restart for continuous 3-second cycle
          start3SecondAnimation(true);
        } else {
          clearInterval(animIntervalRef.current);
          animIntervalRef.current = null;
          setIs3sPlaying(false);
          setActiveFrame(5);
          setScrollProgress(1);
          setElapsedTime(3.0);
        }
      }
    }, 25); // 40fps high-rate smooth timer
  };

  const stop3SecondAnimation = () => {
    if (animIntervalRef.current) {
      clearInterval(animIntervalRef.current);
      animIntervalRef.current = null;
    }
    setIs3sPlaying(false);
  };

  // Setup fast pinned GSAP ScrollTrigger (Fast 100% scroll distance with tight 0.25 scrub)
  useEffect(() => {
    const trigger = sectionRef.current;
    const pinTarget = pinContainerRef.current;
    if (!trigger || !pinTarget) return;

    const st = ScrollTrigger.create({
      trigger: trigger,
      start: 'top top',
      end: '+=100%', // Super fast scroll distance
      pin: pinTarget,
      pinSpacing: true,
      scrub: 0.25, // Snappy scrub response
      onEnter: () => {
        // Automatically start the fast 3-second transformation upon entering
        start3SecondAnimation(false);
      },
      onUpdate: (self) => {
        // When user scrolls, update the frame accordingly if 3s animation is paused
        if (!is3sPlaying) {
          const p = self.progress;
          setScrollProgress(p);
          const idx = Math.min(5, Math.floor(p * 6));
          setActiveFrame(idx);
          setElapsedTime(p * 3.0);
        }
      }
    });

    return () => {
      st.kill();
      if (animIntervalRef.current) clearInterval(animIntervalRef.current);
    };
  }, [isLooping]);

  // HTML5 Canvas for dynamic particle layers (mud, foam bubbles, water cascades, polish gleams)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const onResize = () => {
      if (canvas.parentElement) {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
      }
    };
    window.addEventListener('resize', onResize);

    const particles = [];
    const count = 40;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3 + 1,
        vy: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 1.5,
        alpha: Math.random() * 0.7 + 0.3
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Frame 0: Mud & Dust particles (Dirty)
      if (activeFrame === 0) {
        ctx.fillStyle = 'rgba(110, 80, 45, 0.45)';
        particles.forEach((p) => {
          p.y += p.vy * 0.5;
          if (p.y > height) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 1.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      // Frame 1: Snow Foam bubbles (Foam)
      else if (activeFrame === 1) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        particles.forEach((p) => {
          p.y += p.vy * 0.9;
          p.x += Math.sin(p.y * 0.05) * 0.6;
          if (p.y > height) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      // Frame 2: Water cascade streams (Rinse)
      else if (activeFrame === 2) {
        ctx.strokeStyle = 'rgba(120, 200, 255, 0.7)';
        ctx.lineWidth = 1.5;
        particles.forEach((p) => {
          p.y += p.vy * 4;
          if (p.y > height) p.y = 0;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 2, p.y + 20);
          ctx.stroke();
        });
      }
      // Frame 4 & 5: Polishing laser & specular sparkles (Polish & Reveal)
      else if (activeFrame >= 4) {
        ctx.fillStyle = activeFrame === 5 ? 'rgba(255, 255, 255, 0.95)' : 'rgba(209, 10, 36, 0.85)';
        particles.slice(0, 20).forEach((p) => {
          p.alpha += (Math.random() - 0.5) * 0.15;
          p.alpha = Math.max(0.1, Math.min(1, p.alpha));
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 1.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1.0;
        });
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [activeFrame]);

  const current = frames[activeFrame];

  return (
    <section
      ref={sectionRef}
      id="transformation"
      className="relative bg-[#080808] text-white overflow-hidden select-none"
    >
      {/* Pinned Viewport Container */}
      <div
        ref={pinContainerRef}
        className="w-full h-screen flex flex-col justify-between py-4 px-4 sm:px-8 max-w-7xl mx-auto relative z-10"
      >
        {/* Top Header & 3-Second Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D10A24] animate-ping" />
              <span className="font-mono-tech text-xs tracking-[0.25em] text-[#D10A24] uppercase font-bold">
                FAST 3-SECOND TRANSFORMATION
              </span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white mt-1">
              {current.title}
            </h2>
          </div>

          {/* 3-Second Action Buttons & Sequence Steps */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Play/Pause 3s Transformation */}
            <button
              onClick={is3sPlaying ? stop3SecondAnimation : () => start3SecondAnimation(isLooping)}
              className="px-4 py-2 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs font-bold tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(209,10,36,0.6)] flex items-center gap-2"
              title="Trigger fast 3-second transformation: dirty -> foam -> rinse -> clean -> polish -> reveal"
            >
              {is3sPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-white" />
                  <span>PAUSE ({elapsedTime.toFixed(1)}s / 3.0s)</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>PLAY 3S TRANSFORMATION</span>
                </>
              )}
            </button>

            {/* Loop Toggle */}
            <button
              onClick={() => {
                const newLoop = !isLooping;
                setIsLooping(newLoop);
                if (newLoop && !is3sPlaying) {
                  start3SecondAnimation(true);
                }
              }}
              className={`p-2 rounded-full border transition-all text-xs font-mono-tech flex items-center gap-1.5 ${
                isLooping
                  ? 'bg-white/20 border-[#D10A24] text-white shadow-[0_0_15px_rgba(209,10,36,0.5)]'
                  : 'bg-white/5 border-white/10 text-[#A5A5A5] hover:text-white'
              }`}
              title="Toggle continuous 3-second cycle loop"
            >
              <Repeat className={`w-3.5 h-3.5 ${isLooping ? 'text-[#D10A24]' : ''}`} />
              <span className="hidden sm:inline">{isLooping ? 'LOOP ON' : 'LOOP'}</span>
            </button>

            {/* Stage Quick Selection Buttons: Dirty -> Foam -> Rinse -> Clean -> Polish -> Reveal */}
            <div className="flex items-center gap-1">
              {frames.map((f, i) => (
                <button
                  key={f.frameIndex}
                  onClick={() => {
                    stop3SecondAnimation();
                    setActiveFrame(i);
                    setScrollProgress(i / 5);
                    setElapsedTime((i / 5) * 3.0);
                  }}
                  className={`px-2 py-1.5 rounded-lg text-xs font-mono-tech uppercase transition-all ${
                    activeFrame === i
                      ? 'bg-white/20 text-white font-bold border border-[#D10A24]'
                      : 'bg-white/5 text-[#A5A5A5] hover:text-white border border-white/10'
                  }`}
                >
                  <span>{f.stageKey}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Central Stage: Locked Viewport Luxury Sports Car with Matched Perspective */}
        <div className="relative flex-1 my-3 rounded-2xl overflow-hidden border border-white/10 bg-[#0d0d10] flex items-center justify-center">
          {/* Base Vehicle with Consistent Position across all 6 frames */}
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=2200&auto=format&fit=crop"
              alt="Consistent Transformation Vehicle"
              className="w-full h-full object-cover object-center transition-all duration-200"
              style={{
                filter: current.filterStyle
              }}
            />

            {/* Stage 0: DIRTY - Mud / Dust Splatter Overlay */}
            {activeFrame === 0 && (
              <div className="absolute inset-0 bg-[#352514]/45 mix-blend-multiply pointer-events-none" />
            )}

            {/* Stage 1: FOAM - Dense Snow Foam Blanket Layer */}
            {activeFrame === 1 && (
              <div className="absolute inset-0 bg-white/65 mix-blend-screen pointer-events-none backdrop-blur-[0.5px]" />
            )}

            {/* Stage 2: RINSE - Water Cascade Rinse Layer */}
            {activeFrame === 2 && (
              <div className="absolute inset-0 bg-blue-500/25 mix-blend-overlay pointer-events-none animate-pulse" />
            )}

            {/* Stage 3: CLEAN - Bare Decontaminated Clear Coat (no heavy filter) */}

            {/* Stage 4: POLISH - Laser Polishing Scanning Sweep */}
            {activeFrame === 4 && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="w-1.5 h-full bg-[#D10A24] shadow-[0_0_20px_#D10A24,0_0_40px_#D10A24] animate-laser-sweep" />
              </div>
            )}

            {/* Stage 5: REVEAL - Final Reveal Banner: "EVERY DETAIL MATTERS." */}
            {activeFrame === 5 && (
              <div className="absolute inset-x-0 bottom-12 flex flex-col items-center justify-center pointer-events-none z-20 animate-in fade-in zoom-in-95 duration-400">
                <span className="font-mono-tech text-xs tracking-[0.4em] text-[#D10A24] uppercase font-bold mb-2">
                  CONCOURS D'ELEGANCE PERFECTION
                </span>
                <h3 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white text-center drop-shadow-[0_0_35px_rgba(209,10,36,0.8)]">
                  EVERY DETAIL MATTERS.
                </h3>
              </div>
            )}

            {/* HTML5 Canvas overlay for real-time physics particles */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
            />

            {/* Stage Tag Overlay in Corner */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 font-mono-tech text-xs text-[#FFFFFF]">
              <span className="w-2 h-2 rounded-full bg-[#D10A24] animate-pulse" />
              <span className="uppercase font-bold tracking-wider">{current.stageKey}:</span>
              <span className="text-neutral-300">{current.title}</span>
            </div>

            {/* 3-Second Timer & Stage Indicator Pill in Top Right */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-black/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#D10A24]/40 font-mono-tech text-xs text-white">
              <Clock className="w-3.5 h-3.5 text-[#D10A24]" />
              <span className="font-bold text-[#D10A24]">{elapsedTime.toFixed(1)}s / 3.0s</span>
              <span className="text-neutral-400">({current.stageKey.toUpperCase()})</span>
            </div>

            {/* Fast 3-Second Progress Bar across top */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-white/10 z-30">
              <div
                className="h-full bg-gradient-to-r from-[#D10A24] via-red-500 to-white shadow-[0_0_15px_#D10A24] transition-all duration-75"
                style={{ width: `${(scrollProgress * 100).toFixed(1)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Diagnostics Bar & Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-[#121214] border border-white/10 rounded-xl p-3 sm:p-4">
          <div className="md:col-span-2 flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <span className="font-mono-tech text-[10px] text-[#D10A24] uppercase font-bold tracking-wider">
                STAGE 0{activeFrame + 1} &bull; {current.stageKey.toUpperCase()}
              </span>
              <span className="text-white/20">|</span>
              <span className="font-mono-tech text-[10px] text-[#A5A5A5]">
                {current.subtitle}
              </span>
            </div>
            <p className="font-sans text-xs text-neutral-200 mt-0.5 leading-relaxed line-clamp-2">
              {current.description}
            </p>
          </div>

          <div className="flex flex-col justify-center border-l-0 md:border-l border-white/10 md:pl-4">
            <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider">
              REAL-TIME TELEMETRY
            </span>
            <div className="mt-0.5 flex flex-col gap-0.5 text-xs font-mono-tech">
              <span className="text-white">Defects: <strong className="text-neutral-300">{current.stats.swirls}</strong></span>
              <span className="text-[#D10A24]">Gloss: <strong className="text-white">{current.stats.gloss}</strong></span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => start3SecondAnimation(false)}
              className="px-3.5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono-tech text-xs tracking-wider uppercase transition-all flex items-center gap-1.5"
              title="Replay 3-second sequence: dirty -> foam -> rinse -> clean -> polish -> reveal"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#D10A24]" />
              <span>REPLAY 3S</span>
            </button>

            <button
              onClick={() => onBookService && onBookService({ id: 'paint-correction', title: 'Paint Correction & Detail' })}
              className="px-4 py-2.5 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs font-bold tracking-wider uppercase transition-all shadow-[0_0_15px_rgba(209,10,36,0.6)] flex items-center gap-1.5"
            >
              <span>BOOK</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
