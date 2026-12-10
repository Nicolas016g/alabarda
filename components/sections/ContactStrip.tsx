import { contactStrip } from "@/data/home";

export function ContactStrip() {
  return (
    <section
      id="contato"
      data-nav="light"
      aria-label="Contato"
      className="bg-paper text-ink"
    >
      <ul className="mx-auto grid w-(--shell-wide) border-y border-electric/25 lg:grid-cols-3">
        {contactStrip.map((c) => (
          <li
            key={c.label}
            className="border-electric/25 not-last:border-b lg:not-last:border-r lg:not-last:border-b-0"
          >
            <a
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={
                c.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              className="group flex items-start justify-between gap-4 px-2 py-5 transition-colors duration-300 hover:bg-electric/[0.04] lg:px-6 lg:py-8"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <span className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-electric">
                  [ {c.label} ]
                </span>
                <span className="relative w-fit font-display text-[clamp(1rem,1.6vw,1.3rem)] font-bold [overflow-wrap:anywhere]">
                  {c.value}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-electric transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                </span>
              </div>
              <span
                aria-hidden
                className="mt-1 shrink-0 font-display text-sm text-electric/45 transition-[transform,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric"
              >
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
