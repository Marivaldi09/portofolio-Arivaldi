"use client";

import { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolio";
import { Menu, X, Send, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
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
          ? "bg-[#041922]/90 backdrop-blur-md border-b border-cyan-900/40 py-3 shadow-lg shadow-black/30"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Personal Brand - Editorial Style */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/30 shadow-md group-hover:scale-105 transition-transform bg-slate-900">
              <img
                src="/profile.jpg"
                alt={portfolioData.personal.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-white text-sm sm:text-base tracking-tight group-hover:text-cyan-300 transition-colors">
                {portfolioData.personal.name}
              </span>
              <span className="text-xs text-cyan-200/70 font-medium">
                Software Engineer & Fresh Graduate
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#062431]/70 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button: High-Contrast White Pill Button from Reference */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#kontak"
              className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-[#041922] bg-white hover:bg-slate-100 rounded-full shadow-lg hover:shadow-cyan-400/20 hover:-translate-y-0.5 transition-all uppercase tracking-wider"
            >
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#041922]/95 border-b border-cyan-900/60 px-4 pt-3 pb-6 backdrop-blur-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-2.5 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 text-sm font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-cyan-900/50 flex flex-col gap-2">
              <a
                href="#kontak"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#041922] bg-white hover:bg-slate-100 rounded-full shadow-md uppercase tracking-wider transition-colors"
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
