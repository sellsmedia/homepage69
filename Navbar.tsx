import React from "react";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FFFFFF] border-t border-[#E5E7EB] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Links Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-100">
          
          {/* Logo & Pitch Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <Logo />
            </div>
            <p className="text-xs text-[#6B7280] font-medium leading-relaxed max-w-sm">
              The premium lead generation and AI personalization platform built for web designers and agencies looking to close offline local business clients.
            </p>
          </div>

          {/* Spacer Column */}
          <div className="hidden md:col-span-2 md:block" />

          {/* Product Links Column */}
          <div className="col-span-3 space-y-4">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#111111]">
              Product
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-[#6B7280]">
              <li>
                <a href="#features" className="hover:text-[#111111] transition-colors">Features</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#111111] transition-colors">Pricing</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#111111] transition-colors">FAQ</a>
              </li>
              <li>
                <a href="#blog" className="hover:text-[#111111] transition-colors">Blog</a>
              </li>
            </ul>
          </div>

          {/* Company Links Column */}
          <div className="col-span-3 space-y-4">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#111111]">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-[#6B7280]">
              <li>
                <a href="#contact" className="hover:text-[#111111] transition-colors">Contact</a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-[#111111] transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#terms" className="hover:text-[#111111] transition-colors">Terms of Service</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Attribution & Founders Info */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-[#6B7280]">
          <div>
            &copy; {currentYear} BreakLead.com. All rights reserved.
          </div>
          
          {/* Strict human attribution */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
            <span>Founded by <span className="text-slate-900 font-extrabold">Aman Ali</span></span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span>Co-founded by <span className="text-slate-900 font-extrabold">Afzal Ali</span></span>
          </div>
        </div>

      </div>
    </footer>
  );
}
