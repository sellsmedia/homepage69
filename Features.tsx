import React from "react";
import { motion } from "motion/react";

const STEPS_DATA = [
  {
    num: "01",
    title: "Set Your Filters",
    desc: "Choose your target country, city, local category, minimum rating, and minimum reviews to filter exactly the prospects you want."
  },
  {
    num: "02",
    title: "Browse Live Leads",
    desc: "See a curated, live feed of high-reputation service businesses that do not have a registered website."
  },
  {
    num: "03",
    title: "Unlock Contact Details",
    desc: "Use your available credit balance to instantly reveal accurate phone numbers, emails, and physical location coordinates."
  },
  {
    num: "04",
    title: "Pitch & Close",
    desc: "Reach out with our proven pitching scripts and templates. Contact the client directly and secure the deal."
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-[#FFFFFF] border-b border-[#E5E7EB]" id="how-it-works">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 bg-[#F8F8F8] border border-[#E5E7EB] px-3.5 py-1.5 rounded-full shadow-xs">
            Platform Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#111111] tracking-tight leading-tight">
            From Search To Client In Minutes
          </h2>
          <p className="text-sm text-[#6B7280] font-medium leading-relaxed">
            Our streamlined workflow removes the guesswork from agency outreach, letting you focus entirely on booking closing calls.
          </p>
        </div>

        {/* Steps Grid / Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[28px] left-[12%] right-[12%] h-[2px] bg-slate-100 -z-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS_DATA.map((step, idx) => {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center space-y-4 relative group"
                >
                  
                  {/* Circle Step Identifier */}
                  <div className="w-14 h-14 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] text-slate-400 group-hover:border-[#111111] group-hover:text-[#111111] flex items-center justify-center font-mono font-black text-sm transition-all duration-300 relative shadow-xs">
                    <span>{step.num}</span>
                  </div>

                  {/* Text Blocks */}
                  <div className="space-y-2 pt-2 px-4">
                    <h3 className="text-sm font-bold text-[#111111] uppercase tracking-wider">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] leading-relaxed font-medium">
                      {step.desc}
                    </p>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
