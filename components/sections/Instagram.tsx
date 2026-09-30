import { AMark } from "@/components/art/AMark";
import { CtaLink } from "@/components/ui/CtaLink";
import { OrnateTitle } from "@/components/ui/OrnateTitle";
import { instagram } from "@/data/home";
import { getInstagramProfile } from "@/lib/instagram";

const compact = new Intl.NumberFormat("pt-BR", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export async function Instagram() {
  const profile = await getInstagramProfile();
  const stats = profile
    ? [
        {
          value: compact.format(profile.followers),
          label: instagram.liveStats.followers,
        },
        {
          value: compact.format(profile.posts),
          label: instagram.liveStats.posts,
        },
      ]
    : instagram.stats;

  return (
    <section
      data-nav="light"
      className="relative overflow-hidden bg-paper pt-[clamp(10rem,18vw,14rem)] pb-[clamp(4rem,8vw,7rem)] text-electric"
    >
      <header className="mx-auto flex w-(--shell) flex-col items-center text-center">
        <OrnateTitle
          initial={instagram.titleInitial}
          rest={instagram.titleRest}
          className="w-full"
          seed={13}
        />
      </header>

      <div className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] flex w-(--shell) flex-col items-center text-center">
        <div className="relative size-40">
          <svg
            viewBox="0 0 200 200"
            className="absolute inset-0 size-full animate-spin-slow"
            aria-hidden
          >
            <defs>
              <path
                id="ring"
                d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"
              />
            </defs>
            <text className="fill-electric font-display text-[15px] font-semibold uppercase">
              <textPath href="#ring" textLength={512} lengthAdjust="spacing">
                {instagram.ring}
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-[26%] flex items-center justify-center rounded-full bg-electric text-paper">
            <AMark className="size-1/2" />
          </div>
        </div>
        <a
          href={instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 font-display text-[1.5rem] font-bold text-ink hover:text-electric"
        >
          {instagram.handle}
        </a>
        <dl className="mt-5 flex justify-center gap-8">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <dt className="order-2 text-[0.72rem] uppercase tracking-[0.14em] text-ink/60">
                {s.label}
              </dt>
              <dd className="order-1 font-display text-[1.7rem] leading-none font-extrabold text-electric">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 max-w-[42ch] text-[0.95rem] text-ink/70">
          {instagram.bio}
        </p>
        <div className="mt-7">
          <CtaLink href={instagram.href} surface="light">
            {instagram.follow}
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
