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
}[] = [
  {
    key: "kerapian",
    label: "Kerapian Kelas",
    icon: "🧹",
    barColor: "bg-sky-500",
    bgTint: "bg-sky-50",
    borderColor: "border-sky-300",
  },
  {
    key: "kepercayaan",
    label: "Kepercayaan Teman",
    icon: "🤝",
    barColor: "bg-rose-500",
    bgTint: "bg-rose-50",
    borderColor: "border-rose-300",
  },
  {
    key: "tanggungJawab",
    label: "Tanggung Jawab",
    icon: "⭐",
    barColor: "bg-amber-500",
    bgTint: "bg-amber-50",
    borderColor: "border-amber-300",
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
            className={`rounded-2xl border-2 ${item.borderColor} ${item.bgTint} p-3 shadow-sm transition-all`}
          >
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-sm font-extrabold text-slate-800 sm:text-base">
                <span className="text-xl" aria-hidden="true">
                  {item.icon}
                </span>
                {item.label}
              </span>
              <div className="flex items-center gap-1.5">
                {typeof delta === "number" && delta !== 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-extrabold ${
                      delta > 0
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {delta > 0 ? `+${delta}` : delta}
                  </span>
                )}
                <span className="text-sm font-black text-slate-900">
                  {value}
                </span>
              </div>
            </div>
            <div
              className="h-4 w-full overflow-hidden rounded-full border border-slate-200 bg-white"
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
