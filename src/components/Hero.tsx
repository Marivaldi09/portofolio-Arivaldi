import { portfolioData } from "@/data/portfolio";
import {
  Mail,
  ArrowRight,
  Download,
  MapPin,
  GraduationCap,
  Sparkles,
  Award,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/Icons";

export default function Hero() {
  const { personal, stats } = portfolioData;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Ambient Backdrop Photo with Blur & Gradient */}
      <div className="absolute inset-0 -z-20 overflow-hidden pointer-events-none">
        <img
          src="/profile.jpg"
          alt=""
          className="w-full h-full object-cover object-top opacity-15 filter blur-3xl scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/90 to-slate-950" />
      </div>

      {/* Decorative Radial Glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-gradient-to-tr from-indigo-600/25 via-violet-600/20 to-cyan-400/15 blur-[120px] -z-10 pointer-events-none rounded-full" />
      <div className="absolute top-28 right-12 w-80 h-80 bg-blue-600/15 blur-[100px] -z-10 pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300 mb-6 backdrop-blur-md shadow-sm hover:border-slate-700 transition-colors">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>{personal.status}</span>
            </div>

            {/* Main Greeting & Name */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-5 leading-tight">
              Halo, saya{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-400 bg-clip-text text-transparent">
                {personal.name}
              </span>{" "}
              👋
            </h1>

            {/* Headline */}
            <p className="text-lg sm:text-xl font-medium text-indigo-200/90 mb-4 max-w-xl">
              {personal.headline}
            </p>

            {/* Short Bio */}
            <p className="text-slate-300 text-base sm:text-lg mb-6 leading-relaxed max-w-xl">
              {personal.shortBio}
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-slate-400 mb-8">
              <MapPin className="w-4 h-4 text-indigo-400" />
              <span>{personal.location}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8 w-full sm:w-auto">
              <a
                href="#proyek"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:-translate-y-0.5 transition-all text-sm sm:text-base"
              >
                <span>Lihat Karya & Proyek</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personal.resumeUrl}
                download
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 shadow-md hover:-translate-y-0.5 transition-all text-sm sm:text-base"
              >
                <Download className="w-4 h-4 text-indigo-400" />
                <span>Unduh CV / Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 text-slate-400">
              <a
                href={personal.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 hover:text-white hover:scale-110 transition-all"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={personal.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 hover:text-white hover:scale-110 transition-all"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              {personal.socialLinks.instagram && (
                <a
                  href={personal.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 hover:text-white hover:scale-110 transition-all"
                  aria-label="Instagram Profile"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
              )}
              <a
                href={`mailto:${personal.email}`}
                className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 hover:text-white hover:scale-110 transition-all"
                aria-label="Email Me"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Prominent Portrait Photo Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Backlight Ambient Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/30 via-violet-500/25 to-cyan-400/20 rounded-3xl blur-2xl -z-10 transform scale-105" />

              {/* Card Container */}
              <div className="relative p-2.5 rounded-3xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-2xl overflow-hidden group">
                {/* Photo Frame */}
                <div className="relative w-full h-[440px] sm:h-[480px] rounded-2xl overflow-hidden bg-slate-950">
                  <img
                    src="/profile.jpg"
                    alt={personal.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle Gradient Shade at bottom of image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating Badge 1 (Top Left): Sarjana Komputer */}
                <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-700/80 shadow-lg text-xs font-semibold text-white">
                  <GraduationCap className="w-4 h-4 text-indigo-400" />
                  <span>S.Kom • Informatika</span>
                </div>

                {/* Floating Badge 2 (Bottom Left): IPK & Status */}
                <div className="absolute bottom-6 left-6 right-6 p-3.5 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-800 shadow-xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-sm">
                      ★
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block font-medium">IPK Akademis</span>
                      <span className="text-sm font-bold text-white">3.16 / 4.00</span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    Ready to Work
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 w-full grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-md">
          {stats.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center p-2 text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300">
                {item.value}
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-400 mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
