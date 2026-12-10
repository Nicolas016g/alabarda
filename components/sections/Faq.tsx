"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkle } from "@/components/art/Sparkle";
import { CtaLink } from "@/components/ui/CtaLink";
import { OrnateTitle } from "@/components/ui/OrnateTitle";
import { faq } from "@/data/home";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section
      id="perguntas"
      data-nav="light"
      className="relative bg-paper pt-[clamp(5rem,10vw,8rem)] pb-[clamp(5rem,12vw,10rem)] text-electric"
    >
      <header className="mx-auto flex w-(--shell) flex-col items-center text-center">
        <OrnateTitle
          initial={faq.titleInitial}
          rest={faq.titleRest}
          className="w-full"
          seed={27}
        />
      </header>

      <div className="mx-auto mt-[clamp(3rem,6vw,5rem)] grid w-(--shell) gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <aside className="relative flex flex-col items-start lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <Sparkle className="absolute -top-6 right-[12%] size-16 text-electric/20 animate-twinkle" />
          <p className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-extrabold uppercase leading-none text-ink">
            {faq.asideLead}
            <span className="block font-magic text-[1.5em] font-normal normal-case leading-[0.9] text-electric">
              {faq.asideAccent}
            </span>
          </p>
          <p className="mt-4 max-w-[34ch] text-[0.95rem] text-ink/70">
            {faq.asideText}
          </p>
          <div className="mt-6">
            <CtaLink href={faq.asideCta.href} surface="light">
              {faq.asideCta.label}
            </CtaLink>
          </div>
        </aside>

        <ol className="border-t border-electric/25">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-${i}`;
            return (
              <li key={item.q} className="border-b border-electric/25">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group -mx-2 flex w-[calc(100%+1rem)] items-center gap-3 rounded-sm px-2 py-5 text-left transition-colors duration-200 hover:bg-electric/[0.03] sm:gap-5 md:py-6"
                  >
                    <span className="font-display text-[0.72rem] font-semibold text-electric/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-display text-[clamp(1rem,1.6vw,1.25rem)] font-bold text-ink transition-colors duration-200 group-hover:text-electric">
                      {item.q}
                    </span>
                    <span
                      aria-hidden
                      className={`relative size-5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "rotate-[135deg]" : ""}`}
                    >
                      <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-electric" />
                      <span className="absolute top-0 left-1/2 h-full w-[1.5px] -translate-x-1/2 bg-electric" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-6 pl-7 text-[0.95rem] leading-relaxed text-ink/75 sm:pl-10">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
