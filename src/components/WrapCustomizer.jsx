import React, { useState } from 'react';
import { Palette, Shield, Sparkles, Check, RotateCcw, ArrowRight, DollarSign, Calendar, Zap, Wind } from 'lucide-react';

export default function WrapCustomizer({ onBookWrap }) {
  // McLaren Sport Car across the exact 6 requested colorways with high contrast & dramatic shadows
  const wrapColors = [
    {
      id: 'gloss-black',
      name: 'Gloss Black',
      code: 'MSO Onyx Gloss Black',
      hex: '#050505',
      accentBorder: '#44444a',
      finish: 'Ultra-Gloss Cast Ceramic Wrap',
      thickness: '3.6 Mil Dual-Cast Film',
      durability: '5 - 7 Years Rated Life',
      estimatedPrice: 72000,
      image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?q=80&w=1600&auto=format&fit=crop',
      features: ['Deep obsidian liquid piano reflection', 'Zero orange peel optical grade clarity', 'Self-healing thermal clearcoat layer']
    },
    {
      id: 'racing-red',
      name: 'Racing Red',
      code: 'Volcano Racing Red Metallic',
      hex: '#D10A24',
      accentBorder: '#D10A24',
      finish: 'High-Saturation Gloss Metallic',
      thickness: '3.8 Mil Multi-Layer Cast',
      durability: '5 - 7 Years Rated Life',
      estimatedPrice: 78000,
      image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1600&auto=format&fit=crop',
      features: ['High-contrast McLaren heritage red', 'Reflective candy clearcoat laminate', 'UV anti-fading ceramic infused topcoat']
    },
    {
      id: 'metallic-blue',
      name: 'Metallic Blue',
      code: 'Burton Blue MSO Metallic',
      hex: '#0284C7',
      accentBorder: '#38BDF8',
      finish: 'Hyper-Flake Specular Gloss',
      thickness: '4.0 Mil Multi-Layer Cast',
      durability: '5 - 7 Years Rated Life',
      estimatedPrice: 82000,
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1600&auto=format&fit=crop',
      features: ['Deep aluminum flake shimmer under sunlight', 'Dynamic aero crease shade shifts', 'Repositionable bubble-free adhesive']
    },
    {
      id: 'pearl-white',
      name: 'Pearl White',
      code: 'Silica White Tri-Coat Pearl',
      hex: '#F8FAFC',
      accentBorder: '#E2E8F0',
      finish: 'Iridescent Pearl Metallic Luster',
      thickness: '3.8 Mil Cast Vinyl',
      durability: '5 - 7 Years Rated Life',
      estimatedPrice: 80000,
      image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?q=80&w=1600&auto=format&fit=crop',
      features: ['Multi-spectrum satin pearl shimmer', 'Thermal shock non-yellowing warranty', 'Hydrophobic dirt-shedding top layer']
    },
    {
      id: 'silver',
      name: 'Silver',
      code: 'Supernova Liquid Silver Metallic',
      hex: '#94A3B8',
      accentBorder: '#CBD5E1',
      finish: 'Specular Brushed Liquid Metal',
      thickness: '3.7 Mil Precision Film',
      durability: '5 - 7 Years Rated Life',
      estimatedPrice: 76000,
      image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=1600&auto=format&fit=crop',
      features: ['Razor-sharp specular aero highlights', 'Seamless wrapped dihedral door edges', '100% stone chip kinetic defense']
    },
    {
      id: 'matte-grey',
      name: 'Matte Grey',
      code: 'Sarthe Stealth Satin Grey',
      hex: '#334155',
      accentBorder: '#64748B',
      finish: 'Velvety Satin Matte Stealth Shield',
      thickness: '4.2 Mil Heavy-Duty Shield',
      durability: '5 - 7 Years Rated Life',
      estimatedPrice: 85000,
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1600&auto=format&fit=crop',
      features: ['Anti-glare velvety satin exterior texture', 'Heavy-duty track debris resistance', 'Factory matte clear coat replication']
    }
  ];

  const [selectedColorId, setSelectedColorId] = useState('racing-red');
  const selectedWrap = wrapColors.find((c) => c.id === selectedColorId) || wrapColors[1];

  const handleReset = () => {
    setSelectedColorId('racing-red');
  };

  const handleBookStyle = () => {
    if (onBookWrap) {
      onBookWrap({
        id: 'paint-protection-film',
        title: `McLaren Sport Car Wrap (${selectedWrap.name})`,
        vehicleType: 'McLaren Sport Car (765LT / 720S)',
        wrapColor: selectedWrap.name,
        priceEstimate: selectedWrap.estimatedPrice
      });
    }
  };

  return (
    <section id="wrap-customizer" className="relative py-28 bg-[#040404] text-white overflow-hidden select-none">
      {/* High-Contrast Studio Radial Ambient Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 35%, rgba(209, 10, 36, 0.18), transparent 75%)'
        }}
      />
      
      {/* Top Ceiling Softbox Lighting Grid in High Contrast */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D10A24]/15 border border-[#D10A24]/50 text-[#D10A24] font-mono-tech text-xs uppercase tracking-wider mb-4 shadow-[0_0_20px_rgba(209,10,36,0.4)]">
            <Wind className="w-3.5 h-3.5" />
            <span>McLAREN SPORT CAR &bull; BESPOKE WRAP STUDIO</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95] drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            PICK YOUR
            <br />
            <span className="text-red-metallic">WRAP.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-neutral-300 max-w-2xl mt-4 leading-relaxed">
            Select an ultra-luxury cast vinyl or satin stealth finish for your <strong className="text-white font-semibold">McLaren Sport Car</strong>. Every vehicle wrap is laser-cut and hand-tucked around complex active aero channels inside our climate-controlled cleanroom bay.
          </p>
        </div>

        {/* Customizer Layout: High-Contrast McLaren Stage + Selection Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Visual Stage: McLaren Sport Car */}
          <div className="lg:col-span-8 relative h-[440px] sm:h-[560px] rounded-3xl overflow-hidden border border-white/20 bg-[#070709] shadow-deep-studio flex items-center justify-center group">
            {/* High-Contrast McLaren Image with Dramatic Studio Shadows */}
            <img
              key={selectedWrap.id}
              src={selectedWrap.image}
              alt={`McLaren Sport Car in ${selectedWrap.name}`}
              className="w-full h-full object-cover object-center filter contrast-125 brightness-105 saturate-115 transition-all duration-700 transform scale-100 group-hover:scale-105"
            />

            {/* Deep Studio Vignette & Dramatic Shadows */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#040404] via-black/35 to-black/50 pointer-events-none" />

            {/* McLaren Sport Car Model Badge */}
            <div className="absolute top-5 left-5 z-20 flex items-center gap-2.5 bg-black/90 backdrop-blur-xl px-4 py-2.5 rounded-2xl border border-white/20 shadow-2xl">
              <span
                className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-[0_0_10px_rgba(255,255,255,0.4)]"
                style={{ backgroundColor: selectedWrap.hex }}
              />
              <span className="font-display font-extrabold text-sm text-white uppercase tracking-wider">
                McLAREN SPORT CAR &bull; {selectedWrap.name.toUpperCase()}
              </span>
              <span className="text-white/30">|</span>
              <span className="font-mono-tech text-xs text-neutral-300">
                {selectedWrap.finish}
              </span>
            </div>

            {/* Estimated Price Tag Floating in Corner with Dramatic Red Shadow */}
            <div className="absolute top-5 right-5 z-20 bg-black/90 backdrop-blur-xl px-4 py-2.5 rounded-2xl border border-[#D10A24]/60 font-mono-tech shadow-[0_0_30px_rgba(209,10,36,0.4)]">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">
                ESTIMATED McLAREN WRAP
              </span>
              <span className="text-2xl font-black text-[#D10A24] font-display">
                ${selectedWrap.estimatedPrice.toLocaleString()}
              </span>
            </div>

            {/* Pitch Black Studio Reflective Floor */}
            <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#040404] via-[#040404]/80 to-transparent pointer-events-none" />

            {/* Bottom McLaren Aero Pill */}
            <div className="absolute bottom-5 left-5 z-20 flex items-center gap-2 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 text-xs font-mono-tech text-neutral-300">
              <Zap className="w-3.5 h-3.5 text-[#D10A24]" />
              <span>ACTIVE DIHEDRAL AERO WRAPPED EDGES</span>
            </div>
          </div>

          {/* Right: Color Selection Panel & Specs in Ultra High Contrast */}
          <div className="lg:col-span-4 flex flex-col gap-5 bg-[#09090c] border border-white/15 rounded-3xl p-6 sm:p-7 shadow-deep-studio">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block font-bold">
                  SELECTED McLAREN FINISH
                </span>
                <h3 className="font-display font-black text-2xl text-white mt-0.5 tracking-tight">
                  {selectedWrap.name}
                </h3>
                <span className="text-xs font-mono-tech text-[#D10A24] font-semibold">
                  {selectedWrap.code}
                </span>
              </div>
              
              {/* Reset Option */}
              <button
                onClick={handleReset}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-all text-xs font-mono-tech flex items-center gap-1.5 border border-white/10"
                title="Reset to Default"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#D10A24]" />
                <span>Reset</span>
              </button>
            </div>

            {/* 6 Requested Exact Colorways: Gloss Black, Racing Red, Metallic Blue, Pearl White, Silver, Matte Grey */}
            <div>
              <span className="font-mono-tech text-xs text-white uppercase tracking-wider block mb-3 font-bold">
                CHOOSE McLAREN COLORWAY:
              </span>
              <div className="grid grid-cols-3 gap-3">
                {wrapColors.map((color) => {
                  const isSelected = color.id === selectedColorId;
                  return (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColorId(color.id)}
                      className={`relative flex flex-col items-center justify-center p-3.5 rounded-2xl border transition-all ${
                        isSelected
                          ? 'bg-white/15 border-[#D10A24] shadow-[0_0_25px_rgba(209,10,36,0.6)] scale-105'
                          : 'bg-black/60 border-white/10 hover:border-white/30 hover:bg-white/5'
                      }`}
                    >
                      {/* Swatch circle */}
                      <span
                        className="w-9 h-9 rounded-full shadow-inner mb-2 border border-white/40 flex items-center justify-center shadow-lg"
                        style={{ backgroundColor: color.hex }}
                      >
                        {isSelected && (
                          <Check className={`w-4 h-4 ${color.id === 'pearl-white' ? 'text-black' : 'text-white'}`} />
                        )}
                      </span>
                      <span className="font-mono-tech text-[10px] text-center text-white font-bold leading-tight uppercase">
                        {color.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* High-Contrast Durability & Film Specs */}
            <div className="space-y-2 pt-2 border-t border-white/10 text-xs font-mono-tech text-neutral-400">
              <div className="flex justify-between">
                <span>Film Thickness:</span>
                <span className="text-white font-semibold">{selectedWrap.thickness}</span>
              </div>
              <div className="flex justify-between">
                <span>Rated Lifespan:</span>
                <span className="text-white font-semibold">{selectedWrap.durability}</span>
              </div>
              <div className="flex justify-between">
                <span>Adhesive Matrix:</span>
                <span className="text-emerald-400 font-semibold">100% Clean Air-Release</span>
              </div>
            </div>

            {/* Included Protection Bullet Points */}
            <div className="pt-2">
              <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block mb-2 font-bold">
                McLAREN SPECIFIC APPLICATION
              </span>
              <ul className="space-y-1.5">
                {selectedWrap.features.map((feat, i) => (
                  <li key={i} className="text-xs text-neutral-200 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#D10A24] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* BOOK THIS STYLE Button with Dramatic Red Shadow */}
            <button
              onClick={handleBookStyle}
              className="mt-2 w-full py-4 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs tracking-wider uppercase font-bold transition-all shadow-[0_0_30px_rgba(209,10,36,0.7)] hover:shadow-[0_0_45px_rgba(209,10,36,0.95)] flex items-center justify-center gap-2 group"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK THIS McLAREN WRAP — ${selectedWrap.estimatedPrice.toLocaleString()}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
