import { Sparkle } from "@/components/art/Sparkle";
import { marquee } from "@/data/home";

function Band({
  words,
  className,
  reverse = false,
}: {
  words: string[];
  className: string;
  reverse?: boolean;
}) {
  const run = [...words, ...words, ...words];
  return (
    <div
      className={`relative -mx-[10vw] w-[120vw] overflow-hidden py-3 md:py-4 ${className}`}
    >
      <div
        className={`flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {run.map((w, i) => (
              <li
                key={`${w}-${i}`}
                className="flex items-center gap-6 pr-6 font-display text-[clamp(1.2rem,2.6vw,2.2rem)] font-extrabold whitespace-nowrap uppercase tracking-[-0.01em]"
              >
                {w}
                <Sparkle className="size-[0.7em]" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <section
      data-nav="dark"
      aria-label="Frentes da Alabarda"
      className="relative overflow-hidden bg-night py-[clamp(3rem,7vw,6rem)]"
    >
      <div className="relative z-10 -rotate-[3.5deg]">
        <Band
          words={marquee.primary}
          className="bg-electric text-paper shadow-[0_10px_40px_rgba(90,45,242,0.5)]"
        />
      </div>
      <div className="relative -mt-4 rotate-[2.5deg] md:-mt-6">
        <Band
          words={marquee.secondary}
          reverse
          className="bg-paper text-electric"
        />
      </div>
    </section>
  );
}
