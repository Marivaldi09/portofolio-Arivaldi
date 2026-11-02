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
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden bg-gradient-to-b from-[#0891b2] via-[#38bdf8]/70 via-65% to-slate-50">
      {/* Viewfinder Corner Framing Accents (Inspired by Framer Reference) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="relative pt-4 pb-4 md:pt-8 md:pb-6">
          {/* Top-Left Viewfinder Bracket */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white pointer-events-none" />
          {/* Top-Right Viewfinder Bracket */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white pointer-events-none" />
          {/* Bottom-Left Viewfinder Bracket */}
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-slate-300 pointer-events-none" />
          {/* Bottom-Right Viewfinder Bracket */}
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-slate-300 pointer-events-none" />

          {/* Massive Editorial Headline: ARIVALDI (Directly behind the subject) */}
          <div className="w-full text-center overflow-hidden py-1 select-none">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10.5rem] font-black tracking-tight sm:tracking-tighter text-white leading-none uppercase drop-shadow-md">
              ARIVALDI
            </h1>
          </div>

          {/* Subject & Bio Layout - Seamless Cutout with NO Background Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-2 md:-mt-8">
            {/* Left Info: Status, Headline, Bio */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 z-10 pb-4">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-white shadow-sm text-xs font-bold text-slate-800 mb-5 backdrop-blur-md">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{personal.status}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 drop-shadow-sm">
                {personal.headline}
              </h2>

              <p className="text-slate-800 font-medium text-sm sm:text-base mb-6 leading-relaxed max-w-lg">
                {personal.shortBio}
              </p>

              {/* Location & Degree */}
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-bold mb-6">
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
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-white bg-slate-900 hover:bg-slate-800 shadow-xl hover:shadow-cyan-400/30 hover:-translate-y-0.5 transition-all uppercase tracking-wider"
                >
                  <span>Lihat Karya</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={personal.resumeUrl}
                  download
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-slate-900 bg-white/90 hover:bg-white border border-slate-200/90 shadow-md hover:-translate-y-0.5 transition-all"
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

            {/* Right: Transparent Cutout Portrait (NO CARD CONTAINER, STANDS FREELY) */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end order-1 lg:order-2 z-20">
              <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md flex justify-center items-end">
                {/* Clean Transparent Cutout Image */}
                <img
                  src="/profile-cutout.png"
                  alt={personal.name}
                  className="w-auto h-[380px] sm:h-[450px] md:h-[500px] object-contain drop-shadow-2xl select-none pointer-events-none hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar (No IPK, Clean Highlights) */}
        <div className="mt-8 w-full grid grid-cols-2 sm:grid-cols-4 gap-3 p-5 rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-slate-200/60">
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
