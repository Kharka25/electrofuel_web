import { CreditCard, Plug, Search } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StoreButtons } from "@/components/ui/store-buttons";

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
                  <span className="font-display text-5xl font-extrabold text-white">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{body}</p>
              </li>
            ))}
          </ol>
          <StoreButtons className="mt-12 items-center justify-center" />
        </Container>
      </div>
    </section>
  );
}
