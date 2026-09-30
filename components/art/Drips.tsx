import { seeded, round } from "@/lib/rand";

const BLEED = 20;

type Drip = { left: number; width: number; height: number; drop: boolean };

export function makeDrips(seed: number, count: number): Drip[] {
  const rand = seeded(seed);
  return Array.from({ length: count }, (_, i) => ({
    left: round(((i + 0.3 + rand() * 0.4) / count) * 100),
    width: round(10 + rand() * 18),
    height: round(18 + rand() * rand() * 150),
    drop: rand() > 0.62,
  }));
}

export function Drips({
  seed = 1,
  count = 22,
  band = 14,
  className = "",
  flip = false,
}: {
  seed?: number;
  count?: number;
  band?: number;
  className?: string;
  flip?: boolean;
}) {
  const drips = makeDrips(seed, count);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 overflow-x-clip ${flip ? "-scale-y-100" : ""} ${className}`}
      style={{ [flip ? "bottom" : "top"]: -BLEED }}
    >
      <div
        className="relative"
        style={{ margin: `0 -${BLEED}px`, filter: "url(#goo)" }}
      >
        <div className="bg-current" style={{ height: band + BLEED }} />
        {drips.map((d, i) => (
          <div
            key={i}
            className={`absolute bg-current ${i % 3 ? "max-md:hidden" : ""}`}
            style={{
              left: `calc(${BLEED}px + (100% - ${2 * BLEED}px) * ${d.left / 100})`,
              top: BLEED + band - 2,
              transform: "translateX(-50%)",
              width: d.width,
              height: d.height,
              borderRadius: `0 0 ${d.width / 2}px ${d.width / 2}px`,
            }}
          >
            {d.drop && (
              <div
                className="absolute left-1/2 -translate-x-1/2 rounded-full bg-current"
                style={{
                  top: d.height + 10,
                  width: d.width * 0.62,
                  height: d.width * 0.62,
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function GooFilter() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <filter id="goo" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
          />
        </filter>
        <clipPath id="arch" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.34 C0,0.17 0.26,0.06 0.5,0 C0.74,0.06 1,0.17 1,0.34 L1,1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
