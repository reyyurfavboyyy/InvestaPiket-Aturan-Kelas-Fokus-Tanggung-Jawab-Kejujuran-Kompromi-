"use client";

interface SoundToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

export function SoundToggle({ enabled, onToggle }: SoundToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Matikan musik latar" : "Nyalakan musik latar"}
      className={`min-h-[44px] cursor-pointer rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
        enabled
          ? "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
      }`}
    >
      {enabled ? "🔊 Musik: Nyala" : "🔇 Musik: Mati"}
    </button>
  );
}
