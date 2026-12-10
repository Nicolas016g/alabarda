"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AMark } from "@/components/art/AMark";
import { StarField } from "@/components/art/StarField";
import { teamSection } from "@/data/home";
import { team, teamImage, type TeamMember } from "@/data/team";
import { TeamProfile } from "./TeamProfile";

const CENTER = 4;
const SLOT_COUNT = 8;
const SWAP_EVERY_MS = 2600;

export function TeamGrid() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const close = useCallback(() => setOpenSlug(null), []);
  const open = team.find((m) => m.slug === openSlug) ?? null;
  const slots = useRotatingSlots(hovering || Boolean(open));

  return (
    <section
      id="equipe"
      data-nav="light"
      className="relative min-h-svh overflow-hidden bg-paper-deep pt-(--header-h) lg:h-svh lg:min-h-[34rem]"
      aria-label={teamSection.title}
    >
      <h1 className="sr-only">{teamSection.title}</h1>
      <div
        className="grid grid-cols-2 lg:h-full lg:grid-cols-3 lg:grid-rows-3"
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
      >
        {Array.from({ length: 9 }, (_, i) =>
          i === CENTER ? (
            <div
              key="center"
              className="relative col-span-2 order-first flex flex-col items-center justify-center gap-3 overflow-hidden bg-electric py-10 text-paper lg:col-span-1 lg:order-none lg:py-0"
            >
              <StarField count={10} seed={23} className="text-paper/70" />
              <AMark className="size-[clamp(2.5rem,6vw,4.5rem)] animate-glitch" />
              <span className="font-display text-[0.62rem] font-semibold uppercase tracking-[0.3em]">
                {teamSection.eyebrow}
              </span>
            </div>
          ) : (
            <Tile
              key={i}
              index={i}
              member={slots[i < CENTER ? i : i - 1]}
              onOpen={setOpenSlug}
            />
          ),
        )}
      </div>

      <AnimatePresence>
        {open && (
          <TeamProfile member={open} onNavigate={setOpenSlug} onClose={close} />
        )}
      </AnimatePresence>
    </section>
  );
}

function useRotatingSlots(paused: boolean) {
  const [slots, setSlots] = useState<TeamMember[]>(() =>
    team.slice(0, SLOT_COUNT),
  );

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let turn = 0;
    const id = window.setInterval(() => {
      turn += 1;
      setSlots((current) => {
        const benched = team.filter((m) => !current.includes(m));
        if (!benched.length) return current;
        const slot = (turn * 5) % SLOT_COUNT;
        const next = [...current];
        next[slot] = benched[turn % benched.length];
        return next;
      });
    }, SWAP_EVERY_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return slots;
}

function Tile({
  member,
  index,
  onOpen,
}: {
  member: TeamMember;
  index: number;
  onOpen: (slug: string) => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(member.slug)}
      data-cursor="Perfil"
      aria-label={`${member.name}, ${member.role}`}
      className="group relative block aspect-[3/4] text-left lg:aspect-auto"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden border-[0.5px] border-ink/10 bg-[radial-gradient(120%_90%_at_50%_30%,#f1ecf6_0%,#cfc6db_100%)]"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)" },
          shown: {
            clipPath: "inset(0% 0% 0% 0%)",
            transition: {
              duration: 1,
              delay: (index % 3) * 0.08 + Math.floor(index / 3) * 0.12,
              ease: [0.76, 0, 0.24, 1],
            },
          },
        }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={member.slug}
            className="absolute inset-0"
            initial={{
              opacity: 0,
              filter: "hue-rotate(90deg) saturate(4)",
              x: 8,
            }}
            animate={{
              opacity: 1,
              filter: "hue-rotate(0deg) saturate(1)",
              x: 0,
            }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.5 }}
          >
            <Image
              src={teamImage(member.slug)}
              alt={member.name}
              width={720}
              height={960}
              sizes="(min-width: 860px) 34vw, 50vw"
              className={`absolute top-[6%] left-1/2 h-[145%] w-auto max-w-none -translate-x-1/2 object-contain grayscale contrast-110 transition-[filter,scale] duration-700 ease-out group-hover:scale-105 sm:h-[160%] lg:h-[190%] ${
                member.slug === "nicolas" ? "brightness-[2.4] opacity-60" : ""
              }`}
            />
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 bg-electric opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-gradient-to-t from-night/90 via-night/55 to-transparent p-3 pt-10 text-paper transition-[opacity,translate] duration-500 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <span className="font-display text-[clamp(0.75rem,1.1vw,0.95rem)] font-bold uppercase leading-tight tracking-[0.04em]">
            {member.name}
          </span>
          <span className="line-clamp-1 text-[0.7rem] text-paper/80">
            {member.role}
          </span>
        </span>
      </motion.div>
    </motion.button>
  );
}
