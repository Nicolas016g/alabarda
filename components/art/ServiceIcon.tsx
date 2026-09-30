import type { ServiceCard } from "@/data/home";

const paths: Record<ServiceCard["icon"], React.ReactNode> = {
  crown: (
    <>
      <path d="M14 70 L10 30 L30 46 L50 16 L70 46 L90 30 L86 70 Z" />
      <rect x="14" y="74" width="72" height="9" rx="2" />
      <circle cx="10" cy="26" r="5" />
      <circle cx="50" cy="11" r="5" />
      <circle cx="90" cy="26" r="5" />
    </>
  ),
  heart: (
    <>
      <path d="M50 86 C20 66 6 50 6 32 C6 18 17 8 30 8 C39 8 46 13 50 21 C54 13 61 8 70 8 C83 8 94 18 94 32 C94 50 80 66 50 86 Z" />
      <path
        d="M50 26 L50 64 M36 44 L64 44"
        stroke="#1a0f38"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </>
  ),
  target: (
    <>
      <circle
        cx="46"
        cy="54"
        r="38"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
      />
      <circle
        cx="46"
        cy="54"
        r="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
      />
      <circle cx="46" cy="54" r="9" />
      <path d="M46 54 L86 14" stroke="currentColor" strokeWidth="5" />
      <path d="M78 8 L92 8 L92 22 L84 22 L84 16 L78 16 Z" />
    </>
  ),
  window: (
    <>
      <path d="M10 92 L10 36 C10 18 30 6 50 2 C70 6 90 18 90 36 L90 92 Z" />
      <path d="M50 12 L50 90 M18 50 L82 50" stroke="#1a0f38" strokeWidth="5" />
      <path
        d="M22 88 L22 58 L44 58 L44 88 Z M56 88 L56 58 L78 58 L78 88 Z"
        fill="#1a0f38"
        opacity="0.35"
      />
    </>
  ),
  eye: (
    <>
      <path d="M4 50 C22 22 78 22 96 50 C78 78 22 78 4 50 Z" />
      <circle cx="50" cy="50" r="17" fill="#1a0f38" />
      <circle cx="50" cy="50" r="7" />
      <path d="M50 4 L53 16 L50 20 L47 16 Z M50 96 L53 84 L50 80 L47 84 Z" />
    </>
  ),
  compass: (
    <>
      <circle
        cx="50"
        cy="50"
        r="42"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
      />
      <path d="M50 6 L58 50 L50 94 L42 50 Z" />
      <path d="M6 50 L50 44 L94 50 L50 56 Z" opacity="0.6" />
      <circle cx="50" cy="50" r="5" fill="#1a0f38" />
    </>
  ),
};

export function ServiceIcon({
  icon,
  className = "",
}: {
  icon: ServiceCard["icon"];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      {paths[icon]}
    </svg>
  );
}
