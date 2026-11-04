import { ArrowUpRight, Building2, Car, Landmark, Truck } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const audiences = [
  {
    id: "drivers",
    icon: Car,
    title: "Drivers",
    body: "Find a free charger nearby, see live availability and pay from your wallet, card or bank transfer.",
    cta: "Get the app",
    href: "/#app",
    tone: "bg-primary-800 text-white",
  },
  {
    id: "fleets",
    icon: Truck,
    title: "Fleets",
    body: "Depot and on-route charging for ride-hailing, logistics, keke and okada fleets — with one monthly invoice.",
    cta: "Talk to fleet sales",
    href: "/#contact",
    tone: "bg-volt-300 text-ink",
  },
  {
    id: "hosts",
    icon: Building2,
    title: "Hosts",
    body: "Malls, estates, hotels and filling stations: we install and run chargers on your site and share the revenue.",
    cta: "Host a charger",
    href: "/#host-cta",
    tone: "bg-sand text-ink",
  },
  {
    id: "government",
    icon: Landmark,
    title: "Government",
    body: "Partner with us to roll out public charging that supports state clean-transport and e-mobility plans.",
    cta: "Partner with us",
    href: "/#contact",
    tone: "bg-primary-50 text-ink",
  },
];

export function Audiences() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="One network, everyone charging"
          title="Charging that works for the way Nigeria moves"
          description="Whether you drive one car or run five hundred, there’s an Electrofuel plan built around you."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map(({ id, icon: Icon, title, body, cta, href, tone }) => (
            <article
              key={id}
              id={id}
              className={cn("group flex flex-col justify-between rounded-3xl p-7", tone)}
            >
              <div>
                <span className="grid size-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-current/15">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-8 font-display text-2xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-80">{body}</p>
              </div>
              <Link
                href={href}
                className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold"
              >
                {cta}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
