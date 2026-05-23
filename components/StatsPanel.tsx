"use client";

import { useApp } from "@/lib/store";
import { IS_LIVE } from "@/lib/contract";

export default function StatsPanel() {
  const { connected, crackCount, totalCracked, recentFortunes } = useApp();

  const stats = [
    {
      icon: "🥠",
      value: crackCount.toString(),
      label: "My Cracks",
      gradient: "from-amber-500/15 to-orange-600/8",
      border: "border-amber-500/20",
      text: "text-amber-400",
      glow: "rgba(245,158,11,0.12)",
    },
    {
      icon: "✦",
      // In live mode show on-chain total; in mock mode show session fortunes
      value: IS_LIVE ? totalCracked.toString() : recentFortunes.length.toString(),
      label: IS_LIVE ? "Total On-Chain" : "Fortunes Revealed",
      gradient: "from-fuchsia-500/15 to-violet-600/8",
      border: "border-fuchsia-500/20",
      text: "text-fuchsia-400",
      glow: "rgba(232,121,249,0.12)",
    },
    {
      icon: "🌐",
      value: connected ? "Sepolia" : "—",
      label: "Network",
      gradient: "from-cyan-500/15 to-blue-600/8",
      border: "border-cyan-500/20",
      text: "text-cyan-400",
      glow: "rgba(6,182,212,0.10)",
    },
    {
      icon: "⚡",
      value: connected ? (IS_LIVE ? "Live" : "Demo") : "Offline",
      label: "Status",
      gradient: connected ? "from-emerald-500/15 to-green-600/8" : "from-white/3 to-white/3",
      border: connected ? "border-emerald-500/20" : "border-white/8",
      text: connected ? "text-emerald-400" : "text-white/25",
      glow: connected ? "rgba(52,211,153,0.10)" : "transparent",
    },
  ];

  return (
    <section className="w-full">
      <SectionHeader label="Live Stats" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`relative rounded-2xl p-4 sm:p-5 border bg-gradient-to-br
              ${s.gradient} ${s.border} glass
              hover:-translate-y-1 hover:shadow-lg transition-all duration-200
              anim-hidden animate-fade-up`}
            style={{
              animationDelay: `${i * 75}ms`,
              animationFillMode: "forwards",
              boxShadow: `0 0 30px ${s.glow}`,
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-xl sm:text-2xl">{s.icon}</span>
              <span className={`w-2 h-2 rounded-full mt-0.5 ${
                connected
                  ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]"
                  : "bg-white/15"
              }`} />
            </div>
            <p className={`text-xl sm:text-2xl font-black ${s.text} mb-1 leading-none`}>
              {s.value}
            </p>
            <p className="text-[10px] sm:text-xs text-white/30 font-semibold uppercase tracking-wider">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SectionHeader({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-white/25 font-bold whitespace-nowrap">
        {label}
      </h2>
      <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
    </div>
  );
}
