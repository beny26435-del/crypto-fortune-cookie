"use client";

interface Props {
  fortune: string | null;
  error: string | null;
}

export default function FortuneResult({ fortune, error }: Props) {
  if (error) {
    return (
      <div className="w-full rounded-2xl px-5 py-4 border border-red-600/30 bg-red-950/20
        text-red-300 text-sm text-center animate-slide-up-fade
        shadow-[0_0_24px_rgba(239,68,68,0.08)]">
        <span className="mr-1.5">⚠️</span>
        {error}
      </div>
    );
  }

  if (!fortune) return null;

  return (
    <div
      key={fortune}
      className="fortune-border w-full rounded-2xl px-6 py-7 text-center animate-slide-up-fade"
      style={{
        background: "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(6,182,212,0.06) 50%, rgba(232,121,249,0.09) 100%)",
        boxShadow: "0 0 40px rgba(124,58,237,0.10), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
    >
      {/* Top sparkles */}
      <div className="flex justify-center gap-5 mb-4">
        {(["✦","✧","✦"] as const).map((s, i) => (
          <span
            key={i}
            className="text-amber-400/70 text-base"
            style={{ animation: `twinkle 2.4s ease-in-out ${i * 0.5}s infinite`, opacity: 0 }}
          >
            {s}
          </span>
        ))}
      </div>

      <p className="text-[10px] uppercase tracking-[0.28em] text-cyan-400/60 mb-3 font-bold">
        Your Fortune
      </p>

      <p className="text-white text-base sm:text-lg leading-relaxed font-semibold px-2">
        {fortune}
      </p>

      {/* Bottom sparkles */}
      <div className="flex justify-center gap-5 mt-4">
        {(["✦","✧","✦"] as const).map((s, i) => (
          <span
            key={i}
            className="text-fuchsia-400/50 text-base"
            style={{ animation: `twinkle 2.4s ease-in-out ${i * 0.4 + 0.8}s infinite`, opacity: 0 }}
          >
            {s}
          </span>
        ))}
      </div>

      <p className="text-white/15 text-[10px] mt-4 tracking-[0.22em] uppercase font-medium">
        ✦ sealed on-chain ✦
      </p>
    </div>
  );
}
