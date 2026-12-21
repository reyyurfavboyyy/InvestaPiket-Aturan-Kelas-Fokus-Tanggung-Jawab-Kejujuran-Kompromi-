"use client";

import { CHARACTERS, SCENARIOS } from "@/data/scenarios";
import { PhaseId, Scenario, ZoneId } from "@/types/game";

interface ClassroomSceneProps {
  currentPhase: PhaseId;
  currentLevel: 1 | 2 | 3;
  completedScenarioIds: string[];
  unlockedScenarioIds: string[];
  onSelectScenario: (scenarioId: string) => void;
}

function ZoneIllustration({
  zone,
  isDone,
}: {
  zone: ZoneId;
  isDone: boolean;
}) {
  if (zone === "papan_tulis") {
    return (
      <svg
        viewBox="0 0 160 100"
        className="h-24 w-full"
        aria-hidden="true"
      >
        {/* Board frame */}
        <rect
          x="12"
          y="10"
          width="136"
          height="74"
          rx="8"
          fill="#1E6B52"
          stroke="#B45309"
          strokeWidth="6"
        />
        {isDone ? (
          <>
            {/* Clean board with cheerful star */}
            <text
              x="80"
              y="48"
              textAnchor="middle"
              fill="#FEF08A"
              fontSize="14"
              fontWeight="bold"
            >
              Kelas Bersih!
            </text>
            <circle cx="38" cy="30" r="4" fill="#FDE047" />
            <circle cx="125" cy="60" r="3" fill="#FDE047" />
          </>
        ) : (
          <>
            {/* Scribbles needing erasing */}
            <path
              d="M30 32 Q50 20 65 36 T105 30 T128 42"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M36 56 L72 52 M86 58 L120 48"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        )}
        {/* Chalk tray */}
        <rect x="28" y="84" width="104" height="6" rx="3" fill="#92400E" />
        <rect x="44" y="79" width="18" height="5" rx="2" fill="#F59E0B" />
      </svg>
    );
  }

  if (zone === "meja_belajar") {
    return (
      <svg
        viewBox="0 0 160 100"
        className="h-24 w-full"
        aria-hidden="true"
      >
        {/* Desk top */}
        <rect
          x="22"
          y="36"
          width="116"
          height="16"
          rx="5"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth="3"
        />
        {/* Desk legs */}
        <rect x="34" y="52" width="10" height="36" rx="3" fill="#78350F" />
        <rect x="116" y="52" width="10" height="36" rx="3" fill="#78350F" />
        {/* Notebook on desk */}
        <rect
          x="42"
          y="24"
          width="32"
          height="12"
          rx="2"
          fill="#38BDF8"
          stroke="#0284C7"
          strokeWidth="2"
        />
        {/* Bottle */}
        <rect
          x="96"
          y="16"
          width="16"
          height="20"
          rx="4"
          fill="#FB7185"
          stroke="#E11D48"
          strokeWidth="2"
        />
        {!isDone && (
          /* Water puddle */
          <ellipse
            cx="84"
            cy="88"
            rx="24"
            ry="6"
            fill="#38BDF8"
            opacity="0.85"
          />
        )}
      </svg>
    );
  }

  if (zone === "rak_alat") {
    return (
      <svg
        viewBox="0 0 160 100"
        className="h-24 w-full"
        aria-hidden="true"
      >
        {/* Crayon box */}
        <rect
          x="32"
          y="38"
          width="96"
          height="46"
          rx="8"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="3"
        />
        {/* Crayons */}
        <rect x="44" y="20" width="12" height="30" rx="3" fill="#EF4444" />
        <rect x="62" y="16" width="12" height="34" rx="3" fill="#3B82F6" />
        <rect x="80" y="22" width="12" height="28" rx="3" fill="#22C55E" />
        <rect x="98" y="18" width="12" height="32" rx="3" fill="#A855F7" />
        {/* Label */}
        <rect x="48" y="54" width="64" height="16" rx="4" fill="#FDE68A" />
      </svg>
    );
  }

  // sudut_buku
  return (
    <svg viewBox="0 0 160 100" className="h-24 w-full" aria-hidden="true">
      {/* Bookshelf */}
      <rect
        x="26"
        y="12"
        width="108"
        height="76"
        rx="6"
        fill="#FDE68A"
        stroke="#B45309"
        strokeWidth="3"
      />
      <line
        x1="26"
        y1="50"
        x2="134"
        y2="50"
        stroke="#B45309"
        strokeWidth="4"
      />
      {/* Books */}
      <rect x="38" y="20" width="14" height="28" rx="2" fill="#EF4444" />
      <rect x="54" y="24" width="14" height="24" rx="2" fill="#0EA5E9" />
      <rect x="70" y="18" width="14" height="30" rx="2" fill="#10B981" />
      {isDone ? (
        <>
          <rect x="86" y="22" width="14" height="26" rx="2" fill="#8B5CF6" />
          <rect x="102" y="20" width="14" height="28" rx="2" fill="#F97316" />
        </>
      ) : (
        <text
          x="104"
          y="39"
          textAnchor="middle"
          fill="#B91C1C"
          fontSize="18"
          fontWeight="bold"
        >
          ?
        </text>
      )}
      {/* Bottom shelf */}
      <rect x="40" y="56" width="38" height="26" rx="4" fill="#38BDF8" />
      <rect x="86" y="60" width="34" height="22" rx="4" fill="#FB923C" />
    </svg>
  );
}

const ALL_ZONES: { id: ZoneId; label: string }[] = [
  { id: "papan_tulis", label: "Papan Tulis" },
  { id: "meja_belajar", label: "Meja Belajar" },
  { id: "rak_alat", label: "Tempat Alat Tulis" },
  { id: "sudut_buku", label: "Sudut Buku" },
];

export function ClassroomScene({
  currentPhase,
  currentLevel,
  completedScenarioIds,
  unlockedScenarioIds,
  onSelectScenario,
}: ClassroomSceneProps) {
  const getZoneInfo = (zoneId: ZoneId) => {
    const scenarioInPhase: Scenario | undefined = SCENARIOS.find(
      (s) => s.phase === currentPhase && s.zone === zoneId
    );
    if (!scenarioInPhase) {
      return {
        scenario: null,
        isDone: true,
        isCurrentTarget: false,
        isUnlocked: false,
      };
    }
    const isDone = completedScenarioIds.includes(scenarioInPhase.id);
    const isUnlocked = unlockedScenarioIds.includes(scenarioInPhase.id);
    const isCurrentTarget = scenarioInPhase.level === currentLevel;
    return {
      scenario: scenarioInPhase,
      isDone,
      isCurrentTarget,
      isUnlocked,
    };
  };

  return (
    <section
      className="relative overflow-hidden rounded-3xl border-3 border-sky-300 bg-gradient-to-b from-sky-50 via-[#FFFDF7] to-amber-50/90 p-4 shadow-md sm:p-6"
      aria-label="Denah Ruang Kelas Interaktif"
    >
      {/* Classroom bunting banner decoration */}
      <div
        className="pointer-events-none mb-3 flex justify-center gap-2 overflow-hidden opacity-80"
        aria-hidden="true"
      >
        {[
          "bg-rose-400",
          "bg-amber-400",
          "bg-emerald-400",
          "bg-sky-400",
          "bg-violet-400",
          "bg-rose-400",
          "bg-amber-400",
          "bg-emerald-400",
          "bg-sky-400",
        ].map((color, i) => (
          <span
            key={i}
            className={`inline-block h-3 w-5 ${color} [clip-path:polygon(0_0,100%_0,50%_100%)]`}
          />
        ))}
      </div>

      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-black text-slate-900 sm:text-xl">
            🏫 Ruang Kelas 2B: Ayo Cek Sekitar Kelas!
          </h2>
          <p className="text-sm font-semibold text-slate-600">
            Ketuk sudut kelas yang menyala untuk melihat situasi dan membantu
            teman.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {ALL_ZONES.map((zone) => {
          const { scenario, isDone, isCurrentTarget, isUnlocked } = getZoneInfo(
            zone.id
          );
          const speaker = scenario ? CHARACTERS[scenario.speaker] : null;
          const canClick = Boolean(scenario && isUnlocked);

          return (
            <button
              key={zone.id}
              type="button"
              disabled={!canClick}
              onClick={() => scenario && canClick && onSelectScenario(scenario.id)}
              className={`group relative flex flex-col justify-between rounded-3xl border-2 border-b-4 p-4 text-left transition-all duration-200 ${
                isCurrentTarget && canClick
                  ? "cursor-pointer border-sky-500 bg-gradient-to-br from-sky-50 to-amber-50 shadow-md hover:-translate-y-1 hover:border-sky-600 hover:shadow-lg active:translate-y-0 focus:outline-none focus:ring-4 focus:ring-sky-300"
                  : isDone
                    ? canClick
                      ? "cursor-pointer border-emerald-400 bg-emerald-50/80 hover:-translate-y-0.5 hover:border-emerald-500"
                      : "cursor-default border-emerald-200 bg-emerald-50/50"
                    : "cursor-not-allowed border-slate-200 bg-slate-50 opacity-75"
              }`}
            >
              {/* Status badge */}
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="rounded-xl bg-white px-3 py-1 text-sm font-black text-slate-800 shadow-xs">
                  {zone.label}
                </span>

                {scenario && isCurrentTarget && !isDone && (
                  <span className="rounded-full border border-amber-500 bg-amber-400 px-3 py-1 text-xs font-black text-slate-950 shadow-xs">
                    ✨ Mainkan Level {scenario.level}!
                  </span>
                )}
                {scenario && isDone && (
                  <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-black text-white">
                    ✓ Level {scenario.level} Beres
                  </span>
                )}
                {scenario && !isCurrentTarget && !isDone && (
                  <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-bold text-slate-600">
                    {isUnlocked
                      ? `🔓 Level ${scenario.level}`
                      : `🔒 Level ${scenario.level}`}
                  </span>
                )}
                {!scenario && (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    ✓ Aman &amp; Rapi
                  </span>
                )}
              </div>

              {/* SVG Classroom Zone Illustration */}
              <div className="my-2 rounded-2xl bg-white/90 p-2 shadow-inner">
                <ZoneIllustration zone={zone.id} isDone={isDone} />
              </div>

              {/* Footer info */}
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl" aria-hidden="true">
                    {speaker ? speaker.avatarEmoji : "✨"}
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      {scenario
                        ? scenario.title
                        : "Sudut ini sudah rapi"}
                    </p>
                    <p className="text-xs font-semibold text-slate-600">
                      {scenario && speaker
                        ? isCurrentTarget && !isDone
                          ? `${speaker.name} memanggilmu`
                          : isDone
                            ? "Ketuk untuk mengulang"
                            : `Terbuka di Level ${scenario.level}`
                        : "Tidak ada kejadian di waktu ini"}
                    </p>
                  </div>
                </div>

                {canClick && (
                  <span
                    className={`rounded-2xl px-3.5 py-2 text-sm font-black text-white transition-colors ${
                      isDone
                        ? "bg-emerald-600 group-hover:bg-emerald-700"
                        : "bg-sky-600 group-hover:bg-sky-700"
                    }`}
                  >
                    {isDone ? "Ulang" : "Buka"}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
