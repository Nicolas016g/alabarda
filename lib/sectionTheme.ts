export type SectionTheme = "light" | "dark";

export function sectionThemeAt(x: number, y: number): SectionTheme {
  const stack = document.elementsFromPoint(x, y);
  for (const el of stack) {
    if (el.closest("[data-navbar], [data-floating]")) continue;
    const themed = el.closest<HTMLElement>("[data-nav]");
    if (themed) return themed.dataset.nav === "dark" ? "dark" : "light";
  }
  return "light";
}
