"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { Mail, MapPin, Send, Copy, Check } from "lucide-react";

export default function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      formData.subject || `Pesan dari ${formData.name}`
    )}&body=${encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="kontak" className="py-20 relative bg-[#03131a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-300 mb-3 uppercase tracking-wider">
            Kontak Saya
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Mari Terhubung & Mulai Kolaborasi
          </h2>
          <p className="text-cyan-100/70 max-w-2xl text-base sm:text-lg">
            Saya selalu terbuka untuk mendiskusikan peluang kerja penuh waktu, magang, proyek web, maupun sekadar bertukar wawasan tentang teknologi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-[#062431]/70 border border-cyan-900/40 space-y-5 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-white mb-2">
                Informasi Kontak Langsung
              </h3>

              {/* Email Card with Copy button */}
              <div className="p-4 rounded-2xl bg-[#041922]/80 border border-cyan-950 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-300 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[11px] uppercase font-bold text-cyan-300 tracking-wider block">Email</span>
                    <span className="text-sm font-semibold text-white truncate block">
                      {personal.email}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-[#083042] hover:bg-cyan-500 hover:text-[#041922] text-slate-200 transition-all shrink-0"
                  title="Salin alamat email"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="p-4 rounded-2xl bg-[#041922]/80 border border-cyan-950 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase font-bold text-teal-300 tracking-wider block">Lokasi</span>
                  <span className="text-sm font-semibold text-white">
                    {personal.location}
                  </span>
                </div>
              </div>

              {/* Status */}
              <div className="p-4 rounded-2xl bg-[#041922]/80 border border-cyan-950 flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse ml-2 mr-1" />
                <div>
                  <span className="text-[11px] uppercase font-bold text-emerald-400 tracking-wider block">Status Saat Ini</span>
                  <span className="text-sm font-bold text-emerald-300">
                    {personal.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-7 sm:p-8 rounded-3xl bg-[#062431]/70 border border-cyan-900/40 space-y-4 shadow-2xl backdrop-blur-sm"
            >
              <h3 className="text-xl font-bold text-white mb-2">
                Kirimkan Pesan
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-cyan-200/80 mb-1.5 uppercase tracking-wider">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Nama Anda"
                    className="w-full px-4 py-3 rounded-xl bg-[#041922] border border-cyan-950 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 text-sm transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-cyan-200/80 mb-1.5 uppercase tracking-wider">
                    Alamat Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="email@perusahaan.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#041922] border border-cyan-950 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-cyan-200/80 mb-1.5 uppercase tracking-wider">
                  Subjek
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="Penawaran Kerja / Diskusi Proyek"
                  className="w-full px-4 py-3 rounded-xl bg-[#041922] border border-cyan-950 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 text-sm transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-cyan-200/80 mb-1.5 uppercase tracking-wider">
                  Isi Pesan
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tuliskan pesan atau detail penawaran Anda di sini..."
                  className="w-full px-4 py-3 rounded-xl bg-[#041922] border border-cyan-950 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 text-sm transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm text-[#041922] bg-white hover:bg-slate-100 shadow-xl hover:shadow-cyan-400/25 uppercase tracking-wider hover:-translate-y-0.5 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Kirimkan Pesan Sekarang</span>
              </button>

              {submitted && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs text-center font-medium">
                  Membuka email client Anda... Terima kasih telah menghubungi!
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
