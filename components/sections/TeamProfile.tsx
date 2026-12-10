"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkle } from "@/components/art/Sparkle";
import { StarField } from "@/components/art/StarField";
import { teamSection } from "@/data/home";
import { team, teamImage, type TeamMember } from "@/data/team";
import { lockScroll } from "@/lib/lenis";

const labels = teamSection.profile;
const EASE = [0.22, 1, 0.36, 1] as const;

export function TeamProfile({
  member,
  onNavigate,
  onClose,
}: {
  member: TeamMember;
  onNavigate: (slug: string) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const index = team.findIndex((m) => m.slug === member.slug);
  const previous = team[(index - 1 + team.length) % team.length];
  const next = team[(index + 1) % team.length];

  useEffect(() => {
    const focused = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();
    return () => {
      lockScroll(false);
      focused?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate(previous.slug);
      if (e.key === "ArrowRight") onNavigate(next.slug);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNavigate, previous.slug, next.slug]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-name"
      className="fixed inset-0 z-[120] bg-night text-paper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div
        aria-hidden
        className="absolute inset-0 overflow-hidden"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_20%_40%,rgba(90,45,242,0.45),transparent_70%)]" />
        <StarField count={28} seed={37} className="text-paper/50" />
      </div>

      <div
        data-lenis-prevent
        className="relative h-full overflow-y-auto overscroll-contain"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={member.slug}
            className="mx-auto grid min-h-full w-(--shell) grid-cols-1 items-center gap-[clamp(2rem,5vw,5rem)] pt-[calc(var(--header-h)+1.5rem)] pb-24 sm:pb-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:py-[calc(var(--header-h)+1.5rem)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.figure
              className="relative mx-auto w-full max-w-[26rem] self-start lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-center"
              initial={{ opacity: 0, y: 40, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.05, ease: EASE }}
            >
              <div className="relative border border-paper/30 p-2">
                <div className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(120%_90%_at_50%_30%,#f1ecf6_0%,#cfc6db_100%)]">
                  <Image
                    src={teamImage(member.slug)}
                    alt={member.name}
                    width={720}
                    height={960}
                    sizes="(min-width: 860px) 30vw, 90vw"
                    className={`absolute top-[4%] left-1/2 h-[150%] w-auto max-w-none -translate-x-1/2 object-contain contrast-105 ${
                      member.slug === "nicolas"
                        ? "brightness-[2.4] opacity-60 grayscale"
                        : ""
                    }`}
                  />
                </div>
              </div>
              <Sparkle className="absolute -top-3 -right-2 size-8 text-paper sm:-top-4 sm:-right-4" />
              <figcaption className="mt-3 flex justify-between font-display text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-paper/60">
                <span>{teamSection.eyebrow}</span>
                <span>
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(team.length).padStart(2, "0")}
                </span>
              </figcaption>
            </motion.figure>

            <motion.div
              className="flex flex-col gap-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
            >
              <div>
                <h2
                  id="profile-name"
                  className="text-[clamp(2.4rem,6vw,5rem)] uppercase leading-[0.95]"
                >
                  {member.name}
                </h2>
                <p className="mt-3 font-magic text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">
                  {member.role}
                </p>
              </div>

              {member.since && (
                <dl className="border-y border-paper/20 py-5">
                  <dt className="font-display text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-paper/60">
                    {labels.since}
                  </dt>
                  <dd className="mt-1 text-[0.92rem]">{member.since}</dd>
                </dl>
              )}

              {member.bio && member.bio.length > 0 && (
                <div className="border-l border-paper/30 pl-5">
                  <h3 className="text-[1.15rem] uppercase">{labels.bio}</h3>
                  {member.bio.map((p) => (
                    <p
                      key={p}
                      className="mt-3 text-[1rem] leading-relaxed text-paper/85"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              )}

              {member.skills && member.skills.length > 0 && (
                <div>
                  <h3 className="font-display text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-paper/60">
                    {labels.skills}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {member.skills.map((s) => (
                      <li
                        key={s}
                        className="border border-paper/30 px-3 py-1.5 text-[0.8rem]"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <nav className="mt-2 grid grid-cols-2 gap-3 border-t border-paper/20 pt-6">
                <StepButton
                  direction="previous"
                  member={previous}
                  onClick={() => onNavigate(previous.slug)}
                />
                <StepButton
                  direction="next"
                  member={next}
                  onClick={() => onNavigate(next.slug)}
                />
              </nav>
            </motion.div>
          </motion.article>
        </AnimatePresence>
      </div>

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="fixed top-[calc(var(--header-h)/2)] right-(--gutter) z-10 -translate-y-1/2 bg-paper px-4 py-2.5 font-display text-[0.7rem] font-bold uppercase tracking-[0.24em] text-electric"
      >
        [ {labels.close} ✕ ]
      </button>
    </motion.div>
  );
}

function StepButton({
  direction,
  member,
  onClick,
}: {
  direction: "previous" | "next";
  member: TeamMember;
  onClick: () => void;
}) {
  const isNext = direction === "next";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex min-w-0 flex-col gap-1 ${isNext ? "items-end text-right" : "items-start text-left"}`}
    >
      <span className="font-display text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-paper/60">
        {isNext ? `${labels.next} →` : `← ${labels.previous}`}
      </span>
      <span className="font-display text-[clamp(0.8rem,1.4vw,1rem)] font-bold uppercase tracking-[0.04em] underline decoration-paper/30 underline-offset-8 transition-[text-decoration-color] group-hover:decoration-paper">
        {member.name}
      </span>
    </button>
  );
}
