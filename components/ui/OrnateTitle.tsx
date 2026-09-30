import { Flourish } from "@/components/art/Flourish";

export function OrnateTitle({
  initial,
  rest,
  as: Tag = "h2",
  className = "",
  seed = 3,
}: {
  initial: string;
  rest: string;
  as?: "h1" | "h2";
  className?: string;
  seed?: number;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-[clamp(0.5rem,2vw,2rem)] ${className}`}
    >
      <Flourish
        seed={seed}
        className="hidden h-auto w-[clamp(7rem,24vw,22rem)] shrink md:block"
      />
      <Tag className="font-magic text-[clamp(3.4rem,8.5vw,7.5rem)] leading-[0.95] font-normal whitespace-nowrap tracking-normal">
        {initial}
        {rest}
      </Tag>
      <Flourish
        seed={seed + 11}
        flip
        className="hidden h-auto w-[clamp(7rem,24vw,22rem)] shrink md:block"
      />
    </div>
  );
}
