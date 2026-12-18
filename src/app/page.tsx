import { AppSteps } from "@/components/home/app-steps";
import { Audiences } from "@/components/home/audiences";
import { BuiltForNigeria } from "@/components/home/built-for-nigeria";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { HostCta } from "@/components/home/host-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Audiences />
      <BuiltForNigeria />
      <AppSteps />
      <HostCta />
      <Faq />
    </>
  );
}
