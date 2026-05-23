/**
 * Contract configuration — single source of truth.
 *
 * Set NEXT_PUBLIC_CONTRACT_ADDRESS in .env.local after deploying.
 * Leave it empty to run in mock/demo mode.
 */

export const CONTRACT_ADDRESS =
  (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}` | undefined) ?? undefined;

/** True when a real contract address is configured. */
export const IS_LIVE = Boolean(
  CONTRACT_ADDRESS && CONTRACT_ADDRESS !== "0x0000000000000000000000000000000000000000",
);

export const FORTUNE_COOKIE_ABI = [
  {
    type: "constructor",
    inputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "event",
    name: "FortuneCracked",
    inputs: [
      { name: "user",         type: "address", indexed: true  },
      { name: "fortuneIndex", type: "uint256", indexed: true  },
      { name: "fortune",      type: "string",  indexed: false },
    ],
  },
  {
    type: "function",
    name: "crackCookie",
    inputs: [],
    outputs: [{ name: "fortune", type: "string" }],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "addFortune",
    inputs: [{ name: "fortune", type: "string" }],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "withdraw",
    inputs: [],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "fortuneCount",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "crackCount",
    inputs: [{ name: "", type: "address" }],
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "totalCracked",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "lastCrack",
    inputs: [{ name: "", type: "address" }],
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "owner",
    inputs: [],
    outputs: [{ name: "", type: "address" }],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "getFortune",
    inputs: [{ name: "index", type: "uint256" }],
    outputs: [{ name: "", type: "string" }],
    stateMutability: "view",
  },
  {
    type: "receive",
    stateMutability: "payable",
  },
  // Custom errors
  { type: "error", name: "NotOwner",          inputs: [] },
  { type: "error", name: "NoFortunes",         inputs: [] },
  { type: "error", name: "EmptyFortune",       inputs: [] },
  { type: "error", name: "NothingToWithdraw",  inputs: [] },
  { type: "error", name: "WithdrawFailed",     inputs: [] },
  {
    type: "error",
    name: "CooldownActive",
    inputs: [{ name: "secondsRemaining", type: "uint256" }],
  },
] as const;
