import React from 'react';
import DripLogo from './DripLogo';
import { Instagram, Phone, MapPin, Mail, ArrowUp, ShieldCheck, Heart } from 'lucide-react';

export default function Footer({ onSelectService }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About DRIP', href: '#why-us' },
    { name: 'Services', href: '#services' },
    { name: 'Transformation Process', href: '#transformation' },
    { name: 'Hydrophobic Tech', href: '#hydrophobic' },
    { name: 'Paint Correction', href: '#paint-correction' },
    { name: 'Custom Wrap Studio', href: '#wrap-customizer' },
    { name: 'Pricing Matrix', href: '#pricing' },
    { name: 'Gallery Archive', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Reserve Bay', href: '#booking' },
    { name: 'Contact Concierge', href: '#contact' },
  ];

  const serviceLinks = [
    'Exterior Car Detailing',
    'Interior Deep Cleaning',
    'Ceramic Coating',
    'Paint Protection Film (PPF)',
    'Paint Correction',
    'Premium Car Wash',
    'Interior Restoration',
    'Car Polishing',
  ];

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#040404] border-t border-white/15 text-neutral-400 relative z-20 select-none shadow-deep-studio">
      {/* Top Banner with Brand Tagline */}
      <div className="border-b border-white/10 py-8 bg-gradient-to-r from-[#040404] via-[#0d0406] to-[#040404]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D10A24] animate-ping" />
            <span className="font-display font-bold text-lg text-white">
              DRIP AUTO DETAILING
            </span>
            <span className="text-white/20 hidden sm:inline">|</span>
            <span className="text-xs font-mono-tech text-[#A5A5A5] tracking-widest uppercase">
              WHERE EVERY DETAIL MAKES A DIFFERENCE.
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-mono-tech text-[#A5A5A5] hover:text-white px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#D10A24]" />
          </button>
        </div>
      </div>

      {/* Main Multi-Column Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <DripLogo />
            <p className="font-sans text-sm text-[#A5A5A5] leading-relaxed max-w-sm mt-3">
              DRIP AUTO DETAILING is an award-winning luxury automotive detailing sanctuary. We engineer liquid mirror reflections, permanent molecular ceramic defense, and invisible self-healing film for the world's most discerning automobile collectors.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono-tech text-neutral-300">
                IDA Certified
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono-tech text-neutral-300">
                Gtechniq Accredited
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono-tech text-neutral-300">
                XPEL Certified
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-mono-tech text-xs text-white uppercase tracking-wider font-bold mb-4">
              SITE NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs font-mono-tech">
              {navLinks.slice(0, 6).map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-[#A5A5A5] hover:text-[#D10A24] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quicklist */}
          <div>
            <h4 className="font-mono-tech text-xs text-white uppercase tracking-wider font-bold mb-4">
              SERVICES
            </h4>
            <ul className="space-y-2 text-xs font-mono-tech">
              {serviceLinks.map((svc) => (
                <li key={svc}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#services');
                    }}
                    className="text-[#A5A5A5] hover:text-[#D10A24] transition-colors"
                  >
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Concierge & Hours */}
          <div>
            <h4 className="font-mono-tech text-xs text-white uppercase tracking-wider font-bold mb-4">
              CONCIERGE INTAKE
            </h4>
            <div className="space-y-3 text-xs font-mono-tech text-[#A5A5A5]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D10A24] shrink-0 mt-0.5" />
                <span>Nagasandra, Bengaluru, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D10A24] shrink-0" />
                <a href="tel:+918660170853" className="hover:text-white transition-colors">+91 8660170853</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D10A24] shrink-0" />
                <a href="mailto:akshaybande37@gmail.com" className="hover:text-white transition-colors">akshaybande37@gmail.com</a>
              </div>
              <div className="pt-2">
                <span className="text-white block font-semibold mb-1">Studio Hours:</span>
                <span>Open Daily: 09:00 AM – 08:00 PM</span>
                <span className="block text-emerald-400">WhatsApp: +91 8660170853</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-tech text-[#A5A5A5]">
          <div>
            &copy; 2026 DRIP AUTO DETAILING. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span>&bull;</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span>&bull;</span>
            <span className="hover:text-white cursor-pointer">Warranty Register</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
