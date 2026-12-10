"use client";

import { motion } from "motion/react";
import { Drips } from "@/components/art/Drips";
import { Halberd } from "@/components/art/Halberd";
import { Sparkle } from "@/components/art/Sparkle";
import { StarField } from "@/components/art/StarField";
import { CtaLink } from "@/components/ui/CtaLink";
import { finalCta } from "@/data/home";

export function FinalCta() {
  return (
    <section
      data-nav="dark"
      className="relative overflow-hidden bg-electric pt-[clamp(11rem,20vw,16rem)] pb-[clamp(4rem,8vw,6rem)] text-paper"
    >
      <div className="text-paper">
        <Drips seed={123} count={30} band={4} />
      </div>
      <StarField count={24} seed={57} className="text-paper/70" />
      <div className="relative mx-auto flex w-(--shell) flex-col items-center text-center">
        <motion.h2
          className="relative mt-5 text-[clamp(3rem,10vw,8.5rem)] uppercase leading-[1.02] sm:leading-[0.88]"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="block">{finalCta.top}</span>
          <span className="relative block">
            <span className="absolute top-1/2 left-[-0.2em] -translate-y-[62%] -rotate-6 font-magic text-[0.62em] font-normal normal-case tracking-normal text-paper/95 max-sm:static max-sm:my-1.5 max-sm:block max-sm:translate-y-0 max-sm:rotate-0">
              {finalCta.script}
            </span>
            <span className="sm:pl-[1.8em]">{finalCta.bottom}</span>
          </span>
        </motion.h2>
        <p className="mt-7 max-w-[44ch] text-[0.95rem] text-paper/85 sm:mt-8 sm:text-base">{finalCta.text}</p>
        <div className="mt-8">
          <CtaLink href={finalCta.cta.href}>{finalCta.cta.label}</CtaLink>
        </div>
        <div className="relative mt-14 h-40">
          <Halberd className="h-full w-auto drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]" />
          <Sparkle className="absolute top-4 -left-8 size-5 animate-twinkle" />
          <Sparkle className="absolute top-16 -right-9 size-7 animate-twinkle [animation-delay:0.8s]" />
        </div>
      </div>
    </section>
  );
}
