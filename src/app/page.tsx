import { AppSteps } from "@/components/home/app-steps";
import { Audiences } from "@/components/home/audiences";
import { BuiltForNigeria } from "@/components/home/built-for-nigeria";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { HostCta } from "@/components/home/host-cta";
import { Locations } from "@/components/home/locations";

export default function Home() {
  return (
    <>
      <Hero />
      <Audiences />
      <BuiltForNigeria />
      <Locations />
      <AppSteps />
      <HostCta />
      <Faq />
    </>
  );
}
