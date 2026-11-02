import { portfolioData } from "@/data/portfolio";
import { CheckCircle2, Layers, Cpu, Wrench } from "lucide-react";

export default function Skills() {
  const { skills } = portfolioData;

  const categoryIcons = [
    <Layers key="1" className="w-5 h-5 text-cyan-600" />,
    <Cpu key="2" className="w-5 h-5 text-teal-600" />,
    <Wrench key="3" className="w-5 h-5 text-sky-600" />,
  ];

  const getLevelBadge = (level: "Dasar" | "Menengah" | "Mahir") => {
    switch (level) {
      case "Mahir":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Menengah":
        return "bg-cyan-50 text-cyan-700 border-cyan-200";
      case "Dasar":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <section id="keahlian" className="py-20 relative bg-slate-100/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200 text-xs font-bold mb-3 uppercase tracking-wider">
            Keahlian & Teknologi
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Tech Stack & Tools yang Dikuasai
          </h2>
          <p className="text-slate-600 max-w-2xl text-base sm:text-lg">
            Teknologi yang saya gunakan secara aktif untuk membangun solusi web yang interaktif, scalable, dan modern.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((category, idx) => (
            <div
              key={category.category}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-cyan-400 transition-all flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                <div className="p-2.5 rounded-xl bg-cyan-50">
                  {categoryIcons[idx % categoryIcons.length]}
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {category.category}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3 flex-1">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-cyan-400/50 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" />
                      <span className="text-sm font-semibold text-slate-800">
                        {skill.name}
                      </span>
                    </div>
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full border font-bold ${getLevelBadge(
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
