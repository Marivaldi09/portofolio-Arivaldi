import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Arivaldi | Portofolio",
  description: "Portofolio pribadi Muhammad Arivaldi — Fresh Graduate Teknik Informatika Universitas Jenderal Achmad Yani (Unjani), Software Developer & AI Enthusiast.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-cyan-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
