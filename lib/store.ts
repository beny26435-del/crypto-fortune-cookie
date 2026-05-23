"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
  createElement,
} from "react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract } from "wagmi";
import { decodeEventLog } from "viem";
import { getRandomFortune } from "./fortunes";
import { CONTRACT_ADDRESS, FORTUNE_COOKIE_ABI, IS_LIVE } from "./contract";

export interface FortuneEntry {
  id: number;
  text: string;
  index: number;
  timestamp: Date;
}

interface AppState {
  /** Whether a wallet is connected (real or mock). */
  connected: boolean;
  /** Connected wallet address (real or mock). */
  address: string;
  /** Per-wallet crack count (on-chain or local). */
  crackCount: number;
  /** Total cracks across all wallets (on-chain or local). */
  totalCracked: number;
  /** Recent fortunes this session. */
  recentFortunes: FortuneEntry[];
  /** The most recently revealed fortune. */
  currentFortune: FortuneEntry | null;
  /** True while a tx / mock delay is in flight. */
  isLoading: boolean;
  /** Human-readable error string, or null. */
  error: string | null;
  /** Mock-only: connect a fake wallet. */
  connect: () => void;
  /** Mock-only: disconnect the fake wallet. */
  disconnect: () => void;
  /** Crack a cookie (real tx or mock). */
  crackCookie: () => Promise<void>;
}

const AppContext = createContext<AppState | null>(null);

const MOCK_ADDRESS = "0x71C7656EC7ab88b098defB751B7401B5f6d8976F";
let nextId = 1;

// ─── Mock provider (no contract configured) ──────────────────────────────────

function MockAppProvider({ children }: { children: ReactNode }) {
  const [connected, setConnected] = useState(false);
  const [crackCount, setCrackCount] = useState(0);
  const [recentFortunes, setRecentFortunes] = useState<FortuneEntry[]>([]);
  const [currentFortune, setCurrentFortune] = useState<FortuneEntry | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connect = useCallback(() => { setConnected(true); setError(null); }, []);
  const disconnect = useCallback(() => {
    setConnected(false);
    setCurrentFortune(null);
    setError(null);
  }, []);

  const crackCookie = useCallback(async () => {
    if (!connected) return;
    setIsLoading(true);
    setError(null);
    setCurrentFortune(null);
    await new Promise((r) => setTimeout(r, 1000));
    if (Math.random() < 0.05) {
      setError("Transaction reverted: cooldown active. Try again in a moment.");
      setIsLoading(false);
      return;
    }
    const { text, index } = getRandomFortune();
    const entry: FortuneEntry = { id: nextId++, text, index, timestamp: new Date() };
    setCurrentFortune(entry);
    setCrackCount((c) => c + 1);
    setRecentFortunes((prev) => [entry, ...prev].slice(0, 5));
    setIsLoading(false);
  }, [connected]);

  const value: AppState = {
    connected, address: MOCK_ADDRESS, crackCount, totalCracked: crackCount,
    recentFortunes, currentFortune, isLoading, error,
    connect, disconnect, crackCookie,
  };
  return createElement(AppContext.Provider, { value }, children);
}

// ─── Live provider (contract configured) ─────────────────────────────────────

function LiveAppProvider({ children }: { children: ReactNode }) {
  const { address, isConnected } = useAccount();

  const [recentFortunes, setRecentFortunes] = useState<FortuneEntry[]>([]);
  const [currentFortune, setCurrentFortune] = useState<FortuneEntry | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Read: per-wallet crack count
  const { data: walletCrackCount, refetch: refetchWalletCount } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: FORTUNE_COOKIE_ABI,
    functionName: "crackCount",
    args: address ? [address] : undefined,
    query: { enabled: isConnected && !!address },
  });

  // Read: global total
  const { data: totalCrackedData, refetch: refetchTotal } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: FORTUNE_COOKIE_ABI,
    functionName: "totalCracked",
    query: { enabled: true },
  });

  // Write: crackCookie tx
  const { writeContractAsync, isPending: isSending } = useWriteContract();
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>(undefined);

  const { isLoading: isConfirming, data: receipt } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  const isLoading = isSending || isConfirming;

  // When receipt arrives, decode the FortuneCracked event
  useEffect(() => {
    if (!receipt) return;
    try {
      for (const log of receipt.logs) {
        try {
          const decoded = decodeEventLog({
            abi: FORTUNE_COOKIE_ABI,
            data: log.data,
            topics: log.topics,
            eventName: "FortuneCracked",
          });
          const { fortuneIndex, fortune } = decoded.args as {
            fortuneIndex: bigint;
            fortune: string;
          };
          const entry: FortuneEntry = {
            id: nextId++,
            text: fortune,
            index: Number(fortuneIndex),
            timestamp: new Date(),
          };
          setCurrentFortune(entry);
          setRecentFortunes((prev) => [entry, ...prev].slice(0, 5));
          break;
        } catch {
          // not the event we want — try next log
        }
      }
    } catch {
      // ignore decode errors
    }
    refetchWalletCount();
    refetchTotal();
    setTxHash(undefined);
  }, [receipt, refetchWalletCount, refetchTotal]);

  const crackCookie = useCallback(async () => {
    if (!isConnected || !address) return;
    setError(null);
    setCurrentFortune(null);
    try {
      const hash = await writeContractAsync({
        address: CONTRACT_ADDRESS!,
        abi: FORTUNE_COOKIE_ABI,
        functionName: "crackCookie",
      });
      setTxHash(hash);
    } catch (err: unknown) {
      // Parse revert reasons into friendly messages
      const msg = String(err);
      if (msg.includes("CooldownActive")) {
        const match = msg.match(/secondsRemaining[^\d]*(\d+)/);
        const secs = match ? match[1] : "60";
        setError(`Cooldown active — wait ${secs} more seconds before cracking again.`);
      } else if (msg.includes("User rejected") || msg.includes("user rejected")) {
        setError("Transaction cancelled.");
      } else {
        setError("Transaction failed. Check your wallet and try again.");
      }
    }
  }, [isConnected, address, writeContractAsync]);

  const value: AppState = {
    connected: isConnected,
    address: address ?? "",
    crackCount: Number(walletCrackCount ?? BigInt(0)),
    totalCracked: Number(totalCrackedData ?? BigInt(0)),
    recentFortunes,
    currentFortune,
    isLoading,
    error,
    connect: () => {},    // handled by RainbowKit
    disconnect: () => {}, // handled by RainbowKit
    crackCookie,
  };

  return createElement(AppContext.Provider, { value }, children);
}

// ─── Public provider — picks live or mock automatically ───────────────────────

export function AppProvider({ children }: { children: ReactNode }) {
  if (IS_LIVE) {
    return createElement(LiveAppProvider, null, children);
  }
  return createElement(MockAppProvider, null, children);
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
