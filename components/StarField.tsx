"use client";

// Lightweight CSS-only star field — no canvas, no heavy libs
// Stars are positioned with inline styles and animated with CSS keyframes

const STARS = Array.from({ length: 55 }, (_, i) => ({
  id: i,
  top: `${Math.floor(Math.random() * 100)}%`,
  left: `${Math.floor(Math.random() * 100)}%`,
  size: Math.random() < 0.7 ? 1 : Math.random() < 0.9 ? 1.5 : 2,
  delay: `${(Math.random() * 6).toFixed(2)}s`,
  duration: `${(2.5 + Math.random() * 4).toFixed(2)}s`,
  opacity: (0.2 + Math.random() * 0.5).toFixed(2),
}));

export default function StarField() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {STARS.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            opacity: 0,
            animation: `twinkle ${s.duration} ease-in-out ${s.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}
