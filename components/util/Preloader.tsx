"use client";

import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { A_MARK_PATH } from "@/components/art/AMark";
import { Drips } from "@/components/art/Drips";
import { lockScroll } from "@/lib/lenis";
import { markIntroDone } from "@/lib/intro";

const SEEN_KEY = "alabarda:intro";

function readSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function writeSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {}
}

export function Preloader() {
  const [gone, setGone] = useState(false);
  const draw = useMotionValue(0);
  const fill = useMotionValue(0);
  const splash = useMotionValue(0);
  const lift = useMotionValue(0);
  const fade = useMotionValue(1);

  const fillOpacity = useTransform(fill, [0, 1], [0, 1]);
  const markColor = useTransform(splash, [0, 0.35], ["#5a2df2", "#f4f0f8"]);
  const splashRadius = useTransform(splash, [0, 1], [0, 95]);
  const y = useTransform(lift, [0, 1], ["0%", "-125%"]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.loading = "true";
    lockScroll(true);

    const finish = () => {
      root.dataset.loading = "false";
      lockScroll(false);
      writeSeen();
      markIntroDone();
      setGone(true);
    };

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced || readSeen()) {
      const controls = animate(fade, 0, {
        duration: 0.45,
        delay: 0.1,
        onComplete: finish,
      });
      return () => controls.stop();
    }

    let cancelled = false;
    const ease = [0.65, 0, 0.35, 1] as const;
    (async () => {
      await animate(draw, 1, { duration: 1.1, ease });
      if (cancelled) return;
      await animate(fill, 1, { duration: 0.35 });
      if (cancelled) return;
      await animate(splash, 1, { duration: 0.85, ease: [0.7, 0, 0.2, 1] });
      if (cancelled) return;
      markIntroDone();
      await animate(lift, 1, {
        duration: 1.05,
        ease: [0.76, 0, 0.24, 1],
        delay: 0.15,
      });
      if (!cancelled) finish();
    })();

    return () => {
      cancelled = true;
    };
  }, [draw, fill, splash, lift, fade]);

  if (gone) return null;

  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 z-[150] text-electric"
      style={{ y, opacity: fade }}
    >
      <div className="absolute inset-0 overflow-hidden bg-paper">
        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <filter
              id="splash-edge"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.09"
                numOctaves="3"
                seed="4"
              />
              <feDisplacementMap in="SourceGraphic" scale="9" />
            </filter>
          </defs>
          <motion.circle
            cx="50"
            cy="50"
            r={splashRadius}
            fill="#5a2df2"
            filter="url(#splash-edge)"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.svg
            viewBox="0 0 100 100"
            className="w-[clamp(4.5rem,11vw,8rem)]"
            style={{ color: markColor }}
          >
            <motion.path
              d={A_MARK_PATH}
              fill="none"
              stroke="currentColor"
              strokeWidth={0.8}
              style={{ pathLength: draw }}
            />
            <motion.path
              d={A_MARK_PATH}
              fill="currentColor"
              style={{ opacity: fillOpacity }}
            />
          </motion.svg>
        </div>
      </div>
      <div className="absolute inset-x-0 top-full h-40 text-electric">
        <Drips seed={42} count={26} band={2} />
      </div>
    </motion.div>
  );
}
