import React, { useState } from 'react';
import LoadingIntro from './components/LoadingIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CarTransformation from './components/CarTransformation';
import WaterEffect from './components/WaterEffect';
import PaintCorrection from './components/PaintCorrection';
import WrapCustomizer from './components/WrapCustomizer';
import Pricing from './components/Pricing';
import Services from './components/Services';
import Gallery from './components/Gallery';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StudioSpotlight from './components/StudioSpotlight';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Volume2, VolumeX, MessageSquare, Calendar } from 'lucide-react';

export default function App() {
  // Initialize Lenis smooth scroll synced with GSAP
  useSmoothScroll();

  const [introFinished, setIntroFinished] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState(null);
  const [isAudioMuted, setIsAudioMuted] = useState(true);

  const scrollToBooking = (config = null) => {
    if (config) {
      setSelectedServiceForBooking(config);
    }
    const el = document.querySelector('#booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const el = document.querySelector('#services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Subtle luxury studio atmosphere sound generator using Web Audio API
  const toggleStudioAudio = () => {
    if (isAudioMuted) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();

        // Warm deep luxury tone
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(55, ctx.currentTime);
        gain.gain.setValueAtTime(0.015, ctx.currentTime);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        setIsAudioMuted(false);
      } catch (e) {
        setIsAudioMuted(false);
      }
    } else {
      setIsAudioMuted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#040404] text-[#FFFFFF] relative selection:bg-[#D10A24] selection:text-white">
      {/* Section 03: Loading Intro Animation */}
      <LoadingIntro onComplete={() => setIntroFinished(true)} />

      {/* Studio Spotlight Dynamic Cursor Lighting */}
      <StudioSpotlight />

      {/* Section 15: Navigation System */}
      <Navbar onOpenBooking={() => scrollToBooking()} />

      {/* Section 04: Cinematic Hero Section ("FILTHY TO FLAWLESS.") */}
      <Hero
        onOpenBooking={() => scrollToBooking()}
        onExploreServices={scrollToServices}
      />

      {/* Section 05: Scroll-Driven Car Transformation (6 Frames pinned GSAP ScrollTrigger) */}
      <CarTransformation onBookService={(svc) => scrollToBooking(svc)} />

      {/* Section 06: Water and Hydrophobic Animation ("WATER CAN'T STAY HERE.") */}
      <WaterEffect onBookCeramic={() => scrollToBooking({ id: 'ceramic-coating', title: 'Ceramic Coating' })} />

      {/* Section 07: Paint Correction Animation ("ERASE EVERY SWIRL." & 3,386 -> 0 Counter) */}
      <PaintCorrection onBookCorrection={(svc) => scrollToBooking(svc)} />

      {/* Section 08: Interactive Car Wrap Customisation ("PICK YOUR WRAP.") */}
      <WrapCustomizer onBookWrap={(wrap) => scrollToBooking(wrap)} />

      {/* Section 09: Vehicle Pricing Interface ("PRICE IT. BOOK IT.") */}
      <Pricing onOpenBookingForm={(cfg) => scrollToBooking(cfg)} />

      {/* Section 10: Premium Service Sections (8 Tiers with Asymmetric Layouts) */}
      <Services onBookService={(svc) => scrollToBooking(svc)} />

      {/* Section 11: Cinematic Gallery (Asymmetric Before/After & Lightbox) */}
      <Gallery />

      {/* Section 12: Why Drip Auto Detailing ("DETAILING IS NOT JUST A SERVICE. IT'S AN ART.") */}
      <WhyUs onBookNow={() => scrollToBooking()} />

      {/* Section 13: Testimonials Carousel */}
      <Testimonials />

      {/* Section 09: Vehicle Booking Form & Validation */}
      <Booking preselectedConfig={selectedServiceForBooking} />

      {/* Section 14: Contact & Studio Sanctuary (Maps, Hours, Concierge) */}
      <Contact />

      {/* Footer */}
      <Footer onSelectService={(svc) => scrollToBooking(svc)} />

      {/* Floating Concierge Action Buttons (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        {/* Studio Atmosphere Sound Toggle */}
        <button
          onClick={toggleStudioAudio}
          className="p-3 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-white/70 hover:text-white hover:border-[#D10A24] transition-all shadow-xl"
          title={isAudioMuted ? "Enable Studio Atmosphere Sound" : "Mute Studio Sound"}
        >
          {isAudioMuted ? (
            <VolumeX className="w-4 h-4 text-white/50" />
          ) : (
            <Volume2 className="w-4 h-4 text-[#D10A24] animate-pulse" />
          )}
        </button>

        {/* Floating Direct WhatsApp Button */}
        <a
          href="https://wa.me/918660170853?text=Hello%20DRIP%20Auto%20Detailing%2C%20I%20would%20like%20to%20inquire%20about%20booking%20my%20vehicle."
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 rounded-full bg-[#25D366] text-white hover:bg-[#20ba59] transition-all shadow-[0_0_20px_rgba(37,211,102,0.5)] hover:scale-105 flex items-center justify-center group"
          title="WhatsApp Concierge"
        >
          <MessageSquare className="w-5 h-5 fill-white" />
        </a>

        {/* Quick Reserve Pill */}
        <button
          onClick={() => scrollToBooking()}
          className="px-4 py-2.5 rounded-full bg-[#D10A24] hover:bg-[#b5081e] text-white text-xs font-mono-tech tracking-wider uppercase font-bold transition-all shadow-[0_0_25px_rgba(209,10,36,0.7)] hover:scale-105 flex items-center gap-2"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>RESERVE BAY</span>
        </button>
      </div>
    </div>
  );
}
