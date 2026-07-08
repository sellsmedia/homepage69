import React, { useState } from "react";
import Logo from "./Logo";

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5E7EB] bg-[#FFFFFF]/70 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Logo />
          </div>

          {/* Navigation Links - Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] transition-colors">
              How It Works
            </a>
            <a href="#pricing" className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] transition-colors">
              Pricing
            </a>
            <a href="#faq" className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] transition-colors">
              FAQ
            </a>
            <a href="#blog" className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] transition-colors">
              Blog
            </a>
          </nav>

          {/* Right Side Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={onOpenBooking} 
              className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] transition-colors cursor-pointer"
            >
              Login
            </button>
            <button
              onClick={onOpenBooking}
              className="rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] shadow-sm hover:bg-[#000000] transition-all cursor-pointer"
              id="desktop-nav-get-started-btn"
            >
              <span>Get Started</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-xs font-bold uppercase tracking-wider text-[#111111] hover:bg-[#F8F8F8] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? "Close" : "Menu"}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-[#FFFFFF] px-4 py-4 space-y-3">
          <a
            href="#features"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] hover:bg-[#F8F8F8] rounded-lg transition-all"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] hover:bg-[#F8F8F8] rounded-lg transition-all"
          >
            How It Works
          </a>
          <a
            href="#pricing"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] hover:bg-[#F8F8F8] rounded-lg transition-all"
          >
            Pricing
          </a>
          <a
            href="#faq"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] hover:bg-[#F8F8F8] rounded-lg transition-all"
          >
            FAQ
          </a>
          <a
            href="#blog"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] hover:bg-[#F8F8F8] rounded-lg transition-all"
          >
            Blog
          </a>
          
          <div className="border-t border-[#E5E7EB] pt-3 flex flex-col gap-2">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenBooking();
              }}
              className="w-full text-center py-2 text-xs font-bold uppercase tracking-wider text-[#6B7280] hover:text-[#111111] transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenBooking();
              }}
              className="w-full rounded-lg bg-[#111111] py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] text-center shadow-sm hover:bg-[#000000] transition-all"
              id="mobile-nav-get-started-btn"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
