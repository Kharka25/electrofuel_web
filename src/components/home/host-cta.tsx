import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

const perks = [
  "Zero upfront cost — we fund, install and maintain",
  "Monthly revenue share on every kWh",
  "Bring EV drivers and footfall to your site",
];

export function HostCta() {
  return (
    <section id="host-cta" className="py-24 sm:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-volt-400 p-8 sm:p-14 lg:p-16">
          <div
            aria-hidden="true"
            className="absolute -right-24 -bottom-24 size-96 rounded-full border-[48px] border-primary-800/10"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance text-ink sm:text-5xl">
                Got a car park? Turn it into a charging hub.
              </h2>
              <p className="mt-4 max-w-xl text-lg text-ink/75">
                Partner with Electrofuel to future-proof your property for Nigeria’s electric
                future.
              </p>
            </div>
            <div>
              <ul className="space-y-3">
                {perks.map((perk) => (
                  <li key={perk} className="flex gap-3 font-medium text-ink">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-800" />
                    {perk}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={`mailto:${siteConfig.contact.email}?subject=Hosting%20an%20Electrofuel%20charger`}
                size="lg"
                className="mt-8"
              >
                Become a host <ArrowRight className="size-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
