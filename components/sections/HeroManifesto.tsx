"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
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
  const dissolve = useScrollMap(scrollYProgress, [0.12, 0.52], [0, 1]);
  const [dark, setDark] = useState(false);
  useMotionValueEvent(dissolve, "change", (v) => setDark(v > 0.55));

  const heroOpacity = useScrollMap(scrollYProgress, [0.08, 0.34], [1, 0]);
  const heroY = useScrollMap(scrollYProgress, [0, 0.4], ["0%", "-12%"]);
  const heroBlur = useScrollMap(
    scrollYProgress,
    [0.08, 0.34],
    ["blur(0px)", "blur(10px)"],
  );
  const fallback = useScrollMap(dissolve, [0, 1], [0, 1]);

  return (
    <section
      id="topo"
      ref={ref}
      data-nav={dark ? "dark" : "light"}
      className="relative h-[280svh]"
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

        <Jaguars progress={scrollYProgress} />

        <motion.div
          className="relative z-10 flex h-full flex-col items-center justify-center px-(--gutter) pt-(--header-h) text-center"
          style={{ opacity: heroOpacity, y: heroY, filter: heroBlur }}
        >
          <HeroCopy />
        </motion.div>

        <ManifestoCopy progress={scrollYProgress} />
      </div>
    </section>
  );
}

function HeroCopy() {
  const ready = useIntroDone();
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 28, filter: "blur(8px)" },
    animate: ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <>
      <motion.h1
        {...rise(0.2)}
        className="font-magic text-[clamp(4.6rem,17vw,13rem)] leading-[0.9] font-normal tracking-normal text-electric"
      >
        {hero.title}
      </motion.h1>
      <motion.p
        {...rise(0.35)}
        className="mt-3 max-w-[28ch] font-display text-[clamp(1rem,1.9vw,1.4rem)] font-bold uppercase leading-tight tracking-[0.02em] text-ink"
      >
        {hero.lead}
      </motion.p>
      <motion.p
        {...rise(0.45)}
        className="mt-3 max-w-[46ch] text-[0.95rem] text-ink/70"
      >
        {hero.text}
      </motion.p>
      <motion.div {...rise(0.55)} className="mt-7">
        <CtaLink href={hero.cta.href} surface="light">
          {hero.cta.label}
        </CtaLink>
      </motion.div>
      <motion.div
        {...rise(0.8)}
        className="mt-10 flex flex-col items-center gap-2 text-electric"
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

function Jaguars({ progress }: { progress: MotionValue<number> }) {
  const ready = useIntroDone();
  const warp = useScrollMap(progress, [0.26, 0.42, 0.6], [0, 70, 0]);
  const filter = useTransform(warp, (v) =>
    v > 0.5 ? `url(#${MORPH_FILTER})` : "none",
  );
  const displacement = useRef<SVGFEDisplacementMapElement>(null);
  const turbulence = useRef<SVGFETurbulenceElement>(null);
  useMotionValueEvent(warp, "change", (v) => {
    displacement.current?.setAttribute("scale", v.toFixed(1));
    turbulence.current?.setAttribute(
      "baseFrequency",
      `${(0.012 + v * 0.0004).toFixed(4)} ${(0.03 + v * 0.0006).toFixed(4)}`,
    );
  });
  const drift = useScrollMap(progress, [0, 1], [0, -60]);
  const spread = useScrollMap(progress, [0.1, 0.5, 1], ["0%", "6%", "-2%"]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      initial={{ opacity: 0, scale: 1.06 }}
      animate={ready ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg width="0" height="0" className="absolute">
        <filter id={MORPH_FILTER} x="-20%" y="-20%" width="140%" height="140%">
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
      {(["left", "right"] as const).map((side) => (
        <motion.div
          key={side}
          className={`pointer-events-auto absolute bottom-[4%] w-[min(46vw,640px)] max-md:bottom-auto max-md:top-[7%] max-md:w-[62vw] max-md:opacity-35 ${
            side === "left"
              ? "-left-[9%] -scale-x-100 max-md:-left-[22%]"
              : "-right-[9%] max-md:-right-[22%] max-md:top-auto max-md:bottom-[5%]"
          }`}
          style={{ y: drift, x: side === "left" ? spread : undefined, filter }}
        >
          <BeastMorph progress={progress} />
        </motion.div>
      ))}
    </motion.div>
  );
}

function BeastMorph({ progress }: { progress: MotionValue<number> }) {
  const inkOpacity = useScrollMap(progress, [0.14, 0.28], [1, 0]);
  const jaguarWhite = useScrollMap(
    progress,
    [0.14, 0.28, 0.36, 0.48],
    [0, 1, 1, 0],
  );
  const jaguarScale = useScrollMap(progress, [0.28, 0.48], [1, 0.86]);
  const teraOpacity = useScrollMap(progress, [0.38, 0.54], [0, 1]);
  const teraScale = useScrollMap(progress, [0.38, 0.62], [1.18, 1]);
  const teraY = useScrollMap(progress, [0.38, 0.62, 1], ["8%", "0%", "-3%"]);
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
  const opacity = useScrollMap(progress, [0.5, 0.66], [0, 1]);
  const y = useScrollMap(progress, [0.5, 0.7, 1], [60, 0, -40]);
  const scale = useScrollMap(progress, [0.5, 0.7], [0.94, 1]);
  const [shown, setShown] = useState(false);
  useMotionValueEvent(progress, "change", (v) => setShown(v > 0.5));

  return (
    <motion.div
      id="manifesto"
      className="absolute inset-0 z-10 flex flex-col items-center justify-center px-(--gutter) pt-(--header-h) text-center text-paper"
      style={{ opacity, y, scale, pointerEvents: shown ? "auto" : "none" }}
      aria-hidden={!shown}
    >
      <StarField count={18} seed={11} className="text-paper/60" />
      <AMark className="relative size-14 animate-glitch md:size-16" />
      <div className="relative mt-6 flex max-w-[52ch] flex-col gap-4 text-[clamp(0.98rem,1.3vw,1.12rem)] leading-relaxed">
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
