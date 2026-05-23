export const FORTUNES: string[] = [
  "HODL tight — your bags are about to moon. 🚀",
  "The next bull run begins with a single transaction.",
  "Not your keys, not your coins — but this fortune is yours.",
  "Wen lambo? When you stop asking wen lambo.",
  "Gas fees are just the universe testing your conviction.",
  "Every dip is a gift from the market to the patient.",
  "Your seed phrase is sacred. Guard it with your life.",
  "The blockchain never forgets. Neither should you.",
  "DeFi is just finance with extra steps and more fun.",
  "Fortune favours the brave — and those who stake early.",
  "Decentralise everything, including your doubts.",
  "The bear market is where legends are forged.",
  "Smart contracts don't lie. People do.",
  "Your next 10x is hiding in plain sight on-chain.",
  "Patience is the rarest token in crypto.",
  "In a world of rugs, be the diamond hands.",
  "The whitepaper said it would work. Trust the whitepaper.",
  "Volatility is the price of admission to generational wealth.",
  "Even Satoshi had to start somewhere.",
  "This fortune was generated on-chain. It must be true.",
];

export function getRandomFortune(): { text: string; index: number } {
  const index = Math.floor(Math.random() * FORTUNES.length);
  return { text: FORTUNES[index], index };
}
