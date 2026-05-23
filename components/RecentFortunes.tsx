"use client";

import { useApp, FortuneEntry } from "@/lib/store";
import { SectionHeader } from "./StatsPanel";

function timeAgo(date: Date): string {
  const secs = Math.floor((Date.now() - date.getTime()) / 1000);
  if (secs < 5) return "just now";
  if (secs < 60) return `${secs}s ago`;
  return `${Math.floor(secs / 60)}m ago`;
}

export default function RecentFortunes() {
  const { recentFortunes, connected } = useApp();

  return (
    <section className="w-full">
      <div className="flex items-center gap-4 mb-5">
        <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-white/25 font-bold whitespace-nowrap">
          Recent Fortunes
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
        {recentFortunes.length > 0 && (
          <span className="text-xs text-white/20 font-mono shrink-0 tabular-nums">
            {recentFortunes.length}/5
          </span>
        )}
      </div>

      {recentFortunes.length === 0 ? (
        <EmptyState connected={connected} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {recentFortunes.map((entry, i) => (
            <FortuneCard key={entry.id} entry={entry} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}

/* ── Empty state ── */
function EmptyState({ connected }: { connected: boolean }) {
  return (
    <div className="glass rounded-2xl border border-white/[0.06] px-6 py-12 flex flex-col items-center gap-4 text-center">
      {/* Animated cookie */}
      <span
        className="text-5xl animate-float-slow select-none"
        style={{ display: "inline-block", filter: "drop-shadow(0 0 16px rgba(245,158,11,0.3))" }}
      >
        🥠
      </span>
      <div>
        <p className="text-white/50 font-semibold text-sm mb-1">
          {connected ? "No fortunes yet" : "Connect to get started"}
        </p>
        <p className="text-white/25 text-xs leading-relaxed max-w-[240px]">
          {connected
            ? "Crack your first cookie above to see your fortunes appear here."
            : "Connect your wallet and crack a cookie to reveal your first fortune."}
        </p>
      </div>
      {/* Decorative sparkles */}
      <div className="flex gap-4 mt-1">
        {["✦","✧","✦"].map((s, i) => (
          <span
            key={i}
            className="text-violet-400/30 text-sm"
            style={{ animation: `twinkle 3s ease-in-out ${i * 0.6}s infinite`, opacity: 0 }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Fortune card ── */
function FortuneCard({ entry, index }: { entry: FortuneEntry; index: number }) {
  return (
    <div
      className="group relative glass rounded-2xl p-5 border border-white/[0.06]
        hover:border-violet-500/28 hover:bg-white/[0.055]
        hover:-translate-y-1.5 hover:shadow-[0_8px_32px_rgba(124,58,237,0.15)]
        transition-all duration-200 animate-slide-in-left"
      style={{
        animationDelay: `${index * 65}ms`,
        opacity: 0,
        animationFillMode: "forwards",
      }}
    >
      {/* Hover inner glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
        transition-opacity duration-300 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.10) 0%, transparent 65%)" }} />

      <div className="relative flex items-start gap-3">
        <span className="text-xl shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200
          drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]">
          🥠
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-white/65 text-sm leading-snug group-hover:text-white/88
            transition-colors duration-200 line-clamp-2">
            {entry.text}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-violet-400/40 text-xs font-mono">#{entry.index + 1}</span>
            <span className="w-1 h-1 rounded-full bg-white/10" />
            <span className="text-white/20 text-xs">{timeAgo(entry.timestamp)}</span>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-6 right-6 h-px rounded-full
        bg-gradient-to-r from-transparent via-violet-500/20 to-transparent
        opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}
