"use client";

import { portfolioData } from "@/data/portfolio";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/Icons";

export default function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-lg font-bold text-slate-900">
              {personal.name}
            </span>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              {personal.headline}
            </p>
          </div>

          <div className="flex items-center gap-3 text-slate-700">
            <a
              href={personal.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-900 hover:text-white transition-colors border border-slate-200"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personal.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-900 hover:text-white transition-colors border border-slate-200"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            {personal.socialLinks.instagram && (
              <a
                href={personal.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-900 hover:text-white transition-colors border border-slate-200"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            )}
            <a
              href={`mailto:${personal.email}`}
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-900 hover:text-white transition-colors border border-slate-200"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center">
          <p>© 2026 {personal.name}. Hak Cipta Dilindungi.</p>
          <p className="flex items-center gap-1 justify-center">
            Dibuat dengan Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
