import { seeded, round } from "@/lib/rand";
import { SPARKLE_PATH } from "./Sparkle";

export function StarField({
  count = 28,
  seed = 7,
  className = "",
}: {
  count?: number;
  seed?: number;
  className?: string;
}) {
  const rand = seeded(seed);
  const stars = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: round(rand() * 100),
    top: round(rand() * 100),
    size: round(4 + rand() * rand() * 18),
    delay: round(rand() * 3.2),
    duration: round(2.4 + rand() * 2.6),
  }));

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {stars.map((s) => (
        <svg
          key={s.id}
          viewBox="0 0 100 100"
          className="absolute animate-twinkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        >
          <path d={SPARKLE_PATH} fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}
