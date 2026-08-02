import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { Why } from "@/components/landing/why";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Testimonials } from "@/components/landing/testimonials";
import { CallToAction } from "@/components/landing/call-to-action";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Features />
      <Why />
      <HowItWorks />
      <Testimonials />
      <CallToAction />
    </>
  );
}
