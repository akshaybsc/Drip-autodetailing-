import React, { useState, useEffect, useRef } from 'react';
import { TRANSFORMATION_STAGES } from '../data/transformationData';
import { Play, Pause, RotateCcw, Sparkles, Droplets, ShieldCheck, Flame, ChevronRight, Activity, Zap } from 'lucide-react';

export default function TransformationExperience({ onBookService }) {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sliderValue, setSliderValue] = useState(0);
  const canvasRef = useRef(null);

  const stage = TRANSFORMATION_STAGES[currentStageIndex];

  // Auto-play through stages
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStageIndex((prev) => {
          const next = (prev + 1) % TRANSFORMATION_STAGES.length;
          setSliderValue(next * 25);
          return next;
        });
      }, 3800);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Handle slider scrub
  const handleSliderChange = (e) => {
    const val = Number(e.target.value);
    setSliderValue(val);
    const stageIdx = Math.min(Math.floor(val / 25), 4);
    setCurrentStageIndex(stageIdx);
  };

  const selectStage = (index) => {
    setCurrentStageIndex(index);
    setSliderValue(index * 25);
    setIsPlaying(false);
  };

  // Canvas particle / water / foam / shine effects
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (canvas.parentElement) {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    // Particle pools based on current stage
    const particles = [];
    const count = currentStageIndex === 1 ? 55 : currentStageIndex === 2 ? 70 : currentStageIndex === 4 ? 30 : 15;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 4 + 1.5,
        speedY: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 1.5,
        alpha: Math.random() * 0.8 + 0.2,
        decay: Math.random() * 0.01 + 0.005,
        sparkleAngle: Math.random() * Math.PI * 2,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // STAGE 0: Dirt / Contaminants floating
      if (currentStageIndex === 0) {
        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 0.7, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(180, 160, 140, ${p.alpha * 0.35})`;
          ctx.fill();
          p.y += p.speedY * 0.3;
          p.x += p.speedX * 0.3;
          if (p.y > height) p.y = 0;
          if (p.x > width) p.x = 0;
          if (p.x < 0) p.x = width;
        });
      }

      // STAGE 1: Dense Snow Foam Bubbles & Dripping lather
      else if (currentStageIndex === 1) {
        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.85})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.6)';
          ctx.fill();
          ctx.shadowBlur = 0;

          // Rim stroke
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.lineWidth = 1;
          ctx.stroke();

          p.y += p.speedY * 1.8; // drip downward
          if (p.y > height) {
            p.y = 0;
            p.x = Math.random() * width;
          }
        });
      }

      // STAGE 2: Flowing Water Streams & Hydrophobic Sheeting
      else if (currentStageIndex === 2) {
        particles.forEach((p) => {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.speedX * 2, p.y + p.speedY * 14); // elongated stream
          ctx.strokeStyle = `rgba(147, 197, 253, ${p.alpha * 0.8})`;
          ctx.lineWidth = p.radius * 0.9;
          ctx.lineCap = 'round';
          ctx.stroke();

          p.y += p.speedY * 6;
          p.x += p.speedX * 1.5;
          if (p.y > height) {
            p.y = 0;
            p.x = Math.random() * width;
          }
        });
      }

      // STAGE 3: Machine Polish Swirl Scanner
      else if (currentStageIndex === 3) {
        const time = Date.now() * 0.003;
        const scanX = (Math.sin(time) * 0.45 + 0.5) * width;

        // Laser inspection beam line
        const grad = ctx.createLinearGradient(scanX - 60, 0, scanX + 60, 0);
        grad.addColorStop(0, 'rgba(255, 30, 39, 0)');
        grad.addColorStop(0.5, 'rgba(255, 30, 39, 0.7)');
        grad.addColorStop(1, 'rgba(255, 30, 39, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(scanX - 50, 0, 100, height);

        // Holographic inspection particles
        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 30, 39, ${p.alpha * 0.7})`;
          ctx.fill();
          p.y += p.speedY * 0.8;
          if (p.y > height) p.y = 0;
        });
      }

      // STAGE 4: Ceramic Mirror Gloss Glints & Light Stars
      else if (currentStageIndex === 4) {
        particles.forEach((p) => {
          p.sparkleAngle += 0.05;
          const scale = Math.sin(p.sparkleAngle) * 0.5 + 0.5;
          if (scale > 0.1) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.sparkleAngle * 0.2);

            // 4-point sparkle star
            ctx.beginPath();
            ctx.moveTo(-p.radius * 3 * scale, 0);
            ctx.lineTo(p.radius * 3 * scale, 0);
            ctx.moveTo(0, -p.radius * 3 * scale);
            ctx.lineTo(0, p.radius * 3 * scale);
            ctx.strokeStyle = `rgba(255, 255, 255, ${p.alpha * scale})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Center glow dot
            ctx.beginPath();
            ctx.arc(0, 0, p.radius * scale, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
            ctx.shadowColor = '#ff1e27';
            ctx.shadowBlur = 12;
            ctx.fill();
            ctx.restore();
          }

          p.y += p.speedY * 0.2;
          if (p.y > height) p.y = 0;
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [currentStageIndex]);

  return (
    <section id="transformation" className="py-24 bg-[#070709] relative overflow-hidden border-t border-b border-white/5">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-carbon opacity-35 pointer-events-none" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-[#ff1e27] text-xs font-mono-tech tracking-widest uppercase mb-4">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>Interactive Car Detailing Experience</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight mb-4">
            FROM ORDINARY <span className="text-[#ff1e27]">TO EXTRAORDINARY</span>.
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-light">
            Witness the surgical precision of our 5-phase transformation ritual. From battle-scarred road grime to an optically pure 10H ceramic mirror finish.
          </p>
        </div>

        {/* Stage Navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
          {TRANSFORMATION_STAGES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => selectStage(idx)}
              className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-2 border ${
                currentStageIndex === idx
                  ? 'bg-[#ff1e27] text-white border-[#ff1e27] shadow-[0_0_20px_rgba(255,30,39,0.5)] font-semibold scale-105'
                  : 'bg-[#121217] text-white/70 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              <span className="font-mono-tech text-[11px] opacity-70">{s.badge}</span>
              <span>{s.stepName}</span>
            </button>
          ))}
        </div>

        {/* Main Stage Display Showcase Viewport */}
        <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.95)]">
          {/* Main Visual Display Container */}
          <div className="relative h-[380px] sm:h-[500px] lg:h-[580px] w-full overflow-hidden group">
            {/* Background car photo matching current stage */}
            <img
              src={stage.image}
              alt={stage.title}
              key={stage.id}
              className="w-full h-full object-cover object-center transition-all duration-1000 scale-100 group-hover:scale-105"
            />

            {/* Stage-specific visual overlays */}
            {currentStageIndex === 0 && (
              <div className="absolute inset-0 bg-stone-900/40 mix-blend-multiply pointer-events-none" />
            )}
            {currentStageIndex === 1 && (
              <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/10 to-transparent pointer-events-none" />
            )}
            {currentStageIndex === 2 && (
              <div className="absolute inset-0 bg-blue-950/20 mix-blend-color-burn pointer-events-none" />
            )}
            {currentStageIndex === 3 && (
              <div className="absolute inset-0 bg-red-950/15 pointer-events-none" />
            )}
            {currentStageIndex === 4 && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-white/10 pointer-events-none" />
            )}

            {/* Particle Animation Canvas */}
            <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

            {/* Gradient Dark Vignette for HUD readable contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60 pointer-events-none z-10" />

            {/* Top Status Bar Inside Viewport */}
            <div className="absolute top-4 sm:top-6 inset-x-4 sm:inset-x-8 z-20 flex items-center justify-between pointer-events-auto">
              <div className="flex items-center gap-2 bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff1e27] animate-ping" />
                <span className="text-xs font-mono-tech text-white/90 uppercase tracking-widest font-semibold">
                  {stage.badge} &bull; {stage.actionTitle}
                </span>
              </div>

              {/* Auto Play / Pause Toggle Button */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 hover:border-white/40 text-xs font-mono-tech text-white transition-all hover:bg-white/10"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#ff1e27]" />
                      <span>PAUSE TIMELINE</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                      <span>PLAY CINEMATIC</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Overlay: Stage Title & Description */}
            <div className="absolute bottom-6 inset-x-4 sm:inset-x-8 z-20 pointer-events-auto max-w-3xl">
              <span className="text-[#ff1e27] text-xs font-mono-tech uppercase tracking-widest font-bold block mb-1">
                {stage.stepName}
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-white mb-2 leading-tight">
                {stage.title}
              </h3>
              <p className="text-sm sm:text-base text-white/80 font-light mb-4 line-clamp-2 sm:line-clamp-none">
                {stage.tagline}
              </p>

              {/* Realtime Telemetry Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 pt-2">
                <div className="bg-black/80 backdrop-blur-md p-2.5 rounded-lg border border-white/10">
                  <div className="text-[10px] font-mono-tech text-white/50 uppercase">Defect Status</div>
                  <div className="text-xs sm:text-sm font-semibold text-white">{stage.stats.swirlLevel}</div>
                </div>
                <div className="bg-black/80 backdrop-blur-md p-2.5 rounded-lg border border-white/10">
                  <div className="text-[10px] font-mono-tech text-white/50 uppercase">Gloss Level</div>
                  <div className="text-xs sm:text-sm font-bold text-[#ff1e27]">{stage.stats.glossUnits}</div>
                </div>
                <div className="bg-black/80 backdrop-blur-md p-2.5 rounded-lg border border-white/10">
                  <div className="text-[10px] font-mono-tech text-white/50 uppercase">Hydrophobic Angle</div>
                  <div className="text-xs sm:text-sm font-semibold text-white">{stage.stats.waterBehavior}</div>
                </div>
                <div className="bg-black/80 backdrop-blur-md p-2.5 rounded-lg border border-white/10">
                  <div className="text-[10px] font-mono-tech text-white/50 uppercase">Tactile Quality</div>
                  <div className="text-xs sm:text-sm font-semibold text-emerald-400">{stage.stats.surfaceFeel}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Scrubber Bar Under the Viewport */}
          <div className="bg-[#0f0f14] p-4 sm:p-6 border-t border-white/10">
            <div className="flex items-center justify-between text-xs font-mono-tech text-white/60 mb-2">
              <span className="flex items-center gap-1.5 text-white/80">
                <Zap className="w-3.5 h-3.5 text-[#ff1e27]" />
                DRAG SCRUBBER TO REVEAL TRANSFORMATION
              </span>
              <span className="text-[#ff1e27] font-bold">
                {sliderValue}% COMPLETE &bull; {stage.stepName.toUpperCase()}
              </span>
            </div>

            {/* Interactive Range Input */}
            <div className="relative py-2">
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={sliderValue}
                onChange={handleSliderChange}
                className="w-full h-3 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#ff1e27] focus:outline-none focus:ring-2 focus:ring-[#ff1e27]/50"
              />
              <div className="flex justify-between text-[10px] font-mono-tech text-white/40 mt-1">
                <span>01. Contaminated</span>
                <span>02. Foam Bath</span>
                <span>03. Water Cascade</span>
                <span>04. Machine Polish</span>
                <span>05. Flawless Ceramic</span>
              </div>
            </div>

            {/* Detailed Stage Blueprint Description */}
            <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
                {stage.description}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  onClick={onBookService}
                  className="px-5 py-2.5 rounded-xl bg-[#ff1e27] hover:bg-[#e0161f] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-[0_0_15px_rgba(255,30,39,0.5)] flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>RESERVE THIS TRANSFORMATION</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
