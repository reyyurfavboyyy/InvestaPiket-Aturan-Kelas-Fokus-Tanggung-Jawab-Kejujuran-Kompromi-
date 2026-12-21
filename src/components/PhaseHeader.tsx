"use client";

import { PHASES, PHASE_ORDER } from "@/data/scenarios";
import { PhaseId } from "@/types/game";

interface PhaseHeaderProps {
  currentPhase: PhaseId;
  currentLevel: 1 | 2 | 3;
  completedCount: number;
  totalCount: number;
}

export function PhaseHeader({
  currentPhase,
  currentLevel,
  completedCount,
  totalCount,
}: PhaseHeaderProps) {
  const info = PHASES[currentPhase];
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <header className="rounded-3xl border-2 border-b-4 border-amber-300 bg-gradient-to-r from-amber-50 via-yellow-50 to-sky-50 p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-b-4 border-amber-400 bg-white text-3xl shadow-xs">
            🕒
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-400 px-3 py-0.5 text-xs font-black uppercase tracking-wide text-slate-900">
                {info.timeLabel}
              </span>
              <span className="rounded-full bg-sky-600 px-3 py-0.5 text-xs font-black uppercase tracking-wide text-white">
                Level {currentLevel}
              </span>
              <h1 className="text-xl font-black text-slate-900 sm:text-2xl">
                {info.title}
              </h1>
            </div>
            <p className="mt-0.5 text-sm font-semibold text-slate-700">
              {info.subtitle}
            </p>
          </div>
        </div>

        {/* Phase pills */}
        <div className="flex items-center gap-1.5 self-start sm:self-center">
          {PHASE_ORDER.map((phaseId, idx) => {
            const isCurrent = phaseId === currentPhase;
            const currentIdx = PHASE_ORDER.indexOf(currentPhase);
            const isDone = idx < currentIdx;
            const phaseLabel =
              phaseId === "pagi"
                ? "🌅 Pagi"
                : phaseId === "istirahat"
                  ? "☀️ Istirahat"
                  : "🌤️ Siang";

            return (
              <div
                key={phaseId}
                className={`rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all sm:text-sm ${
                  isCurrent
                    ? "border-sky-700 bg-sky-600 text-white shadow-sm"
                    : isDone
                      ? "border-emerald-400 bg-emerald-100 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-500"
                }`}
              >
                {isDone ? "✓ " : ""}
                {phaseLabel}
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress toward going home bell */}
      <div className="mt-3">
        <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-700">
          <span>Perjalanan Menuju Bel Pulang Sekolah</span>
          <span>
            {completedCount} dari {totalCount} level selesai ({progressPercent}
            %)
          </span>
        </div>
        <div className="h-3.5 w-full overflow-hidden rounded-full border border-amber-300 bg-white">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-emerald-500 transition-all duration-500"
            style={{ width: `${Math.max(8, progressPercent)}%` }}
          />
        </div>
      </div>
    </header>
  );
}
