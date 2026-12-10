"use client";

import { motion } from "motion/react";
import { Drips } from "@/components/art/Drips";
import { Flourish } from "@/components/art/Flourish";
import { CtaLink } from "@/components/ui/CtaLink";
import { noTwo } from "@/data/home";

export function NoTwo({ spill = true }: { spill?: boolean }) {
  return (
    <section
      data-nav="dark"
      className="relative z-10 bg-night pt-[clamp(3rem,7vw,6rem)] pb-[clamp(4rem,9vw,7rem)] text-paper"
    >
      <div className="mx-auto flex w-(--shell-wide) items-center justify-center gap-[clamp(0.5rem,3vw,3rem)]">
        <Flourish
          seed={21}
          className="hidden w-[clamp(8rem,22vw,20rem)] shrink text-electric lg:block"
        />
        <div className="flex flex-col items-center text-center">
          <h2 className="text-[clamp(1.9rem,4.4vw,3.8rem)] leading-[1.02]">
            {noTwo.lines.map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.75,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.span>
            ))}
          </h2>
          <div className="mt-8">
            <CtaLink href={noTwo.cta.href}>{noTwo.cta.label}</CtaLink>
          </div>
        </div>
        <Flourish
          seed={34}
          flip
          className="hidden w-[clamp(8rem,22vw,20rem)] shrink text-electric lg:block"
        />
      </div>
      {spill && (
        <div className="absolute inset-x-0 top-full h-44 text-night">
          <Drips seed={91} count={26} band={2} />
        </div>
      )}
    </section>
  );
}
