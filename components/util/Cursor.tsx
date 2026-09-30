"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const INTERACTIVE = "a, button, [role='button'], summary, [data-cursor]";

export function Cursor() {
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");

    const probe = (el: Element | null) => {
      const target = el?.closest?.(INTERACTIVE);
      setActive(Boolean(target));
      setLabel(target?.getAttribute("data-cursor") ?? "");
    };
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      probe(e.target as Element | null);
    };
    const scroll = () => {
      probe(document.elementFromPoint(x.get(), y.get()));
    };
    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-[200] ${label ? "" : "mix-blend-difference"}`}
      style={{ opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className="absolute top-0 left-0 size-2 -translate-1/2 rounded-full bg-white"
        style={{ x, y }}
      />
      <motion.div
        className="absolute top-0 left-0 flex -translate-1/2 items-center justify-center rounded-full border text-white transition-[width,height,background-color] duration-300 ease-out"
        style={{
          x: ringX,
          y: ringY,
          width: label ? 88 : active ? 56 : 34,
          height: label ? 88 : active ? 56 : 34,
          backgroundColor: label ? "var(--color-paper)" : "transparent",
          borderColor: label ? "var(--color-ink)" : "#fff",
        }}
      >
        {label && (
          <span className="font-display text-[0.62rem] font-bold uppercase tracking-[0.2em] text-ink">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
