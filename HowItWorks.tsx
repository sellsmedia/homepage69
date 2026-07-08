import React from "react";
import { motion } from "motion/react";

export default function WhyBreakLead() {
  const oldWay = [
    "Manually searching directories for hours to find businesses with missing or broken sites.",
    "Stale email list files that cause 30%+ hard bounce rates and trash your domain authority.",
    "Paying expensive monthly recurring software fees for data tools you barely use.",
    "Messy spreadsheets and scattered text files with zero unified prospecting workflow."
  ];

  const breakleadWay = [
    "Dynamic instant search all over the world with automated web existence check.",
    "On-demand leads verification ensuring 99.9% accurate contact and delivery rates.",
    "Zero contract pay-as-you-go pricing credits where you only pay when unlocking verified data.",
    "Streamlined outreach workflow to pitch and close high-ticket clients easily."
  ];

  return (
    <section className="py-24 bg-[#F8F8F8] border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 bg-[#FFFFFF] border border-[#E5E7EB] px-3.5 py-1.5 rounded-full shadow-xs">
            Direct comparison
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#111111] tracking-tight leading-tight">
            Stop Burning Hours On Outreach Prospecting
          </h2>
          <p className="text-sm text-[#6B7280] font-medium leading-relaxed">
            See how BreakLead revolutionizes outbound agency prospecting compared to historical manual methodologies.
          </p>
        </div>

        {/* Side by Side Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          
          {/* Old Way Card */}
          <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-8 lg:p-10 flex flex-col justify-between shadow-xs relative">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#111111]">
                    The Old Prospecting Way
                  </h3>
                  <p className="text-[11px] text-[#6B7280] font-semibold">Slow, frustrating & extremely expensive</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6 space-y-4">
                {oldWay.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-red-500 font-bold shrink-0 mt-0.5 font-mono">—</span>
                    <span className="text-xs text-slate-500 font-medium leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 text-xs text-red-600 font-bold uppercase tracking-wider flex items-center gap-1">
              <span>Average Outcome: Hard Bounce & Low replies</span>
            </div>
          </div>

          {/* Breaklead Way Card */}
          <div className="bg-[#FFFFFF] border border-[#111111] rounded-2xl p-8 lg:p-10 flex flex-col justify-between shadow-md relative overflow-hidden">
            {/* Top blue badge corner accent */}
            <div className="absolute top-0 right-0 bg-[#0B5C8F] text-white text-[9px] font-black uppercase tracking-widest px-4 py-1 rounded-bl-lg">
              Optimized
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#111111]">
                    The BreakLead Way
                  </h3>
                  <p className="text-[11px] text-[#0B5C8F] font-bold">Fast, accurate, automated & ROI focused</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6 space-y-4">
                {breakleadWay.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-green-600 font-bold shrink-0 mt-0.5 font-mono">✓</span>
                    <span className="text-xs text-slate-800 font-semibold leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 text-xs text-emerald-600 font-bold uppercase tracking-wider flex items-center gap-1">
              <span>Average Outcome: More website design sales calls booked</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
