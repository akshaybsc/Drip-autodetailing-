import React from 'react';
import { Phone, MessageSquare, MapPin, Mail, Instagram, Clock, ExternalLink, Navigation, ShieldCheck } from 'lucide-react';

export default function Contact() {
  // Studio contact details
  const contactInfo = {
    phone: "+91 8660170853",
    phoneTel: "+918660170853",
    whatsapp: "+91 8660170853",
    whatsappUrl: "https://wa.me/918660170853",
    email: "akshaybande37@gmail.com",
    instagram: "@nexora.webstudiohub",
    instagramUrl: "https://www.instagram.com/nexora.webstudiohub/",
    address: "Nagasandra",
    cityStateZip: "Bengaluru, Karnataka, India",
    mapsUrl: "https://maps.app.goo.gl/9w56vidBBy3pyEqDA",
    hours: [
      { days: "Monday – Sunday", hours: "09:00 AM – 08:00 PM" },
      { days: "Studio Visits", hours: "Open Daily • Walk-ins & Appointments" }
    ]
  };

  return (
    <section id="contact" className="relative py-28 bg-[#040404] text-white overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D10A24]/15 border border-[#D10A24]/50 text-[#D10A24] font-mono-tech text-xs uppercase tracking-wider mb-4 shadow-[0_0_20px_rgba(209,10,36,0.35)]">
            <MapPin className="w-3.5 h-3.5" />
            <span>STUDIO SANCTUARY</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95] drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            CONNECT WITH
            <br />
            <span className="text-red-metallic">THE CONCIERGE.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-neutral-300 max-w-2xl mt-4 leading-relaxed">
            Our cleanroom studio welcomes private client appointments, consultations, and closed-carrier transporter intake. Reach out directly via phone, WhatsApp, or email.
          </p>
        </div>

        {/* Contact Layout: Info Cards on Left + Google Maps Interactive Mockup on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Direct Channels with High Contrast Shadows */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Phone */}
            <a
              href={`tel:${contactInfo.phoneTel}`}
              className="p-5 rounded-2xl bg-[#09090c] border border-white/15 hover:border-[#D10A24]/80 transition-all flex items-center justify-between group shadow-deep-studio"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#D10A24]/10 border border-[#D10A24]/30 flex items-center justify-center text-[#D10A24]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block">
                    TELEPHONE CONCIERGE
                  </span>
                  <span className="font-display font-bold text-lg text-white group-hover:text-[#D10A24] transition-colors">
                    {contactInfo.phone}
                  </span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#A5A5A5] group-hover:text-white transition-colors" />
            </a>

            {/* WhatsApp Direct */}
            <a
              href={contactInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#121214] border border-white/10 hover:border-[#25D366]/60 transition-all flex items-center justify-between group shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center text-[#25D366]">
                  <MessageSquare className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block">
                    WHATSAPP DIRECT DISPATCH
                  </span>
                  <span className="font-display font-bold text-lg text-white group-hover:text-[#25D366] transition-colors">
                    {contactInfo.whatsapp}
                  </span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#A5A5A5] group-hover:text-white transition-colors" />
            </a>

            {/* Email */}
            <a
              href={`mailto:${contactInfo.email}`}
              className="p-5 rounded-2xl bg-[#121214] border border-white/10 hover:border-[#D10A24]/60 transition-all flex items-center justify-between group shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#D10A24]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block">
                    EMAIL INQUIRIES
                  </span>
                  <span className="font-sans font-semibold text-sm sm:text-base text-white group-hover:text-[#D10A24] transition-colors">
                    {contactInfo.email}
                  </span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#A5A5A5] group-hover:text-white transition-colors" />
            </a>

            {/* Instagram */}
            <a
              href={contactInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#121214] border border-white/10 hover:border-pink-500/60 transition-all flex items-center justify-between group shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-500">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block">
                    INSTAGRAM PORTFOLIO
                  </span>
                  <span className="font-display font-bold text-lg text-white group-hover:text-pink-400 transition-colors">
                    {contactInfo.instagram}
                  </span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#A5A5A5] group-hover:text-white transition-colors" />
            </a>

            {/* Opening Hours Box */}
            <div className="p-6 rounded-2xl bg-[#121214] border border-white/10 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-4 h-4 text-[#D10A24]" />
                <span className="font-mono-tech text-xs text-white uppercase tracking-wider font-bold">
                  STUDIO OPERATING HOURS
                </span>
              </div>
              <div className="space-y-2 text-xs font-mono-tech text-[#A5A5A5]">
                {contactInfo.hours.map((h, i) => (
                  <div key={i} className="flex justify-between py-1 border-b border-white/5 last:border-0">
                    <span>{h.days}:</span>
                    <span className="text-white font-medium">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Dark Mode Google Maps Placeholder */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-white/15 bg-[#121214] relative shadow-2xl flex flex-col justify-between min-h-[460px]">
            {/* Styled Dark Mode Map Graphic Background */}
            <div className="relative flex-1 w-full overflow-hidden bg-[#0c0c10] flex items-center justify-center">
              {/* Map vector grid lines */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px'
                }}
              />

              {/* Map roads simulation */}
              <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
                <path d="M-50,200 Q200,100 500,300 T1000,200" stroke="#333340" strokeWidth="12" fill="none" />
                <path d="M200,-50 L350,550" stroke="#333340" strokeWidth="8" fill="none" />
                <path d="M600,-50 L550,550" stroke="#252530" strokeWidth="6" fill="none" />
                <circle cx="50%" cy="50%" r="90" stroke="#D10A24" strokeWidth="1.5" fill="none" strokeDasharray="6 4" className="animate-spin" style={{ animationDuration: '30s' }} />
              </svg>

              {/* Studio Cleanroom Location Pin */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-[#D10A24] border-4 border-[#080808] flex items-center justify-center text-white shadow-[0_0_35px_rgba(209,10,36,0.9)] animate-bounce">
                  <MapPin className="w-7 h-7" />
                </div>
                <div className="mt-3 px-4 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/20 font-mono-tech text-xs text-white text-center shadow-2xl">
                  <span className="font-bold text-[#D10A24] block">DRIP AUTO DETAILING HQ</span>
                  <span className="text-[#A5A5A5] text-[11px]">{contactInfo.address}</span>
                </div>
              </div>
            </div>

            {/* Bottom Address Bar & Directions Action */}
            <div className="p-6 bg-black/90 backdrop-blur-md border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="font-mono-tech text-[10px] text-[#A5A5A5] uppercase tracking-wider block">
                  PHYSICAL FACILITY ADDRESS
                </span>
                <div className="font-display font-bold text-lg text-white">
                  {contactInfo.address}
                </div>
                <span className="font-mono-tech text-xs text-[#A5A5A5]">
                  {contactInfo.cityStateZip}
                </span>
              </div>

              <a
                href={contactInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white font-mono-tech text-xs tracking-wider uppercase font-bold transition-all shadow-[0_0_20px_rgba(209,10,36,0.6)] flex items-center justify-center gap-2 group whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" />
                <span>GET DIRECTIONS</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
