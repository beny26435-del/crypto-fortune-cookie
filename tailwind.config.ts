import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      scale: {
        "115": "1.15",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeRight: {
          "0%":   { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideUpFade: {
          "0%":   { opacity: "0", transform: "translateY(22px) scale(0.95)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        slideInLeft: {
          "0%":   { opacity: "0", transform: "translateX(-18px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0", transform: "scale(0.4)" },
          "50%":      { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-2deg)" },
          "50%":      { transform: "translateY(-14px) rotate(2deg)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.25", transform: "scale(1)" },
          "50%":      { opacity: "0.65", transform: "scale(1.25)" },
        },
        blobDrift: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%":      { transform: "translate(45px,-35px) scale(1.07)" },
          "66%":      { transform: "translate(-25px,25px) scale(0.94)" },
        },
        blobDrift2: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%":      { transform: "translate(-55px,35px) scale(1.05)" },
          "66%":      { transform: "translate(35px,-45px) scale(0.91)" },
        },
        blobDrift3: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%":      { transform: "translate(25px,-25px) scale(1.09)" },
        },
        confettiA: {
          "0%":   { opacity: "1", transform: "translate(0,0) rotate(0deg)" },
          "100%": { opacity: "0", transform: "translate(-35px,-60px) rotate(400deg)" },
        },
        confettiB: {
          "0%":   { opacity: "1", transform: "translate(0,0) rotate(0deg)" },
          "100%": { opacity: "0", transform: "translate(35px,-60px) rotate(-400deg)" },
        },
        confettiC: {
          "0%":   { opacity: "1", transform: "translate(0,0) rotate(0deg)" },
          "100%": { opacity: "0", transform: "translate(60px,-35px) rotate(300deg)" },
        },
        confettiD: {
          "0%":   { opacity: "1", transform: "translate(0,0) rotate(0deg)" },
          "100%": { opacity: "0", transform: "translate(-60px,-35px) rotate(-300deg)" },
        },
      },
      animation: {
        "fade-up":         "fadeUp 0.65s ease-out forwards",
        "fade-right":      "fadeRight 0.65s ease-out forwards",
        "slide-up-fade":   "slideUpFade 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
        "slide-in-left":   "slideInLeft 0.4s ease-out forwards",
        "twinkle":         "twinkle 3s ease-in-out infinite",
        "float":           "float 4s ease-in-out infinite",
        "glow-pulse":      "glowPulse 1.8s ease-in-out infinite",
        "blob-drift":      "blobDrift 13s ease-in-out infinite",
        "blob-drift-2":    "blobDrift2 17s ease-in-out infinite",
        "blob-drift-3":    "blobDrift3 11s ease-in-out infinite",
        "confetti-a":      "confettiA 0.85s ease-out forwards",
        "confetti-b":      "confettiB 0.85s ease-out forwards",
        "confetti-c":      "confettiC 0.95s ease-out forwards",
        "confetti-d":      "confettiD 0.95s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
