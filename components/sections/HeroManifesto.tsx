"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useScrollMap } from "@/lib/motion";
import { AMark } from "@/components/art/AMark";
import { Sparkle } from "@/components/art/Sparkle";
import { StarField } from "@/components/art/StarField";
import { CtaLink } from "@/components/ui/CtaLink";
import { hero, manifesto } from "@/data/home";
import { useIntroDone } from "@/lib/intro";
import { HoloCanvas } from "./HoloCanvas";

const INK = "/assets/sobre/onca-ink.webp";
const TERA = "/assets/sobre/tera-white.webp";

export function HeroManifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const [richFx, setRichFx] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 860px) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => setRichFx(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });
  const dissolve = useScrollMap(smoothProgress, [0.12, 0.52], [0, 1]);
  const [dark, setDark] = useState(false);
  useMotionValueEvent(dissolve, "change", (v) => setDark(v > 0.55));

  const heroOpacity = useScrollMap(smoothProgress, [0.1, 0.32], [1, 0]);
  const heroY = useScrollMap(smoothProgress, [0, 0.36], ["0%", "-10%"]);
  const heroScale = useScrollMap(smoothProgress, [0.1, 0.34], [1, 0.96]);
  const heroBlur = useScrollMap(
    smoothProgress,
    [0.1, 0.32],
    ["blur(0px)", "blur(8px)"],
  );
  const fallback = useScrollMap(dissolve, [0, 1], [0, 1]);

  return (
    <section
      id="topo"
      ref={ref}
      data-nav={dark ? "dark" : "light"}
      className="relative h-[260svh] md:h-[280svh]"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          aria-hidden
          className="absolute inset-0 bg-electric"
          style={{ opacity: fallback }}
        />
        <HoloCanvas
          progress={dissolve}
          className="absolute inset-0 size-full"
        />

        <Jaguars progress={smoothProgress} enableMorphFilter={richFx} />

        <motion.div
          className="relative z-10 flex h-full flex-col items-center justify-center px-(--gutter) pt-(--header-h) text-center will-change-transform"
          style={{
            opacity: heroOpacity,
            y: heroY,
            scale: heroScale,
            filter: richFx ? heroBlur : undefined,
          }}
        >
          <HeroCopy />
        </motion.div>

        <ManifestoCopy progress={smoothProgress} />
      </div>
    </section>
  );
}

function HeroCopy() {
  const ready = useIntroDone();
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <>
      <motion.h1
        {...rise(0.14)}
        className="font-magic text-[clamp(3.6rem,15.5vw,13rem)] leading-[0.9] font-normal tracking-normal text-electric"
      >
        {hero.title}
      </motion.h1>
      <motion.p
        {...rise(0.24)}
        className="mt-3 max-w-[28ch] font-display text-[clamp(1rem,1.9vw,1.4rem)] font-bold uppercase leading-tight tracking-[0.02em] text-ink"
      >
        {hero.lead}
      </motion.p>
      <motion.p
        {...rise(0.32)}
        className="mt-3 max-w-[46ch] text-[0.95rem] text-ink/70"
      >
        {hero.text}
      </motion.p>
      <motion.div {...rise(0.4)} className="mt-5 sm:mt-7">
        <CtaLink href={hero.cta.href} surface="light">
          {hero.cta.label}
        </CtaLink>
      </motion.div>
      <motion.div
        {...rise(0.58)}
        className="mt-6 flex flex-col items-center gap-2 text-electric sm:mt-10"
      >
        <Sparkle className="size-5 animate-bob" />
        <span className="font-display text-[0.62rem] font-semibold uppercase tracking-[0.3em]">
          {hero.scrollHint}
        </span>
      </motion.div>
    </>
  );
}

const MORPH_FILTER = "beast-morph";

function Jaguars({
  progress,
  enableMorphFilter,
}: {
  progress: MotionValue<number>;
  enableMorphFilter: boolean;
}) {
  const ready = useIntroDone();
  const warp = useScrollMap(progress, [0.26, 0.42, 0.58], [0, 56, 0]);
  const filter = useTransform(warp, (v) =>
    enableMorphFilter && v > 0.5 ? `url(#${MORPH_FILTER})` : "none",
  );
  const displacement = useRef<SVGFEDisplacementMapElement>(null);
  const turbulence = useRef<SVGFETurbulenceElement>(null);
  useMotionValueEvent(warp, "change", (v) => {
    if (!enableMorphFilter) return;
    displacement.current?.setAttribute("scale", v.toFixed(1));
    turbulence.current?.setAttribute(
      "baseFrequency",
      `${(0.012 + v * 0.0004).toFixed(4)} ${(0.03 + v * 0.0006).toFixed(4)}`,
    );
  });
  const drift = useScrollMap(
    progress,
    [0, 1],
    [0, enableMorphFilter ? -52 : -22],
  );
  const spread = useScrollMap(progress, [0.1, 0.5, 1], ["0%", "5%", "-2%"]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      initial={{ opacity: 0, scale: 1.04 }}
      animate={ready ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {enableMorphFilter && (
        <svg width="0" height="0" className="absolute">
          <filter
            id={MORPH_FILTER}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feTurbulence
              ref={turbulence}
              type="fractalNoise"
              baseFrequency="0.012 0.03"
              numOctaves={2}
              seed={8}
            />
            <feDisplacementMap
              ref={displacement}
              in="SourceGraphic"
              scale={0}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      )}
      {(["left", "right"] as const).map((side) => (
        <motion.div
          key={side}
          className={`pointer-events-auto absolute w-[58vw] opacity-45 will-change-transform md:bottom-[4%] md:w-[min(36vw,520px)] md:opacity-100 xl:w-[min(44vw,640px)] ${
            side === "left"
              ? "-left-[20%] top-[calc(var(--header-h)+1.5rem)] -scale-x-100 md:top-auto md:-left-[11%] xl:-left-[9%]"
              : "-right-[20%] bottom-[6%] md:-right-[11%] xl:-right-[9%]"
          }`}
          style={{
            y: drift,
            x: side === "left" ? spread : undefined,
            filter: enableMorphFilter ? filter : undefined,
          }}
        >
          <BeastMorph progress={progress} />
        </motion.div>
      ))}
    </motion.div>
  );
}

function BeastMorph({ progress }: { progress: MotionValue<number> }) {
  const inkOpacity = useScrollMap(progress, [0.12, 0.28], [1, 0]);
  const jaguarWhite = useScrollMap(
    progress,
    [0.12, 0.26, 0.38, 0.5],
    [0, 1, 1, 0],
  );
  const jaguarScale = useScrollMap(progress, [0.24, 0.5], [1, 0.88]);
  const teraOpacity = useScrollMap(progress, [0.36, 0.54], [0, 1]);
  const teraScale = useScrollMap(progress, [0.36, 0.6], [1.14, 1]);
  const teraY = useScrollMap(progress, [0.36, 0.6, 1], ["6%", "0%", "-3%"]);
  const mask = {
    maskImage: `url(${INK})`,
    WebkitMaskImage: `url(${INK})`,
    maskSize: "100% 100%",
    WebkitMaskSize: "100% 100%",
  };

  return (
    <div className="relative aspect-[1100/826]">
      <motion.div
        className="group absolute inset-0 origin-bottom"
        style={{ scale: jaguarScale }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ opacity: inkOpacity }}
        >
          <motion.img src={INK} alt="" className="absolute inset-0 size-full" />
          <div
            className="holo-fill absolute inset-0 animate-holo opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            style={mask}
          />
        </motion.div>
        <motion.img
          src={INK}
          alt=""
          className="absolute inset-0 size-full brightness-0 invert"
          style={{ opacity: jaguarWhite }}
        />
      </motion.div>
      <motion.img
        src={TERA}
        alt=""
        className="absolute bottom-0 left-1/2 aspect-square h-[108%] max-w-none -translate-x-1/2 origin-bottom"
        style={{ opacity: teraOpacity, scale: teraScale, y: teraY }}
      />
    </div>
  );
}

function ManifestoCopy({ progress }: { progress: MotionValue<number> }) {
  const opacity = useScrollMap(progress, [0.38, 0.56], [0, 1]);
  const y = useScrollMap(progress, [0.38, 0.58, 1], [44, 0, -32]);
  const scale = useScrollMap(progress, [0.38, 0.58], [0.96, 1]);
  const [shown, setShown] = useState(false);
  useMotionValueEvent(progress, "change", (v) => setShown(v > 0.38));

  return (
    <motion.div
      id="manifesto"
      className="absolute inset-0 z-10 flex flex-col items-center justify-center px-(--gutter) pt-(--header-h) text-center text-paper"
      style={{ opacity, y, scale, pointerEvents: shown ? "auto" : "none" }}
      aria-hidden={!shown}
    >
      <StarField count={18} seed={11} className="text-paper/60" />
      <AMark className="relative size-14 animate-glitch md:size-16" />
      <div className="relative mt-4 flex max-w-[52ch] flex-col gap-3 text-[clamp(0.92rem,1.3vw,1.12rem)] leading-relaxed sm:mt-6 sm:gap-4">
        {manifesto.paragraphs.map((p, i) => (
          <p
            key={i}
            className={
              i === 0 ? "font-display text-[1.15em] font-bold" : "text-paper/85"
            }
          >
            {p}
          </p>
        ))}
      </div>
    </motion.div>
  );
}
