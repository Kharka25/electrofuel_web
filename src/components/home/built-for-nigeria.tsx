import { Headset, PlugZap, ShieldCheck, Sun, Wallet, Wrench } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  {
    icon: Sun,
    title: "Grid-independent",
    body: "Every hub pairs solar with battery storage, so you can charge through outages and at night.",
  },
  {
    icon: Wallet,
    title: "Pay your way",
    body: "Naira wallet, debit card, bank transfer or USSD. No foreign cards, no surprises.",
  },
  {
    icon: PlugZap,
    title: "Fits your car",
    body: "Type 2 AC plus CCS2 and GB/T DC fast charging — covering European, American and Chinese EVs.",
  },
  {
    icon: ShieldCheck,
    title: "Safe, staffed sites",
    body: "Well-lit hubs with security, shade and somewhere to wait while you top up.",
  },
  {
    icon: Wrench,
    title: "Monitored 24/7",
    body: "Remote monitoring and local technicians keep chargers online — not out of order.",
  },
  {
    icon: Headset,
    title: "Local support",
    body: "Real people on WhatsApp and phone, in English and Pidgin, whenever you need help.",
  },
];

export function BuiltForNigeria() {
  return (
    <section className="bg-sand py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeading
          eyebrow="Built for Nigeria"
          title="Designed around real roads and real power"
          description="Imported charging models assume a stable grid. We didn’t. Electrofuel is engineered from the ground up for local conditions."
          className="lg:sticky lg:top-28 lg:self-start"
        />
        <div className="grid gap-[2px] overflow-hidden rounded-3xl bg-line sm:grid-cols-2">
          {features.map(({ icon: Icon, title, body }) => (
            <div key={title} className="bg-white p-8">
              <Icon className="size-7 text-primary-700" />
              <h3 className="mt-6 font-display text-xl font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
