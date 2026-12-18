import { siApple } from "simple-icons";
import { cn } from "@/lib/utils";

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("fill-white", className)} aria-hidden="true">
      <path d={siApple.path} />
    </svg>
  );
}

/** Google Play's four-colour mark. */
function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 283" className={className} aria-hidden="true">
      <path
        fill="#EA4335"
        d="M119.553 134.916L1.06 259.061a32.14 32.14 0 0 0 47.062 19.071l133.327-75.934z"
      />
      <path
        fill="#FBBC04"
        d="M239.37 113.814L181.715 80.79l-64.898 56.95l65.162 64.28l57.216-32.67a31.345 31.345 0 0 0 0-55.537z"
      />
      <path
        fill="#4285F4"
        d="M1.06 23.487A30.6 30.6 0 0 0 0 31.61v219.327a32.3 32.3 0 0 0 1.06 8.124l122.555-120.966z"
      />
      <path
        fill="#34A853"
        d="m120.436 141.274l61.278-60.483L48.564 4.503A32.85 32.85 0 0 0 32.051 0C17.644-.028 4.978 9.534 1.06 23.399z"
      />
    </svg>
  );
}

// TODO: point these at the real store listings once published.
const stores = [
  { id: "ios", Icon: AppleIcon, eyebrow: "Download on the", name: "App Store", href: "#" },
  { id: "android", Icon: GooglePlayIcon, eyebrow: "Get it on", name: "Google Play", href: "#" },
];

export function StoreButtons({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      {stores.map(({ id, Icon, eyebrow, name, href }) => (
        <a
          key={id}
          href={href}
          aria-label={`${eyebrow} ${name}`}
          className="group flex h-16 min-w-52 items-center gap-3.5 rounded-2xl bg-black px-5 text-white ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30 hover:ring-white/40"
        >
          <Icon className="size-7 shrink-0" />
          <span className="text-left leading-none">
            <span className="block text-[11px] font-medium tracking-wide text-white/75">
              {eyebrow}
            </span>
            <span className="mt-1 block text-xl font-semibold tracking-tight">{name}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
