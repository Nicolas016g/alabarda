import { contactStrip } from "@/data/home";

export function ContactStrip() {
  return (
    <section
      id="contato"
      data-nav="light"
      aria-label="Contato"
      className="bg-paper text-ink"
    >
      <ul className="mx-auto grid w-(--shell-wide) border-y border-electric/25 md:grid-cols-3">
        {contactStrip.map((c) => (
          <li
            key={c.label}
            className="border-electric/25 not-last:border-b md:not-last:border-r md:not-last:border-b-0"
          >
            <a
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={
                c.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              className="group flex flex-col gap-1 px-2 py-6 md:px-8 md:py-8"
            >
              <span className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-electric">
                [ {c.label} ]
              </span>
              <span className="relative w-fit font-display text-[clamp(1rem,1.6vw,1.3rem)] font-bold">
                {c.value}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-electric transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
