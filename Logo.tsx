import React from "react";

interface PricingProps {
  onOpenBooking: () => void;
}

const PLANS_DATA = [
  {
    name: "Free Trial",
    price: "$0",
    leads: "10",
    bonus: "—",
    totalCredits: "10",
    popular: false,
    isFree: true,
    color: "bg-[#F3F4F6]",
    textColor: "text-[#111111]",
    features: [
      "10 Free Lead Unlocks",
      "10 Base Leads included",
      "Instant Lead Credit Delivery",
      "Exact Phone & Email Verification",
      "Unlimited Category Searches",
      "Credits never expire"
    ]
  },
  {
    name: "Starter",
    price: "$1",
    leads: "10",
    bonus: "+2 Credits",
    totalCredits: "12",
    popular: false,
    isFree: false,
    color: "bg-[#F3F4F6]",
    textColor: "text-[#111111]",
    features: [
      "12 Premium Lead Unlocks",
      "10 Base Leads included",
      "+2 Free Bonus Credits",
      "Exact Phone & Email Verification",
      "Unlimited Category Searches",
      "Pay-per-unlock model",
      "Credits never expire"
    ]
  },
  {
    name: "Basic",
    price: "$20",
    leads: "200",
    bonus: "+20 Credits",
    totalCredits: "220",
    popular: false,
    isFree: false,
    color: "bg-[#F3F4F6]",
    textColor: "text-[#111111]",
    features: [
      "220 Premium Lead Unlocks",
      "200 Base Leads included",
      "+20 Free Bonus Credits",
      "Exact Phone & Email Verification",
      "Unlimited Category Searches",
      "Pay-per-unlock model",
      "Credits never expire"
    ]
  },
  {
    name: "Growth",
    price: "$50",
    leads: "500",
    bonus: "+75 Credits",
    totalCredits: "575",
    popular: true,
    isFree: false,
    color: "bg-[#0B5C8F]/10 border-[#0B5C8F]/30",
    textColor: "text-[#0B5C8F]",
    features: [
      "575 Premium Lead Unlocks",
      "500 Base Leads included",
      "+75 Free Bonus Credits",
      "Exact Phone & Email Verification",
      "Unlimited Category Searches",
      "Pay-per-unlock model",
      "Credits never expire",
      "Best choice for growing agencies"
    ]
  },
  {
    name: "Pro",
    price: "$100",
    leads: "1,000",
    bonus: "+200 Credits",
    totalCredits: "1,200",
    popular: false,
    isFree: false,
    isCustom: false,
    color: "bg-[#F3F4F6]",
    textColor: "text-[#111111]",
    features: [
      "1,200 Premium Lead Unlocks",
      "1,000 Base Leads included",
      "+200 Free Bonus Credits",
      "Exact Phone & Email Verification",
      "Unlimited Category Searches",
      "Pay-per-unlock model",
      "Credits never expire",
      "Ultimate choice for bulk campaigns"
    ]
  },
  {
    name: "Enterprise",
    price: "Custom",
    leads: "Custom",
    bonus: "Tailored",
    totalCredits: "Custom",
    popular: false,
    isFree: false,
    isCustom: true,
    color: "bg-[#1E293B]/5 border-[#1E293B]/20",
    textColor: "text-[#1E293B]",
    features: [
      "Custom lead scraping packages",
      "Discuss & negotiate price-per-lead",
      "High-level bulk operations",
      "Dedicated account manager",
      "Prioritized search queues",
      "Custom API integration options",
      "Automated list deliveries"
    ]
  }
];

export default function Pricing({ onOpenBooking }: PricingProps) {
  return (
    <section className="py-24 bg-[#F8F8F8] border-b border-[#E5E7EB]" id="pricing">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 bg-[#FFFFFF] border border-[#E5E7EB] px-3.5 py-1.5 rounded-full shadow-xs inline-flex items-center gap-1.5">
            <span>Unbeatable Pay-As-You-Go pricing</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#111111] tracking-tight leading-tight">
            Simple Credit Plans
          </h2>
          <p className="text-sm text-[#6B7280] font-medium leading-relaxed">
            Buy credits once. Unlock only the leads you need. No monthly recurring subscriptions, no contracts, and no hidden setup fees.
          </p>
        </div>

        {/* Global Values Callout Row */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 mb-16 text-xs text-[#111111] font-bold uppercase tracking-wider bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl px-6 py-4 max-w-3xl mx-auto shadow-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0B5C8F]" />
            <span>1 Credit = 1 Unlocked Lead</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0B5C8F]" />
            <span>Credits Never Expire</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0B5C8F]" />
            <span>No Monthly Subscriptions</span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 max-w-[95rem] mx-auto">
          {PLANS_DATA.map((plan, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col justify-between bg-[#FFFFFF] border rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md ${
                plan.popular
                  ? "border-[#0B5C8F] ring-2 ring-[#0B5C8F]/10 shadow-sm"
                  : "border-[#E5E7EB] shadow-xs"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0B5C8F] text-[#FFFFFF] text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-xs">
                  Most Popular
                </span>
              )}

              <div>
                {/* Header */}
                <div className="mb-6 space-y-2">
                  <h3 className={`text-lg font-black tracking-tight ${plan.popular ? "text-[#0B5C8F]" : "text-[#111111]"}`}>
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-[#111111] tracking-tight">{plan.price}</span>
                    <span className="text-xs text-[#6B7280] font-semibold">
                      {plan.isCustom ? "discussion" : plan.isFree ? "always" : "one-time"}
                    </span>
                  </div>
                </div>

                {/* Grid breakdown specs inside each card */}
                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 mb-6 space-y-2.5 font-sans">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-semibold">Base Leads:</span>
                    <span className="font-extrabold text-[#111111] font-mono">{plan.leads}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-dashed border-[#E5E7EB] pt-2.5">
                    <span className="text-slate-500 font-semibold">Bonus:</span>
                    <span className={`font-extrabold font-mono ${plan.bonus === "—" || plan.bonus === "Tailored" ? "text-slate-400" : "text-[#0B5C8F]"}`}>
                      {plan.bonus}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-[#E5E7EB] pt-2.5">
                    <span className="text-slate-900 font-bold">Total Credits:</span>
                    <span className={`text-sm font-black font-mono ${plan.popular ? "text-[#0B5C8F]" : "text-[#111111]"}`}>
                      {plan.totalCredits}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2 text-xs text-[#4B5563] font-medium leading-tight">
                      <span className={`text-sm shrink-0 font-bold ${plan.popular ? "text-[#0B5C8F]" : "text-slate-500"}`}>•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action */}
              <button
                onClick={onOpenBooking}
                className={`w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all active:scale-95 cursor-pointer ${
                  plan.popular
                    ? "bg-[#0B5C8F] hover:bg-[#084871] text-white shadow-sm"
                    : plan.isCustom
                      ? "bg-[#0B5C8F]/10 hover:bg-[#0B5C8F]/20 text-[#0B5C8F] border border-[#0B5C8F]/20"
                      : "bg-[#111111] hover:bg-[#000000] text-white"
                }`}
              >
                {plan.isCustom
                  ? "Contact Us / Discuss"
                  : plan.isFree
                    ? "Get 10 Free Credits"
                    : `Buy ${plan.totalCredits} Credits`}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
