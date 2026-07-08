import React from "react";
import { motion } from "motion/react";

const FEATURES_DATA = [
  {
    num: "01",
    title: "Smart Business Discovery",
    desc: "Filter local businesses by country, city, category, rating, and review count. Our system is optimized to only surface prospects with zero online web presence."
  },
  {
    num: "02",
    title: "Pay-Per-Unlock Credits",
    desc: "Buy credit bundles and unlock leads at your own pace. No locked recurring subscriptions, no contracts, and zero hidden discovery fees."
  },
  {
    num: "03",
    title: "Lead Management Center",
    desc: "All of your unlocked prospects are stored forever inside your dashboard. Filter, categorize, and download them anytime with complete ease."
  },
  {
    num: "04",
    title: "Live Verified Data",
    desc: "Say goodbye to stale database spreadsheets. Our leads are verified on-demand, giving you accurate, active phone numbers and emails."
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-[#F8F8F8] border-b border-[#E5E7EB]" id="features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 bg-[#FFFFFF] border border-[#E5E7EB] px-3.5 py-1.5 rounded-full shadow-xs">
            Core capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#111111] tracking-tight leading-tight">
            Everything You Need To Land Website Clients Faster
          </h2>
          <p className="text-sm text-[#6B7280] font-medium leading-relaxed">
            Stop searching local directories by hand. BreakLead automates finding high-ticket 
            service businesses that are ready for a professional website upgrade.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FEATURES_DATA.map((feat, idx) => {
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -5, shadow: "0 10px 30px -10px rgba(0,0,0,0.06)" }}
                transition={{ duration: 0.2 }}
                className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-8 flex gap-6 relative overflow-hidden group shadow-xs"
              >
                {/* Blue Hover Line Indicator */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-[#0B5C8F] transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                
                {/* Number Column */}
                <div className="w-12 h-12 rounded-xl bg-[#111111] flex items-center justify-center shrink-0 text-white font-mono text-sm font-black transition-all duration-300 group-hover:bg-[#0B5C8F] group-hover:text-[#FFFFFF] shadow-md">
                  {feat.num}
                </div>

                {/* Text Content Column */}
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-[#111111] tracking-tight">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed font-medium">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
