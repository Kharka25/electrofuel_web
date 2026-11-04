import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

const columns = [
  {
    title: "Charge",
    links: [
      { label: "For drivers", href: "/#drivers" },
      { label: "Find a charger", href: "/#locations" },
      { label: "Get the app", href: "/#app" },
    ],
  },
  {
    title: "Business",
    links: [
      { label: "Fleets", href: "/#fleets" },
      { label: "Host a charger", href: "/#hosts" },
      { label: "Government & estates", href: "/#hosts" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: `mailto:${siteConfig.contact.email}` },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-primary-950 text-white/70">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Logo inverted />
          <p className="mt-4 text-sm leading-relaxed">
            Reliable, solar-backed EV charging built for Nigerian roads, Nigerian power and Nigerian
            drivers.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold text-white">{col.title}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-volt-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <p>© {siteConfig.name}. All rights reserved.</p>
          <p>Proudly powering Nigeria 🇳🇬</p>
        </Container>
      </div>
    </footer>
  );
}
