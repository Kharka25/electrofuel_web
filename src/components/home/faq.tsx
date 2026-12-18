import { Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

const faqs = [
  {
    q: "What happens when there’s no NEPA light?",
    a: "Our hubs run on solar with battery storage and only use the grid as a backup, so chargers stay available during outages.",
  },
  {
    q: "Which cars can charge with Electrofuel?",
    a: "Any EV or plug-in hybrid with a Type 2, CCS2 or GB/T connector. That covers most cars sold in Nigeria, including Chinese brands.",
  },
  {
    q: "How do I pay?",
    a: "Top up your naira wallet in the app with a debit card, bank transfer or USSD, then pay per kWh. Fleets can also pay on a monthly invoice.",
  },
  {
    q: "How long does a charge take?",
    a: "On a DC fast charger most cars go from 20% to 80% in 30–45 minutes. AC chargers are ideal for longer stops like work or shopping.",
  },
  {
    q: "Can I install a charger at my estate or business?",
    a: "Yes. We assess your site, fund the installation and share charging revenue with you. Get in touch to start a site survey.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-line py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          description={
            <>
              Can’t find what you need?{" "}
              <a
                id="contact"
                href={`mailto:${siteConfig.contact.email}`}
                className="font-semibold text-primary-800 underline underline-offset-4"
              >
                Email our team
              </a>
              .
            </>
          }
        />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map(({ q, a }) => (
            <details key={q} name="faq" className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sand transition-transform group-open:rotate-45">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="mt-3 pr-14 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
