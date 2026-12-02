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
    <section className="relative min-h-screen overflow-hidden">
      {/* ── BACKGROUND: Full-bleed photo with white gradient overlay ── */}
      <div className="absolute inset-0 z-0">
        {/* The graduation photo fills the entire hero */}
        <img
          src="/profile.jpg"
          alt="Background"
          className="w-full h-full object-cover select-none pointer-events-none"
          style={{ objectPosition: "center 40%" }}
        />
        {/* Gradient overlay: subtle tint on top, fades to white at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-800/40 via-cyan-600/20 via-40% to-white" />
        {/* Extra white fade at very bottom for seamless section transition */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* ── CONTENT: Layered on top of the photo ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-10 md:pt-36 md:pb-16">
        <div className="relative pt-4 pb-4 md:pt-8 md:pb-6">
          {/* Viewfinder Corner Brackets */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/80 pointer-events-none" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/80 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-slate-300/60 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-slate-300/60 pointer-events-none" />

          {/* ── MASSIVE EDITORIAL NAME (sits OVER the photo, like Framer reference) ── */}
          <div className="w-full text-center overflow-hidden py-1 select-none">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10.5rem] font-black tracking-tight sm:tracking-tighter text-white leading-none uppercase drop-shadow-lg"
              style={{ textShadow: "0 2px 40px rgba(8,145,178,0.25)" }}
            >
              ARIVALDI
            </h1>
          </div>

          {/* ── INFO STRIP below the name ── */}
          <div className="flex flex-col items-center text-center gap-5 mt-6 md:mt-8">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-white shadow-md text-xs font-bold text-slate-800 backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>{personal.status}</span>
            </div>

            {/* Headline */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg max-w-2xl leading-tight"
              style={{ textShadow: "0 2px 16px rgba(0,0,0,0.35)" }}
            >
              {personal.headline}
            </h2>

            {/* Short bio */}
            <p className="text-white/90 font-medium text-sm sm:text-base leading-relaxed max-w-lg drop-shadow"
              style={{ textShadow: "0 1px 8px rgba(0,0,0,0.30)" }}
            >
              {personal.shortBio}
            </p>

            {/* Location & Degree */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-white font-bold drop-shadow">
              <MapPin className="w-4 h-4 text-cyan-200" />
              <span>{personal.location}</span>
              <span className="mx-1 text-white/50">•</span>
              <GraduationCap className="w-4 h-4 text-cyan-200" />
              <span>S.Kom Teknik Informatika</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#proyek"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-white bg-slate-900/90 hover:bg-slate-800 shadow-xl hover:shadow-cyan-400/30 hover:-translate-y-0.5 transition-all uppercase tracking-wider backdrop-blur-sm"
              >
                <span>Lihat Karya</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={personal.resumeUrl}
                download
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-slate-900 bg-white/95 hover:bg-white border border-slate-200/80 shadow-md hover:-translate-y-0.5 transition-all backdrop-blur-sm"
              >
                <Download className="w-4 h-4 text-cyan-700" />
                <span>Unduh CV</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2.5">
              <a
                href={personal.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/90 text-slate-700 border border-white/60 hover:bg-slate-900 hover:text-white hover:scale-110 transition-all shadow-sm"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personal.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/90 text-slate-700 border border-white/60 hover:bg-slate-900 hover:text-white hover:scale-110 transition-all shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              {personal.socialLinks.instagram && (
                <a
                  href={personal.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/90 text-slate-700 border border-white/60 hover:bg-slate-900 hover:text-white hover:scale-110 transition-all shadow-sm"
                  aria-label="Instagram Profile"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              )}
              <a
                href={`mailto:${personal.email}`}
                className="p-2.5 rounded-full bg-white/90 text-slate-700 border border-white/60 hover:bg-slate-900 hover:text-white hover:scale-110 transition-all shadow-sm"
                aria-label="Email Me"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-10 w-full grid grid-cols-2 sm:grid-cols-4 gap-3 p-5 rounded-2xl bg-white/95 border border-slate-200/90 shadow-xl shadow-slate-200/60 backdrop-blur-md">
          {stats.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center p-2 text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {item.value}
              </span>
              <span className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
