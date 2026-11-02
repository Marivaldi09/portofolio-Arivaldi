import { portfolioData } from "@/data/portfolio";
import { Zap, Target, Users, ShieldCheck, GraduationCap, Code2, HeartHandshake } from "lucide-react";

export default function About() {
  const { about } = portfolioData;

  const icons = [
    <Zap key="1" className="w-5 h-5 text-cyan-600" />,
    <Target key="2" className="w-5 h-5 text-teal-600" />,
    <Users key="3" className="w-5 h-5 text-sky-600" />,
    <ShieldCheck key="4" className="w-5 h-5 text-emerald-600" />,
  ];

  return (
    <section id="tentang" className="py-20 relative bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200 text-xs font-bold mb-3 uppercase tracking-wider">
            Tentang Saya
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Mengenal Latar Belakang & Etos Kerja Saya
          </h2>
          <p className="text-slate-600 max-w-2xl text-base sm:text-lg">
            Menggabungkan pondasi teori akademis yang solid dengan kebiasaan praktik koding mandiri dan adaptasi cepat.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Bio text */}
          <div className="lg:col-span-6 space-y-4 text-slate-700 leading-relaxed text-base">
            {about.longBio.map((paragraph, index) => (
              <p key={index} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                {paragraph}
              </p>
            ))}

            <div className="pt-2 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 shadow-sm">
                <GraduationCap className="w-4 h-4 text-cyan-600" />
                S.Kom Teknik Informatika
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 shadow-sm">
                <Code2 className="w-4 h-4 text-teal-600" />
                Full-Stack & Web Dev
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 shadow-sm">
                <HeartHandshake className="w-4 h-4 text-emerald-600" />
                Siap Belajar & Berkontribusi
              </span>
            </div>
          </div>

          {/* Strengths Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {about.strengths.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-cyan-500 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {icons[idx % icons.length]}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-cyan-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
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
