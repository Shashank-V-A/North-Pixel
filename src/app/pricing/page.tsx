import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/shared/section";
import { PricingCards } from "@/components/pricing/pricing-cards";
import { FAQ } from "@/components/home/faq";
import { CTASection } from "@/components/shared/cta-section";

export const metadata: Metadata = createMetadata({
  title: "Pricing",
  description:
    "Christmas offer till 25 Dec: landing pages from ₹3,499 and websites from ₹4,999 (50% off). Clear packages, delivery rules, and maintenance plans.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        index="03"
        label="Pricing"
        title={
          <>
            Simple, <span className="accent-word">transparent</span> pricing
          </>
        }
        description="Christmas offer till 25 Dec 2026 — 50% off all packages. Clear scope, page limits, and delivery rules. No hidden fees."
      />

      <Section tone="surface" className="border-t border-border">
        <PricingCards />
      </Section>

      <FAQ />

      <CTASection />
    </>
  );
}
