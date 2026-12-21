"use client";

import { CompletedDayRecord } from "@/types/game";
import { SoundToggle } from "./SoundToggle";

interface WelcomeScreenProps {
  onStart: () => void;
  history: CompletedDayRecord[];
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function WelcomeScreen({
  onStart,
  history,
  soundEnabled,
  onToggleSound,
}: WelcomeScreenProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center justify-center px-4 py-8">
      <div className="w-full rounded-3xl border-4 border-amber-300 bg-white p-6 shadow-xl sm:p-10">
        {/* Top bar with sound toggle */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-sky-300 bg-sky-50 px-4 py-1.5 text-sm font-black text-sky-800">
            🏫 Permainan Edukasi Kelas 1–3 SD
          </span>
          <SoundToggle enabled={soundEnabled} onToggle={onToggleSound} />
        </div>

        <h1 className="text-center text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Piket &amp; Aturan Kelas
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-base font-bold leading-relaxed text-slate-600 sm:text-lg">
          Ayo jalani satu hari penuh di sekolah! Jaga kebersihan kelas, bersikap
          jujur saat meminjam barang, dan bekerja sama dengan teman sebelum bel
          pulang berbunyi.
        </p>

        {/* 3 pillars */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border-2 border-sky-200 bg-sky-50 p-4 text-center">
            <div className="text-3xl" aria-hidden="true">
              🧹
            </div>
            <h2 className="mt-1 text-base font-black text-slate-900">
              Kerapian Kelas
            </h2>
            <p className="mt-1 text-xs font-bold text-slate-600 sm:text-sm">
              Selesaikan tugas piket dan kembalikan barang ke tempatnya.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-rose-200 bg-rose-50 p-4 text-center">
            <div className="text-3xl" aria-hidden="true">
              🤝
            </div>
            <h2 className="mt-1 text-base font-black text-slate-900">
              Kepercayaan Teman
            </h2>
            <p className="mt-1 text-xs font-bold text-slate-600 sm:text-sm">
              Bicara ramah, jujur, dan mau meminta maaf jika salah.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-4 text-center">
            <div className="text-3xl" aria-hidden="true">
              ⭐
            </div>
            <h2 className="mt-1 text-base font-black text-slate-900">
              Tanggung Jawab
            </h2>
            <p className="mt-1 text-xs font-bold text-slate-600 sm:text-sm">
              Berani memperbaiki kesalahan kecil dan menepati aturan bersama.
            </p>
          </div>
        </div>

        {/* Start CTA */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onStart}
            className="w-full max-w-md cursor-pointer rounded-3xl border-b-4 border-emerald-800 bg-emerald-500 px-8 py-5 text-xl font-black text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-300 sm:text-2xl"
          >
            🎒 Mulai Hari di Kelas!
          </button>
        </div>

        {/* Recent history preview if available */}
        {history.length > 0 && (
          <div className="mt-8 rounded-2xl border-2 border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-black uppercase tracking-wide text-slate-500">
              Catatan Bermain Terakhir
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-black text-slate-800">
                {history[0].badgeTitle}
              </span>
              <span className="text-xs font-bold text-slate-500">
                {history[0].completedAt}
              </span>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
