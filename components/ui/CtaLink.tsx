import Link from "next/link";

type Surface = "dark" | "light";

const surfaces: Record<Surface, string> = {
  dark: "bg-pink text-ink hover:bg-[#f48da5]",
  light: "bg-pink-deep text-white hover:bg-[#a93650]",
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
  const classes = `group relative inline-flex items-center gap-3 px-6 py-3.5 font-display text-[0.78rem] font-bold uppercase tracking-[0.18em] transition-colors duration-300 ${surfaces[surface]} ${className}`;
  const content = (
    <>
      <span className="transition-transform duration-500 ease-out group-hover:-translate-x-1">
        [
      </span>
      <span>{children}</span>
      <span className="transition-transform duration-500 ease-out group-hover:translate-x-1">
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
