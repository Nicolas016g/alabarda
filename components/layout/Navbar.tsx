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
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setTheme(sectionThemeAt(window.innerWidth / 2, PROBE_Y));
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
  const links = [...nav.left, ...nav.right];
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        data-navbar
        className={`fixed inset-x-0 top-0 z-[90] transition-colors duration-500 ${color}`}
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
            className="justify-self-end font-display text-[0.72rem] font-semibold uppercase tracking-[0.24em] nav:hidden"
          >
            [ {open ? nav.closeLabel : nav.menuLabel} ]
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-electric text-paper nav:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <StarField count={22} seed={31} className="text-paper/70" />
            <ul className="relative flex flex-col items-center gap-4">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className="font-magic text-[clamp(3rem,15vw,5rem)] leading-none aria-[current=page]:underline aria-[current=page]:decoration-1 aria-[current=page]:underline-offset-[0.12em]"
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
        className="group relative font-display text-[0.72rem] font-semibold uppercase tracking-[0.24em]"
      >
        <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
          [
        </span>
        <span className="mx-1 underline decoration-transparent underline-offset-[0.5em] transition-[text-decoration-color] duration-300 group-aria-[current=page]:decoration-current">
          {children}
        </span>
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
          ]
        </span>
      </Link>
    </li>
  );
}
