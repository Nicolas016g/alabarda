# Alabarda 2.0

Single page site built on the visual language of a reference video: paper and electric
violet, engraved jaguars, gothic flourishes, ink drips, holographic sheens and a tarot
deck for the services. The previous site lives in `../alabarda-website` and is the
source for copy and case data.

# Project conventions

Instructions for agents are in English. Everything the product ships stays in
Brazilian Portuguese: UI copy, spreadsheet headers, error messages, commit messages.

## Never use em dashes

No `—`, no `–`. This covers UI copy, comments, commit messages, documentation, and
chat replies.

An em dash almost always hides a decision that was never made: two sentences fused
into one, or an aside that could not choose between a comma and parentheses. Choose.

| When you reach for an em dash          | Use instead                           |
| -------------------------------------- | ------------------------------------- |
| What follows is a full sentence        | A period, and two sentences           |
| Short apposition                       | A comma                               |
| What follows explains what came before | A colon                               |
| Aside you could drop entirely          | Parentheses                           |
| Empty table cell                       | A plain hyphen (`-`) or an empty cell |

Hyphens in compound words (`full-service`, `pré-venda`) and the minus sign are not
em dashes. Leave them alone.

## Styling is Tailwind, all of it

Tailwind v4, CSS-first. There is no `tailwind.config.js` and there are no
`*.module.css` files. Do not add either.

Everything lives in `app/globals.css`:

- `@theme` holds the design tokens. Colours, fonts, breakpoints, easings and
  animations become utilities from there: `--color-pink` gives `text-pink`,
  `--animate-roulette` gives `animate-roulette`.
- Breakpoints are the project's own, not Tailwind's defaults: `xs` 460, `sm` 560,
  `md` 640, `lg` 860, `nav` 900, `xl` 1200. `nav` is where the menu button gives way
  to the bracketed desktop links.
- `@layer base` holds the layout variables (`--gutter`, `--shell`, `--shell-wide`,
  `--header-h`), the element defaults and the Lenis classes.
- `@keyframes` sit next to the `@theme` block that names them.

A section's colour is a local variable, not a hardcoded value:
`className="[--accent:var(--color-purple)]"` on the section, then `text-(--accent)`
on whatever needs it. That is what lets one component serve a light and a dark
section.

Tailwind never errors on a class it does not recognise, it just emits nothing. A
green `npm run build` proves nothing about a typo in a class name. Open the page.

## The pink belongs to the CTAs

`--alabarda-pink` (`#ee7490`) marks one thing on this site: the call to action. A
visitor scanning a page has to be able to say "pink means I can click that and it
takes me somewhere". Every other pink weakens that signal.

So nothing else gets it. Not a section accent, not an eyebrow, not a heading
highlight, not an underline, not a divider, not a hover state on a plain link.

| Element                                       | Colour                                          |
| --------------------------------------------- | ----------------------------------------------- |
| CTA (link, button, the big "Vamos conversar") | `--alabarda-pink`                               |
| The same CTA on a white background            | `--alabarda-pink-deep`, never the light pink    |
| Section accent (`--accent`)                   | electric, purple, blue, blue-light or lilac     |
| Everything else                               | one of the four above, or `currentColor`        |

Two notes on the deep pink. It exists because `#ee7490` scores 2.8:1 on white and
fails WCAG AA for small text, while `--alabarda-pink-deep` (`#c2445f`) reaches 4.9:1.
Pick by background, not by taste: light pink on dark, deep pink on light.

One exception, and only this one: the four stop brand gradient
(purple, blue, pink, purple) used by `.text-accent`, by the ring diagram and by the
CTA hover fills. There pink is one stop out of four and reads as the brand, not as a
flat accent. Do not extract that pink and use it on its own.

Sections carry their colour in `--accent`, declared on the section's own rule. Set
that variable instead of hardcoding a colour further down the file. `--accent`'s
contrast depends on the section background: purple (2.2:1 on black) and lilac
(1.1:1 on white) are unusable on the wrong one. Check before assigning.

## Do not write tests

The default is **no tests**. Do not create `*.test.ts` files, do not add cases to
existing ones, and do not offer to "cover this with a test".

To prove something works, run the real thing: boot the app, hit the route, query the
database, open the screen. A throwaway script in the scratch directory is fine. It
gets deleted afterwards and never becomes a project file.

Two exceptions, and only these:

1. The user asks for a test in that task.
2. An existing test file breaks because of your change. Fix it, or delete it if the
   behaviour it covered is gone.

## Do not comment code

Full convention, with the five exceptions and the "instead of commenting" table:
[`.claude/skills/no-comments/SKILL.md`](.claude/skills/no-comments/SKILL.md).

Short version: code explains itself through naming. A comment earns its place only
when deleting it would make someone break the code or waste time. That means a
non-obvious constraint, a tool-required directive, an external reference, a legal
header, or an explicit request from the user.

When editing existing code, do not strip comments that were already there. Cleanup is
its own task, not a side effect. If you change the code a comment describes, update or
delete that comment with it.

## Never kill processes in bulk

The user keeps `npm run dev` running the whole time. Commands that target every node
process at once take it down too:

- `taskkill /F /IM node.exe`
- `killall node`, `pkill node`
- `Stop-Process -Name node`

Killing node while it is writing also corrupts `.next`, and the next build fails with
errors that have nothing to do with the code.

To check something in a browser, start your own server on a port of your own (31xx is
free) and stop only that one, by the PID listening on that port:

```powershell
Get-NetTCPConnection -LocalPort 3150 -State Listen |
  Select-Object -ExpandProperty OwningProcess -Unique |
  ForEach-Object { Stop-Process -Id $_ -Force }
```

The same rule covers any other long running process the user started.

## Verification

`npm run typecheck` and `npm run build` are the gate. After that, run what you changed.

Typecheck and build both pass on broken CSS and on a broken layout. If the change
touches the interface, open the app and look at it.
