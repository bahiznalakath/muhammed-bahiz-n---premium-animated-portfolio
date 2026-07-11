import { useEffect, useState, useRef } from "react";
import { motion, useAnimation } from "motion/react";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  duration?: number;
}

function StatCounter({ value, suffix, label, duration = 1500 }: StatItemProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTimestamp: number | null = null;
          
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * value));
            
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(value);
            }
          };
          
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [value, duration]);

  return (
    <div
      ref={elementRef}
      className="flex flex-col items-center justify-center p-6 sm:p-8 rounded-2xl bg-[#101010]/60 border border-white/[0.03] backdrop-blur-md shadow-2xl relative overflow-hidden group hover:border-accent-cyan/10 transition-all duration-300"
    >
      {/* Background soft glow lines */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent-cyan/5 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent-purple/5 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Top ambient color strip */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:via-accent-cyan/40 transition-all duration-500" />

      <h3 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight flex items-baseline gap-0.5">
        <span className="bg-gradient-to-r from-accent-cyan via-white to-accent-purple bg-clip-text text-transparent">
          {count}
        </span>
        <span className="text-accent-cyan font-semibold text-2xl sm:text-3xl">{suffix}</span>
      </h3>
      
      <p className="mt-3 text-[#9CA3AF] text-xs sm:text-sm font-mono tracking-wide uppercase text-center">
        {label}
      </p>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="relative w-full max-w-7xl mx-auto px-6 py-12 select-none">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <StatCounter value={3} suffix="+" label="Years Experience" />
        <StatCounter value={4} suffix="+" label="Published Apps" />
        <StatCounter value={20} suffix="+" label="Completed Features" />
        <StatCounter value={100} suffix="%" label="Passion for Dev" />
      </div>
    </section>
  );
}
