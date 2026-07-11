import { useEffect, useState } from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { ownerInfo } from "../resumeData";

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#090909] overflow-hidden select-none border-t border-white/[0.02]">
      {/* Wave animation layer */}
      <div className="absolute top-0 inset-x-0 h-10 overflow-hidden pointer-events-none opacity-20">
        <svg
          className="relative block w-full h-10"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          {/* Animated Wave path 1 */}
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,16.27,83.55,22.12,143.66,34.5,207.82,41.21,270.06,41.69A304,304,0,0,0,321.39,56.44Z"
            className="fill-accent-cyan"
            style={{
              animation: "wave-flow 20s linear infinite",
              transformOrigin: "50% 50%",
            }}
          />
          {/* Animated Wave path 2 (offset) */}
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,16.27,83.55,22.12,143.66,34.5,207.82,41.21,270.06,41.69A304,304,0,0,0,321.39,56.44Z"
            className="fill-accent-purple"
            style={{
              animation: "wave-flow 12s linear infinite reverse",
              transformOrigin: "50% 50%",
              opacity: 0.5,
            }}
          />
        </svg>
      </div>

      <style>{`
        @keyframes wave-flow {
          0% { transform: translateX(0) translateZ(0) scaleY(1); }
          50% { transform: translateX(-25%) translateZ(0) scaleY(0.85); }
          100% { transform: translateX(-50%) translateZ(0) scaleY(1); }
        }
      `}</style>

      {/* Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Brand layout */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-center font-display font-bold text-sm text-accent-cyan">
            M
          </div>
          <div>
            <span className="font-display font-bold text-sm tracking-wide text-white">
              {ownerInfo.name}
            </span>
            <span className="font-mono text-[9px] text-[#9CA3AF]/60 block uppercase mt-0.5 tracking-widest">
              Premium Flutter Solutions
            </span>
          </div>
        </div>

        {/* Copyright */}
        <p className="text-xs text-[#9CA3AF]/60 font-mono tracking-wide text-center">
          &copy; {new Date().getFullYear()} Muhammed Bahiz N. Crafted for excellence.
        </p>

        {/* Right side social grid */}
        <div className="flex items-center gap-4">
          {[
            { icon: Linkedin, url: ownerInfo.linkedin, label: "LinkedIn" },
            { icon: Github, url: ownerInfo.github, label: "GitHub" },
            { icon: Mail, url: `mailto:${ownerInfo.email}`, label: "Email" }
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className="w-8 h-8 rounded-lg bg-white/[0.01] hover:bg-white/[0.04] border border-white/5 hover:border-accent-cyan/30 flex items-center justify-center text-[#9CA3AF] hover:text-white transition-all cursor-none"
            >
              <social.icon className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>

      </div>

      {/* Floating Back to Top Button */}
      {showScroll && (
        <button
          onClick={handleScrollTop}
          id="back-to-top"
          className="fixed bottom-24 right-6 w-11 h-11 rounded-full bg-black/80 border border-white/10 hover:border-accent-cyan/60 flex items-center justify-center text-[#9CA3AF] hover:text-accent-cyan shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-300 z-39 cursor-none transform hover:-translate-y-1 active:scale-90"
          title="Scroll Back To Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

    </footer>
  );
}
