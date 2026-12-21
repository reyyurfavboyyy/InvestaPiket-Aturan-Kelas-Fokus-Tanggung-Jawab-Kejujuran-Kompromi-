"use client";

import { getBadgeForMetrics } from "@/data/scenarios";
import { CompletedDayRecord, Metrics, ReflectionLogItem } from "@/types/game";
import { MetricsBar } from "./MetricsBar";
import { SoundToggle } from "./SoundToggle";

interface SummaryScreenProps {
  metrics: Metrics;
  reflections: ReflectionLogItem[];
  history: CompletedDayRecord[];
  onPlayAgain: () => void;
  onClearHistory: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function SummaryScreen({
  metrics,
  reflections,
  history,
  onPlayAgain,
  onClearHistory,
  soundEnabled,
  onToggleSound,
}: SummaryScreenProps) {
  const badge = getBadgeForMetrics(metrics);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-5 px-4 py-6 sm:py-10">
      <div className="rounded-3xl border-4 border-emerald-400 bg-white p-6 shadow-xl sm:p-8">
        <div className="mb-3 flex justify-end">
          <SoundToggle enabled={soundEnabled} onToggle={onToggleSound} />
        </div>
        {/* Celebration Banner */}
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-3xl border-2 border-amber-300 bg-amber-50 text-5xl shadow-sm">
            {badge.emoji}
          </div>
          <span className="inline-block rounded-full bg-emerald-100 px-4 py-1 text-xs font-black uppercase tracking-wide text-emerald-800">
            🔔 Bel Pulang Berbunyi!
          </span>
          <h1 className="mt-2 text-2xl font-black text-slate-900 sm:text-4xl">
            {badge.title}
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-base font-bold text-slate-600">
            {badge.description}
          </p>
        </div>

        {/* Final Metrics */}
        <div className="mt-6">
          <MetricsBar metrics={metrics} lastDelta={null} />
        </div>

        {/* Simple Reflection Points */}
        <section
          className="mt-7 rounded-3xl border-2 border-sky-200 bg-sky-50/70 p-5"
          aria-label="Refleksi Hari Ini"
        >
          <h2 className="mb-3 flex items-center gap-2 text-lg font-black text-slate-900 sm:text-xl">
            <span>📝</span> Refleksi Hari Ini di Kelas
          </h2>
          <ul className="space-y-3">
            {reflections.map((item) => (
              <li
                key={item.scenarioId}
                className="flex items-start gap-3 rounded-2xl border border-sky-200 bg-white p-3.5 shadow-xs"
              >
                <span
                  className="mt-0.5 text-xl"
                  aria-hidden="true"
                >
                  {item.repaired ? "💛" : item.impactPositive ? "🌟" : "💡"}
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-wide text-sky-700">
                    {item.phase === "pagi"
                      ? "Pagi"
                      : item.phase === "istirahat"
                        ? "Istirahat"
                        : "Siang"}{" "}
                    • Level {item.level} • {item.zoneLabel}:{" "}
                    {item.scenarioTitle}
                  </p>
                  <p className="mt-0.5 text-sm font-bold leading-snug text-slate-800 sm:text-base">
                    {item.summaryText}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Play Again CTA */}
        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={onPlayAgain}
            className="w-full max-w-md cursor-pointer rounded-3xl border-b-4 border-sky-800 bg-sky-600 px-8 py-4 text-xl font-black text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-300"
          >
            🔄 Main Lagi
          </button>
        </div>
      </div>

      {/* Saved History from localStorage */}
      {history.length > 0 && (
        <section
          className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm"
          aria-label="Riwayat Hari Sebelumnya"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-base font-black text-slate-800">
              📚 Riwayat Refleksi Tersimpan
            </h2>
            <button
              type="button"
              onClick={onClearHistory}
              className="min-h-[44px] cursor-pointer rounded-xl border-2 border-slate-300 px-3.5 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-100"
            >
              Hapus Riwayat
            </button>
          </div>
          <div className="space-y-2">
            {history.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm"
              >
                <span className="font-extrabold text-slate-800">
                  {entry.badgeTitle}
                </span>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                  <span>🧹 {entry.metrics.kerapian}</span>
                  <span>🤝 {entry.metrics.kepercayaan}</span>
                  <span>⭐ {entry.metrics.tanggungJawab}</span>
                  <span className="text-slate-600">• {entry.completedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
