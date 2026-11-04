import { CreditCard, Plug, Search, Smartphone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    icon: Search,
    title: "Find",
    body: "See nearby chargers, live availability, connector types and price per kWh.",
  },
  {
    icon: Plug,
    title: "Plug in",
    body: "Scan the QR code on the charger or tap start in the app. Charging begins instantly.",
  },
  {
    icon: CreditCard,
    title: "Pay",
    body: "You only pay for the energy you use, straight from your naira wallet or card.",
  },
];

// TODO: point these at the real store listings once published.
const stores = [
  { label: "App Store", sub: "Download on the", href: "#" },
  { label: "Google Play", sub: "Get it on", href: "#" },
];

export function AppSteps() {
  return (
    <section id="app" className="px-3 sm:px-4">
      <div className="bg-grid overflow-hidden rounded-[2rem] bg-primary-900 py-24 sm:rounded-[2.5rem] sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="The Electrofuel app"
            title="Charging in three taps"
            description="Everything you need to charge across Nigeria lives in one simple app."
            align="center"
            inverted
          />
          <ol className="mt-16 grid gap-4 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-volt-400 text-ink">
                    <Icon className="size-6" />
                  </span>
                  <span className="font-display text-5xl font-extrabold text-white/10">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {stores.map((store) => (
              <a
                key={store.label}
                href={store.href}
                className="flex w-full items-center gap-3 rounded-2xl bg-white px-5 py-3 text-ink transition-colors hover:bg-volt-200 sm:w-auto"
              >
                <Smartphone className="size-6" />
                <span className="text-left leading-tight">
                  <span className="block text-[11px] text-muted">{store.sub}</span>
                  <span className="block font-semibold">{store.label}</span>
                </span>
              </a>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
