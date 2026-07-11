import { motion } from "motion/react";
import { Briefcase, Calendar, CheckCircle, MapPin } from "lucide-react";
import { experienceTimeline } from "../resumeData";

export default function Timeline() {
  return (
    <section
      id="experience"
      className="relative w-full max-w-5xl mx-auto px-6 py-20 select-none"
    >
      {/* Section Headings */}
      <div className="flex flex-col items-center justify-center text-center mb-16">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-accent-green/10 border border-accent-green/20 flex items-center justify-center">
            <Briefcase className="w-4 h-4 text-accent-green" />
          </div>
          <span className="font-mono text-xs text-accent-green uppercase tracking-[0.2em] font-semibold">
            History
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
          Experience Timeline
        </h2>
        <p className="text-[#9CA3AF] text-sm max-w-sm mt-3 font-light leading-relaxed">
          Over 3 years of building cross-platform engines and reliable backend web applications.
        </p>
      </div>

      {/* Main Timeline Line & Cards container */}
      <div className="relative border-l border-white/5 md:border-l-0 md:flex md:flex-col md:items-center">
        {/* Central Vertical line (only visible on md+ screen sizes) */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent-cyan via-accent-purple to-transparent opacity-20" />

        {experienceTimeline.map((exp, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={exp.company}
              className={`relative mb-12 md:mb-16 w-full md:flex ${
                isEven ? "md:flex-row-reverse" : "md:flex-row"
              } md:justify-between items-center`}
            >
              {/* Timeline bubble node */}
              <div className="absolute -left-[9px] md:left-1/2 md:-translate-x-1/2 top-1.5 flex items-center justify-center w-4.5 h-4.5 rounded-full bg-[#050505] border border-accent-cyan shadow-xl z-20">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
              </div>

              {/* Spacer Box for grid alignment on desktop */}
              <div className="hidden md:block w-[46%]" />

              {/* Actual Timeline Card Box */}
              <motion.div
                className="w-full md:w-[46%] pl-6 md:pl-0"
                initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              >
                <div className="group relative p-6 sm:p-8 rounded-2xl bg-[#101010]/80 border border-white/[0.04] backdrop-blur-md shadow-2xl hover:border-accent-cyan/15 transition-all duration-300">
                  
                  {/* Subtle top indicator bar */}
                  <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20 rounded-t-2xl group-hover:from-accent-cyan group-hover:to-accent-purple transition-all duration-500" />

                  {/* Header Metas */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs text-accent-cyan font-semibold bg-accent-cyan/5 px-2.5 py-1 rounded-md border border-accent-cyan/10">
                      {exp.duration}
                    </span>
                    
                    <div className="flex items-center gap-1.5 text-[#9CA3AF] text-xs">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.company === "Futura Labs" ? "Malappuram" : "Kerala"}</span>
                    </div>
                  </div>

                  {/* Role Title & Corporate */}
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-accent-cyan transition-colors duration-300">
                    {exp.role}
                  </h3>
                  
                  <h4 className="font-display text-sm text-[#E5E7EB] font-medium mt-1">
                    {exp.company}
                  </h4>

                  {/* Responsibilities bullet rows */}
                  <ul className="mt-4 space-y-2.5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex gap-2.5 text-xs text-[#9CA3AF] leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5 opacity-60" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies utilized tags bottom row */}
                  <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-white/[0.03]">
                    {exp.techUsed.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-white/[0.01] border border-white/[0.04] text-[10px] text-[#9CA3AF] font-mono group-hover:border-accent-cyan/20 group-hover:text-white transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
