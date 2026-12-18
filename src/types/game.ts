export type PhaseId = "pagi" | "istirahat" | "pulang";

export type ZoneId =
  | "papan_tulis"
  | "meja_belajar"
  | "rak_alat"
  | "sudut_buku";

export interface Metrics {
  kerapian: number;
  kepercayaan: number;
  tanggungJawab: number;
}

export type MetricKey = keyof Metrics;

export type CharacterId = "raka" | "sari" | "dini" | "edo" | "bu_guru";

export interface RepairOption {
  id: string;
  label: string;
  icon: string;
  delta: Partial<Metrics>;
  outcomeText: string;
  reflectionNote: string;
}

export interface ChoiceOption {
  id: string;
  label: string;
  icon: string;
  quality: "best" | "moderate" | "poor";
  delta: Partial<Metrics>;
  reactionSpeaker: CharacterId;
  reactionText: string;
  reflectionNote: string;
  needsRepair: boolean;
  repairPrompt?: string;
  repairOptions?: RepairOption[];
}

export interface Scenario {
  id: string;
  phase: PhaseId;
  level: 1 | 2 | 3;
  zone: ZoneId;
  zoneLabel: string;
  title: string;
  speaker: CharacterId;
  storyText: string;
  choices: [ChoiceOption, ChoiceOption, ChoiceOption];
}

export interface PhaseInfo {
  id: PhaseId;
  title: string;
  timeLabel: string;
  subtitle: string;
  bellProgress: number; // 0 - 100
}

export interface ReflectionLogItem {
  scenarioId: string;
  phase: PhaseId;
  level: 1 | 2 | 3;
  scenarioTitle: string;
  zoneLabel: string;
  chosenLabel: string;
  repaired: boolean;
  repairLabel?: string;
  summaryText: string;
  impactPositive: boolean;
  starsEarned: 1 | 2 | 3;
}

export interface CompletedDayRecord {
  id: string;
  completedAt: string;
  badgeTitle: string;
  metrics: Metrics;
  reflections: ReflectionLogItem[];
}
