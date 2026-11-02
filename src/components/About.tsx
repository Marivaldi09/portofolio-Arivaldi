import { portfolioData } from "@/data/portfolio";
import { Zap, Target, Users, ShieldCheck, GraduationCap, Code2, HeartHandshake } from "lucide-react";

export default function About() {
  const { about } = portfolioData;

  const icons = [
    <Zap key="1" className="w-5 h-5 text-cyan-300" />,
    <Target key="2" className="w-5 h-5 text-teal-300" />,
    <Users key="3" className="w-5 h-5 text-sky-300" />,
    <ShieldCheck key="4" className="w-5 h-5 text-emerald-300" />,
  ];

  return (
    <section id="tentang" className="py-20 relative bg-[#041922]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-300 mb-3 uppercase tracking-wider">
            Tentang Saya
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Mengenal Latar Belakang & Etos Kerja Saya
          </h2>
          <p className="text-cyan-100/70 max-w-2xl text-base sm:text-lg">
            Menggabungkan pondasi teori akademis yang solid dengan kebiasaan praktik koding mandiri dan adaptasi cepat.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Bio text */}
          <div className="lg:col-span-6 space-y-4 text-slate-200 leading-relaxed text-base">
            {about.longBio.map((paragraph, index) => (
              <p key={index} className="bg-[#062431]/70 p-5 rounded-2xl border border-cyan-900/30 backdrop-blur-sm">
                {paragraph}
              </p>
            ))}

            <div className="pt-2 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#062431] border border-cyan-800/40 text-xs font-semibold text-cyan-200">
                <GraduationCap className="w-4 h-4 text-cyan-300" />
                S.Kom Teknik Informatika
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#062431] border border-cyan-800/40 text-xs font-semibold text-teal-200">
                <Code2 className="w-4 h-4 text-teal-300" />
                Full-Stack & Web Dev
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#062431] border border-cyan-800/40 text-xs font-semibold text-emerald-200">
                <HeartHandshake className="w-4 h-4 text-emerald-300" />
                Siap Belajar & Berkontribusi
              </span>
            </div>
          </div>

          {/* Strengths Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {about.strengths.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#062431]/60 border border-cyan-900/40 hover:border-cyan-400/50 hover:bg-[#062431] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#083042] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {icons[idx % icons.length]}
                </div>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-cyan-100/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
