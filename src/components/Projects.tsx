import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Github, Code, CheckCircle, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { projects } from "../resumeData";
import { Project } from "../types";

interface ProjectCardProps {
  project: Project;
  key?: string;
}

function ProjectCard({ project }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      layout="position"
      className="group relative rounded-2xl bg-[#101010]/80 border border-white/[0.04] backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-accent-cyan/15 shadow-2xl flex flex-col"
    >
      {/* Top ambient color edge glow */}
      <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20 group-hover:from-accent-cyan group-hover:to-accent-purple transition-all duration-500" />

      {/* Large visual header image */}
      <div className="relative h-48 sm:h-56 w-full overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-black/30 to-transparent z-10 pointer-events-none" />
        
        {/* Soft color filters */}
        <div className="absolute inset-0 bg-accent-cyan/10 mix-blend-color opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-1" />

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Floating Category Badge */}
        <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-[#050505]/80 backdrop-blur-md border border-white/5 rounded-full font-mono text-[10px] tracking-widest text-accent-cyan uppercase font-semibold">
          Mobile App
        </span>
      </div>

      {/* Contents */}
      <div className="p-6 sm:p-8 flex-grow flex flex-col">
        
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-accent-cyan transition-colors duration-300">
            {project.title}
          </h3>
          
          <div className="flex gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                title="View GitHub Repository"
                className="p-1.5 rounded-lg bg-white/[0.02] border border-white/5 hover:border-white/25 hover:bg-white/[0.05] text-white/70 hover:text-white transition-all cursor-none"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                title="View Live Demo"
                className="p-1.5 rounded-lg bg-white/[0.02] border border-white/5 hover:border-accent-cyan/30 hover:bg-white/[0.05] text-accent-cyan/80 hover:text-accent-cyan transition-all cursor-none"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        <p className="font-display text-xs text-[#E5E7EB] font-medium mb-3 italic">
          {project.subtitle}
        </p>

        <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed font-light mb-6">
          {project.description}
        </p>

        {/* Tech stack row */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-md bg-white/[0.02] border border-white/[0.05] text-[10px] text-white/80 font-mono tracking-wide"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Expand Trigger Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full py-2.5 rounded-xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 flex items-center justify-center gap-2 font-display text-xs text-white/80 hover:text-white transition-all cursor-none active:scale-95"
        >
          <span>{isExpanded ? "Hide Details" : "Explore Project Metrics"}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {/* Expandable Panel */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="pt-6 mt-6 border-t border-white/[0.03] flex flex-col gap-4">
                
                <div>
                  <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-2">
                    Case Study & Context
                  </h4>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed font-light">
                    {project.longDescription}
                  </p>
                </div>

                <div>
                  <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-2">
                    Core Accomplishments
                  </h4>
                  
                  <ul className="space-y-2">
                    {project.achievements.map((ach, idx) => (
                      <li key={idx} className="flex gap-2 text-[11px] text-[#9CA3AF] leading-relaxed">
                        <CheckCircle className="w-3.5 h-3.5 text-accent-cyan shrink-0 mt-0.5 opacity-70" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative w-full max-w-7xl mx-auto px-6 py-20 select-none">
      
      {/* Section Headings */}
      <div className="flex flex-col items-center justify-center text-center mb-16">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
            <Layers className="w-4 h-4 text-accent-cyan" />
          </div>
          <span className="font-mono text-xs text-accent-cyan uppercase tracking-[0.2em] font-semibold">
            Portfolios
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
          Production Applications
        </h2>
        <p className="text-[#9CA3AF] text-sm max-w-sm mt-3 font-light leading-relaxed">
          Explore Muhammed's primary commercial launches. Click to expand detailed metrics and architectures.
        </p>
      </div>

      {/* Grid of expanding project cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

    </section>
  );
}
