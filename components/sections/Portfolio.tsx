"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Drips } from "@/components/art/Drips";
import { StarField } from "@/components/art/StarField";
import { OrnateTitle } from "@/components/ui/OrnateTitle";
import { cases, type Case } from "@/data/cases";
import { portfolioSection } from "@/data/home";
import { CaseModal } from "./CaseModal";

type CoveredCase = Case & { cover: NonNullable<Case["cover"]> };

const covered = cases.filter((c): c is CoveredCase => Boolean(c.cover));
const featured = portfolioSection.featured
  .map((slug) => covered.find((c) => c.slug === slug))
  .filter((c): c is CoveredCase => Boolean(c));
const rest = covered.filter((c) => !portfolioSection.featured.includes(c.slug));

export function Portfolio({ full = false }: { full?: boolean }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const close = useCallback(() => setOpenSlug(null), []);
  const open = covered.find((c) => c.slug === openSlug) ?? null;
  const list = full ? [...featured, ...rest] : featured;

  return (
    <section
      data-nav="dark"
      className={`relative overflow-hidden bg-night pb-[clamp(4rem,8vw,6rem)] text-paper ${
        full
          ? "pt-[calc(var(--header-h)+clamp(2.5rem,6vw,4.5rem))]"
          : "pt-[clamp(9rem,16vw,12rem)]"
      }`}
    >
      {!full && <Drips seed={5} count={24} className="z-10 text-electric" />}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[70svh] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(90,45,242,0.35),transparent_70%)]"
      />
      <StarField count={40} seed={71} className="h-[60svh] text-paper/50" />

      <header className="relative mx-auto flex w-(--shell) flex-col items-center text-center">
        <OrnateTitle
          initial={portfolioSection.titleInitial}
          rest={portfolioSection.titleRest}
          as={full ? "h1" : "h2"}
          className="w-full text-paper"
          seed={9}
        />
      </header>

      <ul className="relative mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-2 gap-1.5 px-1.5 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence initial={false}>
          {list.map((c, i) => (
            <motion.li
              key={c.slug}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: (i % 4) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <LogoTile item={c} onOpen={() => setOpenSlug(c.slug)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {!full && (
        <div className="relative mt-[clamp(2.5rem,5vw,4rem)] flex justify-center">
          <Link
            href="/portfolio"
            className="group font-display text-[0.75rem] font-semibold uppercase tracking-[0.26em] text-paper"
          >
            <span className="inline-block transition-transform group-hover:-translate-x-1">
              [
            </span>
            <span className="mx-2 underline decoration-paper/30 underline-offset-8 transition-[text-decoration-color] group-hover:decoration-paper">
              {`${portfolioSection.more} (${covered.length})`}
            </span>
            <span className="inline-block transition-transform group-hover:translate-x-1">
              ]
            </span>
          </Link>
        </div>
      )}

      <AnimatePresence>
        {open && <CaseModal item={open} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}

function LogoTile({ item, onOpen }: { item: CoveredCase; onOpen: () => void }) {
  const override = portfolioSection.tileLogos[item.slug];
  const logo = override?.src ?? item.logo;
  const keepColors = override?.keepColors ?? false;

  return (
    <button
      type="button"
      onClick={onOpen}
      data-cursor="Ver"
      aria-label={`${portfolioSection.open}: ${item.name}`}
      className="group relative block aspect-square w-full overflow-hidden bg-night-soft text-left active:scale-[0.99] transition-transform duration-200"
    >
      <Image
        src={item.cover.src}
        alt=""
        fill
        quality={90}
        sizes="(min-width: 860px) 25vw, (min-width: 640px) 33vw, 50vw"
        className="scale-105 object-cover brightness-[0.28] saturate-[0.75] blur-[1.5px] transition-[scale,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:brightness-[0.58] group-hover:saturate-100 group-hover:blur-0"
      />
      <div className="absolute inset-0 bg-electric/25 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute inset-0 flex items-center justify-center p-[14%] transition-transform duration-700 ease-out group-hover:-translate-y-[6%] group-hover:scale-[1.04]">
        {logo ? (
          <div className="relative h-[46%] w-full">
            <Image
              src={logo}
              alt={`Logo ${item.name}`}
              fill
              sizes="(min-width: 860px) 18vw, 36vw"
              className={`object-contain drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] ${
                keepColors ? "" : "brightness-0 invert"
              }`}
            />
          </div>
        ) : (
          <span className="text-center font-display text-[clamp(1.2rem,2.4vw,2.2rem)] leading-[0.95] font-extrabold uppercase tracking-[-0.01em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.5)]">
            {item.name}
          </span>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-3 p-4 opacity-0 transition-[opacity,translate] duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 max-lg:hidden">
        <span className="min-w-0 truncate text-[0.78rem] text-paper/80">
          {item.segment}
        </span>
        <span className="shrink-0 font-display text-[0.66rem] font-semibold uppercase tracking-[0.22em]">
          [ {portfolioSection.open} ]
        </span>
      </div>
      <span className="pointer-events-none absolute inset-3 border border-paper/0 transition-[inset,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:inset-2 group-hover:border-paper/45" />
    </button>
  );
}
