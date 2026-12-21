"use client";

import { Metrics } from "@/types/game";

interface MetricsBarProps {
  metrics: Metrics;
  lastDelta: Partial<Metrics> | null;
}

const METRIC_CONFIG: {
  key: keyof Metrics;
  label: string;
  icon: string;
  barColor: string;
  bgTint: string;
  borderColor: string;
  pillColor: string;
}[] = [
  {
    key: "kerapian",
    label: "Kerapian Kelas",
    icon: "🧹",
    barColor: "bg-gradient-to-r from-sky-400 to-sky-500",
    bgTint: "bg-sky-50/90",
    borderColor: "border-sky-300",
    pillColor: "bg-sky-100 text-sky-900",
  },
  {
    key: "kepercayaan",
    label: "Kepercayaan Teman",
    icon: "🤝",
    barColor: "bg-gradient-to-r from-rose-400 to-rose-500",
    bgTint: "bg-rose-50/90",
    borderColor: "border-rose-300",
    pillColor: "bg-rose-100 text-rose-900",
  },
  {
    key: "tanggungJawab",
    label: "Tanggung Jawab",
    icon: "⭐",
    barColor: "bg-gradient-to-r from-amber-400 to-amber-500",
    bgTint: "bg-amber-50/90",
    borderColor: "border-amber-300",
    pillColor: "bg-amber-100 text-amber-900",
  },
];

export function MetricsBar({ metrics, lastDelta }: MetricsBarProps) {
  return (
    <div
      className="grid grid-cols-1 gap-3 sm:grid-cols-3"
      aria-label="Indikator Kemajuan Kelas"
    >
      {METRIC_CONFIG.map((item) => {
        const value = metrics[item.key];
        const delta = lastDelta?.[item.key];

        return (
          <div
            key={item.key}
            className={`rounded-2xl border-2 border-b-4 ${item.borderColor} ${item.bgTint} p-3.5 shadow-sm transition-all`}
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 whitespace-nowrap text-sm font-black text-slate-800">
                <span className="text-lg" aria-hidden="true">
                  {item.icon}
                </span>
                {item.label}
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                {typeof delta === "number" && delta !== 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-black ${
                      delta > 0
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {delta > 0 ? `+${delta}` : delta}
                  </span>
                )}
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-black ${item.pillColor}`}
                >
                  {value}/100
                </span>
              </div>
            </div>
            <div
              className="h-4 w-full overflow-hidden rounded-full border-2 border-white bg-white/90 shadow-inner"
              role="progressbar"
              aria-valuenow={value}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={item.label}
            >
              <div
                className={`h-full rounded-full ${item.barColor} transition-all duration-500 ease-out`}
                style={{ width: `${value}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
