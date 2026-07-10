import { Hero } from "@/components/sections/Hero";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { AboutUs } from "@/components/sections/AboutUs";
import { Team } from "@/components/sections/Team";
import { Services } from "@/components/sections/Services";
import { Differentiators } from "@/components/sections/Differentiators";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { FeaturedProperties } from "@/components/sections/FeaturedProperties";
import { Testimonials } from "@/components/sections/Testimonials";
import { CallToAction } from "@/components/sections/CallToAction";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <AboutUs />
      <Team />
      <Services />
      <Differentiators />
      <WorkProcess />
      <FeaturedProperties />
      <Testimonials />
      <CallToAction />
      <Contact />
    </>
  );
}
