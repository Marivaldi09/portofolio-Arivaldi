import { portfolioData } from "@/data/portfolio";
import {
  Mail,
  ArrowRight,
  Download,
  MapPin,
  GraduationCap,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/Icons";

export default function Hero() {
  const { personal, stats } = portfolioData;

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-[#0891b2] via-[#38bdf8]/75 via-70% to-slate-50">
      {/* Viewfinder Corner Framing Accents (Inspired by Framer Reference) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="relative pt-6 pb-8 md:pt-10 md:pb-12">
          {/* Top-Left Viewfinder Bracket */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white pointer-events-none" />
          {/* Top-Right Viewfinder Bracket */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white pointer-events-none" />
          {/* Bottom-Left Viewfinder Bracket */}
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-slate-400/80 pointer-events-none" />
          {/* Bottom-Right Viewfinder Bracket */}
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-slate-400/80 pointer-events-none" />

          {/* Massive Editorial Headline: ARIVALDI */}
          <div className="w-full text-center overflow-hidden py-2 select-none">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10.5rem] font-black tracking-tight sm:tracking-tighter text-white leading-none uppercase drop-shadow-md">
              ARIVALDI
            </h1>
          </div>

          {/* Central Portrait & Bio Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-4 md:mt-8">
            {/* Left Info: Status, Headline, Bio */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-white shadow-sm text-xs font-bold text-slate-800 mb-5 backdrop-blur-md">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{personal.status}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 drop-shadow-sm">
                {personal.headline}
              </h2>

              <p className="text-slate-800 font-medium text-sm sm:text-base mb-6 leading-relaxed max-w-lg">
                {personal.shortBio}
              </p>

              {/* Location & Degree */}
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-semibold mb-6">
                <MapPin className="w-4 h-4 text-cyan-700" />
                <span>{personal.location}</span>
                <span className="mx-2 text-slate-400">•</span>
                <GraduationCap className="w-4 h-4 text-cyan-700" />
                <span>S.Kom Teknik Informatika</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6 w-full sm:w-auto">
                <a
                  href="#proyek"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white bg-slate-900 hover:bg-slate-800 shadow-xl hover:shadow-cyan-400/30 hover:-translate-y-0.5 transition-all uppercase tracking-wider"
                >
                  <span>Lihat Karya</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={personal.resumeUrl}
                  download
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-slate-900 bg-white/90 hover:bg-white border border-slate-200/90 shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <Download className="w-4 h-4 text-cyan-700" />
                  <span>Unduh CV</span>
                </a>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-2.5 text-slate-700">
                <a
                  href={personal.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/90 border border-slate-200 hover:bg-slate-900 hover:text-white hover:scale-110 transition-all shadow-sm"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personal.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/90 border border-slate-200 hover:bg-slate-900 hover:text-white hover:scale-110 transition-all shadow-sm"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                {personal.socialLinks.instagram && (
                  <a
                    href={personal.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-white/90 border border-slate-200 hover:bg-slate-900 hover:text-white hover:scale-110 transition-all shadow-sm"
                    aria-label="Instagram Profile"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={`mailto:${personal.email}`}
                  className="p-2.5 rounded-full bg-white/90 border border-slate-200 hover:bg-slate-900 hover:text-white hover:scale-110 transition-all shadow-sm"
                  aria-label="Email Me"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right: High-Impact Portrait Photo */}
            <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
              <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md">
                {/* Backlight Glow */}
                <div className="absolute inset-0 bg-white/50 rounded-3xl blur-2xl -z-10 transform scale-105" />

                {/* Card Container */}
                <div className="relative p-2.5 rounded-3xl bg-white/90 border border-white/80 shadow-2xl overflow-hidden group">
                  <div className="relative w-full h-[380px] sm:h-[430px] rounded-2xl overflow-hidden bg-slate-100">
                    <img
                      src="/profile.jpg"
                      alt={personal.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-50" />
                  </div>

                  {/* Corner Viewfinder Marks on Card */}
                  <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white pointer-events-none" />
                  <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white pointer-events-none" />
                  <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white pointer-events-none" />
                  <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white pointer-events-none" />

                  {/* Bottom Float Info */}
                  <div className="absolute bottom-6 left-6 right-6 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-cyan-700 tracking-wider block">
                        IPK Akademis
                      </span>
                      <span className="text-base font-extrabold text-slate-900">3.16 / 4.00</span>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200">
                      Fresh Graduate
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-12 w-full grid grid-cols-2 sm:grid-cols-4 gap-3 p-5 rounded-2xl bg-white border border-slate-200 shadow-lg shadow-slate-200/50">
          {stats.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center p-2 text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {item.value}
              </span>
              <span className="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wider">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
