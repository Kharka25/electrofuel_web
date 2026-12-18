import Image from "next/image";
import { cn } from "@/lib/utils";

function StatusIcons() {
  return (
    <span className="flex items-center gap-1" aria-hidden="true">
      <svg viewBox="0 0 18 12" className="h-[10px] w-auto fill-current">
        <rect x="0" y="8" width="3" height="4" rx="1" />
        <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
        <rect x="10" y="3" width="3" height="9" rx="1" />
        <rect x="15" y="0" width="3" height="12" rx="1" />
      </svg>
      <svg viewBox="0 0 16 12" className="h-[10px] w-auto fill-current">
        <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.3-1.3A10.3 10.3 0 0 0 8 .3 10.3 10.3 0 0 0 .7 3.3L2 4.6a8.4 8.4 0 0 1 6-2.4Zm0 3.8c1.3 0 2.5.5 3.4 1.3l1.3-1.3A6.6 6.6 0 0 0 8 4.1 6.6 6.6 0 0 0 3.3 6l1.3 1.3C5.5 6.5 6.7 6 8 6Zm0 3.7a1.6 1.6 0 1 0 0 3.1 1.6 1.6 0 0 0 0-3.1Z" />
      </svg>
      <svg viewBox="0 0 27 13" className="h-[11px] w-auto">
        <rect
          x="0.5"
          y="0.5"
          width="23"
          height="12"
          rx="3.5"
          className="fill-none stroke-current opacity-40"
        />
        <rect x="2" y="2" width="20" height="9" rx="2" className="fill-current" />
        <path d="M25 4.5v4a2 2 0 0 0 0-4Z" className="fill-current opacity-40" />
      </svg>
    </span>
  );
}

/** App screenshot framed as an iPhone (titanium band, bezel, Dynamic Island, side buttons). */
export function IPhoneMockup({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto w-[280px] sm:w-[330px]", className)}>
      {/* Side buttons: action + volume on the left, power on the right. */}
      <span className="absolute top-[17%] -left-[3px] h-[5%] w-[4px] rounded-l-sm bg-zinc-600" />
      <span className="absolute top-[25%] -left-[3px] h-[8%] w-[4px] rounded-l-sm bg-zinc-600" />
      <span className="absolute top-[35%] -left-[3px] h-[8%] w-[4px] rounded-l-sm bg-zinc-600" />
      <span className="absolute top-[28%] -right-[3px] h-[12%] w-[4px] rounded-r-sm bg-zinc-600" />

      <div className="rounded-[3.2rem] bg-gradient-to-br from-zinc-500 via-zinc-700 to-zinc-800 p-[3px] shadow-2xl shadow-black/50 sm:rounded-[3.6rem]">
        <div className="rounded-[3.05rem] bg-black p-[9px] sm:rounded-[3.45rem] sm:p-[10px]">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-white sm:rounded-[2.85rem]">
            <Image
              src="/images/hero-screen-v2.png"
              alt="Electrofuel app showing nearby charging hubs on a map and charger details"
              width={430}
              height={860}
              sizes="(min-width: 640px) 310px, 260px"
              loading="eager"
              fetchPriority="high"
              className="block h-auto w-full"
            />
            {/* iOS status bar over the map. */}
            <div className="absolute inset-x-0 top-0 flex h-[7.5%] items-center justify-between bg-gradient-to-b from-white/85 to-white/0 px-[9%] text-ink">
              <span className="text-[13px] font-semibold tracking-tight">7:30</span>
              <StatusIcons />
            </div>
            <span className="absolute top-[1.6%] left-1/2 h-[4.6%] w-[32%] -translate-x-1/2 rounded-full bg-black" />
          </div>
        </div>
      </div>
    </div>
  );
}
