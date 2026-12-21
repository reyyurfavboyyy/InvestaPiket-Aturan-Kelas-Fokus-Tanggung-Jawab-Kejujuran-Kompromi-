import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Piket & Aturan Kelas: Game Edukasi Anak SD",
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
      <body className="relative min-h-dvh overflow-x-hidden font-sans text-slate-900">
        {children}
      </body>
    </html>
  );
}
