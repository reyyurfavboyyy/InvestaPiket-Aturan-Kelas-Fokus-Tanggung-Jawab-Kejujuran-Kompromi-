"use client";

import { useGame } from "@/context/GameContext";
import { SCENARIOS } from "@/data/scenarios";
import { ClassroomScene } from "./ClassroomScene";
import { DilemmaModal } from "./DilemmaModal";
import { LevelSelector } from "./LevelSelector";
import { MetricsBar } from "./MetricsBar";
import { PhaseHeader } from "./PhaseHeader";
import { SoundToggle } from "./SoundToggle";
import { SummaryScreen } from "./SummaryScreen";
import { WelcomeScreen } from "./WelcomeScreen";
import { YouTubeBacksound } from "./YouTubeBacksound";

const BACKSOUND_YOUTUBE_ID = "3SrJyeVdO9E";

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
    soundEnabled,
    hasInteracted,
    toggleSound,
    triggerFallbackBacksound,
    startGame,
    selectPhaseLevel,
    openScenario,
    closeScenario,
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

  return (
    <>
      <YouTubeBacksound
        videoId={BACKSOUND_YOUTUBE_ID}
        enabled={soundEnabled}
        shouldPlay={hasInteracted}
        onFallbackNeeded={triggerFallbackBacksound}
      />

      {screen === "welcome" && (
        <WelcomeScreen
          onStart={startGame}
          history={history}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
        />
      )}

      {screen === "summary" && (
        <SummaryScreen
          metrics={metrics}
          reflections={reflections}
          history={history}
          onPlayAgain={resetGame}
          onClearHistory={clearHistory}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
        />
      )}

      {screen === "playing" && (
        <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-4 px-3 py-4 sm:gap-5 sm:px-6 sm:py-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-black text-slate-700 sm:text-base">
              🎒 Piket &amp; Aturan Kelas
            </span>
            <div className="flex items-center gap-2">
              <SoundToggle enabled={soundEnabled} onToggle={toggleSound} />
              <button
                type="button"
                onClick={resetGame}
                className="min-h-[44px] cursor-pointer rounded-xl border-2 border-slate-300 bg-white px-3.5 py-2 text-xs font-extrabold text-slate-700 transition-colors hover:bg-slate-100 sm:text-sm"
              >
                🔄 Ulangi Hari
              </button>
            </div>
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
              onClose={closeScenario}
            />
          )}
        </main>
      )}
    </>
  );
}
