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
    "Christmas offer: website packages from ₹4,999 (50% off). Professional and premium options with optional maintenance plans.",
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
        description="Christmas season — 50% off all packages. No hidden fees. Every package lists what's included, what's extra, and how long delivery takes."
      />

      <Section tone="surface" className="border-t border-border">
        <PricingCards />
      </Section>

      <FAQ />

      <CTASection />
    </>
  );
}
