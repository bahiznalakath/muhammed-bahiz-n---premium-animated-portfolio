import { motion } from "motion/react";
import { Github, Linkedin, GitFork, Star, GitCommit, Users, Heart, ArrowUpRight, Award } from "lucide-react";
import { ownerInfo } from "../resumeData";

export default function GithubLinkedIn() {
  // Generate mock contribution grid data (53 weeks * 7 days)
  const renderContributionGrid = () => {
    const columns = 28; // fit nicely on small dashboards
    const rows = 7;
    const grid: number[][] = [];
    
    for (let r = 0; r < rows; r++) {
      const rowArr: number[] = [];
      for (let c = 0; c < columns; c++) {
        // Pseudo random contribution levels (0=none, 1=low, 2=medium, 3=high)
        const val = Math.random() < 0.2 ? 0 : Math.floor(Math.random() * 4);
        rowArr.push(val);
      }
      grid.push(rowArr);
    }

    return (
      <div className="flex flex-col gap-[3px] overflow-x-auto pb-2 scrollbar-none">
        {grid.map((row, rIdx) => (
          <div key={rIdx} className="flex gap-[3px]">
            {row.map((val, cIdx) => {
              // Color mapping representing github green
              let color = "bg-white/[0.03]";
              if (val === 1) color = "bg-[#0E4429]";
              if (val === 2) color = "bg-[#006D30]";
              if (val === 3) color = "bg-[#26A641]";
              if (val === 4) color = "bg-[#39D353]"; // hot neon green
              
              return (
                <div
                  key={cIdx}
                  className={`w-[7px] h-[7px] sm:w-[9px] sm:h-[9px] rounded-[1px] ${color} hover:scale-125 transition-transform duration-200`}
                  title={`Activity intensity: ${val}`}
                />
              );
            })}
          </div>
        ))}
      </div>
    );
  };

  return (
    <section
      id="networks"
      className="relative w-full max-w-7xl mx-auto px-6 py-16 select-none"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        
        {/* Left Column: GitHub Integration (7 cols) */}
        <div className="lg:col-span-7">
          <motion.div
            className="group relative h-full rounded-2xl bg-[#101010]/80 border border-white/[0.04] backdrop-blur-md p-6 sm:p-8 shadow-2xl flex flex-col justify-between hover:border-accent-cyan/15 transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Top border highlight */}
            <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-accent-cyan/20 via-transparent to-transparent group-hover:from-accent-cyan transition-all duration-500" />

            <div>
              {/* Header row */}
              <div className="flex justify-between items-start gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center">
                    <Github className="w-5 h-5 text-white/90" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">
                      GitHub Workspace
                    </h3>
                    <p className="font-mono text-[10px] text-accent-cyan tracking-wider">
                      @bahiznalakath
                    </p>
                  </div>
                </div>

                <a
                  href={ownerInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-accent-cyan/30 text-[10px] font-mono text-[#9CA3AF] hover:text-white transition-all cursor-none"
                >
                  Explore Profile
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Core metrics row */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 p-4 rounded-xl bg-white/[0.01] border border-white/[0.02] mb-6">
                {[
                  { icon: GitCommit, val: "1,240+", label: "Commits" },
                  { icon: Users, val: "32", label: "Followers" },
                  { icon: Star, val: "84", label: "Stars Earned" }
                ].map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="flex items-center justify-center gap-1 text-white mb-1">
                      <stat.icon className="w-3.5 h-3.5 text-accent-cyan opacity-80" />
                      <span className="font-mono text-sm font-bold">{stat.val}</span>
                    </div>
                    <p className="text-[10px] text-[#9CA3AF] font-mono uppercase tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Visual mock Contribution heatmap */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="font-mono text-[9px] text-[#9CA3AF]/60 uppercase tracking-widest">
                    Contribution Graph
                  </span>
                  <span className="font-mono text-[9px] text-[#9CA3AF]/40">
                    Less • [ ] [ ] [ ] [ ] • More
                  </span>
                </div>
                {renderContributionGrid()}
              </div>

              {/* Repository Cards */}
              <div className="space-y-3">
                <span className="font-mono text-[9px] text-[#9CA3AF]/60 uppercase tracking-widest block mb-1">
                  Pinned Projects
                </span>

                {[
                  { name: "food-street-mobile", desc: "Premium food discovery application leveraging clean architecture.", lang: "Dart", stars: 24, forks: 8 },
                  { name: "servant-management", desc: "Enterprise mobile booking marketplace client.", lang: "Dart", stars: 19, forks: 4 }
                ].map((repo) => (
                  <div
                    key={repo.name}
                    className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.03] hover:border-white/10 transition-colors"
                  >
                    <div className="flex justify-between items-start gap-2 mb-1.5">
                      <h4 className="font-mono text-xs font-bold text-white hover:text-accent-cyan transition-colors">
                        {repo.name}
                      </h4>
                      <div className="flex items-center gap-3 text-xs text-[#9CA3AF]/80">
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500" />
                          <span className="font-mono text-[10px]">{repo.stars}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork className="w-3 h-3 text-accent-cyan" />
                          <span className="font-mono text-[10px]">{repo.forks}</span>
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-[#9CA3AF] font-light mb-3">{repo.desc}</p>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#00E5FF]" />
                      <span className="font-mono text-[10px] text-white/60">{repo.lang}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Language distribution visual percentages */}
            <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/[0.03]">
              <span className="font-mono text-[9px] text-[#9CA3AF]/60 uppercase tracking-widest shrink-0">
                Core Stack
              </span>
              <div className="w-full flex h-1.5 rounded-full overflow-hidden bg-white/5">
                <div className="bg-[#00E5FF] h-full" style={{ width: "65%" }} title="Dart 65%" />
                <div className="bg-[#7C4DFF] h-full" style={{ width: "20%" }} title="PHP 20%" />
                <div className="bg-[#00E676] h-full" style={{ width: "10%" }} title="SQL 10%" />
                <div className="bg-[#FF9100] h-full" style={{ width: "5%" }} title="HTML/Shell 5%" />
              </div>
            </div>

          </motion.div>
        </div>

        {/* Right Column: LinkedIn Integration (5 cols) */}
        <div className="lg:col-span-5">
          <motion.div
            className="group relative h-full rounded-2xl bg-[#101010]/80 border border-white/[0.04] backdrop-blur-md p-6 sm:p-8 shadow-2xl flex flex-col justify-between hover:border-accent-purple/15 transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {/* Top border highlight */}
            <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-accent-purple/20 via-transparent to-transparent group-hover:from-accent-purple transition-all duration-500" />

            <div>
              {/* Header row */}
              <div className="flex justify-between items-start gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center">
                    <Linkedin className="w-5 h-5 text-[#0A66C2]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">
                      Professional Hub
                    </h3>
                    <p className="font-mono text-[10px] text-accent-purple tracking-wider">
                      @muhammed-bahiz-n
                    </p>
                  </div>
                </div>

                <a
                  href={ownerInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A66C2]/10 hover:bg-[#0A66C2]/25 border border-[#0A66C2]/20 hover:border-[#0A66C2]/40 text-[10px] font-mono text-white/90 transition-all cursor-none"
                >
                  Connect
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Avatar & Headline Box */}
              <div className="flex flex-col items-center text-center p-6 rounded-xl bg-white/[0.01] border border-white/[0.02] mb-6">
                {/* Large Visual Circle placeholder with initial */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-accent-cyan to-accent-purple flex items-center justify-center font-display font-bold text-black text-xl mb-3 shadow-lg">
                  MB
                </div>
                
                <h4 className="font-display font-bold text-sm text-white">
                  {ownerInfo.name}
                </h4>
                
                <p className="text-xs text-accent-cyan font-mono mt-1">
                  Flutter Specialist & Mobile Architect
                </p>
                
                <p className="text-[11px] text-[#9CA3AF] max-w-xs mt-3 leading-relaxed font-light">
                  3+ Years building enterprise-grade Android & iOS cross platform applications with clean code, solid REST interfaces, and smooth layouts.
                </p>
              </div>

              {/* LinkedIn Experience snapshot block */}
              <div className="space-y-4">
                <span className="font-mono text-[9px] text-[#9CA3AF]/60 uppercase tracking-widest block mb-2">
                  Featured Experience
                </span>

                <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.03]">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-accent-purple" />
                    <span className="font-display font-semibold text-xs text-white">
                      Flutter & PHP Developer
                    </span>
                  </div>
                  <p className="text-xs text-[#9CA3AF] font-light">
                    Voyager IT Solutions • Full-Time (Jan 2025 - Present)
                  </p>
                  <p className="text-[11px] text-[#9CA3AF]/80 mt-1 font-light leading-relaxed">
                    Developing high-fidelity Flutter builds and building customized backend PHP REST Web Services.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.03]">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/40" />
                    <span className="font-display font-semibold text-xs text-white">
                      Junior Flutter Developer
                    </span>
                  </div>
                  <p className="text-xs text-[#9CA3AF] font-light">
                    Meridian Solutions (Jan 2024 - Jan 2025)
                  </p>
                </div>
              </div>
            </div>

            {/* Verification bottom tag */}
            <div className="flex items-center gap-2.5 mt-6 pt-4 border-t border-white/[0.03] text-[10px] text-[#9CA3AF] font-mono uppercase tracking-wider">
              <Award className="w-4 h-4 text-[#0A66C2]" />
              Verified Professional Resume
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
