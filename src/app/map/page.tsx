import type { Metadata } from "next";
import { Locations } from "@/components/home/locations";
import { ChargeMap } from "@/components/map/charge-map";
import { Container } from "@/components/ui/container";
import { StoreButtons } from "@/components/ui/store-buttons";
import { stations } from "@/lib/charging/stations";

export const metadata: Metadata = {
  title: "Charge map",
  description: "Find Electrofuel charging hubs, check live availability and connector types.",
};

export default function MapPage() {
  return (
    <>
      <h1 className="sr-only">Electrofuel charge map</h1>
      <ChargeMap stations={stations} className="lg:min-h-[calc(100dvh-4.5rem)]" />

      <section className="pt-16 sm:pt-20">
        <Container>
          <div className="bg-grid flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-primary-950 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Charge at any hub with the Electrofuel app
              </h2>
              <p className="mt-3 text-white/70">
                Find a free charger, start charging and pay in naira — all from your phone.
              </p>
            </div>
            <StoreButtons className="shrink-0" />
          </div>
        </Container>
      </section>

      <Locations />
    </>
  );
}
