"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Sparkle } from "@/components/art/Sparkle";
import type { Case } from "@/data/cases";
import { portfolioSection } from "@/data/home";
import { lockScroll } from "@/lib/lenis";

const labels = portfolioSection.modal;

export function CaseModal({
  item,
  onClose,
}: {
  item: Case & { cover: NonNullable<Case["cover"]> };
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      previous?.focus();
    };
  }, [onClose]);

  const facts = [
    { label: labels.segment, value: item.segment },
    { label: labels.city, value: item.city },
    { label: labels.services, value: item.services?.join(" · ") },
  ].filter((f) => f.value);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      className="fixed inset-0 z-[120] text-paper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div
        aria-hidden
        className="absolute inset-0 overflow-hidden bg-night"
        onClick={onClose}
      >
        <Image
          src={item.cover.src}
          alt=""
          fill
          sizes="100vw"
          className="scale-125 object-cover opacity-70 blur-3xl saturate-150"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/60 via-night/40 to-night/90" />
      </div>

      <div
        data-lenis-prevent
        className="relative h-full overflow-y-auto overscroll-contain"
      >
        <div className="mx-auto grid min-h-full w-(--shell) grid-cols-1 gap-[clamp(2rem,4vw,4rem)] pt-[calc(var(--header-h)+1.5rem)] pb-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-[calc(var(--header-h)+1.5rem)]">
          <motion.div
            className="relative self-start lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]"
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative overflow-hidden border border-paper/30 p-2">
              <Image
                src={item.cover.src}
                alt={item.cover.alt}
                width={item.cover.width}
                height={item.cover.height}
                unoptimized
                className="h-auto max-h-[72svh] w-full object-contain"
              />
            </div>
            <Sparkle className="absolute -top-3 -right-2 size-8 text-paper sm:-top-4 sm:-right-4" />
          </motion.div>

          <motion.div
            className="flex flex-col gap-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              {item.descriptor && (
                <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-paper/70">
                  [ {item.descriptor} ]
                </span>
              )}
              <h2
                id="case-title"
                className="mt-3 text-[clamp(2.4rem,6vw,5rem)] uppercase"
              >
                {item.name}
              </h2>
              {item.summary && (
                <p className="mt-4 font-magic text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">
                  {item.summary}
                </p>
              )}
            </div>

            {facts.length > 0 && (
              <dl className="grid gap-4 border-y border-paper/20 py-5 sm:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="font-display text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-paper/60">
                      {f.label}
                    </dt>
                    <dd className="mt-1 text-[0.92rem]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {item.intro && (
              <p className="text-[1.02rem] leading-relaxed text-paper/85">
                {item.intro}
              </p>
            )}

            {item.blocks?.map((b) => (
              <div key={b.title} className="border-l border-paper/30 pl-5">
                <h3 className="text-[1.15rem] uppercase">{b.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-paper/80">
                  {b.text}
                </p>
              </div>
            ))}

            {item.gallery && item.gallery.length > 0 && (
              <div>
                <span className="font-display text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-paper/60">
                  {labels.gallery}
                </span>
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {item.gallery.map((g) => (
                    <li key={g.src} className="overflow-hidden bg-paper/5">
                      <Image
                        src={g.src}
                        alt={g.alt}
                        width={g.width}
                        height={g.height}
                        unoptimized
                        className="h-auto w-full transition-transform duration-700 hover:scale-105"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="group fixed top-[calc(var(--header-h)/2)] right-(--gutter) z-10 -translate-y-1/2 bg-paper px-4 py-2.5 font-display text-[0.7rem] font-bold uppercase tracking-[0.24em] text-electric"
      >
        [ {labels.close} ✕ ]
      </button>
    </motion.div>
  );
}
