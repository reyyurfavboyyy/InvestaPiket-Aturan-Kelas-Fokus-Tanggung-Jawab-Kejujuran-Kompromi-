"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  PHASE_ORDER,
  SCENARIOS,
  getBadgeForMetrics,
} from "@/data/scenarios";
import { soundEngine } from "@/lib/sound";
import {
  ChoiceOption,
  CompletedDayRecord,
  Metrics,
  PhaseId,
  ReflectionLogItem,
  RepairOption,
  Scenario,
} from "@/types/game";

export type ScreenMode = "welcome" | "playing" | "summary";

export type InteractionStep = "idle" | "choosing" | "reaction" | "repaired";

interface PersistedGameState {
  screen: ScreenMode;
  phaseIndex: number;
  currentLevel: 1 | 2 | 3;
  metrics: Metrics;
  completedScenarioIds: string[];
  levelStars: Record<string, 1 | 2 | 3>;
  reflections: ReflectionLogItem[];
}

interface GameContextValue {
  screen: ScreenMode;
  currentPhase: PhaseId;
  currentLevel: 1 | 2 | 3;
  phaseIndex: number;
  metrics: Metrics;
  lastDelta: Partial<Metrics> | null;
  completedScenarioIds: string[];
  unlockedScenarioIds: string[];
  levelStars: Record<string, 1 | 2 | 3>;
  phaseScenarios: Scenario[];
  currentLevelScenario: Scenario | null;
  activeScenario: Scenario | null;
  interactionStep: InteractionStep;
  selectedChoice: ChoiceOption | null;
  selectedRepair: RepairOption | null;
  reflections: ReflectionLogItem[];
  history: CompletedDayRecord[];
  isHydrated: boolean;
  soundEnabled: boolean;
  hasInteracted: boolean;
  toggleSound: () => void;
  triggerFallbackBacksound: () => void;
  startGame: () => void;
  selectPhaseLevel: (phase: PhaseId, level: 1 | 2 | 3) => void;
  openScenario: (scenarioId: string) => void;
  closeScenario: () => void;
  selectChoice: (choice: ChoiceOption) => void;
  selectRepair: (repair: RepairOption) => void;
  finishScenarioStep: () => void;
  resetGame: () => void;
  clearHistory: () => void;
}

const INITIAL_METRICS: Metrics = {
  kerapian: 60,
  kepercayaan: 60,
  tanggungJawab: 60,
};

const CURRENT_STORAGE_KEY = "piket_kelas_current_v2";
const HISTORY_STORAGE_KEY = "piket_kelas_history_v1";
const SOUND_STORAGE_KEY = "piket_kelas_sound_v1";

const DEFAULT_PERSISTED: PersistedGameState = {
  screen: "welcome",
  phaseIndex: 0,
  currentLevel: 1,
  metrics: INITIAL_METRICS,
  completedScenarioIds: [],
  levelStars: {},
  reflections: [],
};

const clampMetric = (value: number): number =>
  Math.max(10, Math.min(100, value));

const applyDelta = (current: Metrics, delta: Partial<Metrics>): Metrics => ({
  kerapian: clampMetric(current.kerapian + (delta.kerapian ?? 0)),
  kepercayaan: clampMetric(current.kepercayaan + (delta.kepercayaan ?? 0)),
  tanggungJawab: clampMetric(
    current.tanggungJawab + (delta.tanggungJawab ?? 0)
  ),
});

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedGameState>(DEFAULT_PERSISTED);
  const [history, setHistory] = useState<CompletedDayRecord[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [interactionStep, setInteractionStep] =
    useState<InteractionStep>("idle");
  const [selectedChoice, setSelectedChoice] = useState<ChoiceOption | null>(
    null
  );
  const [selectedRepair, setSelectedRepair] = useState<RepairOption | null>(
    null
  );
  const [lastDelta, setLastDelta] = useState<Partial<Metrics> | null>(null);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const savedCurrent = window.localStorage.getItem(CURRENT_STORAGE_KEY);
      if (savedCurrent) {
        const parsed = JSON.parse(savedCurrent) as PersistedGameState;
        if (
          parsed &&
          typeof parsed.phaseIndex === "number" &&
          typeof parsed.currentLevel === "number"
        ) {
          setState(parsed);
        }
      }
      const savedHistory = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      if (savedHistory) {
        const parsedHistory = JSON.parse(savedHistory) as CompletedDayRecord[];
        if (Array.isArray(parsedHistory)) {
          setHistory(parsedHistory);
        }
      }
      const savedSound = window.localStorage.getItem(SOUND_STORAGE_KEY);
      if (savedSound !== null) {
        const parsedSound = savedSound === "true";
        setSoundEnabled(parsedSound);
        soundEngine.setEnabled(parsedSound);
      }
    } catch {
      // Ignore malformed localStorage data
    } finally {
      setIsHydrated(true);
    }
    return () => {
      soundEngine.stopBacksound();
    };
  }, []);

  // Persist current game state
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CURRENT_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, isHydrated]);

  const currentPhase: PhaseId =
    PHASE_ORDER[state.phaseIndex] ?? PHASE_ORDER[0];

  const phaseScenarios = useMemo(
    () =>
      SCENARIOS.filter((s) => s.phase === currentPhase).sort(
        (a, b) => a.level - b.level
      ),
    [currentPhase]
  );

  const currentLevelScenario = useMemo(
    () =>
      phaseScenarios.find((s) => s.level === state.currentLevel) ??
      phaseScenarios[0] ??
      null,
    [phaseScenarios, state.currentLevel]
  );

  // Unlocked scenarios: all completed + the next uncompleted in sequential order
  const unlockedScenarioIds = useMemo(() => {
    const ordered = [...SCENARIOS].sort((a, b) => {
      const pDiff = PHASE_ORDER.indexOf(a.phase) - PHASE_ORDER.indexOf(b.phase);
      return pDiff !== 0 ? pDiff : a.level - b.level;
    });
    const unlocked = new Set<string>(state.completedScenarioIds);
    const nextScenario = ordered.find(
      (s) => !state.completedScenarioIds.includes(s.id)
    );
    if (nextScenario) {
      unlocked.add(nextScenario.id);
    }
    return Array.from(unlocked);
  }, [state.completedScenarioIds]);

  const activeScenario = useMemo(
    () => SCENARIOS.find((s) => s.id === activeScenarioId) ?? null,
    [activeScenarioId]
  );

  const triggerFallbackBacksound = useCallback(() => {
    if (soundEnabled && hasInteracted) {
      soundEngine.startBacksound();
    }
  }, [soundEnabled, hasInteracted]);

  const toggleSound = useCallback(() => {
    setHasInteracted(true);
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) {
        soundEngine.playClick();
      }
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const startGame = useCallback(() => {
    setHasInteracted(true);
    soundEngine.playClick();
    setState({
      screen: "playing",
      phaseIndex: 0,
      currentLevel: 1,
      metrics: INITIAL_METRICS,
      completedScenarioIds: [],
      levelStars: {},
      reflections: [],
    });
    setActiveScenarioId(null);
    setInteractionStep("idle");
    setSelectedChoice(null);
    setSelectedRepair(null);
    setLastDelta(null);
  }, []);

  const selectPhaseLevel = useCallback(
    (phase: PhaseId, level: 1 | 2 | 3) => {
      setHasInteracted(true);
      const target = SCENARIOS.find(
        (s) => s.phase === phase && s.level === level
      );
      if (!target || !unlockedScenarioIds.includes(target.id)) return;

      const phaseIdx = PHASE_ORDER.indexOf(phase);
      setState((prev) => ({
        ...prev,
        screen: "playing",
        phaseIndex: phaseIdx >= 0 ? phaseIdx : 0,
        currentLevel: level,
      }));
      setActiveScenarioId(null);
      setInteractionStep("idle");
      setSelectedChoice(null);
      setSelectedRepair(null);
    },
    [unlockedScenarioIds]
  );

  const openScenario = useCallback(
    (scenarioId: string) => {
      if (!unlockedScenarioIds.includes(scenarioId)) return;
      setHasInteracted(true);
      soundEngine.playClick();
      const target = SCENARIOS.find((s) => s.id === scenarioId);
      if (target) {
        const phaseIdx = PHASE_ORDER.indexOf(target.phase);
        setState((prev) => ({
          ...prev,
          phaseIndex: phaseIdx >= 0 ? phaseIdx : prev.phaseIndex,
          currentLevel: target.level,
        }));
      }
      setActiveScenarioId(scenarioId);
      setInteractionStep("choosing");
      setSelectedChoice(null);
      setSelectedRepair(null);
    },
    [unlockedScenarioIds]
  );

  const closeScenario = useCallback(() => {
    setActiveScenarioId(null);
    setInteractionStep("idle");
    setSelectedChoice(null);
    setSelectedRepair(null);
  }, []);

  const selectChoice = useCallback((choice: ChoiceOption) => {
    if (choice.quality === "best") {
      soundEngine.playSuccess();
    } else {
      soundEngine.playClick();
    }
    setSelectedChoice(choice);
    setLastDelta(choice.delta);
    setState((prev) => ({
      ...prev,
      metrics: applyDelta(prev.metrics, choice.delta),
    }));
    setInteractionStep("reaction");
  }, []);

  const selectRepair = useCallback((repair: RepairOption) => {
    soundEngine.playSuccess();
    setSelectedRepair(repair);
    setLastDelta(repair.delta);
    setState((prev) => ({
      ...prev,
      metrics: applyDelta(prev.metrics, repair.delta),
    }));
    setInteractionStep("repaired");
  }, []);

  const finishScenarioStep = useCallback(() => {
    if (!activeScenario || !selectedChoice) return;

    const starsEarned: 1 | 2 | 3 =
      selectedChoice.quality === "best"
        ? 3
        : selectedRepair
          ? 2
          : 1;

    const newReflection: ReflectionLogItem = {
      scenarioId: activeScenario.id,
      phase: activeScenario.phase,
      level: activeScenario.level,
      scenarioTitle: activeScenario.title,
      zoneLabel: activeScenario.zoneLabel,
      chosenLabel: selectedChoice.label,
      repaired: Boolean(selectedRepair),
      repairLabel: selectedRepair?.label,
      summaryText: selectedRepair
        ? selectedRepair.reflectionNote
        : selectedChoice.reflectionNote,
      impactPositive:
        selectedChoice.quality === "best" || Boolean(selectedRepair),
      starsEarned,
    };

    const updatedCompleted = state.completedScenarioIds.includes(
      activeScenario.id
    )
      ? state.completedScenarioIds
      : [...state.completedScenarioIds, activeScenario.id];

    const updatedStars: Record<string, 1 | 2 | 3> = {
      ...state.levelStars,
      [activeScenario.id]: Math.max(
        state.levelStars[activeScenario.id] ?? 0,
        starsEarned
      ) as 1 | 2 | 3,
    };

    const existingIdx = state.reflections.findIndex(
      (r) => r.scenarioId === activeScenario.id
    );
    const updatedReflections =
      existingIdx >= 0
        ? state.reflections.map((r, i) =>
            i === existingIdx ? newReflection : r
          )
        : [...state.reflections, newReflection];

    const allDone = SCENARIOS.every((s) => updatedCompleted.includes(s.id));

    if (allDone) {
      soundEngine.playBell();
      const badge = getBadgeForMetrics(state.metrics);
      const record: CompletedDayRecord = {
        id: `${Date.now()}`,
        completedAt: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        badgeTitle: `${badge.emoji} ${badge.title}`,
        metrics: state.metrics,
        reflections: updatedReflections,
      };
      const nextHistory = [record, ...history].slice(0, 5);
      setHistory(nextHistory);
      try {
        window.localStorage.setItem(
          HISTORY_STORAGE_KEY,
          JSON.stringify(nextHistory)
        );
      } catch {
        // Ignore storage error
      }

      setState((prev) => ({
        ...prev,
        screen: "summary",
        completedScenarioIds: updatedCompleted,
        levelStars: updatedStars,
        reflections: updatedReflections,
      }));
    } else {
      // Advance to next level or next phase
      let nextPhaseIndex = PHASE_ORDER.indexOf(activeScenario.phase);
      let nextLevel: 1 | 2 | 3 = activeScenario.level;

      if (activeScenario.level < 3) {
        nextLevel = (activeScenario.level + 1) as 1 | 2 | 3;
      } else if (nextPhaseIndex + 1 < PHASE_ORDER.length) {
        nextPhaseIndex += 1;
        nextLevel = 1;
      }

      setState((prev) => ({
        ...prev,
        phaseIndex: nextPhaseIndex,
        currentLevel: nextLevel,
        completedScenarioIds: updatedCompleted,
        levelStars: updatedStars,
        reflections: updatedReflections,
      }));
    }

    setActiveScenarioId(null);
    setInteractionStep("idle");
    setSelectedChoice(null);
    setSelectedRepair(null);
  }, [
    activeScenario,
    selectedChoice,
    selectedRepair,
    state.completedScenarioIds,
    state.levelStars,
    state.reflections,
    state.metrics,
    history,
  ]);

  const resetGame = useCallback(() => {
    startGame();
  }, [startGame]);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
      window.localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const value: GameContextValue = {
    screen: state.screen,
    currentPhase,
    currentLevel: state.currentLevel,
    phaseIndex: state.phaseIndex,
    metrics: state.metrics,
    lastDelta,
    completedScenarioIds: state.completedScenarioIds,
    unlockedScenarioIds,
    levelStars: state.levelStars,
    phaseScenarios,
    currentLevelScenario,
    activeScenario,
    interactionStep,
    selectedChoice,
    selectedRepair,
    reflections: state.reflections,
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
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error("useGame must be used inside GameProvider");
  }
  return ctx;
}
