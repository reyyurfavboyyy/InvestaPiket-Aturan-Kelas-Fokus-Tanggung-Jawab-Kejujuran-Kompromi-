import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Piket & Aturan Kelas — Game Edukasi Anak SD",
  description:
    "Game edukasi interaktif bertema piket dan aturan kelas untuk anak SD kelas 1-3 tentang tanggung jawab, kejujuran, dan kompromi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="relative min-h-full overflow-x-hidden font-sans text-slate-900">
        {/* Decorative classroom-themed background accents */}
        <div
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -left-16 top-10 h-44 w-44 rounded-full bg-sky-200/40 blur-2xl" />
          <div className="absolute -right-12 top-24 h-52 w-52 rounded-full bg-amber-200/45 blur-2xl" />
          <div className="absolute bottom-12 left-1/4 h-48 w-48 rounded-full bg-emerald-200/35 blur-2xl" />
          <span className="absolute left-6 top-20 select-none text-4xl opacity-25">
            ☁️
          </span>
          <span className="absolute right-8 top-14 select-none text-4xl opacity-25">
            ☀️
          </span>
          <span className="absolute bottom-16 left-8 select-none text-3xl opacity-20">
            ✏️
          </span>
          <span className="absolute bottom-20 right-10 select-none text-3xl opacity-20">
            ⭐
          </span>
        </div>
        {children}
      </body>
    </html>
  );
}
