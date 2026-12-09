import React, { useState } from 'react';
import { Calculator, Shield, Sparkles, Check, ArrowRight, Calendar, Info } from 'lucide-react';

export default function Pricing({ onOpenBookingForm }) {
  // Vehicle types & multipliers
  const vehicleTypes = [
    { id: 'sedan', name: 'Sedan', multiplier: 1.0, icon: '🚗', example: 'BMW M3, Mercedes C-Class' },
    { id: 'suv', name: 'SUV', multiplier: 1.25, icon: '🚙', example: 'Range Rover, Porsche Cayenne' },
    { id: 'sports-car', name: 'Sports Car', multiplier: 1.2, icon: '🏎️', example: 'Porsche 911, Ferrari 296' },
    { id: 'luxury-car', name: 'Luxury Car', multiplier: 1.3, icon: '👑', example: 'Rolls-Royce, Bentley' },
  ];

  // Services with INR pricing
  const services = [
    { id: 'exterior-detailing', name: 'Exterior Detailing', basePrice: 6500, time: '4 - 6 Hours', desc: 'Hand wash, chemical decontamination, wheel deep cleanse, clay bar, and sealant.' },
    { id: 'interior-detailing', name: 'Interior Detailing', basePrice: 5500, time: '5 - 7 Hours', desc: 'High-heat steam sanitization, leather nourishment, carpet extraction, ozone sterilization.' },
    { id: 'ceramic-coating', name: 'Ceramic Coating', basePrice: 35000, time: '2 - 3 Days', desc: 'Hardened SiO2 & graphene matrix, 110° hydrophobic beading, multi-year mirror gloss.' },
    { id: 'paint-correction', name: 'Paint Correction', basePrice: 22000, time: '1 - 2 Days', desc: 'Measured clear-coat leveling eliminating swirls, holograms, and wash-induced marring.' },
    { id: 'complete-detailing', name: 'Complete Detailing', basePrice: 55000, time: '3 Days', desc: 'Full studio concierge package: interior restoration, multi-stage correction, and ceramic seal.' },
  ];

  const [selectedVehicleType, setSelectedVehicleType] = useState('sports-car');
  const [selectedServiceId, setSelectedServiceId] = useState('ceramic-coating');

  const currentVehicle = vehicleTypes.find((v) => v.id === selectedVehicleType) || vehicleTypes[2];
  const currentService = services.find((s) => s.id === selectedServiceId) || services[2];

  // Dynamic calculation
  const calculatedEstimate = Math.round(currentService.basePrice * currentVehicle.multiplier);

  const handleBookNow = () => {
    if (onOpenBookingForm) {
      onOpenBookingForm({
        vehicleType: currentVehicle.name,
        service: currentService.name,
        estimatedPrice: calculatedEstimate
      });
    }
  };

  return (
    <section id="pricing" className="relative py-28 bg-[#040404] text-white overflow-hidden select-none">
      {/* Background Studio Lights with Deep Shadows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#D10A24]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D10A24]/15 border border-[#D10A24]/50 text-[#D10A24] font-mono-tech text-xs uppercase tracking-wider mb-4 shadow-[0_0_20px_rgba(209,10,36,0.35)]">
            <Calculator className="w-3.5 h-3.5" />
            <span>TRANSPARENT VALUE MATRIX</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95] drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            PRICE IT.
            <br />
            <span className="text-red-metallic">BOOK IT.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-neutral-300 max-w-2xl mt-4 leading-relaxed">
            Configure your vehicle profile and service selection to receive an instant transparent estimate. All prices are calculated with zero hidden cleanroom fees.
          </p>
        </div>

        {/* Pricing Interface: Left Controls + Right Vehicle Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Pricing Selectors */}
          <div className="lg:col-span-7 flex flex-col gap-6 bg-[#09090c] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-deep-studio">
            
            {/* Step 1: Vehicle Type */}
            <div>
              <span className="font-mono-tech text-xs text-[#A5A5A5] uppercase tracking-wider block mb-3">
                01. SELECT VEHICLE CLASSIFICATION:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {vehicleTypes.map((v) => {
                  const isSelected = v.id === selectedVehicleType;
                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVehicleType(v.id)}
                      className={`p-3.5 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                        isSelected
                          ? 'bg-[#D10A24]/15 border-[#D10A24] shadow-[0_0_20px_rgba(209,10,36,0.4)] text-white'
                          : 'bg-white/5 border-white/10 hover:border-white/20 text-[#A5A5A5] hover:text-white'
                      }`}
                    >
                      <span className="text-2xl mb-1.5">{v.icon}</span>
                      <span className="font-display font-bold text-sm tracking-wide">
                        {v.name}
                      </span>
                      <span className="font-mono-tech text-[10px] text-neutral-400 mt-0.5">
                        {v.id === 'sedan' ? 'Base Tier' : `+${Math.round((v.multiplier - 1) * 100)}%`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Service Selection */}
            <div>
              <span className="font-mono-tech text-xs text-[#A5A5A5] uppercase tracking-wider block mb-3">
                02. SELECT DETAILING SERVICE:
              </span>
              <div className="space-y-2.5">
                {services.map((s) => {
                  const isSelected = s.id === selectedServiceId;
                  const priceForVehicle = Math.round(s.basePrice * currentVehicle.multiplier);
                  return (
                    <button
                      key={s.id}
                      onClick={() => setSelectedServiceId(s.id)}
                      className={`w-full p-4 rounded-xl border flex items-center justify-between text-left transition-all ${
                        isSelected
                          ? 'bg-white/10 border-[#D10A24] shadow-[0_0_20px_rgba(209,10,36,0.3)]'
                          : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/8'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-[#D10A24] bg-[#D10A24]' : 'border-white/30'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-sm sm:text-base text-white">
                            {s.name}
                          </h4>
                          <p className="font-sans text-xs text-[#A5A5A5] line-clamp-1 mt-0.5">
                            {s.desc}
                          </p>
                        </div>
                      </div>

                      <div className="text-right pl-3 shrink-0">
                        <span className="font-mono-tech font-bold text-sm sm:text-base text-white block">
                          ₹{priceForVehicle.toLocaleString('en-IN')}
                        </span>
                        <span className="font-mono-tech text-[10px] text-neutral-400">
                          {s.time}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Estimated Price Display & Summary */}
            <div className="p-5 rounded-xl bg-black/60 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
              <div>
                <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block">
                  TOTAL ESTIMATED INVESTMENT
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-black text-3xl sm:text-4xl text-[#D10A24]">
                    ₹{calculatedEstimate.toLocaleString('en-IN')}
                  </span>
                  <span className="font-mono-tech text-xs text-neutral-400">
                    INR (Estimated)
                  </span>
                </div>
                <span className="font-mono-tech text-[10px] text-[#A5A5A5] block mt-1">
                  *Sample pricing clearly identified as estimate. Exact quote confirmed upon pre-wash inspection.
                </span>
              </div>

              {/* Red BOOK APPOINTMENT Button */}
              <button
                onClick={handleBookNow}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs tracking-wider uppercase font-bold transition-all shadow-[0_0_25px_rgba(209,10,36,0.65)] hover:shadow-[0_0_35px_rgba(209,10,36,0.95)] hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK APPOINTMENT</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Large Luxury Vehicle Showcase */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d0d10] flex flex-col justify-between shadow-2xl min-h-[460px]">
            {/* Full-bleed Luxury Sports Car in Detailing Studio */}
            <img
              src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1400&auto=format&fit=crop"
              alt="Luxury Sports Car in Detailing Studio"
              className="absolute inset-0 w-full h-full object-cover object-center filter brightness-95"
            />

            {/* Dark Studio Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 pointer-events-none" />

            {/* Floating Top Badge */}
            <div className="relative z-10 p-6 flex justify-between items-start">
              <span className="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 font-mono-tech text-xs text-white">
                {currentVehicle.name.toUpperCase()} SPECIFICATION
              </span>
              <span className="px-3 py-1 rounded-full bg-[#D10A24] font-mono-tech text-[10px] text-white font-bold uppercase tracking-wider">
                CONFIRMED ESTIMATE
              </span>
            </div>

            {/* Bottom Summary Card */}
            <div className="relative z-10 p-6 bg-black/80 backdrop-blur-md border-t border-white/10 m-4 rounded-xl">
              <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block">
                BOOKING CONFIGURATION SUMMARY
              </span>
              <h3 className="font-display font-bold text-xl text-white mt-1">
                {currentService.name} &bull; {currentVehicle.name}
              </h3>
              <p className="font-sans text-xs text-neutral-300 mt-1 leading-relaxed">
                Includes full surface pre-wash, cleanroom bay allocation, and our signature Zero-Swirl guarantee.
              </p>
              
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono-tech text-[#A5A5A5]">
                <span>Duration: <strong className="text-white">{currentService.time}</strong></span>
                <span>Bay Type: <strong className="text-emerald-400">ISO-5 Cleanroom</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
