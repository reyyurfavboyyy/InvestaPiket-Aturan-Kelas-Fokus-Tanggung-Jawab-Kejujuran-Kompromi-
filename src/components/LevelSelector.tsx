"use client";

import { PHASE_ORDER, SCENARIOS } from "@/data/scenarios";
import { PhaseId } from "@/types/game";

interface LevelSelectorProps {
  currentPhase: PhaseId;
  currentLevel: 1 | 2 | 3;
  completedScenarioIds: string[];
  unlockedScenarioIds: string[];
  levelStars: Record<string, 1 | 2 | 3>;
  onSelectPhaseLevel: (phase: PhaseId, level: 1 | 2 | 3) => void;
}

const PHASE_META: Record<
  PhaseId,
  { label: string; icon: string; tint: string; badgeBg: string }
> = {
  pagi: {
    label: "Pagi",
    icon: "🌅",
    tint: "border-amber-300 bg-amber-50/90",
    badgeBg: "bg-amber-200/70 text-amber-950",
  },
  istirahat: {
    label: "Istirahat",
    icon: "☀️",
    tint: "border-sky-300 bg-sky-50/90",
    badgeBg: "bg-sky-200/70 text-sky-950",
  },
  pulang: {
    label: "Siang",
    icon: "🌤️",
    tint: "border-emerald-300 bg-emerald-50/90",
    badgeBg: "bg-emerald-200/70 text-emerald-950",
  },
};

export function LevelSelector({
  currentPhase,
  currentLevel,
  completedScenarioIds,
  unlockedScenarioIds,
  levelStars,
  onSelectPhaseLevel,
}: LevelSelectorProps) {
  const totalStars = Object.values(levelStars).reduce<number>(
    (acc, val) => acc + val,
    0
  );
  const maxStars = SCENARIOS.length * 3;

  return (
    <section
      className="rounded-3xl border-2 border-b-4 border-amber-300 bg-white/95 p-4 shadow-sm"
      aria-label="Pilih Level Pagi, Istirahat, dan Siang"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-black text-slate-900 sm:text-lg">
            🗺️ Peta Level Hari Ini
          </h2>
          <span className="rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-xs font-black text-amber-900">
            ⭐ {totalStars}/{maxStars}
          </span>
        </div>
        <span className="text-xs font-bold text-slate-600">
          Selesaikan Level 1–3 di setiap waktu!
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {PHASE_ORDER.map((phaseId) => {
          const meta = PHASE_META[phaseId];
          const phaseScenarios = SCENARIOS.filter(
            (s) => s.phase === phaseId
          ).sort((a, b) => a.level - b.level);
          const doneInPhase = phaseScenarios.filter((s) =>
            completedScenarioIds.includes(s.id)
          ).length;

          return (
            <div
              key={phaseId}
              className={`rounded-2xl border-2 p-3 ${meta.tint}`}
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-sm font-black text-slate-900">
                  <span aria-hidden="true">{meta.icon}</span>
                  <span>{meta.label}</span>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-black ${meta.badgeBg}`}
                >
                  {doneInPhase}/3
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {phaseScenarios.map((scenario) => {
                  const isCompleted = completedScenarioIds.includes(
                    scenario.id
                  );
                  const isUnlocked = unlockedScenarioIds.includes(scenario.id);
                  const isCurrent =
                    currentPhase === phaseId &&
                    currentLevel === scenario.level;
                  const stars = levelStars[scenario.id];

                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() =>
                        onSelectPhaseLevel(phaseId, scenario.level)
                      }
                      title={scenario.title}
                      className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl border-2 border-b-4 px-2 py-2 text-center transition-all active:translate-y-0.5 ${
                        isCurrent
                          ? "cursor-pointer border-sky-700 bg-sky-600 text-white shadow-sm ring-2 ring-sky-300"
                          : isCompleted
                            ? "cursor-pointer border-emerald-500 bg-emerald-100 text-emerald-950 hover:bg-emerald-200"
                            : isUnlocked
                              ? "cursor-pointer border-amber-400 bg-white text-slate-900 hover:bg-amber-100"
                              : "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-600"
                      }`}
                    >
                      <span className="text-xs font-black">
                        Lv {scenario.level}
                      </span>
                      <span className="mt-0.5 text-[11px] leading-none">
                        {isCompleted
                          ? "⭐".repeat(stars ?? 2)
                          : isUnlocked
                            ? isCurrent
                              ? "▶"
                              : "🔓"
                            : "🔒"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
