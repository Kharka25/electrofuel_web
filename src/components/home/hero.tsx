import { Check } from "lucide-react";
import { HeroGlow } from "@/components/home/hero-glow";
import { IPhoneMockup } from "@/components/home/iphone-mockup";
import { Container } from "@/components/ui/container";
import { LiveDot } from "@/components/ui/live-dot";
import { StoreButtons } from "@/components/ui/store-buttons";

const points = ["Solar & battery backed", "Pay in naira", "Type 2, CCS2 & GB/T"];

export function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="bg-grid relative overflow-hidden rounded-[2rem] bg-primary-950 sm:rounded-[2.5rem]">
        <HeroGlow
          className="-top-40 -right-40 size-[36rem]"
          glowClassName="bg-primary-600/40 motion-safe:animate-glow-drift-alt"
          strength={-60}
        />
        <HeroGlow
          className="-bottom-48 left-1/4 size-[28rem]"
          glowClassName="bg-volt-400/15 motion-safe:animate-glow-drift"
        />
        <Container className="relative grid items-center gap-16 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80">
              <LiveDot className="text-volt-400" />
              Now live in Lagos & Abuja
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-balance text-white sm:text-6xl lg:text-7xl">
              Power that <span className="text-volt-400">doesn’t blink.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-pretty text-white/70">
              Electrofuel is building Nigeria’s most reliable EV charging network. Find a charger,
              plug in and pay in naira — all from one app, even when the grid is down.
            </p>
            <StoreButtons className="mt-8" />
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <Check className="size-4 text-volt-400" /> {point}
                </li>
              ))}
            </ul>
          </div>
          <IPhoneMockup />
        </Container>
      </div>
    </section>
  );
}
