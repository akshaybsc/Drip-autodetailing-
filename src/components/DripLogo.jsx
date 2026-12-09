import React from 'react';

export default function DripLogo({ size = "default", className = "" }) {
  const isLarge = size === "large";
  const isSmall = size === "small";

  return (
    <div className={`flex items-center gap-3 select-none group cursor-pointer ${className}`}>
      {/* Precision Emblem */}
      <div className={`relative flex items-center justify-center ${isLarge ? 'w-14 h-14' : isSmall ? 'w-9 h-9' : 'w-11 h-11'}`}>
        {/* Outer ambient glow */}
        <div className="absolute inset-0 bg-[#D10A24] rounded-xl blur-md opacity-40 group-hover:opacity-80 transition-opacity duration-500" />
        
        {/* Shield Border */}
        <div className="relative w-full h-full bg-gradient-to-br from-[#1f1f25] via-[#0d0d10] to-[#080808] border border-white/20 rounded-xl flex items-center justify-center shadow-2xl overflow-hidden group-hover:border-[#D10A24]/80 transition-all duration-300">
          {/* Internal metallic bevel reflection line */}
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-white/10 rotate-45 transform pointer-events-none group-hover:translate-x-12 transition-transform duration-700" />
          
          {/* Precision SVG Automotive Stylized Drip Emblem */}
          <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`${isLarge ? 'w-8 h-8' : isSmall ? 'w-5 h-5' : 'w-6 h-6'} text-[#D10A24] drop-shadow-[0_0_10px_rgba(209,10,36,0.8)]`}
          >
            {/* Aerodynamic tear / droplet shape with faceted speed lines */}
            <path
              d="M20 4C20 4 8 18 8 26C8 32.6274 13.3726 38 20 38C26.6274 38 32 32.6274 32 26C32 18 20 4 20 4Z"
              fill="url(#dripRedGrad)"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeOpacity="0.4"
            />
            {/* Speed cuts / detailing reflection line */}
            <path
              d="M17 14C17 14 12 21 12 26C12 28.5 13.5 31 16 32"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeOpacity="0.75"
            />
            {/* Core highlight dot */}
            <circle cx="24" cy="28" r="2" fill="#ffffff" fillOpacity="0.9" />
            
            <defs>
              <linearGradient id="dripRedGrad" x1="8" y1="4" x2="32" y2="38" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F52B44" />
                <stop offset="0.6" stopColor="#D10A24" />
                <stop offset="1" stopColor="#66000F" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <div className="flex items-baseline tracking-wider">
          <span className={`font-display font-extrabold text-white tracking-widest leading-none ${isLarge ? 'text-3xl' : isSmall ? 'text-lg' : 'text-xl'}`}>
            DRIP
          </span>
          <span className={`text-[#D10A24] font-black leading-none ${isLarge ? 'text-3xl' : isSmall ? 'text-lg' : 'text-xl'}`}>
            .
          </span>
        </div>
        <span className={`font-mono-tech text-[#A5A5A5] tracking-[0.28em] uppercase ${isLarge ? 'text-xs' : 'text-[9px]'} font-semibold mt-0.5`}>
          Auto Detailing
        </span>
      </div>
    </div>
  );
}
