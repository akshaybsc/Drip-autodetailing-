import React from 'react';
import { MapPin, Phone, MessageSquare, Instagram, Mail, Clock, ShieldCheck, ExternalLink } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#ff1e27] text-xs font-mono-tech tracking-widest uppercase mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>Studio Location & Intake</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight mb-4">
            VISIT OUR <span className="text-[#ff1e27]">STUDIO</span>.
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-light">
            DRIP AUTO DETAILING welcomes collectors and private owners for cleanroom consultations, paint depth inspections, and vehicle drop-offs.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            {/* Studio Identity Card */}
            <div className="p-7 rounded-2xl bg-[#0c0c11] border border-white/10 hover:border-[#ff1e27]/40 transition-colors">
              <div className="text-xs font-mono-tech uppercase tracking-widest text-[#ff1e27] font-semibold mb-2">
                Brand Headquarters
              </div>
              <h3 className="font-display font-extrabold text-2xl text-white mb-2">
                DRIP AUTO DETAILING
              </h3>
              <p className="text-xs text-white/60 font-light mb-6">
                "Where Every Detail Makes a Difference."
              </p>

              <div className="space-y-4 text-xs sm:text-sm text-white/80">
                {/* Business Address Placeholder */}
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-[#ff1e27]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] text-white/50 uppercase">Studio Address</div>
                    <div className="font-medium text-white">[Business Address Placeholder]</div>
                    <div className="text-[11px] text-white/50">Private Cleanroom Facility & Enclosed Vehicle Bay</div>
                  </div>
                </div>

                {/* Contact Number Placeholder */}
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-[#ff1e27]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] text-white/50 uppercase">Concierge Phone</div>
                    <div className="font-medium text-white">[Contact Number Placeholder]</div>
                    <div className="text-[11px] text-white/50">Direct Line &bull; 8:00 AM &ndash; 7:00 PM Daily</div>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-[#ff1e27]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] text-white/50 uppercase">Studio Hours</div>
                    <div className="font-medium text-white">Monday &ndash; Saturday: 08:00 &ndash; 19:00</div>
                    <div className="text-[11px] text-white/50">Sunday: Reserved for VIP Single-Car Projects</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Connect Buttons: WhatsApp & Instagram */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* WhatsApp Button */}
              <a
                href="https://api.whatsapp.com/send?phone=18005553747&text=Hello%20DRIP%20Auto%20Detailing%2C%20I%20am%20inquiring%20about%20a%20detailing%20session."
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-gradient-to-br from-[#25D366]/20 to-black border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/30 transition-all flex items-center justify-between group shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-[#25D366]" />
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#25D366] transition-colors">
                      WhatsApp Us
                    </div>
                    <div className="text-[10px] font-mono-tech text-white/60">Instant Reply</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-[#25D366] transition-colors" />
              </a>

              {/* Instagram Link Placeholder */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-gradient-to-br from-pink-950/20 to-black border border-pink-500/30 text-pink-400 hover:bg-pink-950/30 transition-all flex items-center justify-between group shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-pink-400" />
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-pink-400 transition-colors">
                      Instagram
                    </div>
                    <div className="text-[10px] font-mono-tech text-white/60">[Instagram Link Placeholder]</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-pink-400 transition-colors" />
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Integration Placeholder with Dark Automotive Aesthetic */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0a0a0f] border border-white/10 overflow-hidden relative min-h-[380px] flex flex-col shadow-2xl">
            {/* Map Header Status */}
            <div className="p-4 bg-black/60 backdrop-blur-md border-b border-white/10 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff1e27] animate-ping" />
                <span className="text-xs font-mono-tech text-white/80 uppercase tracking-wider font-semibold">
                  Google Maps Integration Placeholder &bull; GPS 34°03'21"N 118°15'12"W
                </span>
              </div>
              <span className="text-[10px] font-mono-tech text-white/40 uppercase">Studio Bay 04</span>
            </div>

            {/* Interactive Dark Map Mockup with Studio Pin */}
            <div className="relative flex-1 bg-[#0b0c10] overflow-hidden flex items-center justify-center">
              {/* Stylized vector map grid background */}
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage: `radial-gradient(#ff1e27 0.75px, transparent 0.75px), radial-gradient(#ffffff 0.75px, #0b0c10 0.75px)`,
                  backgroundSize: '30px 30px',
                  backgroundPosition: '0 0, 15px 15px'
                }}
              />

              {/* Road vectors simulation */}
              <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="20%" x2="100%" y2="80%" stroke="#ffffff" strokeWidth="2" strokeDasharray="6 6" />
                <line x1="0" y1="70%" x2="100%" y2="20%" stroke="#ffffff" strokeWidth="1.5" />
                <line x1="30%" y1="0" x2="60%" y2="100%" stroke="#ffffff" strokeWidth="2" />
                <circle cx="50%" cy="50%" r="80" stroke="#ff1e27" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="50%" cy="50%" r="140" stroke="#ff1e27" strokeWidth="0.5" />
              </svg>

              {/* Central Pin */}
              <div className="relative z-10 flex flex-col items-center animate-bounce-subtle">
                <div className="px-4 py-2 rounded-xl bg-black/90 border border-[#ff1e27] text-white text-xs font-mono-tech shadow-[0_0_25px_rgba(255,30,39,0.7)] mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#ff1e27]" />
                  <span className="font-bold">DRIP AUTO DETAILING STUDIO</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#ff1e27] flex items-center justify-center text-white shadow-[0_0_20px_#ff1e27]">
                  <MapPin className="w-6 h-6 fill-white text-[#ff1e27]" />
                </div>
                <div className="w-4 h-1.5 bg-[#ff1e27]/50 rounded-full blur-sm mt-1" />
              </div>

              {/* Map Footer Note */}
              <div className="absolute bottom-4 inset-x-4 bg-black/85 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center justify-between text-xs font-mono-tech text-white/70">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Enclosed trailer transport & valet collection available upon request.</span>
                </div>
                <span className="text-[#ff1e27] font-semibold text-[11px] hidden sm:inline">[Google Maps Integration Placeholder]</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
