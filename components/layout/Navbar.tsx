"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AMark } from "@/components/art/AMark";
import { StarField } from "@/components/art/StarField";
import { nav } from "@/data/home";
import { lockScroll, scrollToTop } from "@/lib/lenis";
import { sectionThemeAt, type SectionTheme } from "@/lib/sectionTheme";

const PROBE_Y = 36;

export function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<SectionTheme>("light");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setTheme(sectionThemeAt(window.innerWidth / 2, PROBE_Y));
      setScrolled(window.scrollY > 8);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ["data-nav"],
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open]);

  const color = theme === "dark" || open ? "text-paper" : "text-electric";
  const backdrop =
    scrolled && !open
      ? theme === "dark"
        ? "bg-night/85 backdrop-blur-md border-b border-paper/10"
        : "bg-paper/85 backdrop-blur-md border-b border-electric/10"
      : "border-b border-transparent";
  const links = [...nav.left, ...nav.right];
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        data-navbar
        className={`fixed inset-x-0 top-0 z-[90] transition-colors duration-300 ${color} ${backdrop}`}
      >
        <nav className="mx-auto grid h-(--header-h) w-(--shell-wide) grid-cols-[1fr_auto_1fr] items-center">
          <ul className="hidden items-center justify-around nav:flex">
            {links.slice(0, 2).map((l) => (
              <NavLink key={l.href} href={l.href} active={isActive(l.href)}>
                {l.label}
              </NavLink>
            ))}
          </ul>
          <span className="nav:hidden" />
          <Link
            href="/"
            aria-label="Alabarda, página inicial"
            onClick={(e) => {
              setOpen(false);
              if (pathname === "/") {
                e.preventDefault();
                scrollToTop();
              }
            }}
            className="justify-self-center transition-transform duration-500 ease-out hover:scale-110"
          >
            <AMark className="size-9 nav:size-11" />
          </Link>
          <ul className="hidden items-center justify-around nav:flex">
            {links.slice(2).map((l) => (
              <NavLink key={l.href} href={l.href} active={isActive(l.href)}>
                {l.label}
              </NavLink>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="justify-self-end py-2 pl-3 -mr-1 font-display text-[0.72rem] font-semibold uppercase tracking-[0.24em] transition-transform duration-200 active:scale-95 nav:hidden"
          >
            [ {open ? nav.closeLabel : nav.menuLabel} ]
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-y-auto bg-electric px-6 py-20 text-paper nav:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
          >
            <StarField count={22} seed={31} className="text-paper/70" />
            <ul className="relative flex flex-col items-center gap-4">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.14 + i * 0.05,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className="font-magic text-[clamp(2.2rem,12vw,4.5rem)] leading-none aria-[current=page]:underline aria-[current=page]:decoration-1 aria-[current=page]:underline-offset-[0.12em]"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className="group relative inline-flex items-center py-1 font-display text-[0.72rem] font-semibold uppercase tracking-[0.24em]"
      >
        <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1">
          [
        </span>
        <span className="relative mx-1">
          {children}
          <span
            aria-hidden
            className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        </span>
        <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
          ]
        </span>
      </Link>
    </li>
  );
}
