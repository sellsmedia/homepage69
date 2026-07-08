import React from "react";

const TESTIMONIALS_DATA = [
  {
    role: "Freelance Web Designer",
    name: "Alex Thorne",
    company: "Thorne Digital",
    rating: "5/5 Rating",
    text: "I booked 3 high-ticket restaurant website redesign deals within my first week using BreakLead credits. Searching London by hand used to take me hours of frustration. Now, I filter, unlock, and get custom pitches immediately."
  },
  {
    role: "Agency Founder",
    name: "Sarah Kim",
    company: "Ascent Marketing",
    rating: "5/5 Rating",
    text: "BreakLead changed our entire sales operations pipeline. Our SDRs don't guess anymore; they only target businesses without a website that already have 20+ reviews. This hyper-targeted filter results in an unbelievable 42% response velocity."
  },
  {
    role: "Web Developer",
    name: "Vikram Dev",
    company: "VeloCode Labs",
    rating: "5/5 Rating",
    text: "The combination of finding verified no-website local businesses and having the exact step-by-step pitching workflow to close clients is incredible. It's the most polished, value-focused outreach platform out there."
  },
  {
    role: "SEO Consultant",
    name: "Marcus Aurelius",
    company: "Empire SEO",
    rating: "5/5 Rating",
    text: "Most local lead databases are full of outdated garbage, but BreakLead is extremely accurate. I unlocked 20 dentist leads in Toronto that had zero web presence, pitched them custom audits, and signed 2 recurring retainers inside 10 days."
  },
  {
    role: "Digital Marketer",
    name: "Elena Rostova",
    company: "Apex Acquisition",
    rating: "5/5 Rating",
    text: "The search filters are a masterpiece. Being able to find local businesses with lots of reviews but no website means they already understand customer value but lack the technical infrastructure. It's a goldmine for agency owners."
  },
  {
    role: "Freelance Developer",
    name: "David Chen",
    company: "Zenith Apps",
    rating: "5/5 Rating",
    text: "Using the 10 free trial credits, I found a premium roofing contractor nearby with no website. I walked in with the generated BreakLead custom pitch script, and walked out with a signed $4,500 contract. This platform paid for itself before I even spent $1!"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#FFFFFF] border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 bg-[#F8F8F8] border border-[#E5E7EB] px-3.5 py-1.5 rounded-full shadow-xs">
            Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#111111] tracking-tight leading-tight">
            Loved By Hundreds of Agencies & Freelancers
          </h2>
          <p className="text-sm text-[#6B7280] font-medium leading-relaxed">
            See how web designers and digital marketers use BreakLead to scale their local business client acquisition.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#F8F8F8] border border-[#E5E7EB] rounded-2xl p-8 flex flex-col justify-between relative shadow-xs hover:border-slate-300 transition-all"
            >
              <div className="space-y-4">
                {/* Rating Text */}
                <div className="text-[10px] font-black tracking-wider uppercase text-[#0B5C8F]">
                  {t.rating}
                </div>

                {/* Review Text */}
                <p className="text-xs text-[#111111] font-semibold leading-relaxed">
                  "{t.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-6 border-t border-slate-200/60 mt-6">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-[#111111] text-xs">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="text-xs font-black text-[#111111]">
                    {t.name}
                  </div>
                  <div className="text-[10px] text-[#6B7280] font-bold">
                    {t.role}, <span className="font-extrabold text-slate-700">{t.company}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
