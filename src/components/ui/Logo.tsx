import { cn } from "@/lib/utils";

/** Wordmark. The X is a lens flare: one solid stroke crossed by one line of light. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="NEXORA"
      className={cn("type-wide inline-flex items-center font-extrabold text-white select-none", className)}
    >
      <span aria-hidden>NE</span>
      <svg aria-hidden viewBox="0 0 40 36" className="mx-[0.03em] h-[0.72em] w-[0.86em]" fill="none">
        <defs>
          <linearGradient id="logo-seam" x1="2" y1="34" x2="38" y2="2" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3d7bff" />
            <stop offset="1" stopColor="#9a5cff" />
          </linearGradient>
        </defs>
        <path d="M0 0h10l30 36H30z" fill="currentColor" />
        <path d="M1.5 34.5 38 1.5" stroke="url(#logo-seam)" strokeWidth="3.4" />
      </svg>
      <span aria-hidden>ORA</span>
    </span>
  );
}
