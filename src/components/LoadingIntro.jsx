import React, { useState, useEffect } from 'react';
import DripLogo from './DripLogo';
import { FastForward } from 'lucide-react';

export default function LoadingIntro({ onComplete }) {
  // Phase 0: 0.0 - 0.35s: black screen
  // Phase 1: 0.35 - 0.95s: logo appears in center
  // Phase 2: 0.95 - 1.65s: thin red light travels across the logo
  // Phase 3: 1.65 - 2.35s: logo scales down and moves towards nav
  // Phase 4: 2.35 - 3.0s: hero background becomes visible
  // Phase 5: 3.0s+: completed
  const [phase, setPhase] = useState(0);
  const [skipped, setSkipped] = useState(false);

  const handleSkip = () => {
    setSkipped(true);
    setPhase(5);
    if (onComplete) onComplete();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (skipped) return;

    const t1 = setTimeout(() => setPhase(1), 350); // 0.35s
    const t2 = setTimeout(() => setPhase(2), 950); // 0.95s
    const t3 = setTimeout(() => setPhase(3), 1650); // 1.65s
    const t4 = setTimeout(() => setPhase(4), 2350); // 2.35s
    const t5 = setTimeout(() => {
      setPhase(5);
      if (onComplete) onComplete();
    }, 3000); // 3.0s

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [skipped]);

  if (phase === 5) return null;

  return (
    <div
      className={`fixed inset-0 z-50 pointer-events-auto flex items-center justify-center transition-opacity duration-700 ${
        phase >= 4 ? 'opacity-0 pointer-events-none' : 'opacity-100 bg-[#080808]'
      }`}
    >
      {/* Skip button in corner */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 z-50 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-[#D10A24] text-xs font-mono-tech text-neutral-400 hover:text-white transition-all uppercase tracking-wider backdrop-blur-md"
      >
        <span>Skip Intro [ESC]</span>
        <FastForward className="w-3.5 h-3.5 text-[#D10A24]" />
      </button>

      {/* Center Cinematic Stage */}
      <div
        className={`relative flex flex-col items-center justify-center transition-all duration-800 transform ${
          phase === 0
            ? 'opacity-0 scale-90'
            : phase === 1 || phase === 2
            ? 'opacity-100 scale-100 translate-y-0'
            : phase >= 3
            ? 'opacity-0 scale-75 -translate-y-48 md:-translate-y-64'
            : ''
        }`}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Glow backdrop behind logo */}
        <div
          className={`absolute -inset-16 rounded-full bg-[#D10A24]/20 blur-3xl transition-opacity duration-700 ${
            phase >= 1 ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* DRIP AUTO DETAILING Logo */}
        <div className="relative overflow-hidden p-6 rounded-2xl">
          <DripLogo size="large" />

          {/* Thin Red Light / Laser traveling across logo */}
          {phase >= 2 && (
            <div
              className="absolute top-0 bottom-0 w-2.5 bg-gradient-to-r from-transparent via-[#D10A24] to-transparent shadow-[0_0_20px_#D10A24,0_0_40px_#D10A24] pointer-events-none"
              style={{
                animation: 'redLaserSweep 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards'
              }}
            />
          )}
        </div>

        {/* Tagline reveal */}
        <p
          className={`font-mono-tech text-xs md:text-sm tracking-[0.35em] text-[#A5A5A5] uppercase mt-4 transition-all duration-700 ${
            phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          WHERE EVERY DETAIL MAKES A DIFFERENCE.
        </p>

        {/* Optical Studio Flare Beam */}
        <div
          className={`w-48 h-0.5 bg-gradient-to-r from-transparent via-[#D10A24] to-transparent mt-3 transition-all duration-700 ${
            phase >= 2 ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}
        />
      </div>
    </div>
  );
}
