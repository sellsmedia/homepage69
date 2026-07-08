import React, { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";

interface CounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

function CountUp({ value, suffix = "", duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = value;
    if (end === 0) return;
    
    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration, hasStarted]);

  return <span ref={elementRef}>{count.toLocaleString()}{suffix}</span>;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.22,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 14,
    },
  },
};

export default function Statistics() {
  return (
    <section className="py-20 bg-[#FFFFFF] border-b border-[#E5E7EB] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          
          {/* Card 1 */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="bg-[#F8F8F8] border border-[#E5E7EB] rounded-2xl p-8 text-center shadow-xs group relative overflow-hidden"
          >
            <div className="text-3xl font-black text-[#111111] tracking-tight">
              <CountUp value={10000} suffix="+" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mt-2">
              Live Leads Available
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="bg-[#F8F8F8] border border-[#E5E7EB] rounded-2xl p-8 text-center shadow-xs group relative overflow-hidden"
          >
            <div className="text-3xl font-black text-[#111111] tracking-tight">
              Global
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mt-2">
              All Over The World
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="bg-[#F8F8F8] border border-[#E5E7EB] rounded-2xl p-8 text-center shadow-xs group relative overflow-hidden"
          >
            <div className="text-3xl font-black text-[#111111] tracking-tight">
              4.8 / 5
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mt-2">
              Average User Rating
            </div>
          </motion.div>

          {/* Card 4 */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="bg-[#F8F8F8] border border-[#E5E7EB] rounded-2xl p-8 text-center shadow-xs group relative overflow-hidden"
          >
            <div className="text-3xl font-black text-[#111111] tracking-tight">
              Pay-Per-Unlock
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mt-2">
              No Subscriptions
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
