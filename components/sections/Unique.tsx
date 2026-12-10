"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { useScrollMap } from "@/lib/motion";
import { Drips } from "@/components/art/Drips";
import { Halberd } from "@/components/art/Halberd";
import { Sparkle } from "@/components/art/Sparkle";
import { StarField } from "@/components/art/StarField";
import { unique } from "@/data/home";

export function Unique() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const leftX = useScrollMap(scrollYProgress, [0.2, 0.55], ["-60vw", "0vw"]);
  const rightX = useScrollMap(scrollYProgress, [0.2, 0.55], ["60vw", "0vw"]);
  const halberdY = useScrollMap(scrollYProgress, [0.15, 0.55], ["70%", "0%"]);
  const halberdRotate = useScrollMap(
    scrollYProgress,
    [0.15, 0.55, 1],
    [-18, 0, 6],
  );
  const zoom = useScrollMap(scrollYProgress, [0.7, 1], [1, 1.12]);
  const tilt = useScrollMap(scrollYProgress, [0.7, 1], [0, -3]);
  const captionOpacity = useScrollMap(scrollYProgress, [0.5, 0.65], [0, 1]);

  return (
    <section
      ref={ref}
      data-nav="dark"
      className="relative z-10 h-[190svh] bg-electric text-paper"
    >
      <h2 className="sr-only">
        {unique.lead} {unique.tail}
      </h2>
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden">
        <StarField count={34} seed={3} className="text-paper/80" />
        <motion.div
          className="relative flex w-full flex-col items-center justify-center gap-[clamp(0.25rem,1.5vw,1.5rem)] px-(--gutter) lg:flex-row"
          style={{ scale: zoom, rotate: tilt }}
        >
          <motion.span
            aria-hidden
            className="font-display text-[clamp(2rem,5.8vw,7rem)] leading-none font-extrabold whitespace-nowrap uppercase tracking-[-0.03em]"
            style={{ x: leftX }}
          >
            {unique.lead}
          </motion.span>
          <motion.div
            className="relative order-first h-[28svh] shrink-0 lg:order-none lg:h-[clamp(9rem,24vw,22rem)]"
            style={{ y: halberdY, rotate: halberdRotate }}
          >
            <Halberd className="h-full w-auto drop-shadow-[0_0_24px_rgba(255,255,255,0.55)]" />
            <Sparkle className="absolute top-[18%] -right-[30%] size-6 animate-twinkle" />
            <Sparkle className="absolute bottom-[26%] -left-[26%] size-4 animate-twinkle [animation-delay:1.2s]" />
          </motion.div>
          <motion.span
            aria-hidden
            className="font-display text-[clamp(2rem,5.8vw,7rem)] leading-none font-extrabold whitespace-nowrap uppercase tracking-[-0.03em]"
            style={{ x: rightX }}
          >
            {unique.tail}
          </motion.span>
        </motion.div>
        <motion.p
          className="relative mt-[clamp(1.5rem,4vw,3rem)] px-(--gutter) text-center font-magic text-[clamp(1.6rem,3.2vw,2.6rem)]"
          style={{ opacity: captionOpacity }}
        >
          {unique.caption}
        </motion.p>
      </div>
      <div className="absolute inset-x-0 top-full h-48 text-electric">
        <Drips seed={77} count={28} band={2} />
      </div>
    </section>
  );
}
