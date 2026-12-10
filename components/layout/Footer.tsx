"use client";

import Link from "next/link";
import { AMark } from "@/components/art/AMark";
import { footer } from "@/data/home";

export function Footer() {
  return (
    <footer
      data-nav="dark"
      className="relative overflow-hidden bg-electric text-paper"
    >
      <div className="mx-auto grid w-(--shell-wide) gap-10 border-t border-paper/20 pt-14 pb-10 md:grid-cols-[auto_1fr]">
        <AMark className="size-12" title="Alabarda" />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-display text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-paper/60">
                [ {col.title} ]
              </h2>
              <ul className="mt-4 flex flex-col gap-2">
                {col.links.map((l) => (
                  <li
                    key={l.label}
                    className="text-[0.9rem] [overflow-wrap:anywhere]"
                  >
                    {l.href ? (
                      <FooterLink href={l.href}>{l.label}</FooterLink>
                    ) : (
                      <span className="text-paper/80">{l.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="mx-auto flex w-(--shell-wide) flex-col justify-between gap-2 border-t border-paper/20 pt-5 pb-24 text-[0.72rem] text-paper/65 sm:flex-row sm:pb-6 sm:pr-20 md:pr-24">
        <span>
          © {new Date().getFullYear()} {footer.rights}
        </span>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const className =
    "text-paper/85 underline decoration-transparent underline-offset-4 transition-[text-decoration-color,color] hover:text-paper hover:decoration-paper/60";
  if (
    href.startsWith("http") ||
    href.startsWith("mailto") ||
    href.endsWith(".pdf")
  ) {
    return (
      <a
        href={href}
        target={href.startsWith("mailto") ? undefined : "_blank"}
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
