import React, { useState, useEffect } from 'react';
import { SERVICES } from '../data/servicesData';
import confetti from 'canvas-confetti';
import { Calendar, Clock, Car, Sparkles, CheckCircle2, Phone, MessageSquare, Send, ShieldCheck, ArrowRight } from 'lucide-react';

export default function BookingSection({ preselectedService }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicleModel: '',
    vehicleCategory: 'coupe',
    selectedServiceId: preselectedService ? preselectedService.id : 'ceramic-coating',
    preferredDate: '',
    preferredTime: '09:00 AM',
    message: '',
    addons: []
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  // Update selected service when prop changes
  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        selectedServiceId: preselectedService.id
      }));
    }
  }, [preselectedService]);

  const vehicleCategories = [
    { id: 'coupe', label: 'Sports / Coupe', multiplier: 1.0 },
    { id: 'sedan', label: 'Executive Sedan', multiplier: 1.1 },
    { id: 'suv', label: 'Luxury SUV / Truck', multiplier: 1.25 },
    { id: 'exotic', label: 'Exotic / Hypercar', multiplier: 1.35 }
  ];

  const addonsList = [
    { id: 'engine-bay', name: 'Engine Bay Detailing & Steam', price: 150 },
    { id: 'glass-ceramic', name: 'Full Glass Hydrophobic Ceramic', price: 180 },
    { id: 'leather-guard', name: 'Interior Leather Ceramic Guard', price: 220 },
    { id: 'wheels-off', name: 'Wheels-Off Caliper & Barrel Coating', price: 350 },
  ];

  const handleAddonToggle = (id) => {
    setFormData((prev) => {
      const exists = prev.addons.includes(id);
      return {
        ...prev,
        addons: exists ? prev.addons.filter((a) => a !== id) : [...prev.addons, id]
      };
    });
  };

  const currentService = SERVICES.find((s) => s.id === formData.selectedServiceId) || SERVICES[2];

  // Calculate live estimate
  const basePriceNum = parseInt(currentService.price.replace(/[^0-9]/g, '')) || 500;
  const currentCategory = vehicleCategories.find((c) => c.id === formData.vehicleCategory) || vehicleCategories[0];
  const addonsTotal = formData.addons.reduce((sum, addId) => {
    const item = addonsList.find((a) => a.id === addId);
    return sum + (item ? item.price : 0);
  }, 0);
  const totalEstimated = Math.round(basePriceNum * currentCategory.multiplier) + addonsTotal;

  // WhatsApp formatted URL generator
  const getWhatsAppBookingUrl = () => {
    const text = encodeURIComponent(
      `Hello DRIP AUTO DETAILING Concierge!\n\nI would like to reserve a detailing session:\n` +
      `• Name: ${formData.name || 'Not provided'}\n` +
      `• Phone: ${formData.phone || 'Not provided'}\n` +
      `• Vehicle: ${formData.vehicleModel || 'Luxury Vehicle'} (${currentCategory.label})\n` +
      `• Desired Service: ${currentService.title}\n` +
      `• Add-ons: ${formData.addons.length ? formData.addons.join(', ') : 'None'}\n` +
      `• Preferred Date: ${formData.preferredDate || 'Flexible'}\n` +
      `• Preferred Time: ${formData.preferredTime}\n` +
      `• Estimated Investment: ~$${totalEstimated}\n` +
      `• Additional Notes: ${formData.message || 'Please confirm cleanroom slot availability.'}`
    );
    // WhatsApp direct link with placeholder business phone
    return `https://api.whatsapp.com/send?phone=18005553747&text=${text}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.vehicleModel) {
      alert('Please fill in your Name, Phone Number, and Vehicle Model to proceed.');
      return;
    }

    const randomRef = `DRIP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(randomRef);
    setSubmitted(true);

    // Confetti effect
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff1e27', '#ffffff', '#222222', '#ff5757']
      });
    } catch (err) {
      // safe fallback
    }
  };

  return (
    <section id="booking" className="py-24 bg-[#08080a] relative overflow-hidden border-t border-b border-white/5">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#ff1e27] text-xs font-mono-tech tracking-widest uppercase mb-4">
            <Calendar className="w-3.5 h-3.5" />
            <span>Private Studio Reservation</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight mb-4">
            BOOK YOUR <span className="text-[#ff1e27]">PREMIUM DETAILING</span> EXPERIENCE.
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-light">
            Reserve your cleanroom bay slot. Due to our meticulous multi-day compounding procedures, appointments are strictly limited to ensure uncompromising attention.
          </p>
        </div>

        {submitted ? (
          /* Confirmation Success State */
          <div className="max-w-2xl mx-auto p-8 sm:p-12 rounded-3xl bg-[#0c0c11] border border-[#ff1e27]/50 shadow-[0_0_50px_rgba(255,30,39,0.3)] text-center animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-[#ff1e27]/20 border border-[#ff1e27] flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-10 h-10 text-[#ff1e27]" />
            </div>

            <div className="inline-block px-4 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono-tech uppercase tracking-widest mb-3">
              RESERVATION REQUEST RECEIVED
            </div>

            <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-white mb-2">
              WE'RE PREPARING YOUR CLEANROOM BAY.
            </h3>

            <p className="text-white/75 text-sm sm:text-base font-light mb-6">
              Thank you, <strong className="text-white font-semibold">{formData.name}</strong>. Our VIP Detailing Concierge will contact you within 2 hours at <strong className="text-white">{formData.phone}</strong> to confirm paint gauge logistics and intake protocol.
            </p>

            {/* Voucher Details */}
            <div className="p-4 rounded-2xl bg-black/60 border border-white/10 text-left space-y-2 mb-8 font-mono-tech text-xs">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">RESERVATION REF:</span>
                <span className="text-[#ff1e27] font-bold text-sm">{bookingRef}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">VEHICLE:</span>
                <span className="text-white">{formData.vehicleModel}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">SERVICE:</span>
                <span className="text-white">{currentService.title}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">DATE / TIME:</span>
                <span className="text-white">{formData.preferredDate || 'Flexible'} @ {formData.preferredTime}</span>
              </div>
              <div className="flex justify-between pt-1 text-sm font-bold">
                <span className="text-white/70">ESTIMATED INVESTMENT:</span>
                <span className="text-[#ff1e27]">${totalEstimated}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message Concierge on WhatsApp</span>
              </a>

              <button
                onClick={() => setSubmitted(false)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-white/20 hover:border-white/40 text-white font-medium text-xs tracking-wider uppercase transition-colors"
              >
                Create Another Booking
              </button>
            </div>
          </div>
        ) : (
          /* Main Interactive Booking Interface */
          <div className="max-w-5xl mx-auto rounded-3xl bg-[#0c0c11] border border-white/15 shadow-2xl overflow-hidden">
            <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-10">
              {/* Step 1: Vehicle Classification */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[#ff1e27] uppercase tracking-wider font-semibold mb-3">
                  <span>STEP 01</span>
                  <span>&bull;</span>
                  <span>Vehicle Classification</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {vehicleCategories.map((cat) => (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => setFormData({ ...formData, vehicleCategory: cat.id })}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        formData.vehicleCategory === cat.id
                          ? 'bg-[#ff1e27]/10 border-[#ff1e27] shadow-[0_0_15px_rgba(255,30,39,0.3)]'
                          : 'bg-[#121217] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <Car className={`w-5 h-5 mb-2 ${formData.vehicleCategory === cat.id ? 'text-[#ff1e27]' : 'text-white/40'}`} />
                      <div className="text-xs sm:text-sm font-bold text-white">{cat.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Selected Service */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[#ff1e27] uppercase tracking-wider font-semibold mb-3">
                  <span>STEP 02</span>
                  <span>&bull;</span>
                  <span>Selected Detailing Service</span>
                </div>
                <select
                  value={formData.selectedServiceId}
                  onChange={(e) => setFormData({ ...formData, selectedServiceId: e.target.value })}
                  className="w-full bg-[#121217] border border-white/15 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#ff1e27] font-medium"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} &mdash; ({s.price} &bull; {s.duration})
                    </option>
                  ))}
                </select>
                <div className="text-xs text-white/50 mt-2 font-light">
                  {currentService.shortDesc}
                </div>
              </div>

              {/* Step 3: Bespoke Add-Ons */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[#ff1e27] uppercase tracking-wider font-semibold mb-3">
                  <span>STEP 03</span>
                  <span>&bull;</span>
                  <span>Bespoke Surface Add-Ons (Optional)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {addonsList.map((addon) => {
                    const isSelected = formData.addons.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => handleAddonToggle(addon.id)}
                        className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#ff1e27]/10 border-[#ff1e27]'
                            : 'bg-[#121217] border-white/10 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center border ${
                              isSelected ? 'bg-[#ff1e27] border-[#ff1e27]' : 'border-white/30'
                            }`}
                          >
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                          </div>
                          <span className="text-xs sm:text-sm text-white font-medium">{addon.name}</span>
                        </div>
                        <span className="text-xs font-mono-tech text-[#ff1e27] font-semibold">+${addon.price}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Schedule & Owner Information */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[#ff1e27] uppercase tracking-wider font-semibold mb-3">
                  <span>STEP 04</span>
                  <span>&bull;</span>
                  <span>Schedule & Vehicle Information</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-tech text-white/70 mb-1.5 uppercase">
                      Client Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Christian Grey"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#121217] border border-white/15 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#ff1e27]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-tech text-white/70 mb-1.5 uppercase">
                      Contact Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +1 (555) 345-6789"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#121217] border border-white/15 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#ff1e27]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-tech text-white/70 mb-1.5 uppercase">
                      Vehicle Year, Make & Model *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 2024 Porsche 911 GT3 RS (Ruby Star)"
                      value={formData.vehicleModel}
                      onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                      className="w-full bg-[#121217] border border-white/15 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#ff1e27]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-mono-tech text-white/70 mb-1.5 uppercase">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full bg-[#121217] border border-white/15 rounded-xl px-3 py-3 text-white text-xs focus:outline-none focus:border-[#ff1e27]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono-tech text-white/70 mb-1.5 uppercase">
                        Intake Slot
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full bg-[#121217] border border-white/15 rounded-xl px-3 py-3 text-white text-xs focus:outline-none focus:border-[#ff1e27]"
                      >
                        <option value="09:00 AM">09:00 AM (Morning Intake)</option>
                        <option value="11:30 AM">11:30 AM (Midday Bay)</option>
                        <option value="02:00 PM">02:00 PM (Afternoon Intake)</option>
                        <option value="04:30 PM">04:30 PM (Evening Drop-off)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-mono-tech text-white/70 mb-1.5 uppercase">
                    Additional Instructions or Paint Concerns
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Specific requests, known swirl damage areas, repainted panels, or delivery requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#121217] border border-white/15 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#ff1e27]"
                  />
                </div>
              </div>

              {/* Total & Action Bar */}
              <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <div className="text-xs font-mono-tech text-white/50 uppercase">Estimated Investment</div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#ff1e27]">
                      ~${totalEstimated}
                    </span>
                    <span className="text-xs text-white/60 font-mono-tech">
                      ({currentService.duration} &bull; {currentService.warranty})
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                  {/* WhatsApp Direct Option */}
                  <a
                    href={getWhatsAppBookingUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/50 text-[#25D366] text-xs font-mono-tech uppercase tracking-wider font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Booking</span>
                  </a>

                  {/* Primary CTA */}
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#ff1e27] hover:bg-[#e0161f] text-white text-xs font-mono-tech uppercase tracking-widest font-bold transition-all shadow-[0_0_25px_rgba(255,30,39,0.6)] flex items-center justify-center gap-2 hover:scale-[1.02]"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>BOOK YOUR PREMIUM DETAILING EXPERIENCE</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
