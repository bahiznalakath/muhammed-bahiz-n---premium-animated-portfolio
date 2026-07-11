import { motion } from "motion/react";
import { User, ShieldCheck, Cpu, Smartphone, Award } from "lucide-react";
import { ownerInfo } from "../resumeData";

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full max-w-7xl mx-auto px-6 py-20 overflow-hidden select-none"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Image with animated rotating gradient border */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-2xl p-[2px] overflow-hidden group shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            {/* Spinning conically-styled background representing the premium animated border */}
            <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,#00E5FF,#7C4DFF,#00E676,#00E5FF)] animate-[spin_5s_linear_infinite] opacity-80 group-hover:animate-[spin_2.5s_linear_infinite] transition-all duration-300" />

            {/* Inner Dark Mask Card containing the actual developer illustration */}
            <div className="relative w-full h-full rounded-2xl bg-[#090909] flex flex-col justify-center items-center p-6 text-center">
              {/* Overlay grid mesh */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_20%,#090909_80%)] z-1" />
              <div 
                className="absolute inset-0 opacity-10 z-0" 
                style={{
                  backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
                  backgroundSize: "20px 20px"
                }}
              />

              {/* High-Fidelity abstract mobile phone vector icon */}
              <div className="relative z-10 w-24 h-24 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500">
                {/* Internal pulsing glow circles */}
                <div className="absolute inset-0 rounded-full bg-accent-cyan/10 blur-md animate-pulse" />
                <Smartphone className="w-10 h-10 text-accent-cyan animate-[bounce_3s_infinite]" />
              </div>

              <h4 className="relative z-10 font-display font-semibold text-lg text-white">
                Muhammed Bahiz N
              </h4>
              
              <p className="relative z-10 font-mono text-[11px] text-[#9CA3AF] tracking-widest uppercase mt-1">
                KERALA, INDIA
              </p>

              {/* Tech Stack Overlay Chips */}
              <div className="relative z-10 flex flex-wrap justify-center gap-2 mt-6 max-w-[260px]">
                {["Flutter", "Dart", "Firebase", "REST APIs", "PHP"].map((tech, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-white/[0.02] border border-white/[0.04] text-[10px] text-accent-cyan font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Narrative Biography */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
              <User className="w-4 h-4 text-accent-cyan" />
            </div>
            <span className="font-mono text-xs text-accent-cyan uppercase tracking-[0.2em] font-semibold">
              Biography
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Crafting Scalable, <br />
            <span className="bg-gradient-to-r from-accent-cyan via-white to-accent-purple bg-clip-text text-transparent">
              High-Performance Code
            </span>
          </h2>

          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed font-light">
            {ownerInfo.bio}
          </p>

          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed font-light">
            I approach mobile architecture with a primary focus on clean coding frameworks (like clean domain architectures), robust state managers (including GetX and BLoC), and responsive UI layouts that work seamlessly across a broad range of client resolutions. My backend PHP expertise allows me to write robust, efficient REST service integrations, ensuring high-speed database handshakes.
          </p>

          {/* Quick Metrics Icons List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {[
              { icon: ShieldCheck, title: "Clean Architecture", desc: "Strict separation of concerns using BLoC and Provider." },
              { icon: Cpu, title: "Full-Stack Native PHP", desc: "Custom REST services optimized for ultra-fast response." },
              { icon: Smartphone, title: "120Hz Animation Mastery", desc: "Buttery smooth custom paint graphics and curves." },
              { icon: Award, title: "Agile Project Execution", desc: "Skilled with GitLab pipelines and responsive releases." }
            ].map((item, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-xl bg-white/[0.01] border border-white/[0.03]">
                <div className="w-9 h-9 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-center shrink-0 mt-0.5">
                  <item.icon className="w-4.5 h-4.5 text-accent-cyan" />
                </div>
                <div>
                  <h4 className="font-display font-medium text-sm text-white">{item.title}</h4>
                  <p className="text-xs text-[#9CA3AF] mt-1 font-light leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
