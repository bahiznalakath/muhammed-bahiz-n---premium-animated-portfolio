import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, ChevronLeft, ChevronRight, MessageSquareCode } from "lucide-react";
import { testimonials } from "../resumeData";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 = left, 1 = right

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 120 : -120,
      opacity: 0,
    }),
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Autoplay rotation every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const activeTestimonial = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      className="relative w-full max-w-4xl mx-auto px-6 py-20 select-none overflow-hidden"
    >
      <div className="flex flex-col items-center justify-center text-center mb-12">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
            <MessageSquareCode className="w-4 h-4 text-accent-cyan" />
          </div>
          <span className="font-mono text-xs text-accent-cyan uppercase tracking-[0.2em] font-semibold">
            Endorsements
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Client Feedback
        </h2>
      </div>

      {/* Main Glassmorphic Carousel Stage */}
      <div className="relative flex items-center justify-center w-full min-h-[320px] sm:min-h-[280px]">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="w-full"
          >
            <div className="glassmorphism rounded-3xl p-8 sm:p-10 relative flex flex-col items-center text-center shadow-2xl border border-white/5 bg-gradient-to-tr from-white/[0.01] via-transparent to-white/[0.01]">
              {/* Double quote design tag */}
              <Quote className="w-10 h-10 text-accent-cyan/20 mb-6 shrink-0" />

              <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed font-light italic max-w-2xl">
                "{activeTestimonial.text}"
              </p>

              {/* Bottom user profile details */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/[0.03] w-full justify-center">
                <img
                  src={activeTestimonial.avatar}
                  alt={activeTestimonial.name}
                  className="w-11 h-11 rounded-full object-cover border border-white/10"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h4 className="font-display font-semibold text-sm text-white leading-none">
                    {activeTestimonial.name}
                  </h4>
                  <p className="text-[11px] text-[#9CA3AF] mt-1 font-mono">
                    {activeTestimonial.role} at <span className="text-accent-cyan font-semibold">{activeTestimonial.company}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Floating Side Action Arrows */}
        <div className="absolute top-1/2 -translate-y-1/2 inset-x-0 flex justify-between pointer-events-none px-2 z-10">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-black/60 border border-white/5 flex items-center justify-center pointer-events-auto cursor-none hover:bg-black hover:border-accent-cyan/40 hover:text-accent-cyan text-white/60 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-black/60 border border-white/5 flex items-center justify-center pointer-events-auto cursor-none hover:bg-black hover:border-accent-cyan/40 hover:text-accent-cyan text-white/60 transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Circle dot tracker indicators */}
      <div className="flex justify-center gap-2.5 mt-8">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
            className={`w-2 h-2 rounded-full cursor-none transition-all duration-300 ${
              currentIndex === idx
                ? "bg-accent-cyan w-6"
                : "bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
