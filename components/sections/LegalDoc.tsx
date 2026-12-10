import Link from "next/link";
import type { LegalDoc as Doc } from "@/data/legal";

const TEXT =
  "text-[clamp(0.95rem,1.15vw,1.02rem)] leading-[1.7] text-[#333] [overflow-wrap:anywhere]";

export function LegalDoc({ doc }: { doc: Doc }) {
  const num = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <section
      data-nav="light"
      className="relative bg-paper text-ink [--accent:var(--color-electric)]"
    >
      <div className="mx-auto flex w-(--shell) flex-col gap-[clamp(2rem,5vh,3.25rem)] pt-[calc(var(--header-h)+clamp(2.5rem,7vh,4.5rem))] pb-[clamp(3rem,8vh,5.5rem)]">
        <header className="flex flex-col gap-4 border-b border-electric/20 pb-[clamp(1.5rem,3vh,2.25rem)]">
          <span className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-(--accent)">
            {doc.eyebrow}
          </span>
          <h1 className="max-w-[20ch] text-[clamp(2rem,5.6vw,4.2rem)] uppercase leading-[0.92] tracking-[-0.03em]">
            {doc.titleLead}{" "}
            <span className="text-(--accent,currentColor)">
              {doc.titleAccent}
            </span>
          </h1>
          <p className="max-w-[62ch] text-[clamp(1rem,1.4vw,1.15rem)] leading-[1.6] text-[#555]">
            {doc.intro}
          </p>
          <span className="font-sans text-[0.66rem] font-medium uppercase tracking-[0.16em] text-[#8b8b8b]">
            Atualizado em {doc.updatedAt}
          </span>
        </header>

        <div className="grid grid-cols-1 items-start gap-[clamp(1.75rem,4vw,4rem)] lg:grid-cols-[minmax(180px,250px)_minmax(0,1fr)]">
          <nav
            className="flex flex-col gap-4 border-b border-electric/20 pb-[clamp(1.25rem,3vh,2rem)] lg:sticky lg:top-[calc(var(--header-h)+1.25rem)] lg:border-b-0 lg:pb-0"
            aria-label="Sumário"
          >
            <span className="font-sans text-[0.62rem] font-medium uppercase tracking-[0.2em] text-[#8b8b8b]">
              Sumário
            </span>
            <ol className="flex list-none flex-col gap-2">
              {doc.sections.map((s, i) => (
                <li key={s.heading}>
                  <a
                    href={`#s${num(i)}`}
                    className="flex gap-[0.6rem] text-[0.82rem] leading-[1.35] text-[#555] transition-colors duration-300 ease-out hover:text-(--accent)"
                  >
                    <span className="font-sans text-[0.68rem] font-medium text-[#b3b3b3]">
                      {num(i)}
                    </span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
            <Link
              href={doc.related.href}
              className="mt-2 inline-flex items-center gap-2 border-t border-electric/20 pt-4 font-sans text-[0.66rem] font-medium uppercase tracking-[0.12em] text-pink-deep transition-[gap] duration-300 ease-out hover:gap-[0.8rem]"
            >
              {doc.related.label}
              <span aria-hidden>→</span>
            </Link>
          </nav>

          <div className="flex max-w-[68ch] flex-col gap-[clamp(1.75rem,4vh,2.75rem)]">
            {doc.sections.map((s, i) => (
              <article
                key={s.heading}
                id={`s${num(i)}`}
                className="flex scroll-mt-[calc(var(--header-h)+1.5rem)] flex-col gap-[0.65rem]"
              >
                <span className="font-sans text-[0.66rem] font-medium tracking-[0.18em] text-(--accent)">
                  {num(i)}
                </span>
                <h2 className="text-[clamp(1.05rem,1.8vw,1.4rem)] uppercase leading-[1.15] tracking-[-0.01em] text-ink">
                  {s.heading}
                </h2>
                {s.body?.map((p) => (
                  <p key={p} className={TEXT}>
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-[0.15rem] flex list-none flex-col gap-2">
                    {s.list.map((it) => (
                      <li
                        key={it}
                        className="relative pl-[1.35rem] text-[clamp(0.95rem,1.15vw,1.02rem)] leading-[1.65] text-[#333] before:absolute before:top-[0.75em] before:left-0 before:h-px before:w-3 before:bg-(--accent) before:content-['']"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                )}
                {s.after?.map((p) => (
                  <p key={p} className={TEXT}>
                    {p}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
