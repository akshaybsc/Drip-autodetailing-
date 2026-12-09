import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Calendar, Sparkles, Play, RotateCcw, ShieldCheck, Eye, Layers } from 'lucide-react';
import gsap from 'gsap';

export default function Hero({ onOpenBooking, onExploreServices }) {
  // Cinematic hero stage: 0 = Dirty, 1 = Foamed, 2 = Washed, 3 = Polished Flawless Red
  const [heroStage, setHeroStage] = useState(3); // Start polished or animated
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [headlineVisible, setHeadlineVisible] = useState(true);
  const containerRef = useRef(null);
  const carWrapperRef = useRef(null);
  const lightBeamRef = useRef(null);

  // High-fidelity matched luxury sports car renders in exact same camera angle & studio perspective
  // Base car: Porsche / Exotic GT in dark studio
  const vehicleStates = [
    {
      id: 0,
      name: "Dirty & Road-Grimed",
      badge: "INITIAL STATE",
      overlayColor: "rgba(90, 75, 55, 0.45)", // Mud and road grime wash
      blurAmount: "blur-[0.5px]",
      brightness: "brightness-75 contrast-90",
      description: "Severe road film, brake dust, mud splatter, and dull oxidized paint",
      reflectionOpacity: 0.15,
      canvasGrime: true,
    },
    {
      id: 1,
      name: "Thick Snow Foam Soak",
      badge: "ACTIVE FOAM",
      overlayColor: "rgba(240, 245, 255, 0.65)", // Dense snow foam
      blurAmount: "blur-[1px]",
      brightness: "brightness-110 contrast-85",
      description: "pH-neutral snow foam blankets panels to encapsulate abrasive particles",
      reflectionOpacity: 0.3,
      canvasFoam: true,
    },
    {
      id: 2,
      name: "Water Hydro-Rinse",
      badge: "CASCADE RINSE",
      overlayColor: "rgba(100, 200, 255, 0.2)", // Water rinse
      blurAmount: "blur-0",
      brightness: "brightness-95 contrast-110",
      description: "0 PPM pure deionized water sheets away lifted contaminants",
      reflectionOpacity: 0.6,
      canvasWater: true,
    },
    {
      id: 3,
      name: "Polished Flawless Red",
      badge: "SHOWROOM FINISH",
      overlayColor: "transparent",
      blurAmount: "blur-0",
      brightness: "brightness-105 contrast-125 saturate-120",
      description: "10H ceramic mirror gloss, zero swirls, deep optical reflection",
      reflectionOpacity: 0.95,
      canvasGleam: true,
    }
  ];

  // Run the fast 3-second cinematic animation sequence on mount or trigger
  const runCinematicSequence = () => {
    setIsAutoPlaying(true);
    setHeroStage(0); // 0.0s: Dirty

    setTimeout(() => {
      setHeroStage(1); // 0.7s: Foam enters
    }, 700);

    setTimeout(() => {
      setHeroStage(2); // 1.5s: Water rinse
    }, 1500);

    setTimeout(() => {
      setHeroStage(3); // 2.3s: Flawless red car reveal
      setIsAutoPlaying(false);
    }, 2300);
  };

  useEffect(() => {
    // Light beam travel across car
    if (lightBeamRef.current) {
      gsap.fromTo(
        lightBeamRef.current,
        { left: '-20%', opacity: 0 },
        { left: '120%', opacity: 0.85, duration: 2.2, ease: 'power2.inOut', repeat: -1, repeatDelay: 4 }
      );
    }
  }, []);

  const currentState = vehicleStates[heroStage];

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#040404] pt-16 pb-20 select-none"
    >
      {/* Studio Ceiling Softbox Grid Graphic */}
      <div className="absolute top-0 inset-x-0 h-44 pointer-events-none flex justify-center opacity-40 z-10">
        <div className="w-full max-w-6xl grid grid-cols-6 gap-3 px-4 h-16 mt-2">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-full rounded-sm border border-white/30 bg-white/20 shadow-[0_0_35px_rgba(255,255,255,0.45)]"
            />
          ))}
        </div>
      </div>

      {/* Atmospheric Studio Ambient & Red Lighting Glow with Deep Shadows */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-1000 z-0"
        style={{
          background: 'radial-gradient(ellipse 75% 55% at 50% 25%, rgba(209, 10, 36, 0.28), transparent 70%)'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#040404] via-black/40 to-black/80 pointer-events-none z-10" />

      {/* Main Luxury Sports Car Visual with Matched Transformation Layers */}
      <div ref={carWrapperRef} className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        {/* The Base Vehicle: A pristine Red Luxury Sports Car in Dark Detailing Studio */}
        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=2200&auto=format&fit=crop"
            alt="DRIP Auto Detailing Luxury Sports Car in Studio"
            className={`w-full h-full object-cover object-center filter contrast-125 saturate-115 transition-all duration-700 transform scale-100 md:scale-105 ${currentState.brightness} ${currentState.blurAmount}`}
          />

          {/* Dynamic Detailing Stage Shader / Filter Layer */}
          {heroStage === 0 && (
            <div className="absolute inset-0 bg-[#3d3224]/50 mix-blend-multiply transition-opacity duration-500 pointer-events-none flex items-center justify-center">
              {/* Mud and dust texture overlay */}
              <div
                className="w-full h-full opacity-60 mix-blend-overlay"
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 60%, rgba(120, 90, 50, 0.8) 0%, rgba(50, 40, 30, 0.9) 100%)`
                }}
              />
            </div>
          )}

          {heroStage === 1 && (
            <div className="absolute inset-0 bg-white/55 mix-blend-screen transition-opacity duration-500 pointer-events-none flex items-center justify-center">
              {/* Thick snow foam texture overlay */}
              <div
                className="w-full h-full opacity-70"
                style={{
                  background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.9) 0%, rgba(230,240,255,0.6) 60%, transparent 90%)'
                }}
              />
            </div>
          )}

          {heroStage === 2 && (
            <div className="absolute inset-0 bg-[#00a8ff]/20 mix-blend-color-dodge transition-opacity duration-500 pointer-events-none">
              {/* Flowing water cascades */}
              <div
                className="w-full h-full opacity-40 animate-pulse"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(0,180,255,0.3) 50%, transparent 100%)'
                }}
              />
            </div>
          )}

          {/* Traveling Cinematic Studio Light Sweep Bar */}
          <div
            ref={lightBeamRef}
            className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] pointer-events-none blur-md z-10"
          />

          {/* Pitch-Black High-Contrast Studio Reflective Floor */}
          <div className="absolute bottom-0 inset-x-0 h-52 bg-gradient-to-t from-[#040404] via-[#040404]/90 to-transparent pointer-events-none z-10" />
        </div>
      </div>

      {/* Foreground Content (Headline, Supporting Text, CTA Buttons) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center lg:items-start text-center lg:text-left mt-10">
        
        {/* Studio Status Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 shadow-xl">
          <span className="w-2 h-2 rounded-full bg-[#D10A24] animate-ping" />
          <span className="font-mono-tech text-xs tracking-widest text-[#FFFFFF] uppercase">
            STUDIO STAGE: {currentState.badge}
          </span>
          <span className="text-white/20">|</span>
          <span className="font-mono-tech text-xs text-[#A5A5A5]">
            {currentState.name}
          </span>
        </div>

        {/* Headline Revealed Word by Word: FILTHY TO FLAWLESS. */}
        <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.92] text-white max-w-4xl mb-6">
          <span className="inline-block hover:text-[#D10A24] transition-colors duration-300">FILTHY</span>{' '}
          <span className="inline-block text-[#A5A5A5]">TO</span>
          <br />
          <span className="text-red-metallic drop-shadow-[0_0_35px_rgba(209,10,36,0.5)]">
            FLAWLESS.
          </span>
        </h1>

        {/* Supporting text */}
        <p className="font-sans text-base sm:text-xl text-[#A5A5A5] max-w-2xl font-normal leading-relaxed mb-10 tracking-wide">
          Precision detailing. Extraordinary results. Experience automotive perfection with <strong className="text-white font-semibold">DRIP</strong>.
        </p>

        {/* Primary CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onExploreServices}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-white/40 font-mono-tech text-xs tracking-widest uppercase font-semibold transition-all backdrop-blur-md flex items-center justify-center gap-3 group"
          >
            <span>EXPLORE SERVICES</span>
            <ArrowRight className="w-4 h-4 text-[#D10A24] group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs tracking-widest uppercase font-bold transition-all shadow-[0_0_30px_rgba(209,10,36,0.65)] hover:shadow-[0_0_45px_rgba(209,10,36,0.95)] hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
          >
            <Calendar className="w-4 h-4" />
            <span>BOOK YOUR DETAIL</span>
          </button>

          {/* Re-play Hero Cinematic Transformation Button */}
          <button
            onClick={runCinematicSequence}
            disabled={isAutoPlaying}
            className="w-full sm:w-auto px-4 py-4 rounded-full bg-black/60 hover:bg-black/90 border border-[#D10A24]/40 hover:border-[#D10A24] text-xs font-mono-tech text-white/80 hover:text-white transition-all flex items-center justify-center gap-2"
            title="Replay Cinematic Detailing Sequence"
          >
            {isAutoPlaying ? (
              <span className="w-4 h-4 rounded-full border-2 border-[#D10A24] border-t-transparent animate-spin" />
            ) : (
              <Play className="w-4 h-4 text-[#D10A24] fill-[#D10A24]" />
            )}
            <span className="hidden sm:inline">TRANSFORM SCENE</span>
          </button>
        </div>

        {/* Interactive Quick Stage Selector Pills */}
        <div className="mt-12 flex flex-wrap items-center gap-2 pt-6 border-t border-white/10">
          <span className="text-[11px] font-mono-tech text-[#A5A5A5] uppercase tracking-wider mr-2">
            DETAILED STAGES:
          </span>
          {vehicleStates.map((st) => (
            <button
              key={st.id}
              onClick={() => {
                setHeroStage(st.id);
                setIsAutoPlaying(false);
              }}
              className={`px-3 py-1 rounded-full text-xs font-mono-tech transition-all ${
                heroStage === st.id
                  ? 'bg-[#D10A24] text-white font-bold shadow-[0_0_15px_rgba(209,10,36,0.6)]'
                  : 'bg-white/5 text-[#A5A5A5] hover:text-white border border-white/10'
              }`}
            >
              {st.badge}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
