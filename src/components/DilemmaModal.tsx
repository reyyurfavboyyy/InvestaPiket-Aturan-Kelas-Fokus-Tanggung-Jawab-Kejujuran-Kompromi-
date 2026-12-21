"use client";

import { useEffect } from "react";
import { CHARACTERS } from "@/data/scenarios";
import { InteractionStep } from "@/context/GameContext";
import { ChoiceOption, RepairOption, Scenario } from "@/types/game";

interface DilemmaModalProps {
  scenario: Scenario;
  step: InteractionStep;
  selectedChoice: ChoiceOption | null;
  selectedRepair: RepairOption | null;
  onSelectChoice: (choice: ChoiceOption) => void;
  onSelectRepair: (repair: RepairOption) => void;
  onContinue: () => void;
  onClose: () => void;
}

export function DilemmaModal({
  scenario,
  step,
  selectedChoice,
  selectedRepair,
  onSelectChoice,
  onSelectRepair,
  onContinue,
  onClose,
}: DilemmaModalProps) {
  useEffect(() => {
    if (step !== "choosing") return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [step, onClose]);

  if (step === "idle") return null;

  const speaker = CHARACTERS[scenario.speaker];
  const reactionSpeaker = selectedChoice
    ? CHARACTERS[selectedChoice.reactionSpeaker]
    : speaker;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dilemma-title"
    >
      <div className="animate-pop-in max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-4 border-sky-400 bg-white p-5 shadow-2xl sm:p-7">
        {/* Header */}
        <div className="mb-4 flex items-center gap-3.5 border-b-2 border-slate-100 pb-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-amber-300 bg-amber-100 text-3xl shadow-xs">
            {step === "choosing"
              ? speaker.avatarEmoji
              : reactionSpeaker.avatarEmoji}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block rounded-full bg-sky-100 px-3 py-0.5 text-xs font-black text-sky-800">
                {scenario.zoneLabel}
              </span>
              <span className="inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-black text-amber-900">
                {step === "choosing"
                  ? `${speaker.name} • ${speaker.role}`
                  : `${reactionSpeaker.name} • ${reactionSpeaker.role}`}
              </span>
            </div>
            <h2
              id="dilemma-title"
              className="mt-1 text-xl font-black text-slate-900 sm:text-2xl"
            >
              {scenario.title}
            </h2>
          </div>
          {step === "choosing" && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup dialog"
              className="min-h-[44px] shrink-0 rounded-xl border-2 border-slate-300 bg-white px-3 py-2 text-xs font-black text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
            >
              Tutup
            </button>
          )}
        </div>

        {/* STEP 1: CHOOSING */}
        {step === "choosing" && (
          <div>
            <div className="mb-5 rounded-2xl border-2 border-amber-200 bg-amber-50 p-4">
              <p className="text-base font-bold leading-relaxed text-slate-800 sm:text-lg">
                {scenario.storyText}
              </p>
            </div>

            <p className="mb-3 text-sm font-black uppercase tracking-wide text-slate-600">
              Pilih tindakanmu:
            </p>

            <div className="flex flex-col gap-3">
              {scenario.choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => onSelectChoice(choice)}
                  className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-b-4 border-slate-300 bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-sky-500 hover:bg-sky-50 active:translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-sky-300"
                >
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-2xl"
                    aria-hidden="true"
                  >
                    {choice.icon}
                  </span>
                  <span className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
                    {choice.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: REACTION (AND OPTIONAL REPAIR) */}
        {step === "reaction" && selectedChoice && (
          <div className="space-y-5">
            {/* Reaction Bubble */}
            <div
              className={`rounded-2xl border-2 p-4 ${
                selectedChoice.needsRepair
                  ? "border-amber-300 bg-amber-50"
                  : "border-emerald-300 bg-emerald-50"
              }`}
            >
              <p className="mb-1 text-xs font-black uppercase tracking-wide text-slate-600">
                Reaksi {reactionSpeaker.name}:
              </p>
              <p className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
                {selectedChoice.reactionText}
              </p>
            </div>

            {selectedChoice.needsRepair && selectedChoice.repairOptions ? (
              <div>
                <div className="mb-3 rounded-2xl border-2 border-sky-200 bg-sky-50 p-3.5">
                  <p className="text-sm font-black text-sky-900 sm:text-base">
                    💡 Kesempatan Memperbaiki Keadaan
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-700 sm:text-base">
                    {selectedChoice.repairPrompt}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  {selectedChoice.repairOptions.map((repair) => (
                    <button
                      key={repair.id}
                      type="button"
                      onClick={() => onSelectRepair(repair)}
                      className="flex cursor-pointer items-center gap-4 rounded-2xl border-3 border-amber-300 bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-emerald-500 hover:bg-emerald-50 focus:outline-none focus:ring-4 focus:ring-emerald-300"
                    >
                      <span
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-2xl"
                        aria-hidden="true"
                      >
                        {repair.icon}
                      </span>
                      <span className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
                        {repair.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onContinue}
                  className="w-full cursor-pointer rounded-2xl bg-emerald-600 px-6 py-4 text-lg font-black text-white shadow-md transition-all hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-300"
                >
                  Hebat! Lanjutkan
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: REPAIRED OUTCOME */}
        {step === "repaired" && selectedRepair && (
          <div className="space-y-5">
            <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4">
              <p className="mb-1 text-xs font-black uppercase tracking-wide text-emerald-800">
                ✨ Keadaan Membaik!
              </p>
              <p className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
                {selectedRepair.outcomeText}
              </p>
            </div>

            <button
              type="button"
              onClick={onContinue}
              className="w-full cursor-pointer rounded-2xl bg-emerald-600 px-6 py-4 text-lg font-black text-white shadow-md transition-all hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-300"
            >
              Bagus! Lanjutkan
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
