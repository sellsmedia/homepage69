import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const FAQ_DATA = [
  {
    q: "How do prospecting credits work?",
    a: "One credit lets you unlock the full verified contact coordinates (phone number, email address, physical location) of any business with zero website presence. You are free to browse lists, search global cities, and view aggregate ratings without spending any credits."
  },
  {
    q: "Do my purchased credits expire?",
    a: "No! All credit bundles purchased on BreakLead are one-time payments and never expire. You can consume them at your own speed over days, months, or years."
  },
  {
    q: "Can I export unlocked leads to my CRM?",
    a: "Yes. Once you have unlocked a business lead using your credit balance, you can download all unlocked leads as an industry-standard CSV spreadsheet file with a single click. This file can be imported directly into HubSpot, Salesforce, or custom campaign mailers."
  },
  {
    q: "Are these businesses actually verified?",
    a: "Yes. Our systems check local directories and cross-reference multiple data points in real-time to confirm the business is actively operating and does not have a live public website. Contact details are verified on-demand when you click unlock."
  },
  {
    q: "Who is BreakLead built for?",
    a: "BreakLead is designed specifically for freelance web developers, digital marketing agencies, SEO professionals, and freelance graphic designers looking to sell professional online websites to established local businesses that currently lack a digital footprint."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-[#FFFFFF] border-b border-[#E5E7EB]" id="faq">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 bg-[#F8F8F8] border border-[#E5E7EB] px-3.5 py-1.5 rounded-full shadow-xs">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#111111] tracking-tight leading-tight">
            Common Inquiries
          </h2>
          <p className="text-sm text-[#6B7280] font-medium leading-relaxed">
            Everything you need to know about BreakLead credits, database verification, and lead export functionality.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#F8F8F8] border border-[#E5E7EB] rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer transition-colors hover:bg-slate-50"
                  id={`faq-btn-${idx}`}
                >
                  <div className="flex items-center gap-3 pr-4">
                    <span className="text-xs font-black text-[#0B5C8F] font-mono">Q</span>
                    <span className="text-sm font-bold text-[#111111]">{item.q}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-500 shrink-0 font-mono">
                    {isOpen ? "—" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs text-[#6B7280] font-medium leading-relaxed border-t border-slate-200/40">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
