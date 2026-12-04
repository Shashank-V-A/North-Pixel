export type PricingTier = {
  name: string;
  price: string;
  originalPrice?: string;
  description: string;
  idealFor: string;
  timeline: string;
  features: string[];
  popular?: boolean;
  cta: string;
};

/** Limited Christmas promo — set active to false after 25 Dec 2026 to restore full prices. */
export const christmasOffer = {
  active: true,
  label: "Christmas Offer",
  badge: "50% off",
  headline: "Christmas offer — all packages at half price",
  description:
    "Same quality, half the price while we grow our client roster. Offer ends 25 Dec 2026 — after that, full prices apply.",
  endsLabel: "Ends 25 Dec 2026",
} as const;

export const websitePackages: PricingTier[] = [
  {
    name: "Landing Page",
    price: "₹3,499",
    originalPrice: "₹6,999",
    description:
      "One focused page built to turn visitors into enquiries — ideal for ads, launches, and campaigns.",
    idealFor:
      "Promotions, lead capture, event pages, and businesses that need one strong page first.",
    timeline: "5–7 business days after content is received",
    features: [
      "1 high-converting page (desktop + mobile)",
      "Clear headline, offer, and call-to-action",
      "Contact form + WhatsApp click-to-chat",
      "Basic on-page SEO (title, description, speed)",
      "1 round of design revisions",
      "7 days post-launch bug-fix support",
    ],
    cta: "Get Started",
  },
  {
    name: "Starter",
    price: "₹4,999",
    originalPrice: "₹9,999",
    description:
      "A clean, professional multi-page site for businesses getting online for the first time.",
    idealFor:
      "Cafés, freelancers, tutors, and small shops that need a simple, credible website.",
    timeline: "7–10 business days after content is received",
    features: [
      "Up to 3 pages (e.g. Home, Services, Contact)",
      "Mobile-friendly design for phones & tablets",
      "Contact form with email notifications",
      "WhatsApp click-to-chat button",
      "Google Maps location embed",
      "Basic on-page SEO (titles, descriptions, speed)",
      "1 round of design revisions",
      "14 days post-launch bug-fix support",
    ],
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: "₹8,999",
    originalPrice: "₹17,999",
    description:
      "A custom website built to help local businesses look credible and win more enquiries.",
    idealFor:
      "Salons, clinics, retail stores, gyms, and growing businesses that need more pages and polish.",
    timeline: "12–14 business days after content is received",
    features: [
      "Up to 6 pages (Home, About, Services, Gallery, Contact, etc.)",
      "Custom design tailored to your brand colours & style",
      "WhatsApp, call, and email enquiry integration",
      "Google Maps, business hours & service listings",
      "Image gallery or testimonials section",
      "SEO-ready structure for local search visibility",
      "2 rounds of design revisions",
      "30 days post-launch bug-fix support",
    ],
    popular: true,
    cta: "Get Started",
  },
  {
    name: "Premium",
    price: "From ₹17,500",
    originalPrice: "From ₹35,000",
    description:
      "A bespoke website for brands that need stronger design, more pages, and advanced sections.",
    idealFor:
      "Established brands, portfolios, multi-service businesses, or unique custom builds.",
    timeline: "3–4 weeks — custom quote after discovery call",
    features: [
      "Up to 10 pages (extra pages quoted separately)",
      "Bespoke design system built around your brand",
      "Blog, portfolio, or booking-style sections",
      "Advanced SEO setup & performance optimisation",
      "Custom animations and interactive sections",
      "Priority support throughout the project",
      "3 rounds of revisions + milestone check-ins",
      "60 days post-launch support & handover walkthrough",
    ],
    cta: "Book a Call",
  },
];

export type MaintenanceTier = {
  name: string;
  price: string;
  originalPrice?: string;
  description: string;
  idealFor: string;
  responseTime: string;
  features: string[];
};

export const maintenancePlans: MaintenanceTier[] = [
  {
    name: "Basic",
    price: "₹499/month",
    originalPrice: "₹999/month",
    description: "Keep your site secure and online with essential upkeep.",
    idealFor: "Simple brochure sites that rarely need content changes.",
    responseTime: "Within 48 hours (business days)",
    features: [
      "Monthly security & dependency updates",
      "Up to 2 small content edits per month (text/image swaps)",
      "Uptime monitoring & downtime alerts",
      "Email support",
      "Does not include new pages or design changes",
    ],
  },
  {
    name: "Professional",
    price: "₹999/month",
    originalPrice: "₹1,999/month",
    description:
      "Regular care for businesses that update their site every few weeks.",
    idealFor:
      "Active businesses updating offers, photos, or service details regularly.",
    responseTime: "Within 24 hours (business days)",
    features: [
      "Weekly automated backups",
      "Up to 5 content edits per month",
      "Quarterly performance & speed checks",
      "Priority email & WhatsApp support",
      "Minor layout tweaks (buttons, banners, spacing)",
      "Does not include full redesigns or new page builds",
    ],
  },
  {
    name: "Premium",
    price: "₹2,499/month",
    originalPrice: "₹4,999/month",
    description:
      "Hands-off website management for businesses that want ongoing partnership.",
    idealFor:
      "Businesses that want a developer on call without hiring in-house.",
    responseTime: "Same-day for urgent issues",
    features: [
      "Daily backups with restore on request",
      "Up to 12 small content edits per month",
      "Monthly performance & SEO health report",
      "WhatsApp priority support",
      "Add new sections or landing pages (1 per quarter)",
      "Seasonal banner or offer updates included",
    ],
  },
];

export const pricingClarity = {
  includedInAll: [
    "Mobile-responsive design tested on phones and desktops",
    "Fast-loading, modern builds",
    "Contact / enquiry form setup",
    "Basic SEO foundations (meta tags, headings, sitemap)",
    "Deployment handled by us",
    "A short handover so you know how to request future changes",
  ],
  notIncluded: [
    "Domain name registration (typically ₹500–₹1,200/year — we can guide you)",
    "Web hosting fees (typically ₹1,500–₹5,000/year depending on provider)",
    "Copywriting or photography (you provide content, or we quote add-ons)",
    "Logo design (unless agreed separately)",
    "E-commerce, custom apps, or complex booking systems (quoted separately)",
    "Paid plugins, stock images, or third-party tool subscriptions",
  ],
  scopeRules: [
    "Delivery timeline starts only after we receive your content (text, photos, logo).",
    "If content is delayed more than 14 days after advance payment, the timeline resets.",
    "One revision round = one bundled set of feedback. Major redesigns are quoted separately.",
    "Extra pages beyond the package limit are billed as add-ons.",
  ],
  addOns: [
    {
      name: "Extra page",
      price: "From ₹1,250/page",
      originalPrice: "From ₹2,500/page",
    },
    {
      name: "Logo design",
      price: "From ₹1,750",
      originalPrice: "From ₹3,500",
    },
    {
      name: "Copywriting (per page)",
      price: "From ₹750",
      originalPrice: "From ₹1,500",
    },
    {
      name: "Google Business Profile setup",
      price: "₹1,250 one-time",
      originalPrice: "₹2,500 one-time",
    },
    {
      name: "Rush delivery (faster than listed timeline)",
      price: "+20% on package price",
    },
  ],
  payment: {
    summary:
      "50% advance to start work · 50% before the site goes live. Premium projects can be split across milestones.",
    methods:
      "UPI or bank transfer — payment details shared after we agree on the project.",
  },
  location:
    "Based in Bangalore. We work with businesses across India via WhatsApp, video call, and email. In-person meetings in Bangalore can be arranged by appointment.",
};
