import { Hero } from "@/components/sections/hero";
import { AuditSection } from "@/components/sections/AuditSection";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FAQ } from "@/components/sections/FAQ";
// import { Newsletter } from "@/components/sections/Newsletter";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { WhyUs } from "@/components/sections/WhyUs";

export default function MarketingIndexPage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Services />
      <WhyUs />
      <Process />
      <AuditSection />
      <FAQ />
      {/* <Newsletter /> */}
      <ContactCTA />
    </>
  );
}
