import Link from "next/link";

type Surface = "dark" | "light";

const surfaces: Record<Surface, string> = {
  dark: "bg-pink text-ink hover:bg-[#f48da5] hover:shadow-[0_14px_30px_-12px_rgba(238,116,144,0.75)]",
  light:
    "bg-pink-deep text-white hover:bg-[#a93650] hover:shadow-[0_14px_30px_-12px_rgba(194,68,95,0.6)]",
};

export function CtaLink({
  href,
  children,
  surface = "dark",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  surface?: Surface;
  className?: string;
}) {
  const external = href.startsWith("http");
  const classes = `group relative inline-flex items-center gap-3 overflow-hidden px-6 py-3.5 font-display text-[0.78rem] font-bold uppercase tracking-[0.18em] transition-[background-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${surfaces[surface]} ${className}`;
  const content = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.28)_50%,transparent_75%)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
      />
      <span className="relative transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1">
        [
      </span>
      <span className="relative">{children}</span>
      <span className="relative transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
        ]
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
