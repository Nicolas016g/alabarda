"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkle } from "@/components/art/Sparkle";
import { StarField } from "@/components/art/StarField";
import { CtaLink } from "@/components/ui/CtaLink";
import { models } from "@/data/models";

const CX = 200;
const CY = 200;
const R = 104;
const GAP = 16;
const N = models.recurring.steps.length;
const TIP_W = 244;
const PAD = 12;

const polar = (angle: number, r: number): [number, number] => {
  const rad = (angle * Math.PI) / 180;
  return [CX + r * Math.sin(rad), CY - r * Math.cos(rad)];
};

const arcs = models.recurring.steps.map((step, i) => {
  const start = i * (360 / N) + GAP / 2;
  const end = (i + 1) * (360 / N) - GAP / 2;
  const [sx, sy] = polar(start, R);
  const [ex, ey] = polar(end, R);
  const [lx, ly] = polar((start + end) / 2, R + 56);
  return {
    ...step,
    i,
    d: `M ${sx} ${sy} A ${R} ${R} 0 0 1 ${ex} ${ey}`,
    ex,
    ey,
    end,
    left: (lx / 400) * 100,
    top: (ly / 400) * 100,
  };
});

type TipPos = { x: number; y: number; below: boolean };
type Active = { i: number; pos: TipPos } | null;

function anchor(box: HTMLElement | null, node: HTMLElement): TipPos | null {
  if (!box) return null;
  const r = box.getBoundingClientRect();
  const n = node.getBoundingClientRect();
  const half = Math.min(TIP_W, r.width - 2 * PAD) / 2;
  const center = n.left + n.width / 2 - r.left;
  const below = n.top + n.height / 2 - r.top < r.height / 2;
  return {
    x: Math.max(PAD + half, Math.min(r.width - PAD - half, center)),
    y: below ? n.bottom - r.top + 10 : n.top - r.top - 10,
    below,
  };
}

function useSteps() {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Active>(null);
  const show = (i: number, node: HTMLElement) => {
    const pos = anchor(box.current, node);
    if (pos) setActive({ i, pos });
  };
  const toggle = (i: number, node: HTMLElement) => {
    setActive((current) => {
      if (current?.i === i) return null;
      const pos = anchor(box.current, node);
      return pos ? { i, pos } : null;
    });
  };
  const hide = () => setActive(null);
  return { box, active, show, toggle, hide };
}

const PANEL =
  "relative flex flex-col gap-[clamp(1.4rem,3vh,2.25rem)] overflow-hidden rounded-[12px] border border-[#a996ff]/35 bg-night-soft/70 p-[clamp(1.4rem,2.6vw,2.25rem)] shadow-[0_20px_60px_-30px_rgba(90,45,242,0.9)]";

const LABEL =
  "font-display text-[0.62rem] font-semibold uppercase tracking-[0.26em]";

const HINT = `${LABEL} text-paper/50`;

export function Models() {
  const { recurring, project } = models;
  const {
    box: ringBox,
    active: ringActive,
    show: showRing,
    toggle: toggleRing,
    hide: hideRing,
  } = useSteps();
  const {
    box: lineBox,
    active: lineActive,
    show: showLine,
    toggle: toggleLine,
    hide: hideLine,
  } = useSteps();

  return (
    <section
      data-nav="dark"
      className="relative overflow-hidden bg-night pt-[clamp(4rem,8vw,6rem)] pb-[clamp(5rem,10vw,8rem)] text-paper [--accent:var(--color-lilac)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(169,150,255,0.5),transparent)]"
      />
      <StarField count={26} seed={61} className="text-paper/40" />

      <div className="relative mx-auto flex w-(--shell-wide) flex-col gap-[clamp(1.75rem,4vh,3rem)]">
        <header className="flex flex-col items-center gap-5 text-center">
          <span className={`${LABEL} text-(--accent)`}>
            [ {models.eyebrow} ]
          </span>
          <h2 className="max-w-[18ch] text-[clamp(2rem,5.6vw,4.4rem)] uppercase leading-[0.95]">
            {models.titleLead}{" "}
            <span className="font-magic text-[1.3em] font-normal normal-case tracking-normal text-(--accent)">
              {models.titleAccent}
            </span>{" "}
            {models.titleTail}
          </h2>
          <p className="max-w-[58ch] text-[clamp(0.95rem,1.2vw,1.05rem)] leading-relaxed text-paper/70">
            {models.intro}
          </p>
        </header>

        <div className="flex justify-end border-t border-paper/15 pt-3">
          <span className={`${HINT} hover-none:hidden`} aria-hidden>
            ↳ {models.hint}
          </span>
          <span className={`${HINT} hidden hover-none:inline`} aria-hidden>
            ↳ {models.hintTouch}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-[clamp(0.9rem,1.8vw,1.5rem)] lg:grid-cols-2">
          <article className={PANEL}>
            <PanelHead
              index={recurring.index}
              badge={recurring.badge}
              kicker={recurring.kicker}
              title={recurring.title}
              tagline={recurring.tagline}
            />

            <div
              ref={ringBox}
              onMouseLeave={hideRing}
              className="relative mx-auto mt-auto aspect-square w-[min(100%,380px)]"
            >
              <svg
                viewBox="0 0 400 400"
                fill="none"
                aria-hidden
                className="size-full overflow-visible"
              >
                <defs>
                  <linearGradient id="models-ring" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="var(--color-purple-light)" />
                    <stop offset="40%" stopColor="var(--color-blue)" />
                    <stop offset="80%" stopColor="var(--color-pink)" />
                    <stop offset="100%" stopColor="var(--color-purple-light)" />
                  </linearGradient>
                </defs>
                <circle
                  cx={CX}
                  cy={CY}
                  r={R + 4}
                  stroke="rgba(244,240,248,0.18)"
                  strokeWidth="1"
                  strokeDasharray="2 10"
                  className="origin-center animate-spin-slow motion-reduce:animate-none"
                />
                {arcs.map((a) => {
                  const on = ringActive?.i === a.i;
                  return (
                    <g key={a.i}>
                      <path
                        d={a.d}
                        strokeLinecap="round"
                        strokeWidth={4}
                        className={`transition-[stroke] duration-300 ${on ? "stroke-transparent" : "stroke-paper/20"}`}
                      />
                      <path
                        d={a.d}
                        stroke="url(#models-ring)"
                        strokeLinecap="round"
                        strokeWidth={7}
                        className={`transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
                      />
                      <path
                        d={`M ${a.ex} ${a.ey} L ${a.ex - 15} ${a.ey - 7.5} L ${a.ex - 15} ${a.ey + 7.5} Z`}
                        transform={`rotate(${a.end} ${a.ex} ${a.ey})`}
                        className={`transition-[fill] duration-300 ${on ? "fill-lilac" : "fill-paper/25"}`}
                      />
                    </g>
                  );
                })}
              </svg>

              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 m-auto flex size-[38%] flex-col items-center justify-center gap-1 text-center"
              >
                <Sparkle className="absolute -top-1 right-[18%] size-4 text-paper/60 animate-twinkle" />
                <span className="font-display text-[clamp(1.6rem,4vw,2.6rem)] font-bold leading-none text-(--accent)">
                  {recurring.badge}
                </span>
                <span className={`${LABEL} text-[0.55rem] text-paper/50`}>
                  {recurring.caption}
                </span>
              </div>

              {arcs.map((a) => {
                const on = ringActive?.i === a.i;
                return (
                  <button
                    key={a.i}
                    type="button"
                    style={{ left: `${a.left}%`, top: `${a.top}%` }}
                    onMouseEnter={(e) => showRing(a.i, e.currentTarget)}
                    onFocus={(e) => showRing(a.i, e.currentTarget)}
                    onClick={(e) => toggleRing(a.i, e.currentTarget)}
                    onBlur={hideRing}
                    aria-label={`${a.title}: ${a.desc}`}
                    className={`absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-0.5 px-2 py-1 leading-[1.1] transition-transform duration-300 ${on ? "scale-105" : ""}`}
                  >
                    <span className={`${LABEL} text-[0.58rem] text-(--accent)`}>
                      {a.num}
                    </span>
                    <span
                      className={`font-display text-[clamp(0.72rem,0.95vw,0.82rem)] font-bold uppercase tracking-[0.08em] whitespace-nowrap transition-colors duration-300 ${on ? "text-paper" : "text-paper/55"}`}
                    >
                      {a.title}
                    </span>
                  </button>
                );
              })}

              <AnimatePresence>
                {ringActive && (
                  <Tip
                    key={ringActive.i}
                    pos={ringActive.pos}
                    eyebrow={`${recurring.stepLabel} ${recurring.steps[ringActive.i].num}`}
                    title={recurring.steps[ringActive.i].title}
                    desc={recurring.steps[ringActive.i].desc}
                  />
                )}
              </AnimatePresence>
            </div>
          </article>

          <article className={PANEL}>
            <PanelHead
              index={project.index}
              badge={project.badge}
              kicker={project.kicker}
              title={project.title}
              tagline={project.tagline}
            />

            <div
              ref={lineBox}
              onMouseLeave={hideLine}
              className="relative mt-auto flex flex-col justify-center gap-[clamp(1.5rem,4vh,2.5rem)] py-6 lg:min-h-[min(340px,52vw)] lg:py-0"
            >
              <div className="relative w-full">
                <span
                  aria-hidden
                  className="absolute top-[21px] left-0 size-[13px] -translate-y-1/2 rounded-full bg-lilac shadow-[0_0_0_4px_rgba(233,222,239,0.1)]"
                />
                <span
                  aria-hidden
                  className="absolute top-[21px] right-[22px] left-[7px] h-0.5 -translate-y-1/2 bg-lilac/25"
                />
                <span
                  aria-hidden
                  className="absolute top-[21px] right-0 size-0 -translate-y-1/2 border-y-8 border-l-[14px] border-y-transparent border-l-(--accent)"
                />

                <div className="relative grid grid-cols-3">
                  {project.steps.map((s, i) => {
                    const on = lineActive?.i === i;
                    return (
                      <button
                        key={s.phase}
                        type="button"
                        onMouseEnter={(e) => showLine(i, e.currentTarget)}
                        onFocus={(e) => showLine(i, e.currentTarget)}
                        onClick={(e) => toggleLine(i, e.currentTarget)}
                        onBlur={hideLine}
                        aria-label={`${s.phase}, ${s.title}: ${s.desc}`}
                        className="relative flex flex-col items-center gap-1 px-1 pt-12 text-center"
                      >
                        <span
                          aria-hidden
                          className={`absolute top-[21px] left-1/2 size-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-[scale,background-color,border-color] duration-300 ${on ? "scale-[1.35] border-(--accent) bg-(--accent)" : "border-lilac/45 bg-night-soft"}`}
                        />
                        <span
                          className={`${LABEL} text-[0.58rem] text-(--accent)`}
                        >
                          {s.phase}
                        </span>
                        <span
                          className={`font-display text-[clamp(0.7rem,1vw,0.9rem)] font-bold uppercase tracking-[0.08em] transition-colors duration-300 ${on ? "text-paper" : "text-paper/55"}`}
                        >
                          {s.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <span
                aria-hidden
                className={`${LABEL} self-end text-[0.55rem] text-paper/50`}
              >
                {project.caption}
              </span>

              <AnimatePresence>
                {lineActive && (
                  <Tip
                    key={lineActive.i}
                    pos={lineActive.pos}
                    eyebrow={project.steps[lineActive.i].phase}
                    title={project.steps[lineActive.i].title}
                    desc={project.steps[lineActive.i].desc}
                  />
                )}
              </AnimatePresence>
            </div>
          </article>
        </div>

        <div className="flex flex-col items-center gap-5 pt-4 text-center">
          <p className="font-display text-[clamp(1.2rem,2.2vw,1.8rem)] font-extrabold uppercase">
            {models.cta.lead}
          </p>
          <CtaLink href={models.cta.href}>{models.cta.label}</CtaLink>
        </div>
      </div>
    </section>
  );
}

function PanelHead({
  index,
  badge,
  kicker,
  title,
  tagline,
}: {
  index: string;
  badge: string;
  kicker: string;
  title: string;
  tagline: string;
}) {
  return (
    <>
      <span
        aria-hidden
        className={`${LABEL} absolute top-[clamp(1.4rem,2.6vw,2.25rem)] right-[clamp(1.4rem,2.6vw,2.25rem)] text-paper/45`}
      >
        {index}
      </span>
      <div className="flex flex-col gap-2 pr-16 sm:pr-20">
        <span
          className={`${LABEL} inline-flex items-center gap-2 text-paper/60`}
        >
          <span
            aria-hidden
            className="text-[1.15rem] leading-none text-(--accent)"
          >
            {badge}
          </span>
          {kicker}
        </span>
        <h3 className="text-[clamp(1.5rem,2.8vw,2.3rem)] uppercase leading-[0.96]">
          {title}
        </h3>
        <p className="max-w-[40ch] text-[clamp(0.9rem,1.15vw,1rem)] leading-[1.55] text-paper/70">
          {tagline}
        </p>
      </div>
    </>
  );
}

function Tip({
  pos,
  eyebrow,
  title,
  desc,
}: {
  pos: TipPos;
  eyebrow: string;
  title: string;
  desc: string;
}) {
  return (
    <div
      className="pointer-events-none absolute z-[5]"
      style={{
        left: pos.x,
        top: pos.y,
        transform: `translate(-50%, ${pos.below ? "0%" : "-100%"})`,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: pos.below ? -6 : 6, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-max max-w-[244px] flex-col gap-1 rounded-[8px] bg-lilac px-4 py-3 text-ink shadow-[0_18px_44px_rgba(0,0,0,0.5)]"
      >
        <span className={`${LABEL} text-[0.56rem] text-electric`}>
          {eyebrow}
        </span>
        <strong className="font-display text-[0.88rem] font-bold uppercase tracking-[0.08em]">
          {title}
        </strong>
        <span className="text-[0.8rem] leading-[1.45] text-ink/70">{desc}</span>
      </motion.div>
    </div>
  );
}
