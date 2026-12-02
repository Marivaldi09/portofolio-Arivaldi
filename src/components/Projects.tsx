"use client";

import { useState } from "react";
import { portfolioData, Project } from "@/data/portfolio";
import { ExternalLink, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { GithubIcon } from "@/components/Icons";

function ProjectImageGallery({ project }: { project: Project }) {
  const images = [project.image, ...(project.extraImages ?? [])];
  const [current, setCurrent] = useState(0);

  if (images.length === 1) {
    return (
      <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-100">
        <img
          src={images[0]}
          alt={project.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
        <span className="absolute top-4 right-4 px-3.5 py-1 rounded-full text-xs font-bold bg-white/95 text-slate-900 shadow-sm">
          {project.category}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-100">
      {images.map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt={`${project.title} - foto ${idx + 1}`}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
            idx === current ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          loading="lazy"
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60 pointer-events-none" />

      <span className="absolute top-4 right-4 px-3.5 py-1 rounded-full text-xs font-bold bg-white/95 text-slate-900 shadow-sm z-10">
        {project.category}
      </span>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setCurrent((c) => (c - 1 + images.length) % images.length);
        }}
        className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/85 hover:bg-white text-slate-900 shadow transition-all z-10"
        aria-label="Foto sebelumnya"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setCurrent((c) => (c + 1) % images.length);
        }}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/85 hover:bg-white text-slate-900 shadow transition-all z-10"
        aria-label="Foto berikutnya"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setCurrent(idx);
            }}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === current ? "bg-white scale-125" : "bg-white/50"
            }`}
            aria-label={`Foto ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<string>("Semua");

  const categories = ["Semua", "Web App", "Tugas Akhir / Riset"];

  const filteredProjects =
    activeCategory === "Semua"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="proyek" className="py-20 relative bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200 text-xs font-bold mb-3 uppercase tracking-wider">
            Portofolio & Karya
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Proyek Pilihan yang Pernah Saya Bangun
          </h2>
          <p className="text-slate-600 max-w-2xl text-base sm:text-lg">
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
                  ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20 scale-105"
                  : "bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 shadow-sm"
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
              className="flex flex-col rounded-3xl bg-white border border-slate-200/90 hover:border-cyan-400 overflow-hidden shadow-md hover:shadow-xl transition-all group"
            >
              {/* Project Image Gallery */}
              <ProjectImageGallery project={project} />

              {/* Project Content */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs rounded-md bg-slate-100 text-slate-700 font-semibold border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 mb-2 group-hover:text-cyan-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1.5 mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                    <span className="text-xs font-bold uppercase text-slate-700 tracking-wider block mb-2">
                      Fitur / Capaian Kunci:
                    </span>
                    {project.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <Check className="w-3.5 h-3.5 text-cyan-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors"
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
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-cyan-700 shadow-md hover:shadow-cyan-400/20 uppercase tracking-wider transition-all"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {!project.githubUrl && !project.demoUrl && (
                    <span className="text-xs text-slate-400 italic">Dokumentasi proyek &amp; penelitian</span>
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
