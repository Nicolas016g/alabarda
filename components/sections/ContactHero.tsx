import { Sparkle } from "@/components/art/Sparkle";
import { StarField } from "@/components/art/StarField";
import { CtaLink } from "@/components/ui/CtaLink";
import { contactPage } from "@/data/home";

export function ContactHero() {
  return (
    <section
      data-nav="light"
      className="relative overflow-hidden bg-paper text-ink [--accent:var(--color-electric)]"
    >
      <StarField count={18} seed={43} className="text-electric/40" />
      <div className="relative mx-auto flex w-(--shell) flex-col items-center pt-[calc(var(--header-h)+clamp(4rem,12vh,8rem))] pb-[clamp(3.5rem,9vh,6rem)] text-center">
        <span className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-(--accent)">
          [ {contactPage.eyebrow} ]
        </span>
        <h1 className="relative mt-5 text-[clamp(2.8rem,9vw,7.5rem)] uppercase leading-[0.9]">
          {contactPage.lead}
          <span className="block font-magic text-[1.2em] font-normal normal-case leading-[0.9] tracking-normal text-(--accent)">
            {contactPage.accent}
          </span>
          <Sparkle className="absolute -top-3 -right-4 size-7 text-(--accent)/40 animate-twinkle sm:-top-4 sm:-right-10 sm:size-10" />
        </h1>
        <p className="mt-6 max-w-[46ch] text-[clamp(1rem,1.3vw,1.1rem)] leading-relaxed text-ink/70">
          {contactPage.text}
        </p>
        <div className="mt-8">
          <CtaLink href={contactPage.cta.href} surface="light">
            {contactPage.cta.label}
          </CtaLink>
        </div>
        <p className="mt-8 font-display text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-ink/55">
          {contactPage.address}
        </p>
      </div>
    </section>
  );
}
