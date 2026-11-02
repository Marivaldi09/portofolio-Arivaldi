import { portfolioData } from "@/data/portfolio";
import { CheckCircle2, Layers, Cpu, Wrench } from "lucide-react";

export default function Skills() {
  const { skills } = portfolioData;

  const categoryIcons = [
    <Layers key="1" className="w-5 h-5 text-cyan-300" />,
    <Cpu key="2" className="w-5 h-5 text-teal-300" />,
    <Wrench key="3" className="w-5 h-5 text-sky-300" />,
  ];

  const getLevelBadge = (level: "Dasar" | "Menengah" | "Mahir") => {
    switch (level) {
      case "Mahir":
        return "bg-emerald-500/10 text-emerald-300 border-emerald-500/30";
      case "Menengah":
        return "bg-cyan-500/10 text-cyan-300 border-cyan-500/30";
      case "Dasar":
        return "bg-amber-500/10 text-amber-300 border-amber-500/30";
      default:
        return "bg-slate-800 text-slate-300 border-slate-700";
    }
  };

  return (
    <section id="keahlian" className="py-20 relative bg-[#03131a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-300 mb-3 uppercase tracking-wider">
            Keahlian & Teknologi
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Tech Stack & Tools yang Dikuasai
          </h2>
          <p className="text-cyan-100/70 max-w-2xl text-base sm:text-lg">
            Teknologi yang saya gunakan secara aktif untuk membangun solusi web yang interaktif, scalable, dan modern.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((category, idx) => (
            <div
              key={category.category}
              className="p-6 rounded-2xl bg-[#062431]/70 border border-cyan-900/40 hover:border-cyan-500/40 transition-all shadow-lg flex flex-col backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-cyan-900/40">
                <div className="p-2.5 rounded-xl bg-[#083042]">
                  {categoryIcons[idx % categoryIcons.length]}
                </div>
                <h3 className="text-lg font-bold text-white">
                  {category.category}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3 flex-1">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#041922]/70 border border-cyan-950 hover:border-cyan-500/30 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="text-sm font-semibold text-slate-200">
                        {skill.name}
                      </span>
                    </div>
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full border font-semibold ${getLevelBadge(
                        skill.level
                      )}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
