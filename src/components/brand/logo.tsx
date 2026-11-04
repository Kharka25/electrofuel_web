import { cn } from "@/lib/utils";

/** Interim vector of the Electrofuel mark — replace with the final SVG export. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={cn("size-9", className)}>
      <rect width="100" height="100" rx="24" className="fill-primary-800" />
      <path
        d="M33 25c8-2 17 0 24 4L41 59l22-3-5 21c-1 3-4 5-7 4"
        fill="none"
        stroke="#fff"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={inverted ? "rounded-[24%] ring-1 ring-white/15" : undefined} />
      <span
        className={cn(
          "font-display text-xl font-bold tracking-tight",
          inverted ? "text-white" : "text-ink",
        )}
      >
        electrofuel
      </span>
    </span>
  );
}
