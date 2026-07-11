import { useState, useEffect, MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, Menu, X, ArrowUpRight } from "lucide-react";

// Section Components
import Loader from "./components/Loader";
import CursorGlow from "./components/CursorGlow";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Skills from "./components/Skills";
import NetworkGraph from "./components/NetworkGraph";
import Timeline from "./components/Timeline";
import Projects from "./components/Projects";
import GithubLinkedIn from "./components/GithubLinkedIn";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import RecruiterBot from "./components/RecruiterBot";
import Footer from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scroll progress for top tracker line
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Ecosystem", href: "#tech-viz" },
    { label: "Timeline", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" }
  ];

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="main-app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-screen bg-[#050505] text-white overflow-hidden flex flex-col"
          >
            {/* Custom Mouse Glow Cursor & Trail */}
            <CursorGlow />

            {/* Top Reading Scroll Progress Indicator (Linear style) */}
            <div 
              className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-green z-50 transition-all duration-75"
              style={{ width: `${scrollProgress}%` }}
            />

            {/* Floating Header Navigation (Apple style glassmorphic bar) */}
            <header className="fixed top-4 inset-x-0 mx-auto max-w-5xl w-[92%] h-14 rounded-2xl glassmorphism z-40 flex items-center justify-between px-6 shadow-2xl transition-all duration-300">
              {/* Brand Logo */}
              <a 
                href="#home" 
                onClick={(e) => handleNavClick(e, "#home")}
                className="flex items-center gap-2 cursor-none select-none group"
              >
                <span className="w-7 h-7 rounded-lg bg-gradient-to-tr from-accent-cyan to-accent-purple flex items-center justify-center font-display font-bold text-xs text-black group-hover:scale-105 transition-transform duration-300">
                  M
                </span>
                <span className="font-display font-bold text-sm tracking-wide text-white group-hover:text-accent-cyan transition-colors">
                  Bahiz.dev
                </span>
              </a>

              {/* Desktop Menu */}
              <nav className="hidden md:flex items-center gap-6">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="font-display text-xs font-medium text-[#9CA3AF] hover:text-white transition-colors cursor-none py-1 relative"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* CTA Recruitment Button */}
              <div className="hidden sm:flex items-center gap-4">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="px-4 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-accent-cyan/30 text-xs font-display font-semibold text-white tracking-wide transition-all cursor-none active:scale-95 shadow-inner"
                >
                  Hire Muhammed
                </a>
              </div>

              {/* Mobile Menu Icon */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-1.5 rounded-lg bg-white/[0.02] border border-white/5 text-[#9CA3AF] hover:text-white transition-colors cursor-none"
              >
                {mobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
              </button>
            </header>

            {/* Mobile Nav Drawer */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="fixed top-20 inset-x-4 mx-auto p-6 rounded-2xl glassmorphism z-40 flex flex-col gap-4 shadow-2xl border border-white/5 md:hidden"
                >
                  {navItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="font-display text-sm font-medium text-[#9CA3AF] hover:text-white py-1.5 border-b border-white/[0.03] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, "#contact")}
                    className="w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-black font-display font-bold text-xs"
                  >
                    Hire Muhammed
                  </a>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Page Sections Stack */}
            <main className="flex-1 flex flex-col relative z-10">
              {/* Cinematic landing hero */}
              <Hero />

              {/* Counters */}
              <Stats />

              {/* Structured about bio */}
              <About />

              {/* Glowing 3D Skill Grid */}
              <Skills />

              {/* HTML5 Canvas Connected tech graph */}
              <NetworkGraph />

              {/* Scroll reveal experience timeline */}
              <Timeline />

              {/* Detail-expanding portfolio showcase */}
              <Projects />

              {/* Unified Github heatmap & LinkedIn card */}
              <GithubLinkedIn />

              {/* Glassmorphic recommendation reviews */}
              <Testimonials />

              {/* Direct channels & validated inquiry form */}
              <Contact />
            </main>

            {/* Floating Recruiting Helper Bot */}
            <RecruiterBot />

            {/* Footer with wave effect */}
            <Footer />

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
