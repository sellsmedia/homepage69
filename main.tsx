import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Statistics from "./components/Statistics";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import WhyBreakLead from "./components/WhyBreakLead";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#111111] selection:bg-[#0B5C8F]/20 selection:text-[#0B5C8F] antialiased">
      {/* Sticky Premium Navbar */}
      <Navbar 
        onOpenBooking={handleOpenBooking} 
      />

      {/* Hero Section */}
      <Hero onOpenBooking={handleOpenBooking} />

      {/* Live Counting Statistics Section */}
      <Statistics />

      {/* Features Grid */}
      <Features />

      {/* Timed Step-by-Step How It Works Workflow */}
      <HowItWorks />

      {/* Direct Prospecting Method Comparison Block */}
      <WhyBreakLead />

      {/* Verified Customer Testimonials Panel */}
      <Testimonials />

      {/* Flat Credits Pricing Matrix Grid */}
      <Pricing onOpenBooking={handleOpenBooking} />

      {/* Interactive FAQ Accordion Accordance Accord */}
      <FAQ />

      {/* Final Conversion Focused CTA Banner Block */}
      <section className="py-24 bg-[#111111] text-[#FFFFFF] text-center relative overflow-hidden">
        
        {/* Subtle mesh background underlays */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-10" 
          style={{ 
            backgroundImage: "radial-gradient(#FFFFFF 1.1px, transparent 1.1px)", 
            backgroundSize: "24px 24px" 
          }} 
        />

        {/* Ambient blue glow centered for high conversion vibe */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[#0B5C8F]/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">

          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight max-w-2xl mx-auto">
              Ready To Find Your Next Website Client?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed font-medium">
              Join thousands of digital agencies, freelance developers, and web designers utilizing BreakLead to bypass cold databases and secure direct bookings.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleOpenBooking}
              className="rounded-xl bg-[#FFFFFF] hover:bg-[#F8F8F8] text-[#111111] px-6 py-4 text-xs font-bold uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
              id="footer-cta-get-started-btn"
            >
              <span>Start Finding Leads</span>
            </button>
          </div>

        </div>
      </section>

      {/* Structured Minimal Footer */}
      <Footer />

      {/* Booking Modal Strategy reservation Form */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={handleCloseBooking} 
      />
    </div>
  );
}
