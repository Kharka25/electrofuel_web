import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cities } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Locations() {
  return (
    <section id="locations" className="py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Where we charge"
            title="Growing city by city"
            description="Live hubs today, with more states coming online every quarter."
          />
          <div className="flex gap-4 text-sm text-muted">
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-primary-600" /> Live
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-volt-500" /> Coming soon
            </span>
          </div>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => {
            const live = city.status === "live";
            return (
              <li
                key={city.name}
                className={cn(
                  "flex items-start gap-4 rounded-3xl border p-6",
                  live ? "border-primary-200 bg-primary-50" : "border-line bg-white",
                )}
              >
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-2xl",
                    live ? "bg-primary-800 text-white" : "bg-volt-200 text-ink",
                  )}
                >
                  <MapPin className="size-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-xl font-bold text-ink">{city.name}</h3>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                        live ? "bg-primary-800 text-white" : "bg-volt-300 text-ink",
                      )}
                    >
                      {live ? "Live" : "Coming soon"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{city.areas}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
