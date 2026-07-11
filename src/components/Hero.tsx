import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, Linkedin, Mail, ArrowDown, Download, MessageSquare, Briefcase } from "lucide-react";
import { ownerInfo } from "../resumeData";

export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Rotate tagline index
  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % ownerInfo.taglines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Full-screen interactive physics canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles: Array<{
      x: number;
      y: number;
      targetX: number;
      targetY: number;
      radius: number;
      color: string;
      speedX: number;
      speedY: number;
      originalX: number;
      originalY: number;
    }> = [];

    // Create floating glowing bubbles
    const colors = ["rgba(0, 229, 255, 0.15)", "rgba(124, 77, 255, 0.15)", "rgba(0, 230, 118, 0.08)"];
    for (let i = 0; i < 25; i++) {
      const radius = Math.random() * 40 + 20;
      const x = Math.random() * width;
      const y = Math.random() * height;
      particles.push({
        x,
        y,
        originalX: x,
        originalY: y,
        targetX: x,
        targetY: y,
        radius,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
      });
    }

    // Capture mouse coordinates
    let mouse = { x: -1000, y: -1000, radius: 180 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    let animationId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle futuristic dot grid in the background
      ctx.fillStyle = "rgba(255, 255, 255, 0.012)";
      const spacing = 30;
      for (let x = 0; x < width; x += spacing) {
        for (let y = 0; y < height; y += spacing) {
          ctx.fillRect(x, y, 1, 1);
        }
      }

      // Update and draw floating bubbles with cursor repulsion
      particles.forEach((p) => {
        // Slow float
        p.originalX += p.speedX;
        p.originalY += p.speedY;

        // Wrap around boundaries
        if (p.originalX < -p.radius) p.originalX = width + p.radius;
        if (p.originalX > width + p.radius) p.originalX = -p.radius;
        if (p.originalY < -p.radius) p.originalY = height + p.radius;
        if (p.originalY > height + p.radius) p.originalY = -p.radius;

        // Mouse avoidance calculation
        const dx = mouse.x - p.originalX;
        const dy = mouse.y - p.originalY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          // Move away from mouse
          p.x = p.originalX - Math.cos(angle) * force * 50;
          p.y = p.originalY - Math.sin(angle) * force * 50;
        } else {
          // Slowly lerp back to its original floating state
          p.x += (p.originalX - p.x) * 0.05;
          p.y += (p.originalY - p.y) * 0.05;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        
        // Dynamic fuzzy gradient to represent beautiful glowing orbs
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, p.color);
        grad.addColorStop(0.5, p.color.replace("0.15", "0.05").replace("0.08", "0.02"));
        grad.addColorStop(1, "rgba(0,0,0,0)");
        
        ctx.fillStyle = grad;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleScrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-[#050505] px-6 py-20"
    >
      {/* Physics Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Extreme Visual Ambient Blur Accents */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent-cyan/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] rounded-full bg-accent-purple/10 blur-[150px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-5xl w-full flex flex-col items-start gap-6 select-none md:gap-8 mt-12">
        
        {/* Animated Greeting Card */}
        <motion.div
          className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/5 backdrop-blur-md clickable shadow-2xl"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green"></span>
          </span>
          <span className="font-mono text-[10px] sm:text-xs tracking-wider text-accent-green uppercase font-semibold">
            Available for worldwide opportunities
          </span>
        </motion.div>

        {/* Large Typography Container */}
        <div className="flex flex-col gap-2">
          {/* Animated Greeting Lines */}
          <motion.p
            className="font-mono text-base md:text-lg text-accent-cyan tracking-widest font-medium uppercase"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Hi, I'm
          </motion.p>

          <motion.h1
            className="font-display text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white leading-none"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {ownerInfo.name}
          </motion.h1>
        </div>

        {/* Subtitle Rotator Box */}
        <div className="h-10 sm:h-12 md:h-16 flex items-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.h2
              key={taglineIndex}
              className="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-accent-cyan via-white to-accent-purple bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
            >
              {ownerInfo.taglines[taglineIndex]}
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* Short Bio */}
        <motion.p
          className="text-sm sm:text-base md:text-lg text-[#9CA3AF] max-w-xl leading-relaxed font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          {ownerInfo.bio}
        </motion.p>

        {/* Action Button Group */}
        <motion.div
          className="flex flex-wrap gap-4 sm:gap-5 w-full mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          {/* Contact Me Button */}
          <button
            id="hero-contact-btn"
            onClick={handleScrollToContact}
            className="group relative flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl font-display font-semibold text-sm text-black tracking-wide cursor-none shadow-[0_4px_20px_rgba(0,229,255,0.25)] hover:shadow-[0_4px_30px_rgba(0,229,255,0.45)] transition-all duration-300 transform active:scale-95"
          >
            <MessageSquare className="w-4 h-4 text-black transition-transform duration-300 group-hover:rotate-12" />
            Contact Me
            <span className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          {/* View Projects Button */}
          <button
            id="hero-projects-btn"
            onClick={handleScrollToProjects}
            className="group relative flex items-center gap-2 px-6 py-3.5 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-accent-cyan/40 rounded-xl font-display font-semibold text-sm text-white tracking-wide cursor-none transition-all duration-300 active:scale-95 shadow-xl"
          >
            <Briefcase className="w-4 h-4 text-white group-hover:text-accent-cyan transition-colors" />
            View Projects
          </button>

          {/* Download Resume Link */}
          <a
            id="hero-resume-btn"
            href={ownerInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-2 px-6 py-3.5 bg-white/[0.01] hover:bg-white/[0.04] border border-white/5 hover:border-accent-purple/40 rounded-xl font-display font-semibold text-sm text-white/90 tracking-wide cursor-none transition-all duration-300 active:scale-95"
          >
            <Download className="w-4 h-4 text-white/70 group-hover:text-accent-purple transition-all duration-300 group-hover:translate-y-0.5" />
            Resume / Profiles
          </a>
        </motion.div>

        {/* Animated Social Links / Indicator row */}
        <motion.div
          className="flex items-center gap-6 w-full mt-8 pt-6 border-t border-white/[0.04]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <span className="font-mono text-xs text-[#9CA3AF]/60 uppercase tracking-widest">
            Connect
          </span>

          <div className="flex gap-4">
            {[
              { icon: Linkedin, url: ownerInfo.linkedin, id: "social-li", color: "hover:text-[#0A66C2] hover:border-[#0A66C2]/40" },
              { icon: Github, url: ownerInfo.github, id: "social-gh", color: "hover:text-[#FFF] hover:border-white/40" },
              { icon: Mail, url: `mailto:${ownerInfo.email}`, id: "social-mail", color: "hover:text-accent-cyan hover:border-accent-cyan/40" }
            ].map((social, i) => (
              <motion.a
                key={i}
                id={social.id}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.01] border border-white/5 cursor-none transition-all duration-300 ${social.color}`}
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="w-4 h-4 transition-colors duration-300" />
              </motion.a>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 cursor-none"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        onClick={handleScrollToProjects}
      >
        <span className="font-mono text-[9px] tracking-widest text-white/50 uppercase">
          Scroll Down
        </span>
        <ArrowDown className="w-4 h-4 text-accent-cyan" />
      </motion.div>
    </section>
  );
}
