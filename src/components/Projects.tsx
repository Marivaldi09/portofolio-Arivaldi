"use client";

import { useState } from "react";
import { portfolioData, Project } from "@/data/portfolio";
import { ExternalLink, Check } from "lucide-react";
import { GithubIcon } from "@/components/Icons";

export default function Projects() {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<string>("Semua");

  const categories = ["Semua", "Web App", "Mobile / API", "Tugas Akhir / Riset"];

  const filteredProjects =
    activeCategory === "Semua"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="proyek" className="py-20 relative bg-[#041922]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-300 mb-3 uppercase tracking-wider">
            Portofolio & Karya
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Proyek Pilihan yang Pernah Saya Bangun
          </h2>
          <p className="text-cyan-100/70 max-w-2xl text-base sm:text-lg">
            Kumpulan proyek nyata yang merepresentasikan kemampuan problem solving, arsitektur kode, dan desain antarmuka saya.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all ${
                activeCategory === cat
                  ? "bg-white text-[#041922] shadow-xl shadow-cyan-400/20 scale-105"
                  : "bg-[#062431] text-cyan-100/70 hover:text-white hover:bg-[#083042] border border-cyan-900/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col rounded-3xl bg-[#062431]/70 border border-cyan-900/40 hover:border-cyan-400/40 overflow-hidden shadow-xl hover:shadow-cyan-400/10 transition-all group backdrop-blur-sm"
            >
              {/* Project Image */}
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062431] via-transparent to-transparent" />
                <span className="absolute top-4 right-4 px-3.5 py-1 rounded-full text-xs font-bold bg-[#041922]/85 backdrop-blur-md text-cyan-200 border border-white/10">
                  {project.category}
                </span>
              </div>

              {/* Project Content */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs rounded-md bg-[#041922] text-cyan-300 font-semibold border border-cyan-900/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-extrabold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-cyan-100/70 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1.5 mb-6 bg-[#041922]/60 p-3.5 rounded-2xl border border-cyan-950">
                    <span className="text-xs font-bold uppercase text-cyan-300 tracking-wider block mb-2">
                      Fitur / Capaian Kunci:
                    </span>
                    {project.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="pt-4 border-t border-cyan-900/40 flex items-center justify-between gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-300 hover:text-white transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#041922] bg-white hover:bg-slate-100 shadow-md hover:shadow-cyan-400/20 uppercase tracking-wider transition-all"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
