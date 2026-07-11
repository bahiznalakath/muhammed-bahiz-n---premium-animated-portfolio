import { useEffect, useState, useRef } from "react";

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [glowPosition, setGlowPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [isMobile, setIsMobile] = useState(true);

  // Smooth lagging glow circle using a ref to animate
  const glowRef = useRef({ x: 0, y: 0 });
  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    // Check if device is touch-based or has small screen
    const checkMobile = () => {
      setIsMobile(
        window.innerWidth < 768 || 
        navigator.maxTouchPoints > 0 || 
        'ontouchstart' in window
      );
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    if (isMobile) return () => window.removeEventListener("resize", checkMobile);

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    const onMouseLeave = () => {
      setIsHidden(true);
    };

    const onMouseEnter = () => {
      setIsHidden(false);
    };

    // Detect clickable hover elements
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("clickable") ||
        target.closest(".clickable")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseover", onMouseOver);

    // Smooth lerp animation for the large background glow circle
    const animateGlow = () => {
      const targetX = position.x;
      const targetY = position.y;

      // Lerp calculations for fluid motion lag
      glowRef.current.x += (targetX - glowRef.current.x) * 0.12;
      glowRef.current.y += (targetY - glowRef.current.y) * 0.12;

      setGlowPosition({ x: glowRef.current.x, y: glowRef.current.y });
      requestRef.current = requestAnimationFrame(animateGlow);
    };

    requestRef.current = requestAnimationFrame(animateGlow);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseover", onMouseOver);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [position, isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Heavy radial ambient cursor gradient glow behind UI content */}
      <div
        id="cursor-ambient-glow"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen opacity-45"
        style={{
          background: `radial-gradient(400px circle at ${glowPosition.x}px ${glowPosition.y}px, rgba(0, 229, 255, 0.05), rgba(124, 77, 255, 0.04), transparent 80%)`,
        }}
      />

      {/* Interactive precision cursor dot */}
      <div
        id="custom-cursor-dot"
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-50 transition-all duration-150 ease-out -translate-x-1/2 -translate-y-1/2 ${
          isHidden ? "opacity-0" : "opacity-100"
        } ${
          isHovered
            ? "w-8 h-8 bg-accent-cyan/15 border border-accent-cyan scale-125"
            : "w-3.5 h-3.5 bg-white mix-blend-difference"
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />

      {/* Trailing fine ring */}
      <div
        id="custom-cursor-ring"
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out border ${
          isHidden ? "opacity-0" : "opacity-50"
        } ${
          isHovered
            ? "w-12 h-12 border-accent-purple/40 scale-150"
            : "w-6 h-6 border-white/20"
        }`}
        style={{
          left: `${glowPosition.x}px`,
          top: `${glowPosition.y}px`,
        }}
      />
    </>
  );
}
