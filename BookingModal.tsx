import React from "react";

export default function Logo() {
  return (
    <div className="flex items-center gap-1.5 font-sans select-none">
      {/* The text container with a clean relative positioning for the slit */}
      <div className="relative inline-block leading-none">
        {/* "BreakLead" as a single word in styled extra bold/black italic deep blue */}
        <span 
          className="italic font-black tracking-tighter text-[#004D7A] leading-none select-none"
          style={{
            fontSize: "26px",
            letterSpacing: "-1.2px",
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
          }}
        >
          BreakLead
        </span>
        {/* Horizontal slit line cutting through the middle of the text */}
        {/* We make it 2px tall, pure white, and position it perfectly */}
        <div className="absolute left-0 right-0 h-[2px] bg-[#FFFFFF] top-[50%] -translate-y-1/2 pointer-events-none" />
      </div>

      {/* Two-layer skewed tree/arrow in black matching the logo exactly */}
      <div className="inline-block relative shrink-0" style={{ transform: 'skewX(-14deg)' }}>
        <svg 
          className="h-[22px] w-[18px] text-[#000000] fill-current" 
          viewBox="0 0 100 110"
          aria-hidden="true"
        >
          {/* Top Triangle */}
          <polygon points="50,10 10,62 90,62" />
          {/* Bottom Triangle */}
          <polygon points="50,44 0,102 100,102" />
        </svg>
      </div>
    </div>
  );
}

