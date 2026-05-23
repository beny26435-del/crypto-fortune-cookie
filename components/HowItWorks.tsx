import { SectionHeader } from "./StatsPanel";

const STEPS = [
  {
    step: "01",
    icon: "🔗",
    title: "Connect",
    desc: "Connect your Ethereum wallet using MetaMask, WalletConnect, or any supported provider. Switch to the Sepolia testnet.",
    gradient: "from-violet-500/12 to-purple-600/5",
    border: "border-violet-500/22",
    glow: "rgba(124,58,237,0.14)",
    accent: "text-violet-400",
    iconGlow: "drop-shadow(0 0 12px rgba(124,58,237,0.5))",
  },
  {
    step: "02",
    icon: "🥠",
    title: "Crack",
    desc: "Click the Crack Cookie button to send a transaction on-chain. A 60-second cooldown prevents spam between cracks.",
    gradient: "from-amber-500/12 to-orange-600/5",
    border: "border-amber-500/22",
    glow: "rgba(245,158,11,0.14)",
    accent: "text-amber-400",
    iconGlow: "drop-shadow(0 0 12px rgba(245,158,11,0.5))",
  },
  {
    step: "03",
    icon: "✨",
    title: "Reveal",
    desc: "Your fortune is selected using on-chain pseudo-randomness and emitted as a blockchain event — sealed forever.",
    gradient: "from-cyan-500/12 to-fuchsia-600/5",
    border: "border-cyan-500/22",
    glow: "rgba(6,182,212,0.14)",
    accent: "text-cyan-400",
    iconGlow: "drop-shadow(0 0 12px rgba(6,182,212,0.5))",
  },
];

export default function HowItWorks() {
  return (
    <section className="w-full">
      <SectionHeader label="How It Works" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {STEPS.map((s, i) => (
          <div
            key={s.step}
            className={`relative rounded-2xl p-6 sm:p-7 border bg-gradient-to-br
              ${s.gradient} ${s.border} glass
              hover:-translate-y-1.5 hover:shadow-xl transition-all duration-200
              anim-hidden animate-fade-up`}
            style={{
              animationDelay: `${i * 110}ms`,
              animationFillMode: "forwards",
              boxShadow: `0 0 40px ${s.glow}`,
            }}
          >
            {/* Step number watermark */}
            <span className="absolute top-4 right-5 text-3xl font-black text-white/[0.04] select-none">
              {s.step}
            </span>

            {/* Icon */}
            <div
              className="text-4xl sm:text-5xl mb-5 animate-float-slow select-none"
              style={{
                display: "inline-block",
                animationDelay: `${i * 0.6}s`,
                filter: s.iconGlow,
              }}
            >
              {s.icon}
            </div>

            {/* Step label */}
            <p className={`text-[10px] uppercase tracking-[0.2em] font-bold mb-1.5 ${s.accent}`}>
              Step {s.step}
            </p>

            <h3 className="text-lg font-extrabold text-white mb-2.5">{s.title}</h3>
            <p className="text-sm text-white/40 leading-relaxed">{s.desc}</p>

            {/* Connector arrow on desktop */}
            {i < STEPS.length - 1 && (
              <div className="hidden sm:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10
                w-7 h-7 items-center justify-center rounded-full
                bg-white/[0.04] border border-white/[0.08] text-white/20 text-sm">
                →
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
