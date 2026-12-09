import React, { useState, useEffect } from 'react';
import DripLogo from './DripLogo';
import { Phone, Calendar, Menu, X, ChevronRight } from 'lucide-react';

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#hero' },
    { name: 'ABOUT', href: '#why-us' },
    { name: 'SERVICES', href: '#services' },
    { name: 'PROCESS', href: '#transformation' },
    { name: 'HYDROPHOBIC', href: '#hydrophobic' },
    { name: 'CUSTOM WRAP', href: '#wrap-customizer' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'CONTACT', href: '#contact' },
  ];

  const scrollTo = (href) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Studio Broadcast Bar */}
      <div className="bg-[#040404] border-b border-white/10 py-1.5 px-4 text-xs font-mono-tech text-[#A5A5A5] relative z-50 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              CLEANROOM DETAILING BAYS ACTIVE
            </span>
            <span className="text-white/20">|</span>
            <span className="text-white/80">5000K Daylight Spectrum &bull; Zero Swirl Guarantee</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:+918660170853" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#D10A24]" />
              <span>Studio: +91 8660170853</span>
            </a>
            <span className="text-white/20">|</span>
            <span className="text-[#D10A24] font-semibold tracking-wider">WHERE EVERY DETAIL MAKES A DIFFERENCE</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          scrolled
            ? 'bg-[#040404]/95 backdrop-blur-2xl border-b border-white/15 shadow-deep-studio py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#hero');
            }}
          >
            <DripLogo />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-mono-tech tracking-wider">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="text-[#A5A5A5] hover:text-white transition-colors uppercase tracking-widest relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#D10A24] group-hover:w-full transition-all duration-300 rounded-full" />
              </a>
            ))}
          </nav>

          {/* Right Action: Red BOOK NOW button */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={onOpenBooking}
              className="relative group overflow-hidden px-5 py-2.5 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white text-xs font-mono-tech tracking-wider uppercase font-bold transition-all shadow-[0_0_25px_rgba(209,10,36,0.6)] hover:shadow-[0_0_35px_rgba(209,10,36,0.9)] hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              {/* Specular sheen pass */}
              <span className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-700 pointer-events-none" />
              <Calendar className="w-3.5 h-3.5" />
              <span>BOOK NOW</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-white hover:border-[#D10A24] transition-all"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Animated Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#080808]/98 backdrop-blur-2xl border-b border-white/10 px-6 py-8 transition-all animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="text-lg font-display tracking-wider text-neutral-300 hover:text-white flex items-center justify-between py-2 border-b border-white/5"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-[#D10A24]" />
                </a>
              ))}
              
              <div className="pt-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#D10A24] text-white font-mono-tech text-sm tracking-wider font-bold shadow-[0_0_25px_rgba(209,10,36,0.6)] flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>BOOK YOUR DETAIL</span>
                </button>
                <a
                  href="tel:+18005553747"
                  className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white font-mono-tech text-xs tracking-wider text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D10A24]" />
                  <span>(800) 555-DRIP</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
