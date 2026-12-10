"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { floating } from "@/data/home";
import { useIntroDone } from "@/lib/intro";
import { scrollToTop } from "@/lib/lenis";
import { sectionThemeAt, type SectionTheme } from "@/lib/sectionTheme";

const SHOW_TOP_AFTER = 0.9;

export function FloatingActions() {
  const introDone = useIntroDone();
  const ref = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<SectionTheme>("light");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setShowTop(window.scrollY > window.innerHeight * SHOW_TOP_AFTER);
      const box = ref.current?.getBoundingClientRect();
      if (box)
        setTheme(sectionThemeAt(box.left + box.width / 2, box.bottom - 8));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [introDone]);

  const dark = theme === "dark";

  return (
    <AnimatePresence>
      {introDone && (
        <motion.div
          ref={ref}
          data-floating
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-[70] flex flex-col items-center gap-2.5 md:right-6 md:bottom-6 md:gap-3"
        >
          <AnimatePresence>
            {showTop && (
              <motion.button
                key="top"
                type="button"
                onClick={scrollToTop}
                aria-label={floating.top}
                title={floating.top}
                initial={{ opacity: 0, y: 12, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`group grid size-10 place-items-center rounded-full border backdrop-blur-sm transition-colors duration-500 md:size-11 ${
                  dark
                    ? "border-paper/50 bg-night/60 text-paper hover:border-paper"
                    : "border-electric/50 bg-paper/75 text-electric hover:border-electric"
                }`}
              >
                <ArrowUp className="size-4 transition-transform duration-500 ease-out group-hover:-translate-y-0.5" />
              </motion.button>
            )}
          </AnimatePresence>

          <a
            href={floating.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={floating.whatsapp.label}
            title={floating.whatsapp.label}
            className="group grid size-12 place-items-center rounded-full bg-whatsapp text-white shadow-[0_10px_30px_-10px_rgba(15,8,32,0.55)] transition-colors duration-500 hover:bg-whatsapp-deep md:size-14"
          >
            <WhatsAppIcon className="size-5 transition-transform duration-500 ease-out group-hover:scale-110 md:size-6" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ArrowUp({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden
      className={className}
    >
      <path d="M8 14V2M3 7l5-5 5 5" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}
