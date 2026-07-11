import { useState, useRef, MouseEvent } from "react";
import { motion } from "motion/react";
import { Code2, Sparkles, Layers, Sliders } from "lucide-react";
import { skills } from "../resumeData";
import { Skill } from "../types";

interface SkillCardProps {
  skill: Skill;
}

function SkillCard({ skill }: SkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation angles based on cursor offset (max 12 deg tilt)
    const rotateX = -(y - rect.height / 2) / (rect.height / 2) * 12;
    const rotateY = (x - rect.width / 2) / (rect.width / 2) * 12;

    setCoords({ x, y });
    
    // Direct DOM writing for peak animation performance
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`;
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col justify-between p-6 rounded-2xl bg-[#101010]/80 border border-white/[0.04] transition-all duration-300 ease-out select-none shadow-2xl overflow-hidden cursor-none h-48"
    >
      {/* Dynamic Cursor Light Glow Overlay */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background: `radial-gradient(120px circle at ${coords.x}px ${coords.y}px, rgba(0, 229, 255, 0.12), transparent 80%)`,
          }}
        />
      )}

      {/* Static corner brand gradient line */}
      <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${skill.glowColor} opacity-50 group-hover:opacity-100`} />

      <div className="relative z-10 flex justify-between items-start">
        <span className="font-display font-semibold text-lg text-white group-hover:text-accent-cyan tracking-wide">
          {skill.name}
        </span>
        
        {/* Animated skill level percent node */}
        <span className="font-mono text-xs text-accent-cyan/80 bg-accent-cyan/5 border border-accent-cyan/10 px-2 py-0.5 rounded-full">
          {skill.level}%
        </span>
      </div>

      <div className="relative z-10 mt-auto w-full">
        <div className="flex justify-between items-center mb-2">
          <span className="font-mono text-[9px] text-[#9CA3AF]/60 uppercase tracking-widest">
            Proficiency
          </span>
          <span className="font-mono text-[10px] text-white/80">
            {skill.level >= 90 ? "Expert" : "Advanced"}
          </span>
        </div>

        {/* Custom Progress Bar with glow */}
        <div className="relative w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className={`absolute top-0 left-0 h-full bg-gradient-to-r ${skill.glowColor} rounded-full`}
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "language" | "framework" | "tool">("all");

  const filteredSkills = skills.filter(
    (s) => selectedCategory === "all" || s.category === selectedCategory
  );

  return (
    <section id="skills" className="relative w-full max-w-7xl mx-auto px-6 py-20 select-none">
      
      {/* Heading */}
      <div className="flex flex-col items-center justify-center text-center mb-16">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-accent-cyan" />
          </div>
          <span className="font-mono text-xs text-accent-cyan uppercase tracking-[0.2em] font-semibold">
            Capabilities
          </span>
        </div>
        
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
          Elite Technical Stack
        </h2>
        
        <p className="text-[#9CA3AF] text-sm max-w-md mt-3 font-light leading-relaxed">
          Muhammed's complete engineering palette. Hover over any skill to reveal 3D rotations, glows, and depth details.
        </p>

        {/* Dynamic Category Selectors */}
        <div className="flex justify-center gap-2 sm:gap-4 mt-10 p-1.5 rounded-xl bg-[#101010]/80 border border-white/5 backdrop-blur-md max-w-md mx-auto">
          {[
            { id: "all", label: "All Skills" },
            { id: "language", label: "Languages" },
            { id: "framework", label: "Frameworks" },
            { id: "tool", label: "APIs & Tools" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-2 rounded-lg text-xs font-display tracking-wide font-medium transition-all duration-300 cursor-none ${
                selectedCategory === cat.id
                  ? "bg-gradient-to-r from-accent-cyan to-accent-purple text-black font-semibold shadow-md"
                  : "text-[#9CA3AF] hover:text-white hover:bg-white/[0.02]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div 
        layout
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        {filteredSkills.map((skill, index) => (
          <motion.div
            key={skill.name}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.04, duration: 0.5 }}
          >
            <SkillCard skill={skill} />
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}
