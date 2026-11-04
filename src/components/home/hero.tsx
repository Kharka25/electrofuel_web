import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PhoneMockup } from "@/components/home/phone-mockup";

const points = ["Solar & battery backed", "Pay in naira", "Type 2, CCS2 & GB/T"];

export function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="bg-grid relative overflow-hidden rounded-[2rem] bg-primary-950 sm:rounded-[2.5rem]">
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 size-[36rem] rounded-full bg-primary-600/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 left-1/4 size-[28rem] rounded-full bg-volt-400/15 blur-3xl"
        />
        <Container className="relative grid items-center gap-16 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80">
              <span className="size-1.5 rounded-full bg-volt-400" />
              Now live in Lagos & Abuja
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-balance text-white sm:text-6xl lg:text-7xl">
              Power that <span className="text-volt-400">doesn’t blink.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-pretty text-white/70">
              Electrofuel is building Nigeria’s most reliable EV charging network. Find a charger,
              plug in and pay in naira — all from one app, even when the grid is down.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/#app" variant="volt" size="lg">
                Get the app <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink href="/#hosts" variant="outline-dark" size="lg">
                Host a charger
              </ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <Check className="size-4 text-volt-400" /> {point}
                </li>
              ))}
            </ul>
          </div>
          <PhoneMockup />
        </Container>
      </div>
    </section>
  );
}
