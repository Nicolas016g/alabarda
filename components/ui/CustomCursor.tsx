"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type CursorState = {
  visible: boolean;
  interactive: boolean;
  pressed: boolean;
  label: string | null;
};

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label, input, select, textarea';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>({
    visible: false,
    interactive: false,
    pressed: false,
    label: null,
  });

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 360, damping: 30, mass: 0.35 });
  const ringY = useSpring(rawY, { stiffness: 360, damping: 30, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) {
      delete document.documentElement.dataset.customCursor;
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (document.documentElement.dataset.customCursor !== "on") {
        document.documentElement.dataset.customCursor = "on";
      }
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const labeled = target?.closest<HTMLElement>("[data-cursor]");
      const label = labeled?.dataset.cursor || null;
      const interactive = Boolean(
        label || target?.closest(INTERACTIVE_SELECTOR),
      );

      setState((prev) =>
        prev.visible &&
        prev.interactive === interactive &&
        prev.label === label
          ? prev
          : { ...prev, visible: true, interactive, label },
      );
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setState((prev) => (prev.pressed ? prev : { ...prev, pressed: true }));
    };

    const onUp = () => {
      setState((prev) => (prev.pressed ? { ...prev, pressed: false } : prev));
    };

    const onLeave = () => {
      setState((prev) =>
        prev.visible ? { ...prev, visible: false, pressed: false } : prev,
      );
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      delete document.documentElement.dataset.customCursor;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const hasLabel = Boolean(state.label);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[200] hidden pointer-fine:block"
    >
      <motion.div
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,border-color,opacity] duration-250 ease-out ${
          hasLabel
            ? "flex h-16 w-16 items-center justify-center border border-electric/20 bg-paper text-electric shadow-[0_14px_34px_-10px_rgba(15,8,32,0.55)]"
            : state.interactive
              ? "h-11 w-11 border border-white/80 bg-white/10 mix-blend-difference"
              : "h-7 w-7 border border-white/75 bg-transparent mix-blend-difference"
        }`}
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: state.visible ? 1 : 0,
          scale: state.pressed ? 0.84 : 1,
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        {hasLabel && (
          <span className="font-display text-[0.58rem] font-bold uppercase tracking-[0.2em]">
            {state.label}
          </span>
        )}
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
        style={{ x: rawX, y: rawY }}
        animate={{
          opacity: state.visible && !hasLabel ? 1 : 0,
          scale: state.pressed ? 0.6 : state.interactive ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
