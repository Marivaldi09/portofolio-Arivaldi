"use client";

import { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolio";
import { Menu, X, Send } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Tentang", href: "#tentang" },
    { name: "Keahlian", href: "#keahlian" },
    { name: "Proyek", href: "#proyek" },
    { name: "Edukasi", href: "#edukasi" },
    { name: "Pengalaman", href: "#pengalaman" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-b border-slate-200/80 py-3 shadow-sm shadow-slate-200/40 text-slate-900"
          : "bg-transparent py-5 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Personal Brand - Editorial Style */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/40 shadow-md group-hover:scale-105 transition-transform bg-slate-900">
              <img
                src="/profile.jpg"
                alt={portfolioData.personal.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-bold text-sm sm:text-base tracking-tight transition-colors ${
                  isScrolled ? "text-slate-900 group-hover:text-cyan-700" : "text-white group-hover:text-cyan-200"
                }`}
              >
                {portfolioData.personal.name}
              </span>
              <span
                className={`text-xs font-medium ${
                  isScrolled ? "text-slate-500" : "text-cyan-100/80"
                }`}
              >
                Software Engineer & Fresh Graduate
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className={`hidden md:flex items-center gap-1 rounded-full px-4 py-1.5 backdrop-blur-md transition-all ${
              isScrolled
                ? "bg-slate-100 border border-slate-200/80 text-slate-700"
                : "bg-white/15 border border-white/20 text-white"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all tracking-wide ${
                  isScrolled
                    ? "hover:text-cyan-700 hover:bg-white"
                    : "hover:text-white hover:bg-white/20"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button: High-Contrast White Pill Button from Reference */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#kontak"
              className={`inline-flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-full shadow-md hover:-translate-y-0.5 transition-all uppercase tracking-wider ${
                isScrolled
                  ? "bg-slate-900 text-white hover:bg-cyan-700"
                  : "bg-white text-slate-900 hover:bg-slate-100 hover:shadow-cyan-200/40"
              }`}
            >
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-xl focus:outline-none ${
              isScrolled ? "text-slate-800 hover:bg-slate-100" : "text-white hover:bg-white/20"
            }`}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white/95 border-b border-slate-200 px-4 pt-3 pb-6 backdrop-blur-xl animate-in slide-in-from-top duration-200 text-slate-800 shadow-xl">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-2.5 rounded-lg text-slate-700 hover:text-cyan-700 hover:bg-slate-100 text-sm font-semibold transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
              <a
                href="#kontak"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-cyan-700 rounded-full shadow-md uppercase tracking-wider transition-colors"
              >
                <span>Contact Me</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
