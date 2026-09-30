export function Halberd({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 560"
      className={className}
      aria-hidden
      fill="currentColor"
    >
      <path d="M80 0 L90 46 L87 132 L80 150 L73 132 L70 46 Z" />
      <path
        d="M80 20 L80 128"
        stroke="rgba(0,0,0,0.18)"
        strokeWidth="1.2"
        fill="none"
      />
      <path d="M88 118 C112 96 142 92 158 104 C146 128 142 158 148 188 C150 200 154 210 158 216 C138 230 110 224 88 200 Z" />
      <path
        d="M96 128 C116 114 134 112 146 116 C138 140 136 166 142 196 C124 204 108 200 96 188 Z"
        fill="rgba(0,0,0,0.14)"
      />
      <path d="M72 128 L44 118 L14 96 L22 124 L6 140 L36 144 L72 168 Z" />
      <rect x="64" y="200" width="32" height="10" rx="3" />
      <rect x="68" y="214" width="24" height="6" rx="2" />
      <path d="M76 222 L84 222 L85 548 L80 560 L75 548 Z" />
      <path d="M72 262 L88 262 L88 270 L72 270 Z M72 282 L88 282 L88 290 L72 290 Z M72 302 L88 302 L88 310 L72 310 Z" />
      <path d="M96 230 C112 244 116 268 104 292 C112 268 106 250 92 236 Z" />
      <path d="M64 230 C48 244 44 268 56 292 C48 268 54 250 68 236 Z" />
      <path d="M80 150 C74 170 70 184 64 200 L96 200 C90 184 86 170 80 150 Z" />
    </svg>
  );
}
