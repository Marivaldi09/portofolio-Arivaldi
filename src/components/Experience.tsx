import { portfolioData } from "@/data/portfolio";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export default function Experience() {
  const { experience } = portfolioData;

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "Magang":
        return "bg-cyan-500/10 text-cyan-300 border-cyan-500/30";
      case "Organisasi":
        return "bg-teal-500/10 text-teal-300 border-teal-500/30";
      case "Freelance":
        return "bg-sky-500/10 text-sky-300 border-sky-500/30";
      default:
        return "bg-slate-800 text-slate-300 border-slate-700";
    }
  };

  return (
    <section id="pengalaman" className="py-20 relative bg-[#041922]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-300 mb-3 uppercase tracking-wider">
            Pengalaman & Kepemimpinan
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Pengalaman Kerja, Magang & Organisasi
          </h2>
          <p className="text-cyan-100/70 max-w-2xl text-base sm:text-lg">
            Aktivitas yang telah membentuk kedisiplinan kerja tim, komunikasi interpersonal, dan kebiasaan profesional saya.
          </p>
        </div>

        {/* Experience List */}
        <div className="max-w-4xl mx-auto space-y-6">
          {experience.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-3xl bg-[#062431]/70 border border-cyan-900/40 hover:border-cyan-400/40 transition-all shadow-xl group backdrop-blur-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.role}
                    </h3>
                    <span
                      className={`text-xs px-3 py-0.5 rounded-full border font-semibold ${getTypeBadge(
                        item.type
                      )}`}
                    >
                      {item.type}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-cyan-200/80 mt-1">
                    {item.companyOrOrg}
                  </p>
                </div>

                <div className="flex sm:flex-col items-start sm:items-end gap-3 sm:gap-1 text-xs text-cyan-200/60 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-300" />
                    {item.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    {item.location}
                  </span>
                </div>
              </div>

              <ul className="space-y-2 mt-4 pt-4 border-t border-cyan-900/40">
                {item.responsibilities.map((resp, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
