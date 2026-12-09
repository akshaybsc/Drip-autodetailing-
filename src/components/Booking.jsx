import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Calendar, Clock, Car, Phone, Mail, User, MessageSquare, Send, CheckCircle2, ShieldCheck, ArrowRight, AlertTriangle } from 'lucide-react';

export default function Booking({ preselectedConfig }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicleModel: '',
    service: 'Ceramic Coating',
    preferredDate: '',
    preferredTime: '09:00 AM',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  // Handle preselected config from Pricing or WrapCustomizer
  useEffect(() => {
    if (preselectedConfig) {
      setFormData((prev) => ({
        ...prev,
        service: preselectedConfig.service || preselectedConfig.title || prev.service,
        vehicleModel: preselectedConfig.vehicleType ? `${preselectedConfig.vehicleType} (Estimated: ₹${preselectedConfig.estimatedPrice || ''})` : prev.vehicleModel
      }));
    }
  }, [preselectedConfig]);

  const serviceOptions = [
    'Exterior Detailing',
    'Interior Deep Cleaning',
    'Ceramic Coating',
    'Paint Protection Film (PPF)',
    'Paint Correction',
    'Premium Car Wash',
    'Interior Restoration',
    'Car Polishing',
    'Complete Concierge Detailing',
    'Custom Vehicle Wrap'
  ];

  const timeOptions = [
    '08:00 AM — Morning Bay Slot',
    '10:30 AM — Mid-Morning Bay Slot',
    '01:30 PM — Afternoon Bay Slot',
    '04:00 PM — Evening Check-In'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.vehicleModel.trim()) newErrors.vehicleModel = 'Vehicle model is required (e.g. 2024 Porsche 911 GT3)';
    if (!formData.preferredDate) newErrors.preferredDate = 'Please select a preferred date';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Generate reference code
    const refCode = `DRIP-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(refCode);
    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#D10A24', '#ffffff', '#222222']
      });
    } catch (e) {
      // Confetti fallback
    }
  };

  // WhatsApp concierge direct booking link
  const getWhatsAppBookingUrl = () => {
    const text = encodeURIComponent(
      `Hello DRIP AUTO DETAILING Concierge!\n\nI have requested a booking reservation:\n` +
      `Reference: ${bookingRef}\n` +
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Vehicle: ${formData.vehicleModel}\n` +
      `Service: ${formData.service}\n` +
      `Preferred Date: ${formData.preferredDate} at ${formData.preferredTime}\n` +
      `Note: ${formData.message || 'None'}`
    );
    return `https://wa.me/918660170853?text=${text}`;
  };

  return (
    <section id="booking" className="relative py-28 bg-[#040404] text-white overflow-hidden">
      {/* Studio Lighting ambient with High Contrast Shadows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#D10A24]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D10A24]/15 border border-[#D10A24]/50 text-[#D10A24] font-mono-tech text-xs uppercase tracking-wider mb-4 shadow-[0_0_20px_rgba(209,10,36,0.35)]">
            <Calendar className="w-3.5 h-3.5" />
            <span>DIRECT BAY RESERVATION</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            RESERVE YOUR <span className="text-red-metallic">DETAILING BAY.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-neutral-300 max-w-xl mx-auto mt-3">
            Secure your allocation in our ISO-5 cleanroom detailing studio. Our master craftsmen accommodate a strictly limited number of exotics per week.
          </p>
        </div>

        {/* Confirmation State vs Booking Form */}
        {isSubmitted ? (
          <div className="bg-[#09090c] border border-[#D10A24]/60 rounded-3xl p-8 sm:p-12 text-center shadow-deep-studio animate-in fade-in duration-500">
            <div className="w-16 h-16 rounded-full bg-[#D10A24]/20 border border-[#D10A24] flex items-center justify-center text-[#D10A24] mx-auto mb-6">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <span className="font-mono-tech text-xs text-[#A5A5A5] uppercase tracking-widest block">
              RESERVATION INQUIRY RECEIVED
            </span>

            <h3 className="font-display font-black text-3xl sm:text-4xl text-white mt-1">
              RESERVATION REF: <span className="text-[#D10A24]">{bookingRef}</span>
            </h3>

            <p className="font-sans text-sm text-neutral-300 max-w-lg mx-auto mt-4 leading-relaxed">
              Thank you, <strong className="text-white">{formData.name}</strong>. Your requested detailing reservation for your <strong className="text-white">{formData.vehicleModel}</strong> ({formData.service}) has been staged for concierge intake.
            </p>

            <div className="my-6 p-4 rounded-xl bg-black/60 border border-white/10 max-w-md mx-auto text-left font-mono-tech text-xs text-[#A5A5A5] space-y-1.5">
              <div>Requested Date: <strong className="text-white">{formData.preferredDate}</strong> ({formData.preferredTime})</div>
              <div>Contact: <strong className="text-white">{formData.phone}</strong></div>
              <div>Bay Assigned: <strong className="text-emerald-400">Bay 01 (Cleanroom Daylight)</strong></div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 max-w-md mx-auto text-[11px] font-mono-tech text-amber-300 flex items-center gap-2 mb-6 text-left">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
              <span>Demonstration state: Database connection is simulated. Send via WhatsApp to dispatch directly to concierge.</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-mono-tech text-xs tracking-wider uppercase font-bold transition-all shadow-[0_0_20px_rgba(37,211,102,0.5)] flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>CONFIRM VIA WHATSAPP CONCIERGE</span>
              </a>

              <button
                onClick={() => setIsSubmitted(false)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono-tech text-xs tracking-wider uppercase transition-all"
              >
                CREATE ANOTHER RESERVATION
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-[#09090c] border border-white/15 rounded-3xl p-6 sm:p-10 shadow-deep-studio space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div>
                <label className="block font-mono-tech text-xs text-[#A5A5A5] uppercase tracking-wider mb-2">
                  FULL NAME *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4 h-4 text-[#A5A5A5]" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Christian Von Koenig"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border ${
                      errors.name ? 'border-[#D10A24]' : 'border-white/15'
                    } text-white placeholder-neutral-500 font-sans text-sm focus:outline-none focus:border-[#D10A24] transition-colors`}
                  />
                </div>
                {errors.name && <span className="text-[11px] font-mono-tech text-[#D10A24] mt-1 block">{errors.name}</span>}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block font-mono-tech text-xs text-[#A5A5A5] uppercase tracking-wider mb-2">
                  PHONE NUMBER *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-[#A5A5A5]" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +1 (555) 234-5678"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border ${
                      errors.phone ? 'border-[#D10A24]' : 'border-white/15'
                    } text-white placeholder-neutral-500 font-sans text-sm focus:outline-none focus:border-[#D10A24] transition-colors`}
                  />
                </div>
                {errors.phone && <span className="text-[11px] font-mono-tech text-[#D10A24] mt-1 block">{errors.phone}</span>}
              </div>

              {/* Vehicle Model */}
              <div className="sm:col-span-2">
                <label className="block font-mono-tech text-xs text-[#A5A5A5] uppercase tracking-wider mb-2">
                  VEHICLE YEAR, MAKE & MODEL *
                </label>
                <div className="relative">
                  <Car className="absolute left-3.5 top-3.5 w-4 h-4 text-[#A5A5A5]" />
                  <input
                    type="text"
                    name="vehicleModel"
                    value={formData.vehicleModel}
                    onChange={handleChange}
                    placeholder="e.g. 2024 Porsche 911 GT3 RS (Guards Red)"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border ${
                      errors.vehicleModel ? 'border-[#D10A24]' : 'border-white/15'
                    } text-white placeholder-neutral-500 font-sans text-sm focus:outline-none focus:border-[#D10A24] transition-colors`}
                  />
                </div>
                {errors.vehicleModel && <span className="text-[11px] font-mono-tech text-[#D10A24] mt-1 block">{errors.vehicleModel}</span>}
              </div>

              {/* Service Selection */}
              <div>
                <label className="block font-mono-tech text-xs text-[#A5A5A5] uppercase tracking-wider mb-2">
                  CHOSEN SERVICE
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white font-sans text-sm focus:outline-none focus:border-[#D10A24] transition-colors"
                >
                  {serviceOptions.map((s) => (
                    <option key={s} value={s} className="bg-neutral-900 text-white">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred Date */}
              <div>
                <label className="block font-mono-tech text-xs text-[#A5A5A5] uppercase tracking-wider mb-2">
                  PREFERRED DATE *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-[#A5A5A5]" />
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border ${
                      errors.preferredDate ? 'border-[#D10A24]' : 'border-white/15'
                    } text-white font-sans text-sm focus:outline-none focus:border-[#D10A24] transition-colors`}
                  />
                </div>
                {errors.preferredDate && <span className="text-[11px] font-mono-tech text-[#D10A24] mt-1 block">{errors.preferredDate}</span>}
              </div>

              {/* Preferred Time Slot */}
              <div className="sm:col-span-2">
                <label className="block font-mono-tech text-xs text-[#A5A5A5] uppercase tracking-wider mb-2">
                  PREFERRED TIME SLOT
                </label>
                <div className="relative">
                  <Clock className="absolute left-3.5 top-3.5 w-4 h-4 text-[#A5A5A5]" />
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white font-sans text-sm focus:outline-none focus:border-[#D10A24] transition-colors"
                  >
                    {timeOptions.map((t) => (
                      <option key={t} value={t} className="bg-neutral-900 text-white">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Additional Message */}
              <div className="sm:col-span-2">
                <label className="block font-mono-tech text-xs text-[#A5A5A5] uppercase tracking-wider mb-2">
                  ADDITIONAL SPECIFICATIONS OR CONCERNS
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Detail any specific issues (e.g. acid rain water etching, track rubber scuffs, delicate custom badges)..."
                  className="w-full p-4 rounded-xl bg-black/60 border border-white/15 text-white placeholder-neutral-500 font-sans text-sm focus:outline-none focus:border-[#D10A24] transition-colors"
                />
              </div>
            </div>

            {/* Disclaimer */}
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono-tech text-[#A5A5A5] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D10A24] shrink-0" />
              <span>Cleanroom reservation hold. A concierge specialist will reach out within 2 hours to confirm vehicle intake logistics.</span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs tracking-wider uppercase font-bold transition-all shadow-[0_0_25px_rgba(209,10,36,0.65)] hover:shadow-[0_0_35px_rgba(209,10,36,0.95)] hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 group"
            >
              <Send className="w-4 h-4" />
              <span>REQUEST BAY ALLOCATION</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
