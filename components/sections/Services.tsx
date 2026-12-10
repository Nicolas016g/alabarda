"use client";

import { useRef, useState } from "react";
import { Halberd } from "@/components/art/Halberd";
import { ServiceIcon } from "@/components/art/ServiceIcon";
import { Sparkle } from "@/components/art/Sparkle";
import { StarField } from "@/components/art/StarField";
import { servicesSection, type ServiceCard } from "@/data/home";

export function Services() {
  return (
    <section
      id="servicos"
      data-nav="dark"
      className="relative overflow-hidden bg-night pt-[calc(var(--header-h)+1.5rem)] lg:pt-[calc(var(--header-h)+0.5rem)] pb-[clamp(4rem,8vw,6rem)] text-paper"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_58%,rgba(90,45,242,0.55),transparent_72%)]"
      />
      <StarField count={30} seed={19} className="text-paper/50" />

      <div
        aria-hidden
        className="absolute top-[max(14%,8rem)] left-[clamp(0.75rem,3vw,4.5rem)] hidden h-[min(72svh,46rem)] xl:block"
      >
        <Halberd className="h-full w-auto -scale-x-100 text-paper drop-shadow-[0_0_28px_rgba(160,140,255,0.8)]" />
      </div>
      <div
        aria-hidden
        className="absolute top-[max(14%,8rem)] right-[clamp(0.75rem,3vw,4.5rem)] hidden h-[min(72svh,46rem)] xl:block"
      >
        <Halberd className="h-full w-auto text-paper drop-shadow-[0_0_28px_rgba(160,140,255,0.8)]" />
      </div>

      <header className="relative flex flex-col items-center px-(--gutter) text-center">
        <h1 className="font-magic text-[clamp(3rem,7vw,5.6rem)] leading-[0.95] font-normal tracking-normal">
          {servicesSection.title}
        </h1>
        <p className="mt-2 text-[0.8rem] text-paper/60">
          <span className="hover-none:hidden">{servicesSection.hint}</span>
          <span className="hidden hover-none:inline">
            {servicesSection.hintTouch}
          </span>
        </p>
      </header>

      <ul className="relative mx-auto mt-6 grid w-(--shell) max-w-[19rem] grid-cols-1 justify-center gap-6 xs:max-w-[36rem] xs:grid-cols-2 xs:gap-5 lg:w-fit lg:max-w-none lg:grid-cols-[repeat(3,auto)] lg:gap-x-[clamp(1rem,2vw,2rem)] lg:gap-y-4">
        {servicesSection.cards.map((card) => (
          <li
            key={card.title}
            className="aspect-[5/8] lg:h-[clamp(19rem,calc((100svh-var(--header-h)-9rem)/2),24rem)]"
          >
            <TarotCard card={card} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function TarotCard({ card }: { card: ServiceCard }) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - py) * 16}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 20}deg`);
    el.style.setProperty("--px", `${px * 100}%`);
    el.style.setProperty("--py", `${py * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="size-full [perspective:1100px]">
      <button
        ref={ref}
        type="button"
        onClick={() => setFlipped((v) => !v)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        data-cursor={flipped ? "Voltar" : "Virar"}
        aria-pressed={flipped}
        aria-label={`${card.title}: ${flipped ? servicesSection.backLabel : servicesSection.flipLabel}`}
        className="group relative block size-full text-left transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d] active:scale-[0.985]"
      >
        <div
          className="relative size-full transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] [transform-style:preserve-3d]"
          style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
        >
          <CardFront card={card} />
          <CardBack card={card} />
        </div>
      </button>
    </div>
  );
}

const FACE =
  "@container absolute inset-0 overflow-hidden rounded-[12px] border border-[#a996ff]/70 shadow-[0_20px_60px_-20px_rgba(90,45,242,0.9)] transition-[border-color,box-shadow] duration-500 group-hover:border-[#cbbdff] group-hover:shadow-[0_26px_70px_-18px_rgba(90,45,242,0.95)] [backface-visibility:hidden]";

function Frame() {
  return (
    <>
      <div className="pointer-events-none absolute inset-[4cqw] rounded-[8px] border border-paper/25" />
      {[
        "top-[2.2cqw] left-[2.2cqw]",
        "top-[2.2cqw] right-[2.2cqw]",
        "bottom-[2.2cqw] left-[2.2cqw]",
        "bottom-[2.2cqw] right-[2.2cqw]",
      ].map((pos) => (
        <Sparkle
          key={pos}
          className={`absolute size-[5cqw] text-paper/80 ${pos}`}
        />
      ))}
    </>
  );
}

function CardFront({ card }: { card: ServiceCard }) {
  return (
    <div
      className={`${FACE} bg-[linear-gradient(165deg,#4526e0_0%,#24107a_48%,#120838_100%)]`}
    >
      <Frame />
      <div className="relative flex h-full flex-col items-center px-[9cqw] pt-[9cqw] pb-[8cqw] text-center">
        <span className="font-display text-[6.5cqw] font-bold tracking-[0.2em]">
          {card.numeral}
        </span>
        <span className="font-magic text-[9cqw] leading-none text-paper/85">
          {card.kicker}
        </span>
        <ServiceIcon
          icon={card.icon}
          className="my-auto w-[30cqw] text-paper drop-shadow-[0_0_14px_rgba(255,255,255,0.55)] transition-transform duration-700 group-hover:scale-110"
        />
        <h3 className="text-[11cqw] leading-none uppercase">{card.title}</h3>
        <p className="mt-[3cqw] text-[6.6cqw] leading-snug text-paper/85">
          {card.text}
        </p>
        <span className="mt-[4cqw] font-display text-[5.4cqw] font-semibold uppercase tracking-[0.2em] text-paper/80">
          [ {servicesSection.flipLabel} ]
        </span>
      </div>
      <div className="holo-fill pointer-events-none absolute inset-0 opacity-0 mix-blend-color-dodge transition-opacity duration-500 [background-position:var(--px,50%)_var(--py,50%)] group-hover:opacity-55" />
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 [background:radial-gradient(circle_at_var(--px,50%)_var(--py,50%),rgba(255,255,255,0.4),transparent_45%)] group-hover:opacity-100" />
    </div>
  );
}

function CardBack({ card }: { card: ServiceCard }) {
  return (
    <div
      className={`${FACE} bg-[linear-gradient(165deg,#f4f0f8_0%,#d8ccf5_100%)] text-electric [transform:rotateY(180deg)]`}
    >
      <Frame />
      <div className="relative flex h-full flex-col px-[10cqw] pt-[11cqw] pb-[9cqw]">
        <span className="font-magic text-[9cqw] leading-none">
          {card.kicker}
        </span>
        <h3 className="mt-[1cqw] text-[11cqw] leading-none uppercase text-ink">
          {card.title}
        </h3>
        <ul className="mt-[6cqw] flex flex-col gap-[3cqw]">
          {card.items.map((item) => (
            <li
              key={item}
              className="flex gap-[2.6cqw] text-[6.6cqw] leading-snug text-ink/90"
            >
              <Sparkle className="mt-[1.6cqw] size-[4.2cqw] shrink-0 text-electric" />
              {item}
            </li>
          ))}
        </ul>
        <span className="mt-auto font-display text-[5.4cqw] font-semibold uppercase tracking-[0.2em]">
          [ {servicesSection.backLabel} ]
        </span>
      </div>
    </div>
  );
}
