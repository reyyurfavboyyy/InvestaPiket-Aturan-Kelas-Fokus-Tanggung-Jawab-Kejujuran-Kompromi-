"use client";

import { useGame } from "@/context/GameContext";
import { SCENARIOS } from "@/data/scenarios";
import { ClassroomScene } from "./ClassroomScene";
import { DilemmaModal } from "./DilemmaModal";
import { LevelSelector } from "./LevelSelector";
import { MetricsBar } from "./MetricsBar";
import { PhaseHeader } from "./PhaseHeader";
import { SummaryScreen } from "./SummaryScreen";
import { WelcomeScreen } from "./WelcomeScreen";

export function GameBoard() {
  const {
    screen,
    currentPhase,
    currentLevel,
    metrics,
    lastDelta,
    completedScenarioIds,
    unlockedScenarioIds,
    levelStars,
    activeScenario,
    interactionStep,
    selectedChoice,
    selectedRepair,
    reflections,
    history,
    isHydrated,
    startGame,
    selectPhaseLevel,
    openScenario,
    selectChoice,
    selectRepair,
    finishScenarioStep,
    resetGame,
    clearHistory,
  } = useGame();

  if (!isHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFDF5]">
        <div className="rounded-3xl border-2 border-amber-300 bg-white px-6 py-4 text-lg font-black text-slate-800 shadow-sm">
          🏫 Menyiapkan ruang kelas...
        </div>
      </div>
    );
  }

  if (screen === "welcome") {
    return <WelcomeScreen onStart={startGame} history={history} />;
  }

  if (screen === "summary") {
    return (
      <SummaryScreen
        metrics={metrics}
        reflections={reflections}
        history={history}
        onPlayAgain={resetGame}
        onClearHistory={clearHistory}
      />
    );
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-4 px-3 py-4 sm:gap-5 sm:px-6 sm:py-6">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-black text-slate-700 sm:text-base">
          🎒 Piket &amp; Aturan Kelas
        </span>
        <button
          type="button"
          onClick={resetGame}
          className="cursor-pointer rounded-xl border-2 border-slate-300 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-700 transition-colors hover:bg-slate-100 sm:text-sm"
        >
          🔄 Ulangi Hari
        </button>
      </div>

      <PhaseHeader
        currentPhase={currentPhase}
        currentLevel={currentLevel}
        completedCount={completedScenarioIds.length}
        totalCount={SCENARIOS.length}
      />

      <LevelSelector
        currentPhase={currentPhase}
        currentLevel={currentLevel}
        completedScenarioIds={completedScenarioIds}
        unlockedScenarioIds={unlockedScenarioIds}
        levelStars={levelStars}
        onSelectPhaseLevel={selectPhaseLevel}
      />

      <MetricsBar metrics={metrics} lastDelta={lastDelta} />

      <ClassroomScene
        currentPhase={currentPhase}
        currentLevel={currentLevel}
        completedScenarioIds={completedScenarioIds}
        unlockedScenarioIds={unlockedScenarioIds}
        onSelectScenario={openScenario}
      />

      {activeScenario && (
        <DilemmaModal
          scenario={activeScenario}
          step={interactionStep}
          selectedChoice={selectedChoice}
          selectedRepair={selectedRepair}
          onSelectChoice={selectChoice}
          onSelectRepair={selectRepair}
          onContinue={finishScenarioStep}
        />
      )}
    </main>
  );
}
