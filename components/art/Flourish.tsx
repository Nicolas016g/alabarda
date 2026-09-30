"use client";

import { motion, type Variants } from "motion/react";
import { seeded, round } from "@/lib/rand";
import { SPARKLE_PATH } from "./Sparkle";

const W = 520;
const H = 100;
const MID = 50;

const spineY = (x: number) =>
  MID + Math.sin((x / W) * Math.PI * 3.2) * 12 * (x / W);

function spiral(
  x: number,
  up: boolean,
  radius: number,
  turns: number,
  clockwise: boolean,
) {
  const y0 = spineY(x);
  const dir = up ? -1 : 1;
  const cx = x;
  const cy = y0 + dir * radius;
  const start = up ? Math.PI / 2 : -Math.PI / 2;
  const sign = clockwise ? 1 : -1;
  const steps = 60;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = start + sign * t * turns * Math.PI * 2;
    const r = radius * (1 - t * 0.82);
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    d += `${i === 0 ? "M" : "L"}${round(px, 1)} ${round(py, 1)}`;
  }
  return d;
}

function spinePath(offset: number, from: number, to: number) {
  let d = "";
  const steps = 80;
  for (let i = 0; i <= steps; i++) {
    const x = from + ((to - from) * i) / steps;
    const y = spineY(x) + offset * (x / W);
    d += `${i === 0 ? "M" : "L"}${round(x, 1)} ${round(y, 1)}`;
  }
  return d;
}

function thorns(seed: number) {
  const rand = seeded(seed);
  return Array.from({ length: 16 }, (_, i) => {
    const x = 40 + (i / 16) * 440 + rand() * 12;
    const y = spineY(x);
    const up = rand() > 0.5 ? -1 : 1;
    const len = 5 + rand() * 12;
    const lean = (rand() - 0.3) * 8;
    return `M${round(x - 2.2, 1)} ${round(y, 1)} L${round(x + lean, 1)} ${round(
      y + up * len,
      1,
    )} L${round(x + 2.2, 1)} ${round(y, 1)}Z`;
  });
}

const EASE = [0.22, 1, 0.36, 1] as const;

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  shown: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.6, delay: i * 0.12, ease: EASE },
      opacity: { duration: 0.2, delay: i * 0.12 },
    },
  }),
};

export function Flourish({
  className = "",
  flip = false,
  seed = 3,
}: {
  className?: string;
  flip?: boolean;
  seed?: number;
}) {
  const curls = [
    spiral(430, true, 16, 1.6, true),
    spiral(360, false, 12, 1.4, false),
    spiral(250, true, 13, 1.5, true),
    spiral(150, false, 10, 1.3, false),
    spiral(78, true, 7, 1.2, true),
  ];

  return (
    <motion.svg
      viewBox={`0 0 ${W} ${H}`}
      className={`${flip ? "-scale-x-100" : ""} ${className}`}
      aria-hidden
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-10% 0px" }}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <motion.path
        d={spinePath(0, 6, 492)}
        strokeWidth={2.2}
        variants={draw}
        custom={0}
      />
      <motion.path
        d={spinePath(-7, 60, 470)}
        strokeWidth={0.8}
        variants={draw}
        custom={1}
      />
      <motion.path
        d={spinePath(7, 120, 480)}
        strokeWidth={0.6}
        variants={draw}
        custom={2}
      />
      {curls.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          strokeWidth={1.4}
          variants={draw}
          custom={i + 2}
        />
      ))}
      <motion.g
        fill="currentColor"
        stroke="none"
        variants={{
          hidden: { opacity: 0 },
          shown: { opacity: 1, transition: { delay: 0.9, duration: 0.6 } },
        }}
      >
        {thorns(seed).map((d, i) => (
          <path key={i} d={d} />
        ))}
        <path
          d={SPARKLE_PATH}
          transform={`translate(${W - 34} ${spineY(W - 20) - 17}) scale(0.34)`}
        />
        <path
          d={SPARKLE_PATH}
          transform={`translate(300 ${spineY(300) - 26}) scale(0.12)`}
        />
        <path
          d={SPARKLE_PATH}
          transform={`translate(190 ${spineY(190) + 12}) scale(0.1)`}
        />
        <circle cx={8} cy={spineY(8)} r={2.4} />
      </motion.g>
    </motion.svg>
  );
}
