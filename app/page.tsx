"use client";

import WalletBar from "@/components/WalletBar";
import CookieCard from "@/components/CookieCard";
import RecentFortunes from "@/components/RecentFortunes";
import StatsPanel from "@/components/StatsPanel";
import HowItWorks from "@/components/HowItWorks";
import StarField from "@/components/StarField";

export default function Home() {
  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden"
      style={{ background: "linear-gradient(175deg, #0b0320 0%, #06020f 55%, #030109 100%)" }}
    >
      {/* ── Background blobs ── */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[-18%] left-[-10%] w-[58vw] h-[58vw] max-w-[720px] max-h-[720px]
            rounded-full opacity-[0.18] blur-[100px] animate-blob-drift"
          style={{ background: "radial-gradient(circle, #7c3aed 0%, #4f46e5 50%, transparent 100%)" }} />
        <div className="absolute top-[-6%] right-[-16%] w-[48vw] h-[48vw] max-w-[620px] max-h-[620px]
            rounded-full opacity-[0.11] blur-[110px] animate-blob-drift-2"
          style={{ background: "radial-gradient(circle, #06b6d4 0%, #0e7490 50%, transparent 100%)" }} />
        <div className="absolute bottom-[-12%] left-[12%] w-[44vw] h-[44vw] max-w-[540px] max-h-[540px]
            rounded-full opacity-[0.10] blur-[120px] animate-blob-drift-3"
          style={{ background: "radial-gradient(circle, #e879f9 0%, #a21caf 50%, transparent 100%)" }} />
        <div className="absolute top-[28%] right-[8%] w-[28vw] h-[28vw] max-w-[380px] max-h-[380px]
            rounded-full opacity-[0.08] blur-[90px] animate-blob-drift"
          style={{ background: "radial-gradient(circle, #f59e0b 0%, transparent 70%)" }} />
      </div>

      <StarField />

      {/* ── Nav ── */}
      <nav
        className="relative z-20 w-full border-b border-white/[0.06]"
        style={{ background: "rgba(5,2,14,0.75)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5 anim-hidden animate-fade-right delay-0 shrink-0">
            <span className="text-xl animate-float-slow" style={{ display: "inline-block" }}>🥠</span>
            <span className="font-black text-white tracking-tight text-base sm:text-lg">
              Fortune<span className="gradient-text">Cookie</span>
            </span>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 sm:gap-3 anim-hidden animate-fade-up delay-100">
            <span className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg
              text-xs font-semibold text-amber-400/80 border border-amber-500/20 bg-amber-950/30">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Testnet Demo
            </span>
            <WalletBar />
          </div>
        </div>
      </nav>

      {/* ── Main content ── */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Hero: two-column ── */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 pt-14 sm:pt-20 pb-16 items-center">

          {/* Left: copy */}
          <div className="flex flex-col gap-7 order-2 lg:order-1">

            {/* Eyebrow pill */}
            <div className="anim-hidden animate-fade-right delay-100">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full
                text-xs font-bold tracking-widest uppercase
                bg-violet-950/60 border border-violet-500/25 text-violet-300">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                Web3 · Sepolia Testnet
              </span>
            </div>

            {/* Headline */}
            <div className="anim-hidden animate-fade-right delay-200">
              <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-black tracking-tight leading-[1.04]">
                <span className="text-white">Crack a</span>
                <br />
                <span className="gradient-text">Fortune</span>
                <br />
                <span className="text-white">Cookie.</span>
              </h1>
            </div>

            {/* Subtitle */}
            <div className="anim-hidden animate-fade-right delay-300">
              <p className="text-base sm:text-lg text-white/45 leading-relaxed max-w-[420px]">
                Connect your wallet, crack a cookie on-chain, and receive a
                random crypto-themed fortune sealed forever on the blockchain.
              </p>
            </div>

            {/* Feature badges */}
            <div className="flex flex-wrap gap-2.5 anim-hidden animate-fade-right delay-400">
              <FeatureBadge icon="🧪" label="Testnet Only"     color="amber"  />
              <FeatureBadge icon="🎲" label="Random Fortunes"  color="cyan"   />
              <FeatureBadge icon="🔗" label="Wallet Ready"     color="violet" />
            </div>

            {/* Mini stats */}
            <div className="grid grid-cols-3 gap-3 anim-hidden animate-fade-right delay-500">
              <MiniStat value="20"  label="Fortunes"  accent="text-amber-400"  glow="rgba(245,158,11,0.15)" />
              <MiniStat value="∞"   label="Possible"  accent="text-cyan-400"   glow="rgba(6,182,212,0.12)" />
              <MiniStat value="60s" label="Cooldown"  accent="text-fuchsia-400" glow="rgba(232,121,249,0.12)" />
            </div>
          </div>

          {/* Right: cookie card */}
          <div className="order-1 lg:order-2 anim-hidden animate-fade-up delay-200">
            <CookieCard />
          </div>
        </section>

        {/* ── Stats ── */}
        <section className="pb-14 anim-hidden animate-fade-up delay-400">
          <StatsPanel />
        </section>

        {/* ── Recent fortunes ── */}
        <section className="pb-14 anim-hidden animate-fade-up delay-500">
          <RecentFortunes />
        </section>

        {/* ── How it works ── */}
        <section className="pb-20 anim-hidden animate-fade-up delay-600">
          <HowItWorks />
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-white/[0.06] py-10 anim-hidden animate-fade-up delay-700
          flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-white/25 text-sm">
            <span className="text-lg">🥠</span>
            <span className="font-semibold">Crypto Fortune Cookie</span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-white/15">
            <span>Sepolia Testnet</span>
            <span className="text-white/10">·</span>
            <span>Mock Demo</span>
            <span className="text-white/10">·</span>
            <span>No Real Transactions</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* ── Feature badge ── */
function FeatureBadge({ icon, label, color }: {
  icon: string; label: string; color: "amber" | "cyan" | "violet"
}) {
  const styles = {
    amber:  "bg-amber-950/40 border-amber-500/25 text-amber-300 hover:border-amber-400/40 hover:bg-amber-950/60",
    cyan:   "bg-cyan-950/40 border-cyan-500/25 text-cyan-300 hover:border-cyan-400/40 hover:bg-cyan-950/60",
    violet: "bg-violet-950/40 border-violet-500/25 text-violet-300 hover:border-violet-400/40 hover:bg-violet-950/60",
  };
  return (
    <span className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold border
      transition-all duration-200 ${styles[color]}`}>
      <span>{icon}</span>
      <span>{label}</span>
    </span>
  );
}

/* ── Mini stat tile ── */
function MiniStat({ value, label, accent, glow }: {
  value: string; label: string; accent: string; glow: string
}) {
  return (
    <div
      className="glass rounded-2xl px-3 py-4 flex flex-col items-center gap-1.5 text-center
        hover:-translate-y-0.5 transition-transform duration-200"
      style={{ boxShadow: `0 0 30px ${glow}` }}
    >
      <span className={`text-2xl sm:text-3xl font-black ${accent}`}>{value}</span>
      <span className="text-[10px] text-white/30 font-semibold uppercase tracking-widest">{label}</span>
    </div>
  );
}
