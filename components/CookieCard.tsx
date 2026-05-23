"use client";

import { useState, useEffect, useRef } from "react";
import { useApp } from "@/lib/store";
import FortuneResult from "./FortuneResult";

export default function CookieCard() {
  const { connected, crackCount, isLoading, crackCookie, currentFortune, error } = useApp();
  const [cracking, setCracking] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const prevFortune = useRef<string | null>(null);

  useEffect(() => {
    if (currentFortune && currentFortune.text !== prevFortune.current) {
      prevFortune.current = currentFortune.text;
      setShowConfetti(true);
      const t = setTimeout(() => setShowConfetti(false), 1200);
      return () => clearTimeout(t);
    }
  }, [currentFortune]);

  const handleCrack = async () => {
    if (!connected || isLoading) return;
    setCracking(true);
    setTimeout(() => setCracking(false), 900);
    await crackCookie();
  };

  const cookieAnim = cracking
    ? "cookie-crack"
    : isLoading
    ? "scale-110"
    : "animate-float cursor-pointer";

  const cookieFilter = isLoading
    ? "drop-shadow(0 0 28px rgba(245,158,11,0.7)) drop-shadow(0 0 56px rgba(124,58,237,0.4))"
    : "drop-shadow(0 0 8px rgba(245,158,11,0.25))";

  return (
    <div
      className="amber-border glass-strong relative w-full rounded-3xl overflow-hidden"
      style={{
        boxShadow: "0 0 100px rgba(124,58,237,0.14), 0 0 40px rgba(245,158,11,0.06), 0 32px 64px rgba(0,0,0,0.55)",
      }}
    >
      {/* Top violet glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{ background: "radial-gradient(ellipse at 50% -5%, rgba(124,58,237,0.28) 0%, transparent 60%)" }} />
      {/* Bottom amber glow */}
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2
        w-4/5 h-40 blur-3xl rounded-full"
        style={{ background: "radial-gradient(circle, rgba(245,158,11,0.18), transparent)", opacity: 0.8 }} />

      <div className="relative p-6 sm:p-8 flex flex-col items-center gap-6">

        {/* ── Cookie stage ── */}
        <div className="relative flex items-center justify-center w-56 h-56 sm:w-64 sm:h-64">

          {/* Outermost ring */}
          <div className="absolute inset-0 rounded-full border border-amber-400/8 animate-outer-ring" />

          {/* Second ring */}
          <div className="absolute w-[85%] h-[85%] rounded-full border border-violet-500/12 animate-ring-pulse"
            style={{ animationDuration: "2.8s" }} />

          {/* Third ring */}
          <div className="absolute w-[68%] h-[68%] rounded-full border border-amber-400/18 animate-ring-pulse"
            style={{ animationDuration: "2.1s", animationDelay: "0.5s" }} />

          {/* Core amber+violet glow */}
          <div
            className={`absolute w-[55%] h-[55%] rounded-full blur-2xl transition-all duration-700 ${
              isLoading ? "animate-glow-pulse" : ""
            }`}
            style={{
              background: "radial-gradient(circle, #f59e0b 0%, #7c3aed 55%, transparent 100%)",
              opacity: isLoading ? undefined : 0.35,
            }}
          />

          {/* Spinning arc while loading */}
          {isLoading && (
            <>
              <div className="absolute w-[78%] h-[78%] rounded-full border-2 border-transparent
                border-t-amber-400/70 border-r-fuchsia-500/50"
                style={{ animation: "spin 1.2s linear infinite" }} />
              <div className="absolute w-[90%] h-[90%] rounded-full border border-transparent
                border-b-cyan-400/30"
                style={{ animation: "spin 2s linear infinite reverse" }} />
            </>
          )}

          {/* Orbital sparkles */}
          <OrbitalSparkles active={!isLoading && !cracking} />

          {/* Cookie */}
          <span
            className={`relative z-10 select-none transition-all duration-300 ${cookieAnim}
              hover:drop-shadow-[0_0_32px_rgba(245,158,11,0.8)]`}
            style={{ fontSize: "5.5rem", display: "inline-block", filter: cookieFilter }}
          >
            🥠
          </span>

          {/* Confetti */}
          {showConfetti && <ConfettiBurst />}
        </div>

        {/* ── Status row ── */}
        <div className="w-full flex items-center justify-center min-h-[36px]">
          {connected ? (
            <div className="flex items-center gap-2.5 px-5 py-2 rounded-full
              bg-violet-950/50 border border-violet-500/20 text-violet-300 text-sm font-semibold
              animate-pop-in">
              <span className="text-base">🍪</span>
              <span>
                {crackCount === 0
                  ? "No cookies cracked yet"
                  : `${crackCount} cookie${crackCount === 1 ? "" : "s"} cracked`}
              </span>
            </div>
          ) : (
            <p className="text-white/35 text-sm text-center max-w-[200px] leading-relaxed">
              Connect your wallet to start cracking cookies.
            </p>
          )}
        </div>

        {/* ── Crack button ── */}
        <CrackButton connected={connected} loading={isLoading} onClick={handleCrack} />

        {/* ── Fortune / error ── */}
        <div className="w-full">
          <FortuneResult fortune={currentFortune?.text ?? null} error={error} />
        </div>
      </div>
    </div>
  );
}

/* ── Crack button ── */
function CrackButton({
  connected, loading, onClick,
}: { connected: boolean; loading: boolean; onClick: () => void }) {
  const disabled = !connected || loading;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={loading ? "Cracking cookie…" : "Crack Cookie"}
      className={`btn-shine relative w-full py-4 sm:py-5 px-8 rounded-2xl
        text-base sm:text-lg font-extrabold tracking-wide select-none
        transition-all duration-200
        ${disabled
          ? "bg-white/[0.04] border border-white/[0.08] text-white/20 cursor-not-allowed"
          : `bg-gradient-to-r from-amber-500 via-orange-500 to-fuchsia-600
             hover:from-amber-400 hover:via-orange-400 hover:to-fuchsia-500
             active:scale-[0.96] active:brightness-90
             text-white
             shadow-[0_8px_32px_rgba(245,158,11,0.35),0_2px_8px_rgba(0,0,0,0.4)]
             hover:shadow-[0_12px_40px_rgba(245,158,11,0.50),0_4px_12px_rgba(0,0,0,0.4)]
             hover:-translate-y-1
             border border-amber-400/25`
        }`}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-3">
          <Spinner />
          <span>Cracking…</span>
        </span>
      ) : disabled ? (
        <span className="flex items-center justify-center gap-2 text-white/25">
          <span>🔒</span>
          <span>Connect Wallet to Crack</span>
        </span>
      ) : (
        <span className="relative z-10 flex items-center justify-center gap-2">
          <span>Crack Cookie</span>
          <span className="text-xl">🥠</span>
        </span>
      )}
    </button>
  );
}

/* ── Spinner ── */
function Spinner() {
  return (
    <svg
      className="w-5 h-5 text-white/80 shrink-0"
      style={{ animation: "spin 0.75s linear infinite" }}
      xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

/* ── Orbital sparkles ── */
const SPARKLES = [
  { top: "6%",  left: "50%",  delay: "0s",    dur: "2.6s", char: "✦" },
  { top: "18%", left: "90%",  delay: "0.6s",  dur: "3.1s", char: "✧" },
  { top: "52%", left: "97%",  delay: "1.1s",  dur: "2.4s", char: "·" },
  { top: "86%", left: "80%",  delay: "1.6s",  dur: "2.9s", char: "✦" },
  { top: "94%", left: "32%",  delay: "0.9s",  dur: "2.7s", char: "✧" },
  { top: "70%", left: "3%",   delay: "0.4s",  dur: "3.3s", char: "·" },
  { top: "36%", left: "4%",   delay: "1.3s",  dur: "2.8s", char: "✦" },
  { top: "10%", left: "22%",  delay: "0.2s",  dur: "3.5s", char: "✧" },
];

function OrbitalSparkles({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <>
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="absolute pointer-events-none text-amber-300/70 text-xs font-bold"
          style={{
            top: s.top, left: s.left,
            transform: "translate(-50%,-50%)",
            animation: `twinkle ${s.dur} ease-in-out ${s.delay} infinite`,
            opacity: 0,
          }}
        >
          {s.char}
        </span>
      ))}
    </>
  );
}

/* ── Confetti burst ── */
const CONFETTI_COLORS = ["#f59e0b","#e879f9","#67e8f9","#a78bfa","#34d399","#fb923c","#fde68a","#f472b6"];
const PIECES = [
  { anim: "animate-confetti-a", delay: "0ms"   },
  { anim: "animate-confetti-b", delay: "35ms"  },
  { anim: "animate-confetti-c", delay: "70ms"  },
  { anim: "animate-confetti-d", delay: "15ms"  },
  { anim: "animate-confetti-a", delay: "55ms"  },
  { anim: "animate-confetti-b", delay: "90ms"  },
  { anim: "animate-confetti-c", delay: "25ms"  },
  { anim: "animate-confetti-d", delay: "65ms"  },
  { anim: "animate-confetti-a", delay: "45ms"  },
  { anim: "animate-confetti-b", delay: "80ms"  },
  { anim: "animate-confetti-c", delay: "10ms"  },
  { anim: "animate-confetti-d", delay: "50ms"  },
];

function ConfettiBurst() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
      {PIECES.map((p, i) => (
        <span
          key={i}
          className={`confetti-piece ${p.anim}`}
          style={{
            background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
