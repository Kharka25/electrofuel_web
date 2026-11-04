export const siteConfig = {
  name: "Electrofuel",
  description:
    "Reliable, solar-backed EV charging across Nigeria. Find a charger, plug in and pay in naira — all from the Electrofuel app.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  nav: [
    { label: "Drivers", href: "/#drivers" },
    { label: "Fleets", href: "/#fleets" },
    { label: "Host a charger", href: "/#hosts" },
    { label: "Locations", href: "/#locations" },
    { label: "FAQ", href: "/#faq" },
  ],
  // TODO: replace with the real contact address.
  contact: {
    email: "hello@electrofuel.ng",
  },
};

// TODO: confirm launch cities and statuses with the ops team.
export const cities = [
  { name: "Lagos", areas: "Lekki · Victoria Island · Ikeja · Yaba", status: "live" },
  { name: "Abuja", areas: "Wuse · Maitama · Gwarinpa", status: "live" },
  { name: "Port Harcourt", areas: "GRA · Trans-Amadi", status: "soon" },
  { name: "Ibadan", areas: "Bodija · Ring Road", status: "soon" },
  { name: "Kano", areas: "Nassarawa GRA", status: "soon" },
  { name: "Enugu", areas: "Independence Layout", status: "soon" },
] as const;
