import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";

const quotes = [
  "Building beautiful, high-performance cross-platform experiences.",
  "Pixel perfection isn't a goal; it is a standard.",
  "Bridging complex mobile systems with elegant user experiences.",
  "Striving for the absolute limit of 120Hz rendering fluidity.",
  "Crafting clean, maintainable architecture under the hood."
];

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Quote rotation
  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 1800);
    return () => clearInterval(quoteInterval);
  }, []);

  // Progress counter simulation
  useEffect(() => {
    const duration = 2200; // ms
    const interval = 20; // update frequency
    const step = 100 / (duration / interval);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step * (Math.random() * 1.5 + 0.3);
        if (next >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => onComplete(), 500);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  // Ambient digital background inside loader
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Initialize particles
    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      opacity: number;
    }> = [];

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height + height,
        size: Math.random() * 2 + 1,
        speedY: -Math.random() * 1.5 - 0.5,
        opacity: Math.random() * 0.5 + 0.2
      });
    }

    const draw = () => {
      ctx.fillStyle = "rgba(5, 5, 5, 0.15)";
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "rgba(0, 229, 255, 0.4)";
      particles.forEach((p) => {
        p.y += p.speedY;
        if (p.y < 0) {
          p.y = height + Math.random() * 20;
          p.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 229, 255, ${p.opacity})`;
        ctx.fill();
      });

      // Simple grid pattern accent
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <motion.div
      id="app-loader"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] select-none"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-lg px-6 text-center">
        {/* Cinematic Logo Animation */}
        <motion.div
          className="relative mb-12 flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-tr from-[#101010] to-[#151515] border border-white/5 shadow-2xl overflow-hidden group"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Animated glow background inside logo */}
          <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/20 to-accent-cyan/20 blur-xl opacity-80" />
          
          <span className="font-display font-bold text-4xl bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent">
            M
          </span>

          {/* Flowing border line around logo */}
          <div className="absolute inset-0 border border-accent-cyan/40 rounded-2xl animate-pulse" />
        </motion.div>

        {/* Developer Title */}
        <motion.h1
          className="font-display text-lg tracking-[0.2em] uppercase text-white/90 mb-2 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Muhammed Bahiz N
        </motion.h1>
        
        <motion.p
          className="text-xs tracking-[0.1em] text-accent-cyan uppercase mb-8 font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Flutter Specialist & Architect
        </motion.p>

        {/* Dynamic quote list */}
        <div className="h-12 flex items-center justify-center mb-8 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={quoteIndex}
              className="text-sm text-[#9CA3AF] font-light max-w-sm italic leading-relaxed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              "{quotes[quoteIndex]}"
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Percentage Counter */}
        <div className="relative w-72 h-[3px] bg-white/5 rounded-full overflow-hidden mb-3">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <motion.p 
          className="font-mono text-xs text-accent-cyan/80"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          {Math.floor(progress)}% Loaded
        </motion.p>
      </div>
    </motion.div>
  );
}
