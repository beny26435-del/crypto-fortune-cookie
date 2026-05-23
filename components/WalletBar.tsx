"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useApp } from "@/lib/store";
import { IS_LIVE } from "@/lib/contract";

function truncate(addr: string) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export default function WalletBar() {
  // In live mode, delegate entirely to RainbowKit
  if (IS_LIVE) {
    return (
      <div className="rainbowkit-wallet-bar">
        <ConnectButton
          showBalance={false}
          chainStatus="icon"
          accountStatus="address"
        />
      </div>
    );
  }

  // Mock mode — keep the original fake button
  return <MockWalletBar />;
}

function MockWalletBar() {
  const { connected, address, connect, disconnect } = useApp();

  if (!connected) {
    return (
      <button
        onClick={connect}
        className="btn-shine relative flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl
          text-sm font-bold text-white select-none
          bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600
          hover:from-violet-500 hover:via-purple-500 hover:to-fuchsia-500
          active:scale-95
          shadow-[0_4px_20px_rgba(124,58,237,0.45)]
          hover:shadow-[0_6px_28px_rgba(124,58,237,0.60)]
          transition-all duration-200 hover:-translate-y-0.5"
      >
        <span className="relative z-10 whitespace-nowrap">Connect Wallet</span>
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2 flex-wrap justify-end">
      <span className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg
        text-xs font-semibold bg-emerald-950/70 border border-emerald-500/25 text-emerald-400">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span className="hidden sm:inline">Sepolia</span>
        <span className="sm:hidden">✓</span>
      </span>
      <button
        onClick={disconnect}
        title="Click to disconnect"
        className="group flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono
          glass text-purple-200
          hover:border-violet-500/35 hover:text-white hover:bg-white/[0.06]
          transition-all duration-200 hover:-translate-y-0.5"
      >
        <span className="w-2 h-2 rounded-full bg-violet-400 group-hover:bg-fuchsia-400 transition-colors shrink-0" />
        <span className="hidden sm:inline">{truncate(address)}</span>
        <span className="sm:hidden">{address.slice(0, 6)}…</span>
      </button>
    </div>
  );
}
